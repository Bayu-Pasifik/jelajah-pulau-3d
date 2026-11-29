"""Gunung Bromo diorama: active crater, Batok cone, sand sea, pines, jeep and sign.

Colors (5): sun, terracotta, forest, mist, ink. Front of the island faces -Y.
"""
import math

from jp_lib import Builder, island_base, reset_scene

GROUND = 0.5


def build():
    scene = reset_scene("jp_island_bromo")
    island_base(scene, "island_bromo", "sun")
    _bromo(scene)
    _batok(scene)
    _pines(scene)
    _jeep(scene)
    _sign(scene)
    _smoke(scene)
    return scene


def _bromo(scene):
    profile = [(1.05, 0), (0.9, 0.12), (0.72, 0.4), (0.55, 0.7), (0.45, 0.85), (0.36, 0.83), (0.24, 0.62), (0.12, 0.55)]

    def ridges(ring, angle, radius, height):
        depth = 0.07 if 0 < ring < 4 else 0.02
        return radius * (1 + depth * math.sin(angle * 7)), height

    builder = Builder()
    colors = ["mist"] * 5 + ["ink"] * 2
    builder.revolve((-0.55, 0.55, GROUND - 0.02), profile, 28, colors, ridges)
    builder.bake(scene, "mountain_01", subsurf=1)


def _batok(scene):
    """Batok has a flat top and deep radial grooves."""
    profile = [(0.85, 0), (0.7, 0.15), (0.52, 0.45), (0.34, 0.75), (0.24, 0.88), (0.1, 0.92)]

    def grooves(ring, angle, radius, height):
        depth = 0.12 if 0 < ring < 4 else 0.03
        return radius * (1 + depth * math.cos(angle * 8)), height

    builder = Builder()
    builder.revolve((0.95, 0.75, GROUND - 0.02), profile, 32, ["forest"] * 5, grooves)
    builder.bake(scene, "mountain_02", subsurf=1)


def _pines(scene):
    spots = [(-1.6, -0.5, 1.0), (-1.35, -0.95, 0.75), (1.65, -0.15, 0.9), (1.4, -0.65, 0.7), (1.7, -1.1, 0.85), (-1.65, 1.6, 0.8)]
    for index, (x, y, scale) in enumerate(spots, start=1):
        builder = Builder()
        builder.revolve((x, y, GROUND - 0.02), [(0.05, 0), (0.045, 0.18 * scale)], 8, ["ink"])
        for tier, (radius, low) in enumerate(((0.24, 0.12), (0.19, 0.28), (0.14, 0.43))):
            profile = [(radius * scale, low * scale), (radius * 0.85 * scale, (low + 0.04) * scale), (0.015, (low + 0.28) * scale)]
            builder.revolve((x, y, GROUND - 0.02), profile, 10, ["forest"] * 2)
        builder.bake(scene, f"tree_{index:02d}")


def _jeep(scene):
    x, y = 0.45, -1.05
    builder = Builder()
    builder.box((x, y, GROUND + 0.2), (0.62, 0.34, 0.16), "terracotta")
    builder.box((x - 0.08, y, GROUND + 0.36), (0.34, 0.32, 0.18), "terracotta")
    builder.box((x - 0.08, y, GROUND + 0.37), (0.28, 0.335, 0.1), "mist")
    for dx in (-0.2, 0.2):
        for dy in (-0.18, 0.18):
            builder.revolve((x + dx, y + dy + 0.04, GROUND + 0.1), [(0.07, 0), (0.1, 0.015), (0.1, 0.065), (0.07, 0.08)], 14, ["ink"] * 3, axis="y")
    builder.bake(scene, "jeep_01", bevel=0.018)


def _sign(scene):
    x, y = -0.65, -1.45
    builder = Builder()
    for dx in (-0.22, 0.22):
        builder.box((x + dx, y, GROUND + 0.17), (0.05, 0.05, 0.36), "ink")
    builder.box((x, y - 0.03, GROUND + 0.34), (0.62, 0.06, 0.22), "terracotta")
    builder.box((x, y - 0.065, GROUND + 0.34), (0.5, 0.012, 0.05), "mist")
    builder.bake(scene, "sign_01", bevel=0.012)


def _smoke(scene):
    builder = Builder()
    for center, radius in (((-0.55, 0.55, 1.55), 0.15), ((-0.42, 0.58, 1.8), 0.21), ((-0.2, 0.62, 2.07), 0.27)):
        builder.blob(center, radius, "mist")
    builder.bake(scene, "smoke_01", subsurf=1)
