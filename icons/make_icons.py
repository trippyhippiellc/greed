#!/usr/bin/env python3
"""Generate the GREED PNG icons with the Python standard library only.

Art: dark rounded square, gold coin ring, glowing accent dot.
Outputs: icons/icon-512.png, icons/icon-192.png, icons/apple-touch-icon.png (180).
"""
import math
import os
import struct
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
MASTER = 1024  # master render size, box-filtered down to each target size


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else hi if v > hi else v


def smooth(edge0, edge1, x):
    t = clamp((x - edge0) / (edge1 - edge0))
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)


def sd_round_rect(px, py, hx, hy, r):
    qx = abs(px) - hx + r
    qy = abs(py) - hy + r
    return math.hypot(max(qx, 0.0), max(qy, 0.0)) + min(max(qx, qy), 0.0) - r


def shade(u, v):
    """Return (r, g, b) in 0..255 for a point in 0..1 icon space."""
    # ---- background: near black canvas, rounded square tile slightly inset ----
    bg = (0.016, 0.018, 0.031)
    col = bg

    # rounded square tile
    half = 0.462
    rad = 0.205
    d_tile = sd_round_rect(u - 0.5, v - 0.5, half, half, rad)
    aa = 0.0035
    tile_a = 1.0 - smooth(-aa, aa, d_tile)
    if tile_a > 0.0:
        # vertical gradient, slightly lighter at top
        top = (0.098, 0.110, 0.165)
        bot = (0.031, 0.035, 0.059)
        t = clamp((v - (0.5 - half)) / (2 * half))
        base = mix(top, bot, t ** 0.85)
        # soft vignette / radial lift in the middle behind the coin
        dist_c = math.hypot(u - 0.5, v - 0.5)
        lift = (1.0 - smooth(0.0, 0.52, dist_c)) * 0.22
        base = mix(base, (0.20, 0.16, 0.09), lift * 0.55)
        # inner edge light (top-left stronger)
        edge = smooth(-0.018, 0.0, d_tile) * 0.55
        if edge > 0:
            light_dir = clamp(0.5 - (u - 0.5) * 0.9 - (v - 0.5) * 0.9, 0.0, 1.0)
            base = mix(base, (0.34, 0.37, 0.50), edge * (0.25 + 0.5 * light_dir))
        col = mix(col, base, tile_a)

    # ---- geometry around centre ----
    cx = u - 0.5
    cy = v - 0.5
    r = math.hypot(cx, cy)
    # light factor from top-left
    lx = cx / (r + 1e-6)
    ly = cy / (r + 1e-6)
    lit = clamp(-(lx * 0.55 + ly * 0.75), 0.0, 1.0)

    ACCENT = (1.0, 0.78, 0.25)
    GOLD_HI = (1.0, 0.90, 0.56)
    GOLD_MID = (0.98, 0.72, 0.22)
    GOLD_LO = (0.72, 0.43, 0.08)

    # ---- outer glow halo (additive) ----
    halo = math.exp(-((r / 0.24) ** 2)) * 0.42
    col = (col[0] + ACCENT[0] * halo, col[1] + ACCENT[1] * halo, col[2] + ACCENT[2] * halo)

    # ---- coin ring: thick outer band ----
    R_OUT = 0.312
    R_IN = 0.244
    if r < R_OUT + 0.02:
        # thick ring mask with crisp anti-aliased edges
        ring_a = (1.0 - smooth(R_OUT - aa, R_OUT + aa, r)) * smooth(R_IN - aa, R_IN + aa, r)
        if ring_a > 0.0:
            # radial bevel: lighter near outer top, darker near inner bottom
            p = (r - R_IN) / (R_OUT - R_IN)  # 0 inner .. 1 outer
            bevel = clamp(0.5 + (p - 0.5) * 0.9 * (0.4 + 0.6 * lit), 0.0, 1.0)
            ring = mix(GOLD_LO, GOLD_MID, 0.35 + 0.65 * bevel)
            ring = mix(ring, GOLD_HI, (lit ** 2.2) * 0.85)
            # bright specular arc on the upper-left of the band
            spec = clamp(-(lx * 0.5 + ly * 0.85), 0.0, 1.0) ** 8
            ring = mix(ring, (1.0, 0.97, 0.80), spec * (1.0 - abs(p - 0.62) * 2.2))
            col = mix(col, ring, ring_a)

        # thin inner ring (coin face detail)
        R2_OUT = 0.206
        R2_IN = 0.190
        ring2_a = (1.0 - smooth(R2_OUT - aa, R2_OUT + aa, r)) * smooth(R2_IN - aa, R2_IN + aa, r)
        if ring2_a > 0.0:
            inner = mix(GOLD_LO, GOLD_MID, 0.55 + 0.45 * lit)
            col = mix(col, inner, ring2_a * 0.95)

        # coin ticks between the two rings: 16 radial notches
        if 0.214 < r < 0.236:
            ang = math.atan2(cy, cx)
            seg = (ang / (math.pi * 2) * 32) % 1.0
            dist_line = abs(seg - 0.5)  # 0.5 is notch centre line? use 0.0 / 1.0 wrap
            dist_line = min(seg, 1.0 - seg)
            tick_half = 0.09
            tick_a = (1.0 - smooth(tick_half - 0.06, tick_half + 0.06, dist_line))
            tick_a *= smooth(0.214, 0.217, r) * (1.0 - smooth(0.233, 0.236, r))
            if tick_a > 0.0:
                tick_col = mix(GOLD_LO, GOLD_MID, 0.4 + 0.5 * lit)
                col = mix(col, tick_col, tick_a * 0.9)

    # ---- glowing accent dot ----
    R_DOT = 0.108
    if r < R_DOT + 0.03:
        dot_a = 1.0 - smooth(R_DOT - aa, R_DOT + aa, r)
        if dot_a > 0.0:
            # radial gradient, tiny highlight offset to the top-left
            hr = math.hypot(cx + 0.032, cy + 0.038) / (R_DOT * 1.20)
            hr = clamp(hr)
            core = (1.0, 0.99, 0.93)
            hot = (1.0, 0.90, 0.52)
            rim = (1.0, 0.70, 0.20)
            dot_col = mix(core, hot, smooth(0.0, 0.55, hr))
            dot_col = mix(dot_col, rim, smooth(0.55, 1.0, hr))
            col = mix(col, dot_col, dot_a)
        # close glow around the dot
        g = math.exp(-((max(0.0, r - R_DOT) / 0.045) ** 2)) * 0.55 * (1.0 - dot_a)
        col = (col[0] + ACCENT[0] * g, col[1] + ACCENT[1] * g, col[2] + ACCENT[2] * g)

    return (clamp(col[0]) * 255.0, clamp(col[1]) * 255.0, clamp(col[2]) * 255.0)


def render_master():
    n = MASTER
    rows = []
    for y in range(n):
        v = (y + 0.5) / n
        row = [None] * n
        for x in range(n):
            u = (x + 0.5) / n
            row[x] = shade(u, v)
        rows.append(row)
    return rows


def resample(master, size):
    """Area-average the square master image down to size x size."""
    n = len(master)
    scale = n / size
    out = []
    for oy in range(size):
        y0 = oy * scale
        y1 = (oy + 1) * scale
        ys = range(int(math.floor(y0)), min(n, int(math.ceil(y1))))
        wy = [(yy, min(y1, yy + 1) - max(y0, yy)) for yy in ys]
        row = []
        for ox in range(size):
            x0 = ox * scale
            x1 = (ox + 1) * scale
            xs = range(int(math.floor(x0)), min(n, int(math.ceil(x1))))
            wx = [(xx, min(x1, xx + 1) - max(x0, xx)) for xx in xs]
            r = g = b = wsum = 0.0
            for yy, wyy in wy:
                mrow = master[yy]
                for xx, wxx in wx:
                    w = wyy * wxx
                    p = mrow[xx]
                    r += p[0] * w
                    g += p[1] * w
                    b += p[2] * w
                    wsum += w
            row.append((r / wsum, g / wsum, b / wsum))
        out.append(row)
    return out


def median_cut(pixels, k):
    """Simple median-cut palette: k average colours for a list of (r, g, b) ints."""
    boxes = [pixels]
    while len(boxes) < k:
        best_i, best_score = -1, -1.0
        for i, box in enumerate(boxes):
            if len(box) < 2:
                continue
            ranges = [max(p[c] for p in box) - min(p[c] for p in box) for c in range(3)]
            score = max(ranges) * (1.0 + math.log(len(box) + 1))
            if score > best_score:
                best_score, best_i = score, i
        if best_i < 0:
            break
        box = boxes.pop(best_i)
        ranges = [max(p[c] for p in box) - min(p[c] for p in box) for c in range(3)]
        ch = ranges.index(max(ranges))
        box.sort(key=lambda p: p[ch])
        mid = len(box) // 2
        boxes.append(box[:mid])
        boxes.append(box[mid:])
    pal = []
    for box in boxes:
        n = len(box)
        pal.append((sum(p[0] for p in box) // n, sum(p[1] for p in box) // n, sum(p[2] for p in box) // n))
    return pal


def write_png(path, pixels, colors=24):
    """Write an indexed-colour PNG (keeps the icon crisp and the file small)."""
    size = len(pixels)
    ints = [[(int(clamp(r / 255.0) * 255.0 + 0.5), int(clamp(g / 255.0) * 255.0 + 0.5), int(clamp(b / 255.0) * 255.0 + 0.5))
             for (r, g, b) in row] for row in pixels]
    pal = median_cut([p for row in ints for p in row], colors)
    # Sort the palette by brightness so neighbouring pixels get nearby indices (smaller PNG).
    pal.sort(key=lambda c: 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2])
    cache = {}

    def nearest(p):
        idx = cache.get(p)
        if idx is None:
            best, idx = 1 << 30, 0
            for i, (pr, pg, pb) in enumerate(pal):
                d = (p[0] - pr) ** 2 + (p[1] - pg) ** 2 + (p[2] - pb) ** 2
                if d < best:
                    best, idx = d, i
            cache[p] = idx
        return idx

    raw = bytearray()
    prev = bytes(size)
    for row in ints:
        cur = bytes(nearest(p) for p in row)
        raw.append(2)  # filter: up
        raw.extend(bytes((cur[i] - prev[i]) & 255 for i in range(size)))
        prev = cur

    def chunk(tag, data):
        c = struct.pack(">I", len(data)) + tag + data
        return c + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    ihdr = struct.pack(">IIBBBBB", size, size, 8, 3, 0, 0, 0)  # indexed 8-bit
    plte = bytes(v for rgb in pal for v in rgb)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"PLTE", plte) + chunk(b"IDAT", zlib.compress(bytes(raw), 9)) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)
    return len(png)


def upscale2(pixels):
    """Double each pixel into a 2x2 block (keeps the big icon smooth and the file small)."""
    out = []
    for row in pixels:
        wide = []
        for p in row:
            wide.append(p)
            wide.append(p)
        out.append(wide)
        out.append(list(wide))
    return out


def main():
    master = render_master()
    targets = [(512, "icon-512.png"), (192, "icon-192.png"), (180, "apple-touch-icon.png")]
    for size, name in targets:
        if size == 512:
            # Draw at 256 and double each pixel: still a real 512x512 PNG, much lighter file.
            pixels = upscale2(resample(master, 256))
        else:
            pixels = resample(master, size)
        out = os.path.join(HERE, name)
        n = write_png(out, pixels)
        print(f"wrote {name}: {size}x{size}, {n} bytes")


if __name__ == "__main__":
    main()
