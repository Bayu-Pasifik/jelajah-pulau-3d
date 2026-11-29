"""Kawah Ijen diorama: an open crater holding a turquoise lake, sulphur and steam.

Colors (5): forest, ink, mist, sky, sun. The crater rim dips towards -Y so the lake shows.
"""
import math

from jp_lib import Builder, island_base, reset_scene
from jp_shapes import GROUND, ribbon, round_tree

CENTER = (0.0, 0.3)
SEGMENTS = 32


def build():
    scene = reset_scene("jp_island_ijen")
    island_base(scene, "island_ijen", "forest", side_color="ink")
    _crater(scene)
    _sulphur(scene)
    _steam(scene)
    _path(scene)
    _rocks(scene)
    _trees(scene)
    return scene


def _rim_wobble(ring, angle, radius, height):
    """Ragged outline, with the rim lowered on the side facing the camera."""
    jag = 0.05 * math.sin(angle * 5) + 0.03 * math.cos(angle * 11)
    front = max(0.0, -math.sin(angle)) ** 2
    lowered = height
    if 2 <= ring <= 4:
        lowered = height * (1 - 0.45 * front) + jag * 0.8
    spread = 1 + (jag if ring < 5 else 0)
    return radius * spread, lowered


def _crater(scene):
    profile = [(1.62, 0), (1.42, 0.25), (1.2, 0.7), (1.05, 0.9), (0.95, 0.82), (0.8, 0.46), (0.74, 0.42), (0.68, 0.44)]
    colors = ["ink", "ink", "mist", "mist", "mist", "sky", "sky"]
    builder = Builder()
    builder.revolve((*CENTER, GROUND - 0.02), profile, SEGMENTS, colors, _rim_wobble)
    builder.bake(scene, "mountain_01", bevel=0.02)


def _sulphur(scene):
    builder = Builder()
    for x, y, radius in ((0.5, 0.55, 0.13), (0.6, 0.38, 0.09), (0.38, 0.7, 0.08)):
        builder.blob((x, y, GROUND + 0.48), radius, "sun", subdivisions=1)
    for x, y, radius in ((1.45, -1.15, 0.12), (1.62, -1.32, 0.09)):
        builder.blob((x, y, GROUND + 0.05), radius, "sun", subdivisions=1)
    builder.bake(scene, "sulfur_01", subsurf=1)


def _steam(scene):
    builder = Builder()
    for center, radius in (((0.55, 0.55, 1.28), 0.11), ((0.66, 0.58, 1.52), 0.16), ((0.85, 0.62, 1.78), 0.22)):
        builder.blob(center, radius, "mist")
    builder.bake(scene, "smoke_01", subsurf=1)


def _path(scene):
    """Hiking trail climbing from the front edge to the low side of the rim."""
    builder = Builder()
    points = [((-0.9, -1.9, 0.0), 1.0), ((-0.55, -1.62, 0.0), 1.0), ((-0.75, -1.38, 0.01), 1.0),
              ((-0.35, -1.2, 0.1), 0.9), ((-0.22, -0.98, 0.34), 0.85), ((0.0, -0.74, 0.5), 0.8)]
    path = [((x, y, GROUND + z), s) for (x, y, z), s in points]
    ribbon(builder, path, (0.13, 0, 0), (0, 0, 0.035), "sun")
    builder.bake(scene, "path_01", bevel=0.008)


def _rocks(scene):
    spots = [(-1.6, -0.9, 0.16), (0.5, -1.5, 0.12), (1.65, 0.1, 0.18), (-1.7, 0.9, 0.14)]
    for index, (x, y, radius) in enumerate(spots, start=1):
        builder = Builder()
        builder.blob((x, y, GROUND + radius * 0.35), radius, "ink", subdivisions=1)
        builder.bake(scene, f"rock_{index:02d}", subsurf=1)


def _trees(scene):
    spots = [(-1.65, -1.5, 1.0), (-1.3, -1.75, 0.7), (0.95, -1.6, 0.85), (1.75, -0.65, 0.95), (-1.7, 1.65, 0.9), (1.65, 1.65, 0.8)]
    for index, (x, y, scale) in enumerate(spots, start=1):
        builder = Builder()
        round_tree(builder, x, y, scale, "ink", "forest")
        builder.bake(scene, f"tree_{index:02d}")
