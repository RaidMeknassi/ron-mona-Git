"""Draws lesson icons in the site's style (blue tile, dark top bar, simple glyph).
Run from the project folder: python3 tools/make-icons.py
Add new icons to GLYPHS below; existing icon files are never overwritten."""
import math, os
from PIL import Image, ImageDraw, ImageFont

OUT = "assets/lesson-icons"
S = 4  # draw at 4x, then shrink to 96px
W, C, Y, G, P, O = (255, 255, 255), (103, 232, 249), (252, 211, 77), (74, 222, 128), (244, 114, 182), (251, 146, 60)
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FM = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"


def base():
    im = Image.open(os.path.join(OUT, "im4.5.png")).convert("RGBA")
    px = im.load()
    for y in range(26, 93):           # wipe the old glyph: copy the edge colour across each row
        edge = px[6, y]
        for x in range(7, 90):
            if px[x, y][3] > 200:
                px[x, y] = edge
    return im


def font(sz, mono=False): return ImageFont.truetype(FM if mono else FB, sz * S)


def text(d, xy, s, sz, col, mono=False):
    f = font(sz, mono); b = d.textbbox((0, 0), s, font=f)
    d.text((xy[0] * S - (b[2] - b[0]) / 2 - b[0], xy[1] * S - (b[3] - b[1]) / 2 - b[1]), s, font=f, fill=col)


def R(d, x0, y0, x1, y1, col, r=3, w=0, fill=True):
    box = [x0 * S, y0 * S, x1 * S, y1 * S]
    if fill: d.rounded_rectangle(box, r * S, fill=col)
    else: d.rounded_rectangle(box, r * S, outline=col, width=w * S)


def L(d, pts, col, w=3): d.line([(x * S, y * S) for x, y in pts], fill=col, width=w * S, joint="curve")


def dot(d, x, y, r, col): d.ellipse([(x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S], fill=col)


def arc(d, x, y, r, a0, a1, col, w=3): d.arc([(x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S], a0, a1, fill=col, width=w * S)


def arrow(d, x0, y0, x1, y1, col, w=3):
    L(d, [(x0, y0), (x1, y1)], col, w); a = math.atan2(y1 - y0, x1 - x0)
    for s in (0.5, -0.5):
        L(d, [(x1, y1), (x1 - 7 * math.cos(a + s), y1 - 7 * math.sin(a + s))], col, w)


def cloud(d, x, y, col):
    for cx, cy, r in ((x - 10, y + 2, 9), (x, y - 5, 12), (x + 11, y + 2, 9)): dot(d, cx, cy, r, col)
    R(d, x - 19, y + 1, x + 20, y + 11, col, 5)


# ---------- glyphs (centre of the body is about x=48, y=60) ----------
def cables(d):
    R(d, 30, 42, 52, 62, W, 3); [R(d, 33 + i * 4.5, 44, 35.5 + i * 4.5, 52, Y, 1) for i in range(4)]
    R(d, 37, 62, 45, 70, W, 1); L(d, [(41, 70), (41, 78), (64, 78), (64, 50)], C, 4)
    dot(d, 64, 46, 5, O)
def wifi(d):
    for r, col in ((26, C), (17, C), (8, C)): arc(d, 48, 76, r, 215, 325, col, 4)
    dot(d, 48, 75, 4, W)
def homeoffice(d):
    L(d, [(22, 58), (35, 46), (48, 58)], W, 3); R(d, 26, 57, 44, 76, W, 1); R(d, 32, 64, 38, 76, (44, 83, 197), 1)
    R(d, 54, 42, 74, 76, C, 2); [R(d, 57 + c * 9, 46 + r * 8, 62 + c * 9, 51 + r * 8, (44, 83, 197), 1) for r in range(4) for c in range(2)]
def terminal(d):
    R(d, 22, 40, 74, 78, (20, 24, 40), 4); text(d, (40, 59), ">_", 18, G, True)
def troubleshoot(d):
    arc(d, 42, 56, 14, 0, 360, W, 4); L(d, [(52, 66), (66, 80)], W, 6); text(d, (42, 56), "?", 15, Y)
def tcpip(d):
    R(d, 22, 42, 74, 78, O, 4); R(d, 27, 47, 69, 73, Y, 3); R(d, 32, 52, 64, 68, G, 2); R(d, 37, 56, 59, 64, W, 1)
def appliances(d):
    for i, col in enumerate((C, Y, G)):
        R(d, 24, 42 + i * 12, 72, 51 + i * 12, W, 2); dot(d, 30, 46.5 + i * 12, 2.2, col); dot(d, 36, 46.5 + i * 12, 2.2, col)
        [R(d, 46 + k * 6, 45 + i * 12, 49 + k * 6, 48 + i * 12, (44, 83, 197), 0.5) for k in range(4)]
def switching(d):
    R(d, 20, 42, 76, 56, W, 3); [R(d, 25 + k * 9, 47, 31 + k * 9, 52, (44, 83, 197), 1) for k in range(6)]
    for i in range(3): R(d, 26, 62 + i * 6, 70, 65 + i * 6, C if i == 0 else (150, 200, 255), 1)
def pubpriv(d):
    R(d, 18, 48, 45, 72, G, 4); text(d, (31.5, 60), "PUB", 8, (20, 40, 30))
    R(d, 51, 48, 78, 72, Y, 4); text(d, (64.5, 60), "PRIV", 8, (60, 40, 0)); text(d, (48, 42), "IP", 9, W)
def cidr(d): text(d, (48, 60), "/24", 22, W); L(d, [(26, 74), (70, 74)], Y, 3)
def ipv6(d): R(d, 24, 44, 72, 76, C, 8); text(d, (48, 60), "v6", 21, (20, 40, 90))
def fiber(d):
    for k, col in enumerate((O, Y, G, C)):
        pts = [(18 + t, 50 + k * 7 + 4 * math.sin(t / 7 + k)) for t in range(0, 61, 3)]; L(d, pts, col, 3)
    dot(d, 78, 60, 4, W)
def spineleaf(d):
    tops, bots = [(36, 45), (60, 45)], [(24, 74), (40, 74), (56, 74), (72, 74)]
    for a in tops:
        for b in bots: L(d, [a, b], (150, 200, 255), 2)
    [dot(d, x, y, 6, Y) for x, y in tops]; [dot(d, x, y, 5, C) for x, y in bots]
def antenna(d):
    L(d, [(48, 52), (48, 78)], W, 4); L(d, [(38, 78), (58, 78)], W, 4); dot(d, 48, 50, 4, Y)
    for r in (10, 18): arc(d, 48, 50, r, 200, 340, C, 3); arc(d, 48, 50, r, 20, 160, C, 3)
def rackpower(d):
    R(d, 22, 40, 50, 79, W, 3); [R(d, 26, 45 + i * 8, 46, 50 + i * 8, (44, 83, 197), 1) for i in range(4)]
    d.polygon([(66 * S, 40 * S), (56 * S, 61 * S), (64 * S, 61 * S), (60 * S, 80 * S), (74 * S, 55 * S), (65 * S, 55 * S), (70 * S, 40 * S)], fill=Y)
def docs(d):
    R(d, 28, 40, 66, 80, W, 3); [R(d, 33, 47 + i * 7, 61 - (i % 2) * 8, 50 + i * 7, (44, 83, 197), 1) for i in range(4)]
    dot(d, 64, 74, 7, G); L(d, [(60, 74), (63, 77), (68, 71)], W, 2)
def tools(d):
    L(d, [(28, 76), (52, 52)], W, 6); arc(d, 57, 47, 9, 120, 420, W, 5)
    L(d, [(70, 78), (52, 60)], Y, 5); R(d, 64, 72, 76, 80, O, 2)
def vlsm(d):
    R(d, 20, 44, 76, 54, C, 2); R(d, 20, 58, 48, 66, Y, 2); R(d, 52, 58, 66, 66, G, 2); R(d, 70, 58, 76, 66, O, 1)
    R(d, 20, 70, 34, 77, G, 1); R(d, 38, 70, 44, 77, P, 1)
def routesel(d):
    L(d, [(22, 70), (44, 70)], W, 4); arrow(d, 44, 70, 72, 46, G, 4); L(d, [(44, 70), (70, 76)], (150, 160, 190), 3); dot(d, 44, 70, 5, Y)
def v4to6(d): text(d, (30, 60), "4", 22, W); arrow(d, 40, 60, 56, 60, Y, 4); text(d, (66, 60), "6", 22, C)
def relay(d):
    R(d, 18, 52, 32, 68, W, 3); R(d, 41, 52, 55, 68, Y, 3); R(d, 64, 52, 78, 68, C, 3)
    arrow(d, 32, 60, 40, 60, W, 2); arrow(d, 55, 60, 63, 60, W, 2); text(d, (48, 44), "DHCP", 7, W)
def dnssec(d):
    d.polygon([(48 * S, 40 * S), (70 * S, 47 * S), (68 * S, 64 * S), (48 * S, 80 * S), (28 * S, 64 * S), (26 * S, 47 * S)], fill=G)
    text(d, (48, 59), "DNS", 10, (10, 50, 30))
def sdn(d):
    cloud(d, 48, 50, W); text(d, (48, 53), "SDN", 8, (44, 83, 197))
    for x in (28, 48, 68): L(d, [(48, 64), (x, 76)], C, 2); dot(d, x, 77, 4, C)
def zerotrust(d):
    d.polygon([(48 * S, 40 * S), (70 * S, 47 * S), (68 * S, 64 * S), (48 * S, 80 * S), (28 * S, 64 * S), (26 * S, 47 * S)], fill=W)
    R(d, 40, 58, 56, 70, (44, 83, 197), 2); arc(d, 48, 57, 6, 180, 360, (44, 83, 197), 3)
def avail(d): text(d, (48, 56), "99.9", 15, W); text(d, (48, 72), "%", 11, G)
def cisco(d): R(d, 20, 42, 76, 78, (20, 24, 40), 4); text(d, (48, 53), "R1#", 12, G, True); L(d, [(28, 68), (60, 68)], C, 3)
def cloudnet(d):
    cloud(d, 48, 50, C)
    for x in (30, 48, 66): L(d, [(48, 62), (x, 74)], W, 2); R(d, x - 5, 72, x + 5, 80, W, 2)

GLYPHS = {
    "n3.7": cables, "n3.8": wifi, "n3.9": homeoffice, "n3.10": terminal, "n3.11": troubleshoot,
    "im4.30": tcpip, "im4.31": appliances, "im4.32": switching, "im4.33": pubpriv, "im4.34": cidr, "im4.35": ipv6,
    "im4.36": fiber, "im4.37": spineleaf, "im4.38": antenna, "im4.39": rackpower, "im4.40": docs, "im4.41": tools,
    "av.im4.1": vlsm, "av.im4.2": routesel, "av.im4.3": v4to6, "av.im4.4": relay, "av.im4.5": dnssec, "av.im4.6": sdn,
    "av.im4.7": zerotrust, "av.im4.8": avail, "av.im4.9": cisco, "av.im11.9": cloudnet,
}

if __name__ == "__main__":
    tile = base(); made = []
    for key, fn in GLYPHS.items():
        path = os.path.join(OUT, key + ".png")
        if os.path.exists(path): continue
        layer = Image.new("RGBA", (96 * S, 96 * S), (0, 0, 0, 0)); fn(ImageDraw.Draw(layer))
        im = tile.copy(); im.alpha_composite(layer.resize((96, 96), Image.LANCZOS)); im.save(path); made.append(key)
    print("made", len(made), made)
