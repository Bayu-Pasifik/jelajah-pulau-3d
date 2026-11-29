"""Tumpak Sewu diorama: a curved cliff with many thin falls dropping into a pool.

Colors (5): forest, terracotta, sky, mist, ink. The cliff opens towards -Y.
"""
import math

from jp_lib import Builder, island_base, reset_scene
from jp_shapes import GROUND, ribbon, round_tree, slab

CENTER_Y = -0.05
BACK_RADIUS = 1.9
COLUMNS = 24
FIRST, LAST = math.radians(8), math.radians(172)


def build():
    scene = reset_scene("jp_island_tumpak_sewu")
    island_base(scene, "island_tumpak_sewu", "forest")
    _cliff(scene)
    _falls(scene)
    _pool(scene)
    _foam(scene)
    _rocks(scene)
    _trees(scene)
    return scene


def _front_radius(angle):
    return 1.28 + 0.07 * math.sin(angle * 9) + 0.04 * math.cos(angle * 23)


def _height(angle):
    """Highest at the back, stepping down towards both open ends."""
    return 0.55 + 1.15 * math.sin(angle) ** 0.7 + 0.05 * math.sin(angle * 13)


def _point(angle, radius, z):
    return (radius * math.cos(angle), CENTER_Y + radius * math.sin(angle), z)


def _cliff(scene):
    builder = Builder()
    rings = []
    for i in range(COLUMNS + 1):
        angle = FIRST + (LAST - FIRST) * i / COLUMNS
        top = GROUND + _height(angle)
        front = _front_radius(angle)
        profile = [
            _point(angle, front - 0.08, GROUND - 0.02),
            _point(angle, front + 0.03, GROUND + _height(angle) * 0.5),
            _point(angle, front, top - 0.1),
            _point(angle, front + 0.04, top + 0.04),
            _point(angle, BACK_RADIUS, top - 0.06),
            _point(angle, BACK_RADIUS, GROUND - 0.02),
        ]
        rings.append([builder.bm.verts.new(p) for p in profile])
    colors = ["terracotta", "terracotta", "forest", "forest", "terracotta", "terracotta"]
    for low, high in zip(rings, rings[1:]):
        for band in range(6):
            n = (band + 1) % 6
            builder.face([low[band], low[n], high[n], high[band]], colors[band])
    builder.face(list(reversed(rings[0])), "terracotta")
    builder.face(rings[-1], "terracotta")
    builder.bake(scene, "cliff_01", bevel=0.025)


def _falls(scene):
    builder = Builder()
    for index, degrees in enumerate((34, 48, 60, 70, 81, 91, 102, 113, 126, 142)):
        angle = math.radians(degrees)
        top = GROUND + _height(angle)
        front = _front_radius(angle)
        width = 0.055 + 0.025 * (index % 3)
        path = [
            (_point(angle, front + 0.1, top + 0.05), 0.7),
            (_point(angle, front - 0.08, top - 0.04), 0.9),
            (_point(angle, front - 0.1, GROUND + _height(angle) * 0.5), 1.0),
            (_point(angle, front - 0.22, GROUND + 0.02), 1.5),
        ]
        side = (-math.sin(angle) * width, math.cos(angle) * width, 0)
        inward = (-math.cos(angle) * 0.05, -math.sin(angle) * 0.05, 0)
        ribbon(builder, path, side, inward, "mist" if index % 3 == 1 else "sky")
    builder.bake(scene, "waterfall_01")


def _pool(scene):
    builder = Builder()
    outline = [(-0.25, -1.9), (0.25, -1.9), (0.28, -1.0), (0.85, -0.45), (1.12, 0.2), (0.95, 0.75), (0.45, 1.12),
               (0.0, 1.2), (-0.45, 1.12), (-0.95, 0.75), (-1.12, 0.2), (-0.85, -0.45), (-0.28, -1.0)]
    slab(builder, outline, GROUND - 0.02, GROUND + 0.035, "sky")
    builder.bake(scene, "water_01", bevel=0.012)


def _foam(scene):
    builder = Builder()
    for degrees in range(34, 150, 12):
        angle = math.radians(degrees)
        x, y, z = _point(angle, _front_radius(angle) - 0.25, GROUND + 0.04)
        builder.blob((x, y, z), 0.11 + 0.03 * math.sin(degrees), "mist")
    builder.bake(scene, "foam_01", subsurf=1)


def _rocks(scene):
    spots = [(-0.55, -0.9, 0.17), (0.62, -0.78, 0.13), (0.45, -1.35, 0.1), (-0.4, -1.55, 0.12), (1.45, -0.55, 0.2)]
    for index, (x, y, radius) in enumerate(spots, start=1):
        builder = Builder()
        builder.blob((x, y, GROUND + radius * 0.35), radius, "ink", subdivisions=1)
        builder.bake(scene, f"rock_{index:02d}", subsurf=1)


def _trees(scene):
    spots = [(-1.55, -0.75, 1.1), (-1.15, -1.45, 0.85), (-1.7, -1.5, 0.9), (1.1, -1.5, 0.95), (1.65, -1.25, 1.15), (0.85, -1.05, 0.7)]
    for index, (x, y, scale) in enumerate(spots, start=1):
        builder = Builder()
        round_tree(builder, x, y, scale, "ink", "forest")
        builder.bake(scene, f"tree_{index:02d}")
