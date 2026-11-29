"""Shared helpers for Jelajah Pulau dioramas.

Everything lives in a dedicated scene so the rest of the open .blend file stays untouched.
"""
import math

import bmesh
import bpy

# Palette from docs/STYLE.md (sRGB hex).
PALETTE = {
    "forest": "#3E7C59",
    "terracotta": "#E07A5F",
    "sun": "#F4C95D",
    "cream": "#FFF6E5",
    "ink": "#1F2A37",
    "mist": "#E8EEF2",
    "sky": "#BFE3F2",
}
SHARP_ANGLE = math.radians(35)


def _linear(channel):
    return channel / 12.92 if channel <= 0.04045 else ((channel + 0.055) / 1.055) ** 2.4


def material(color):
    name = f"jp_{color}"
    mat = bpy.data.materials.get(name)
    if mat:
        return mat
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    code = PALETTE[color]
    rgba = [_linear(int(code[i : i + 2], 16) / 255) for i in (1, 3, 5)] + [1.0]
    shader = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    shader.inputs["Base Color"].default_value = rgba
    shader.inputs["Roughness"].default_value = 0.8
    shader.inputs["Metallic"].default_value = 0.0
    mat.diffuse_color = rgba
    return mat


def reset_scene(name):
    """Create an empty scene, removing only data created by a previous run."""
    for scene in [s for s in bpy.data.scenes if s.get("jp_diorama")]:
        for obj in list(scene.collection.objects):
            mesh = obj.data
            bpy.data.objects.remove(obj)
            if mesh and mesh.users == 0:
                bpy.data.meshes.remove(mesh)
        bpy.data.scenes.remove(scene)
    scene = bpy.data.scenes.new(name)
    scene["jp_diorama"] = True
    return scene


class Builder:
    """Collects primitives into one bmesh, then bakes it into a named object."""

    def __init__(self):
        self.bm = bmesh.new()
        self.colors = []

    def _slot(self, color):
        if color not in self.colors:
            self.colors.append(color)
        return self.colors.index(color)

    def face(self, verts, color):
        face = self.bm.faces.new(verts)
        face.material_index = self._slot(color)
        return face

    def box(self, center, size, color):
        cx, cy, cz = center
        sx, sy, sz = (s / 2 for s in size)
        v = [
            self.bm.verts.new((cx + x * sx, cy + y * sy, cz + z * sz))
            for z in (-1, 1)
            for y in (-1, 1)
            for x in (-1, 1)
        ]
        for quad in ((0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)):
            self.face([v[i] for i in quad], color)

    def revolve(self, center, profile, segments, colors, wobble=None, axis="z"):
        """profile: list of (radius, height). colors: one per band between rings."""
        cx, cy, cz = center
        rings = []
        for index, (radius, height) in enumerate(profile):
            ring = []
            for s in range(segments):
                angle = math.tau * s / segments
                r, h = wobble(index, angle, radius, height) if wobble else (radius, height)
                a, b = r * math.cos(angle), r * math.sin(angle)
                point = (cx + a, cy + b, cz + h) if axis == "z" else (cx + a, cy - h, cz + b)
                ring.append(self.bm.verts.new(point))
            rings.append(ring)
        for band, (low, high) in enumerate(zip(rings, rings[1:])):
            for s in range(segments):
                n = (s + 1) % segments
                self.face([low[s], low[n], high[n], high[s]], colors[band])
        self.face(list(reversed(rings[0])), colors[0])
        self.face(rings[-1], colors[-1])

    def blob(self, center, radius, color, subdivisions=2):
        result = bmesh.ops.create_icosphere(self.bm, subdivisions=subdivisions, radius=radius)
        bmesh.ops.translate(self.bm, verts=result["verts"], vec=center)
        slot = self._slot(color)
        for vert in result["verts"]:
            for face in vert.link_faces:
                face.material_index = slot

    def bake(self, scene, name, subsurf=0, bevel=0.0):
        """Create the object, apply modifiers, and shade it smooth with sharp creases."""
        if name in bpy.data.objects:
            raise RuntimeError(f"Object name already used in this file: {name}")
        bmesh.ops.recalc_face_normals(self.bm, faces=self.bm.faces)
        mesh = bpy.data.meshes.new(name)
        self.bm.to_mesh(mesh)
        self.bm.free()
        for color in self.colors:
            mesh.materials.append(material(color))
        obj = bpy.data.objects.new(name, mesh)
        scene.collection.objects.link(obj)
        if bevel:
            mod = obj.modifiers.new("bevel", "BEVEL")
            mod.width, mod.segments, mod.limit_method = bevel, 2, "ANGLE"
        if subsurf:
            mod = obj.modifiers.new("subsurf", "SUBSURF")
            mod.levels = mod.render_levels = subsurf
        if obj.modifiers:
            with bpy.context.temp_override(scene=scene, view_layer=scene.view_layers[0]):
                graph = bpy.context.evaluated_depsgraph_get()
                baked = bpy.data.meshes.new_from_object(obj.evaluated_get(graph), depsgraph=graph)
            obj.modifiers.clear()
            obj.data = baked
            bpy.data.meshes.remove(mesh)
            baked.name = name
        obj.data.shade_smooth()
        obj.data.set_sharp_from_angle(angle=SHARP_ANGLE)
        return obj


def island_base(scene, name, top_color, side_color="terracotta", height=0.5):
    """4 x 4 m slab with thick soil-like sides. Origin sits at the centre of its bottom."""
    builder = Builder()
    builder.box((0, 0, (height - 0.12) / 2), (3.9, 3.9, height - 0.12), side_color)
    builder.box((0, 0, height - 0.06), (4.0, 4.0, 0.12), top_color)
    return builder.bake(scene, name, bevel=0.05)


def report(scene):
    total = 0
    for obj in scene.collection.objects:
        obj.data.calc_loop_triangles()
        count = len(obj.data.loop_triangles)
        flat = sum(1 for p in obj.data.polygons if not p.use_smooth)
        total += count
        print(f"{obj.name}: {count} tris, flat faces {flat}")
    print(f"TOTAL {total} tris, {len({m.name for o in scene.collection.objects for m in o.data.materials})} colors")
    return total


def export_glb(scene, path):
    """Export only this scene as a Draco GLB, then restore the previously active scene."""
    window = bpy.context.window
    previous = window.scene
    window.scene = scene
    try:
        bpy.ops.export_scene.gltf(
            filepath=path,
            export_format="GLB",
            use_active_scene=True,
            export_apply=True,
            export_yup=True,
            export_cameras=False,
            export_lights=False,
            export_animations=False,
            export_draco_mesh_compression_enable=True,
            export_draco_mesh_compression_level=6,
            export_draco_position_quantization=14,
            export_draco_normal_quantization=12,
        )
    finally:
        window.scene = previous
