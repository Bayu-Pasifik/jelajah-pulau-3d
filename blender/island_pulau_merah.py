"""Pulau Merah diorama: sand beach, sea with the green island offshore, palms and umbrellas.

Colors (5): sun, sky, forest, terracotta, cream.
"""
import math

from jp_lib import Builder, island_base, reset_scene
from jp_shapes import GROUND, ribbon, slab

SHORE = [(-1.96, 0.0), (-1.35, -0.18), (-0.65, 0.08), (0.05, -0.12), (0.75, 0.12), (1.35, -0.05), (1.96, 0.12)]


def build():
    scene = reset_scene("jp_island_pulau_merah")
    island_base(scene, "island_pulau_merah", "sun")
    _sea(scene)
    _hill(scene)
    _palms(scene)
    _umbrella(scene, "umbrella_01", -0.45, -0.85, "terracotta")
    _umbrella(scene, "umbrella_02", 0.55, -1.25, "forest")
    _surfboard(scene)
    _waves(scene)
    return scene


def _sea(scene):
    builder = Builder()
    slab(builder, SHORE + [(1.96, 1.96), (-1.96, 1.96)], GROUND - 0.02, GROUND + 0.05, "sky")
    builder.bake(scene, "water_01", bevel=0.015)


def _hill(scene):
    def bumps(ring, angle, radius, height):
        return radius * (1 + (0.09 * math.sin(angle * 5) if ring < 4 else 0)), height

    builder = Builder()
    profile = [(0.9, 0), (0.84, 0.1), (0.72, 0.16), (0.55, 0.5), (0.32, 0.78), (0.1, 0.88)]
    colors = ["terracotta", "terracotta", "forest", "forest", "forest"]
    builder.revolve((0.35, 1.0, GROUND - 0.02), profile, 22, colors, bumps)
    builder.bake(scene, "mountain_01", subsurf=1)


def _palm(scene, name, x, y, scale, lean):
    builder = Builder()
    trunk = [((x + lean * t * t * 0.35 * scale, y, GROUND - 0.02 + t * 0.85 * scale), 1.0 - 0.4 * t)
             for t in (0, 0.25, 0.5, 0.75, 1.0)]
    ribbon(builder, trunk, (0.045 * scale, 0, 0), (0, 0.07 * scale, 0), "terracotta")
    top_x, top_z = x + lean * 0.35 * scale, GROUND + 0.83 * scale
    for k in range(6):
        angle = math.tau * k / 6 + 0.3
        dx, dy = math.cos(angle), math.sin(angle)
        leaf = [((top_x + dx * r * scale, y + 0.03 + dy * r * scale, top_z + z * scale), w)
                for r, z, w in ((0.0, 0.0, 0.35), (0.16, 0.09, 1.0), (0.32, 0.05, 0.75), (0.45, -0.09, 0.08))]
        ribbon(builder, leaf, (-dy * 0.09 * scale, dx * 0.09 * scale, 0), (0, 0, 0.018), "forest")
    builder.blob((top_x, y + 0.03, top_z), 0.07 * scale, "terracotta", subdivisions=1)
    builder.bake(scene, name)


def _palms(scene):
    spots = [(-1.55, -0.55, 1.15, 0.6), (-1.35, -1.35, 0.85, -0.5), (1.55, -0.45, 1.0, -0.7), (1.65, -1.45, 0.75, 0.4)]
    for index, spot in enumerate(spots, start=1):
        _palm(scene, f"tree_{index:02d}", *spot)


def _umbrella(scene, name, x, y, color):
    builder = Builder()
    builder.revolve((x, y, GROUND - 0.02), [(0.022, 0), (0.022, 0.5)], 8, ["cream"])
    segments = 16
    rim = [builder.bm.verts.new((x + 0.34 * math.cos(math.tau * i / segments), y + 0.34 * math.sin(math.tau * i / segments), GROUND + 0.42)) for i in range(segments)]
    tip = builder.bm.verts.new((x, y, GROUND + 0.6))
    under = builder.bm.verts.new((x, y, GROUND + 0.47))
    for i in range(segments):
        stripe = color if (i // 2) % 2 == 0 else "cream"
        builder.face([rim[i], rim[(i + 1) % segments], tip], stripe)
        builder.face([rim[(i + 1) % segments], rim[i], under], stripe)
    builder.box((x + 0.28, y - 0.1, GROUND + 0.025), (0.22, 0.42, 0.035), color)
    builder.bake(scene, name)


def _surfboard(scene):
    builder = Builder()
    path = [((1.05, -0.8, GROUND + z), w) for z, w in ((-0.02, 0.35), (0.12, 0.85), (0.34, 1.0), (0.56, 0.75), (0.68, 0.12))]
    ribbon(builder, path, (0.11, 0.03, 0), (0, 0.04, 0), "terracotta")
    builder.bake(scene, "board_01", bevel=0.01)


def _waves(scene):
    builder = Builder()
    foam = [((x, y - 0.01, GROUND + 0.045), 1.0) for x, y in SHORE]
    ribbon(builder, foam, (0, 0.05, 0), (0, 0, 0.022), "cream")
    for x, y in ((-1.2, 0.6), (-0.9, 1.45), (1.45, 0.55)):
        ribbon(builder, [((x - 0.25, y, GROUND + 0.05), 0.1), ((x, y + 0.05, GROUND + 0.05), 1.0),
                         ((x + 0.25, y, GROUND + 0.05), 0.1)], (0, 0.04, 0), (0, 0, 0.025), "cream")
    builder.bake(scene, "wave_01")
