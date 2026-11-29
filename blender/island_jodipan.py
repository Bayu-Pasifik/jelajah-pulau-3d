"""Kampung Jodipan diorama: stepped rows of painted houses above a river with a bridge.

Colors (5): forest, terracotta, sun, sky, cream.
"""
from jp_lib import Builder, island_base, reset_scene
from jp_shapes import GROUND, gable, round_tree, slab

# (x, y, terrace height, width, house height, wall, roof)
HOUSES = [
    (-1.35, 1.35, 0.5, 0.62, 0.52, "sun", "terracotta"),
    (-0.55, 1.4, 0.5, 0.68, 0.62, "sky", "cream"),
    (0.35, 1.35, 0.5, 0.7, 0.5, "terracotta", "sun"),
    (1.3, 1.4, 0.5, 0.66, 0.6, "cream", "sky"),
    (-1.0, 0.55, 0.25, 0.66, 0.46, "cream", "terracotta"),
    (-0.1, 0.5, 0.25, 0.6, 0.54, "sun", "sky"),
    (0.85, 0.55, 0.25, 0.72, 0.46, "sky", "terracotta"),
    (-1.35, -0.25, 0.0, 0.6, 0.4, "terracotta", "cream"),
    (0.4, -0.3, 0.0, 0.66, 0.42, "sun", "terracotta"),
    (1.35, -0.2, 0.0, 0.55, 0.38, "cream", "sun"),
]


def build():
    scene = reset_scene("jp_island_jodipan")
    island_base(scene, "island_jodipan", "forest")
    _terraces(scene)
    for index, house in enumerate(HOUSES, start=1):
        _house(scene, f"building_{index:02d}", *house)
    _river(scene)
    _bridge(scene)
    _trees(scene)
    return scene


def _terraces(scene):
    builder = Builder()
    builder.box((0, 1.38, GROUND + 0.25), (3.7, 0.86, 0.5), "cream")
    builder.box((0, 0.54, GROUND + 0.125), (3.7, 0.82, 0.25), "cream")
    builder.bake(scene, "terrace_01", bevel=0.04)


def _house(scene, name, x, y, lift, width, height, wall, roof):
    base = GROUND + lift
    depth = 0.5
    front = y - depth / 2
    builder = Builder()
    builder.box((x, y, base + height / 2), (width, depth, height), wall)
    gable(builder, (x, y, base + height), (width + 0.1, depth + 0.12, 0.24), roof)
    trim = "cream" if wall != "cream" else "sky"
    builder.box((x - width * 0.2, front, base + 0.11), (0.13, 0.03, 0.22), trim)
    builder.box((x + width * 0.18, front, base + height * 0.6), (0.18, 0.03, 0.15), trim)
    builder.bake(scene, name, bevel=0.014)


def _river(scene):
    builder = Builder()
    outline = [(-1.95, -1.55), (-0.9, -1.65), (0.2, -1.5), (1.1, -1.65), (1.95, -1.55),
               (1.95, -0.95), (1.1, -1.05), (0.2, -0.85), (-0.9, -1.0), (-1.95, -0.9)]
    slab(builder, outline, GROUND - 0.02, GROUND + 0.03, "sky")
    builder.bake(scene, "water_01", bevel=0.012)


def _bridge(scene):
    builder = Builder()
    x = -0.45
    for step, (y, z) in enumerate(((-1.78, 0.05), (-1.52, 0.13), (-1.26, 0.17), (-1.0, 0.13), (-0.74, 0.05))):
        builder.box((x, y, GROUND + z), (0.44, 0.28, 0.07), "sun")
        if step in (1, 3):
            for dx in (-0.2, 0.2):
                builder.box((x + dx, y, GROUND + z + 0.1), (0.05, 0.05, 0.2), "terracotta")
    for dx in (-0.2, 0.2):
        builder.box((x + dx, -1.26, GROUND + 0.35), (0.06, 0.62, 0.05), "terracotta")
    builder.bake(scene, "bridge_01", bevel=0.012)


def _trees(scene):
    spots = [(-1.75, 0.1, 0.9), (-0.45, -0.35, 0.75), (1.75, -0.65, 1.0), (1.65, 0.2, 0.7), (-1.6, -1.8, 0.7), (1.2, -1.82, 0.65)]
    for index, (x, y, scale) in enumerate(spots, start=1):
        builder = Builder()
        round_tree(builder, x, y, scale, "terracotta", "forest")
        builder.bake(scene, f"tree_{index:02d}")
