"""Reusable shapes built on jp_lib.Builder. Front of every island faces -Y."""
from mathutils import Vector

GROUND = 0.5


def slab(builder, outline, bottom, top, color):
    """Extrude a flat polygon given as [(x, y), ...] counter-clockwise."""
    low = [builder.bm.verts.new((x, y, bottom)) for x, y in outline]
    high = [builder.bm.verts.new((x, y, top)) for x, y in outline]
    builder.face(list(reversed(low)), color)
    builder.face(high, color)
    count = len(outline)
    for i in range(count):
        n = (i + 1) % count
        builder.face([low[i], low[n], high[n], high[i]], color)


def gable(builder, center, size, color):
    """Pitched roof with its ridge along X."""
    cx, cy, cz = center
    sx, sy, sz = size[0] / 2, size[1] / 2, size[2]
    v = [
        builder.bm.verts.new(p)
        for x in (cx - sx, cx + sx)
        for p in ((x, cy - sy, cz), (x, cy + sy, cz), (x, cy, cz + sz))
    ]
    for face in ((0, 2, 1), (3, 4, 5), (0, 1, 4, 3), (1, 2, 5, 4), (2, 0, 3, 5)):
        builder.face([v[i] for i in face], color)


def ribbon(builder, path, side, depth, color):
    """Closed strip along `path`. `side` spans its width, `depth` its thickness."""
    side, depth = Vector(side), Vector(depth)
    rings = []
    for point, scale in path:
        p, w = Vector(point), side * scale
        rings.append([builder.bm.verts.new(p + a) for a in (-w, w, w + depth, -w + depth)])
    for low, high in zip(rings, rings[1:]):
        for i in range(4):
            n = (i + 1) % 4
            builder.face([low[i], low[n], high[n], high[i]], color)
    builder.face(list(reversed(rings[0])), color)
    builder.face(rings[-1], color)


def round_tree(builder, x, y, scale, trunk, leaves):
    builder.revolve((x, y, GROUND - 0.02), [(0.04 * scale, 0), (0.035 * scale, 0.22 * scale)], 8, [trunk])
    builder.blob((x, y, GROUND + 0.34 * scale), 0.17 * scale, leaves)
