"""A pocket canvas: enough of the 2D context to render a lab's artwork to a PNG.

There is no browser on this machine and no imaging library, so a drawing could only ever
be checked by reading the code -- which is how a liver drawn as a grey vertical line
survived. This evaluates the same path calls a lab makes, fills and strokes them with
supersampling, and writes a PNG with zlib, so the picture can actually be looked at.

Use it by transcribing the scene you are working on into Python and calling it. The
transcription is throwaway and belongs in a scratchpad, never beside the lab: two copies
of one drawing drift, and a drift here would have you checking a picture nobody sees.
What is reusable is only this file.
"""
import math, zlib, struct


def _bez(p0, p1, p2, p3, n=24):
    out = []
    for i in range(1, n + 1):
        t = i / n
        u = 1 - t
        out.append((u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0],
                    u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1]))
    return out


class Canvas:
    def __init__(self, w, h, bg=(255, 255, 255), ss=3):
        self.ss = ss
        self.w, self.h = w, h
        self.W, self.H = w * ss, h * ss
        self.px = [[bg[0], bg[1], bg[2]] for _ in range(self.W * self.H)]
        self.fillStyle = (0, 0, 0)
        self.strokeStyle = (0, 0, 0)
        self.lineWidth = 1.0
        self.subs = []
        self.cur = None

    # ---- path building (coordinates in CSS pixels)
    def beginPath(self):
        self.subs, self.cur = [], None

    def moveTo(self, x, y):
        self.cur = [(x, y)]
        self.subs.append(self.cur)

    def lineTo(self, x, y):
        if self.cur is None:
            self.moveTo(x, y)
        else:
            self.cur.append((x, y))

    def bezierCurveTo(self, x1, y1, x2, y2, x3, y3):
        p0 = self.cur[-1]
        self.cur.extend(_bez(p0, (x1, y1), (x2, y2), (x3, y3)))

    def arc(self, cx, cy, r, a0, a1, ccw=False):
        if ccw:
            while a1 > a0:
                a1 -= 2 * math.pi
        else:
            while a1 < a0:
                a1 += 2 * math.pi
        n = max(8, int(abs(a1 - a0) / 0.15))
        pts = [(cx + r * math.cos(a0 + (a1 - a0) * i / n),
                cy + r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]
        if self.cur is None:
            self.moveTo(*pts[0])
            self.cur.extend(pts[1:])
        else:
            self.cur.extend(pts)

    def closePath(self):
        if self.cur and self.cur[0] != self.cur[-1]:
            self.cur.append(self.cur[0])

    def rect(self, x, y, w, h):
        self.moveTo(x, y); self.lineTo(x + w, y); self.lineTo(x + w, y + h)
        self.lineTo(x, y + h); self.closePath()

    # ---- painting
    def _plot(self, X, Y, col):
        if 0 <= X < self.W and 0 <= Y < self.H:
            self.px[Y * self.W + X] = list(col)

    def _fill_polys(self, polys, col):
        s = self.ss
        pts = [[(x * s, y * s) for x, y in p] for p in polys if len(p) > 2]
        if not pts:
            return
        ys = [y for p in pts for _, y in p]
        for Y in range(max(0, int(min(ys))), min(self.H, int(max(ys)) + 1)):
            yc = Y + 0.5
            xs = []
            for p in pts:
                for i in range(len(p)):
                    x0, y0 = p[i]
                    x1, y1 = p[(i + 1) % len(p)]
                    if (y0 <= yc < y1) or (y1 <= yc < y0):
                        xs.append(x0 + (yc - y0) * (x1 - x0) / (y1 - y0))
            xs.sort()
            for i in range(0, len(xs) - 1, 2):
                for X in range(max(0, int(xs[i])), min(self.W, int(xs[i + 1]) + 1)):
                    self._plot(X, Y, col)

    def fill(self):
        self._fill_polys(self.subs, self.fillStyle)

    def stroke(self):
        s, col = self.ss, self.strokeStyle
        r = max(0.5, self.lineWidth / 2) * s
        for p in self.subs:
            for i in range(len(p) - 1):
                (x0, y0), (x1, y1) = p[i], p[i + 1]
                d = math.hypot(x1 - x0, y1 - y0) * s
                n = max(1, int(d))
                for k in range(n + 1):
                    cx = (x0 + (x1 - x0) * k / n) * s
                    cy = (y0 + (y1 - y0) * k / n) * s
                    for dy in range(-int(r) - 1, int(r) + 2):
                        for dx in range(-int(r) - 1, int(r) + 2):
                            if dx * dx + dy * dy <= r * r:
                                self._plot(int(cx) + dx, int(cy) + dy, col)

    # ---- output
    def save(self, path):
        s = self.ss
        rows = bytearray()
        for y in range(self.h):
            rows.append(0)
            for x in range(self.w):
                r = g = b = 0
                for j in range(s):
                    for i in range(s):
                        p = self.px[(y * s + j) * self.W + (x * s + i)]
                        r += p[0]; g += p[1]; b += p[2]
                n = s * s
                rows += bytes((r // n, g // n, b // n))
        def chunk(tag, data):
            return (struct.pack('>I', len(data)) + tag + data
                    + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff))
        png = (b'\x89PNG\r\n\x1a\n'
               + chunk(b'IHDR', struct.pack('>IIBBBBB', self.w, self.h, 8, 2, 0, 0, 0))
               + chunk(b'IDAT', zlib.compress(bytes(rows), 6))
               + chunk(b'IEND', b''))
        open(path, 'wb').write(png)


def rgb(h):
    h = h.lstrip('#')
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))
