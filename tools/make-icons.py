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
    "n3.10": terminal, "n3.11": troubleshoot,
    "im4.30": tcpip, "im4.31": appliances, "im4.32": switching, "im4.33": pubpriv, "im4.34": cidr, "im4.35": ipv6,
    "im4.36": fiber, "im4.37": spineleaf, "im4.38": antenna, "im4.39": rackpower, "im4.40": docs, "im4.41": tools,
    "av.im4.1": vlsm, "av.im4.2": routesel, "av.im4.3": v4to6, "av.im4.4": relay, "av.im4.5": dnssec, "av.im4.6": sdn,
    "av.im4.7": zerotrust, "av.im4.8": avail, "av.im4.9": cisco, "av.im11.9": cloudnet,
}

# ---------- Advanced Networking (existing lessons) ----------
def dnsttl(d): R(d, 22, 44, 74, 76, W, 6); text(d, (48, 54), "TTL", 11, (44, 83, 197)); text(d, (48, 68), "300s", 9, O)
def dnsrec(d):
    for i, (t, col) in enumerate((("A", C), ("MX", Y), ("CNAME", G))): R(d, 22, 42 + i * 12, 74, 51 + i * 12, col, 2); text(d, (48, 46.5 + i * 12), t, 7, (20, 30, 60))
def ethsw(d):
    R(d, 20, 50, 76, 64, W, 3); [R(d, 25 + k * 9, 55, 31 + k * 9, 60, (44, 83, 197), 1) for k in range(6)]
    arrow(d, 28, 74, 46, 74, G, 3); arrow(d, 68, 44, 50, 44, C, 3)
def vlancfg(d):
    for i, col in enumerate((C, Y, G)): R(d, 22, 43 + i * 12, 74, 52 + i * 12, col, 2); text(d, (35, 47.5 + i * 12), "V" + str(10 * (i + 1)), 7, (20, 30, 60))
def trunk(d):
    R(d, 18, 52, 34, 68, W, 3); R(d, 62, 52, 78, 68, W, 3)
    for k, col in enumerate((C, Y, G)): L(d, [(34, 55 + k * 5), (62, 55 + k * 5)], col, 3)
    text(d, (48, 44), "802.1Q", 7, W)
def stp(d):
    pts = [(48, 44), (28, 74), (68, 74)]; L(d, [pts[0], pts[1]], G, 3); L(d, [pts[0], pts[2]], G, 3)
    L(d, [pts[1], (40, 74)], P, 3); L(d, [(56, 74), pts[2]], P, 3); text(d, (48, 74), "X", 9, P); [dot(d, x, y, 6, W) for x, y in pts]
def lacp(d):
    R(d, 18, 50, 32, 70, W, 3); R(d, 64, 50, 78, 70, W, 3)
    for k in range(4): L(d, [(32, 54 + k * 4), (64, 54 + k * 4)], Y, 2)
    arc(d, 48, 60, 12, 0, 360, C, 2)
def vlantrouble(d): vlancfg(d); text(d, (64, 60), "?", 18, P)
def staticroute(d):
    dot(d, 26, 60, 7, W); dot(d, 70, 60, 7, W); arrow(d, 33, 60, 62, 60, Y, 4); text(d, (48, 46), "0.0.0.0/0", 7, C)
def dynroute(d):
    pts = [(28, 46), (68, 46), (28, 74), (68, 74), (48, 60)]
    for a in pts[:4]: L(d, [a, pts[4]], C, 2)
    L(d, [pts[0], pts[1]], C, 2); L(d, [pts[2], pts[3]], C, 2); [dot(d, x, y, 6, W) for x, y in pts]; dot(d, 48, 60, 6, Y)
def ospf(d): R(d, 20, 46, 76, 74, G, 6); text(d, (48, 60), "OSPF", 13, (10, 50, 30))
def eigrp(d): R(d, 20, 46, 76, 74, C, 6); text(d, (48, 60), "EIGRP", 11, (20, 40, 90))
def bgp(d):
    arc(d, 48, 60, 18, 0, 360, W, 3); L(d, [(30, 60), (66, 60)], W, 2); arc(d, 48, 60, 9, 270, 450, W, 2); arc(d, 48, 60, 9, 90, 270, W, 2)
    R(d, 54, 66, 78, 78, Y, 3); text(d, (66, 72), "BGP", 7, (60, 40, 0))
def redistrib(d):
    R(d, 18, 46, 40, 74, G, 4); text(d, (29, 60), "A", 12, (10, 50, 30)); R(d, 56, 46, 78, 74, C, 4); text(d, (67, 60), "B", 12, (20, 40, 90))
    arrow(d, 40, 54, 55, 54, W, 2); arrow(d, 56, 66, 41, 66, W, 2)
def v6route(d): dot(d, 26, 66, 7, W); dot(d, 70, 66, 7, W); arrow(d, 33, 66, 62, 66, C, 4); text(d, (48, 48), "IPv6", 12, C)
def netsec(d):
    d.polygon([(48 * S, 40 * S), (70 * S, 47 * S), (68 * S, 64 * S), (48 * S, 80 * S), (28 * S, 64 * S), (26 * S, 47 * S)], fill=C)
    for x in (40, 48, 56): dot(d, x, 60, 3, (20, 40, 90))
def firewall(d):
    for r in range(4):
        for c in range(3): R(d, 22 + c * 18 + (9 if r % 2 else 0) - (9 if r % 2 and c == 2 else 0), 42 + r * 9, 38 + c * 18 + (9 if r % 2 else 0) - (9 if r % 2 and c == 2 else 0), 49 + r * 9, O, 1)
def acl(d):
    for i, (ok, col) in enumerate(((True, G), (False, P), (True, G))):
        R(d, 22, 43 + i * 12, 74, 52 + i * 12, W, 2); text(d, (30, 47.5 + i * 12), "✓" if ok else "✗", 8, col)
        R(d, 38, 46 + i * 12, 68, 49 + i * 12, (150, 170, 210), 1)
def vpn(d):
    dot(d, 24, 62, 7, W); dot(d, 72, 62, 7, W); R(d, 31, 56, 65, 68, G, 6)
    R(d, 42, 54, 54, 66, Y, 2); arc(d, 48, 53, 5, 180, 360, Y, 3)
def segment(d):
    R(d, 18, 44, 44, 76, C, 4, 3, False); R(d, 52, 44, 78, 76, Y, 4, 3, False)
    [dot(d, 26 + (k % 2) * 10, 54 + (k // 2) * 12, 3, C) for k in range(4)]; [dot(d, 60 + (k % 2) * 10, 54 + (k // 2) * 12, 3, Y) for k in range(4)]
def securemgmt(d):
    R(d, 20, 42, 76, 78, (20, 24, 40), 4); text(d, (40, 54), "ssh", 10, G, True); R(d, 52, 62, 68, 74, Y, 2); arc(d, 60, 62, 5, 180, 360, Y, 3)
def diag(d):
    R(d, 20, 42, 76, 78, (20, 24, 40), 4); text(d, (48, 54), "ping", 10, G, True); text(d, (48, 68), "tracert", 8, C, True)
def wireshark(d):
    for k, col in enumerate((C, W, Y, W, G)): R(d, 20, 42 + k * 7, 76, 47 + k * 7, col, 1)
    arc(d, 64, 66, 9, 0, 360, (44, 83, 197), 4); arc(d, 64, 66, 9, 0, 360, W, 2); L(d, [(70, 72), (78, 80)], W, 4)
def snmp(d):
    R(d, 20, 42, 76, 78, W, 4)
    for k, (h, col) in enumerate(((14, G), (24, C), (10, Y), (20, O))): R(d, 27 + k * 12, 72 - h, 35 + k * 12, 72, col, 1)
def perf(d):
    arc(d, 48, 68, 24, 180, 360, W, 5); L(d, [(48, 68), (62, 52)], Y, 4); dot(d, 48, 68, 4, Y)
def hsrp(d):
    dot(d, 32, 48, 8, G); dot(d, 64, 48, 8, (150, 170, 210)); text(d, (32, 48), "A", 8, (10, 50, 30)); text(d, (64, 48), "S", 8, (40, 50, 80))
    L(d, [(32, 56), (48, 70)], W, 3); L(d, [(64, 56), (48, 70)], W, 2); dot(d, 48, 74, 6, C)
def redundant(d):
    dot(d, 26, 60, 7, W); dot(d, 70, 60, 7, W)
    arc(d, 48, 72, 26, 205, 335, G, 3); arc(d, 48, 48, 26, 25, 155, C, 3)
def failover(d):
    arc(d, 48, 60, 16, 30, 330, G, 5); L(d, [(62, 50), (66, 42)], G, 4); L(d, [(62, 50), (70, 54)], G, 4); dot(d, 48, 60, 5, W)

GLYPHS.update({
    "av.im4.ttl": dnsttl, "av.im4.rec": dnsrec, "nw.sw.1": ethsw, "nw.sw.2": vlancfg, "nw.sw.3": trunk, "nw.sw.4": stp, "nw.sw.5": lacp, "nw.sw.6": vlantrouble,
    "nw.rt.2": staticroute, "nw.rt.3": dynroute, "nw.rt.4": ospf, "nw.rt.7": eigrp, "nw.rt.5": bgp, "nw.rt.8": redistrib, "nw.rt.6": v6route,
    "nw.ns.5": netsec, "nw.ns.1": firewall, "nw.ns.2": acl, "nw.ns.3": vpn, "nw.ns.4": segment, "nw.ns.6": securemgmt,
    "nw.tr.2": diag, "nw.tr.3": wireshark, "nw.tr.4": snmp, "nw.tr.5": perf, "nw.ha.1": hsrp, "nw.ha.2": redundant, "nw.ha.3": failover,
})

# ---- AI path glyphs ----
def _brain(d, cx=48, cy=60, col=W):
    dot(d, cx - 9, cy, 10, col); dot(d, cx + 9, cy, 10, col); L(d, [(cx, cy - 8), (cx, cy + 8)], (60, 90, 160), 2)
def aiwhat(d): _brain(d); text(d, (48, 60), "AI", 9, (20, 40, 90))
def llm(d):
    R(d, 18, 46, 78, 74, W, 5); text(d, (48, 60), "LLM", 12, (20, 40, 90))
def prompt(d):
    R(d, 16, 46, 80, 74, W, 5); text(d, (36, 60), ">_", 11, (20, 40, 90), True); L(d, [(54, 60), (70, 60)], Y, 3)
def halluc(d):
    _brain(d, 48, 62, W); text(d, (48, 62), "?", 14, P)
def safe(d):
    R(d, 28, 52, 68, 76, W, 5); arc(d, 48, 52, 12, 180, 360, W, 4); dot(d, 48, 64, 4, (20, 40, 90))
def support(d):
    dot(d, 48, 56, 10, W); R(d, 30, 68, 66, 78, W, 5); text(d, (48, 56), "?", 10, (20, 40, 90)); dot(d, 72, 48, 5, Y)
def scriptai(d):
    R(d, 16, 46, 80, 76, W, 4); text(d, (40, 61), "</>", 10, (20, 40, 90), True); dot(d, 68, 61, 5, Y)
def copilot(d):
    for k, col in enumerate((C, G, Y, P)):
        R(d, 24 + (k % 2) * 25, 46 + (k // 2) * 17, 45 + (k % 2) * 25, 61 + (k // 2) * 17, col, 3)
def workflow(d):
    for x in (24, 48, 72): dot(d, x, 60, 7, W)
    arrow(d, 31, 60, 41, 60, Y, 3); arrow(d, 55, 60, 65, 60, Y, 3)
def review(d):
    R(d, 22, 46, 70, 76, W, 4); L(d, [(30, 58), (56, 58)], (20, 40, 90), 2); L(d, [(30, 66), (48, 66)], (20, 40, 90), 2); L(d, [(60, 68), (66, 74), (78, 58)], G, 4)
def triage(d):
    for k, y in enumerate((50, 60, 70)): R(d, 20, y - 4, 60, y + 4, W, 3); dot(d, 70, y, 4, (P, Y, G)[k])
def seccopilot(d):
    R(d, 28, 46, 68, 76, W, 8); L(d, [(38, 60), (46, 68), (60, 52)], G, 4)
def kql(d):
    R(d, 16, 46, 80, 76, W, 4); text(d, (48, 61), "KQL", 12, (20, 40, 90))
def aithreat(d):
    _brain(d, 48, 62, P); L(d, [(30, 76), (66, 46)], W, 3); dot(d, 66, 46, 4, Y)
def secai(d):
    safe(d); text(d, (48, 66), "", 6, W)
def cloudai(d):
    dot(d, 36, 62, 11, W); dot(d, 54, 58, 14, W); dot(d, 68, 64, 9, W); R(d, 30, 62, 72, 74, W, 4); text(d, (52, 62), "AI", 10, (20, 40, 90))
def cloudaws(d): cloudai(d); L(d, [(34, 80), (70, 80)], Y, 3)
def cloudgcp(d): cloudai(d); dot(d, 34, 80, 3, G); dot(d, 48, 80, 3, Y); dot(d, 62, 80, 3, P)
def visionai(d):
    arc(d, 48, 60, 20, 0, 360, W, 3); dot(d, 48, 60, 9, C); dot(d, 48, 60, 4, (20, 40, 90))
def costai(d):
    dot(d, 48, 60, 18, Y); text(d, (48, 60), "$", 16, (90, 60, 0))
def apicall(d):
    R(d, 16, 48, 44, 72, W, 4); text(d, (30, 60), "py", 10, (20, 40, 90), True); arrow(d, 46, 60, 62, 60, Y, 3); dot(d, 72, 60, 8, C)
def rag(d):
    R(d, 18, 46, 40, 74, W, 3); L(d, [(23, 54), (35, 54)], (20, 40, 90), 2); L(d, [(23, 61), (35, 61)], (20, 40, 90), 2); arrow(d, 42, 60, 56, 60, Y, 3); dot(d, 68, 60, 9, C)
def embed(d):
    for x, y in ((28, 52), (44, 70), (60, 48), (70, 66), (52, 58)): dot(d, x, y, 5, W)
    L(d, [(28, 52), (52, 58), (60, 48)], C, 2)
def agent(d):
    R(d, 28, 48, 68, 72, W, 7); dot(d, 40, 60, 4, (20, 40, 90)); dot(d, 56, 60, 4, (20, 40, 90)); L(d, [(48, 48), (48, 42)], Y, 3); dot(d, 48, 40, 3, Y)
def evalai(d):
    for k, h in enumerate((10, 18, 26)): R(d, 24 + k * 16, 76 - h, 36 + k * 16, 76, (C, G, Y)[k], 2)
    L(d, [(22, 46), (34, 40), (58, 44)], W, 2)
def responsible(d):
    L(d, [(48, 44), (48, 76)], W, 3); L(d, [(26, 52), (70, 52)], W, 3); R(d, 20, 56, 36, 62, Y, 2); R(d, 60, 56, 76, 62, Y, 2)
def gdpr(d):
    safe(d); text(d, (48, 66), "EU", 6, (20, 40, 90))
def euact(d):
    arc(d, 48, 60, 18, 0, 360, W, 3)
    for k in range(8):
        a = k * math.pi / 4; dot(d, 48 + 18 * math.cos(a), 60 + 18 * math.sin(a), 3, Y)
def policy(d):
    R(d, 26, 44, 70, 78, W, 4); L(d, [(34, 54), (62, 54)], (20, 40, 90), 2); L(d, [(34, 62), (62, 62)], (20, 40, 90), 2); L(d, [(46, 70), (50, 74), (60, 66)], G, 3)

def ailab(d):
    R(d, 30, 44, 66, 56, W, 3); L(d, [(38, 56), (38, 72), (58, 72), (58, 56)], W, 3); dot(d, 48, 66, 4, Y); text(d, (48, 50), "AI", 8, (20, 40, 90))
GLYPHS.update({
    "im12.lab": ailab,
    "ai.f.1": aiwhat, "ai.f.2": llm, "ai.f.3": prompt, "ai.f.4": halluc, "ai.f.5": safe,
    "ai.it.1": support, "ai.it.2": scriptai, "ai.it.3": copilot, "ai.it.4": workflow, "ai.it.5": review,
    "ai.sec.1": triage, "ai.sec.2": seccopilot, "ai.sec.3": kql, "ai.sec.4": aithreat, "ai.sec.5": secai,
    "ai.cl.1": cloudai, "ai.cl.2": cloudaws, "ai.cl.3": cloudgcp, "ai.cl.4": visionai, "ai.cl.5": costai,
    "ai.b.1": apicall, "ai.b.2": rag, "ai.b.3": embed, "ai.b.4": agent, "ai.b.5": evalai,
    "ai.g.1": responsible, "ai.g.2": gdpr, "ai.g.3": euact, "ai.g.4": policy,
})

# ---- Bash language: a small terminal window with a label ----
def _cmdterm(label, size=10, col=None):   # CMD: dark console window
    def g(d):
        R(d, 14, 42, 82, 80, (22, 24, 30), 5); R(d, 14, 42, 82, 50, (200, 205, 215), 5)
        text(d, (48, 65), label, size, col or (230, 230, 240), True)
    return g
def _term(label, size=10, col=None):
    def g(d):
        R(d, 14, 42, 82, 80, W, 5); R(d, 14, 42, 82, 50, (60, 90, 160), 5)
        for k, cc in enumerate((P, Y, G)): dot(d, 21 + k * 7, 46, 2, cc)
        text(d, (48, 65), label, size, col or (20, 40, 90), True)
    return g
GLYPHS.update({"lang.cmd.1.1": _cmdterm(">_", 13, (230, 230, 240)), "lang.cmd.1.2": _cmdterm("cd dir", 9, (230, 230, 240)), "lang.cmd.1.3": _cmdterm("md del", 9, (230, 230, 240)), "lang.cmd.1.4": _cmdterm("%PATH%", 9, (230, 230, 240)), "lang.cmd.1.5": _cmdterm("ping", 11, (230, 230, 240)), "lang.cmd.1.6": _cmdterm("sysinfo", 9, (230, 230, 240)), "lang.cmd.1.7": _cmdterm(".bat", 11, (230, 230, 240)), "lang.cmd.2.1": _cmdterm("echo", 11, (230, 230, 240)), "lang.cmd.2.2": _cmdterm("%1", 13, (230, 230, 240)), "lang.cmd.2.3": _cmdterm("IF FOR", 9, (230, 230, 240)), "lang.cmd.2.4": _cmdterm("findstr", 9, (230, 230, 240)), "lang.cmd.2.5": _cmdterm("&& ||", 11, (230, 230, 240)), "lang.cmd.2.6": _cmdterm("net", 13, (230, 230, 240)), "lang.cmd.3.1": _cmdterm("auto", 11, (230, 230, 240)), "lang.cmd.3.2": _cmdterm("log", 13, (230, 230, 240)), "lang.cmd.3.3": _cmdterm("schtasks", 9, (230, 230, 240)), "lang.cmd.3.4": _cmdterm("PS?", 13, (230, 230, 240)), "lang.cmd.3.5": _cmdterm("fix", 13, (230, 230, 240))})
GLYPHS.update({"im2.9": _cmdterm("net", 13)})
GLYPHS.update({
    "lang.bash.1.1": _term("$_", 13), "lang.bash.1.2": _term("cd ls", 10), "lang.bash.1.3": _term("nano", 10), "lang.bash.1.4": _term("a | b", 10),
    "lang.bash.1.5": _term("rwx", 11), "lang.bash.1.6": _term(".sh", 12), "lang.bash.1.7": _term("auto", 10),
    "lang.bash.2.1": _term("$1", 13), "lang.bash.2.2": _term("if/for", 9), "lang.bash.2.3": _term("fn()", 11), "lang.bash.2.4": _term("grep", 10), "lang.bash.2.5": _term("cron", 10),
    "lang.bash.3.1": _term("set -e", 9), "lang.bash.3.2": _term("ps top", 9), "lang.bash.3.3": _term("awk", 11), "lang.bash.3.4": _term("ssh", 11),
    "lang.bash.3.5": _term("backup", 9), "lang.bash.3.6": _term("curl", 10), "lang.bash.3.7": _term("safe", 10, (30, 120, 60)),
})
GLYPHS.update({
    "lang.powershell.1.1": _term("PS>", 13), "im2.11": _term("Get-", 11), "lang.powershell.1.3": _term("help", 11), "lang.powershell.1.4": _term("a | b", 10),
    "lang.powershell.1.7": _term("where", 10), "lang.powershell.1.5": _term("$x", 13), "im2.12": _term(".ps1", 12),
    "lang.powershell.2.6": _term("@{ }", 11), "lang.powershell.2.1": _term("if/for", 9), "lang.powershell.2.2": _term("fn()", 11), "lang.powershell.2.3": _term("files", 10),
    "lang.powershell.2.4": _term("svc", 11), "lang.powershell.2.5": _term("try", 11), "lang.powershell.2.7": _term("debug", 10),
    "lang.powershell.3.1": _term(".psm1", 10), "lang.powershell.3.2": _term("remote", 9), "lang.powershell.3.3": _term("AD", 13), "lang.powershell.3.4": _term("task", 10),
    "lang.powershell.3.5": _term("sign", 10, (30, 120, 60)),
})
GLYPHS.update({"im2.16": _term("Get-", 11), "im2.17": _term(".ps1", 12)})
GLYPHS.update({"wireshark.0.1": _term("what", 10), "wireshark.0.2": _term("setup", 9), "wireshark.0.3": _term("capture", 9), "wireshark.0.4": _term("window", 9), "wireshark.0.5": _term("pcap", 10), "wireshark.1.1": _term("filter", 9), "wireshark.1.2": _term("ip ==", 9), "wireshark.1.3": _term("stream", 9), "wireshark.1.4": _term("colour", 9), "wireshark.1.5": _term("dns", 13), "wireshark.1.6": _term("http", 10), "wireshark.2.w1": _term("SPAN", 10), "wireshark.2.1": _term("SYN", 13), "wireshark.2.2": _term("slow", 10), "wireshark.2.3": _term("expert", 9), "wireshark.2.4": _term("threat", 9), "wireshark.2.5": _term("TLS", 13), "wireshark.2.6": _term("flow", 10), "wireshark.2.x1": _term("WCA", 13), "wireshark.2.x2": _term("check", 9), "wireshark.2.x3": _term("10Q", 13), "wireshark.2.x4": _term("20Q", 13), "wireshark.2.x5": _term("book", 10)})
GLYPHS.update({"sysinternals.0.1": _term("what", 10), "sysinternals.0.2": _term("get", 10), "sysinternals.0.3": _term("procexp", 9), "sysinternals.0.4": _term("slow", 10), "sysinternals.0.5": _term("autoruns", 9), "sysinternals.0.6": _term("TCP", 11), "sysinternals.0.7": _term("BgInfo", 9), "sysinternals.1.1": _term("procmon", 9), "sysinternals.1.2": _term("filter", 9), "sysinternals.1.3": _term("handle", 9), "sysinternals.1.4": _term("PsExec", 9), "sysinternals.1.5": _term("RAMMap", 9), "sysinternals.1.6": _term("VMMap", 10), "sysinternals.1.7": _term("dump", 10), "sysinternals.1.8": _term("Du", 13), "sysinternals.1.9": _term("VHD", 11), "sysinternals.2.1": _term("Sysmon", 9), "sysinternals.2.2": _term("sig", 11), "sysinternals.2.3": _term("access", 9), "sysinternals.2.4": _term("hunt", 10), "sysinternals.2.5": _term("flow", 10)})
GLYPHS.update({"lang.sql.1.1": _term("what", 10), "lang.sql.1.2": _term("SELECT", 8), "lang.sql.1.3": _term("WHERE", 9), "lang.sql.1.4": _term("ORDER", 8), "lang.sql.1.5": _term("NULL", 10), "lang.sql.1.6": _term("INSERT", 8), "lang.sql.2.1": _term("CREATE", 8), "lang.sql.2.2": _term("1NF", 11), "lang.sql.2.3": _term("JOIN", 10), "lang.sql.2.4": _term("GROUP", 9), "lang.sql.2.5": _term("CASE", 10), "lang.sql.2.6": _term("IN ()", 9), "lang.sql.2.7": _term("index", 9), "lang.sql.3.1": _term("WITH", 11), "lang.sql.3.2": _term("OVER", 10), "lang.sql.3.3": _term("VIEW", 10), "lang.sql.3.4": _term("CALL", 10), "lang.sql.3.5": _term("COMMIT", 8), "lang.sql.3.6": _term("GRANT", 9), "lang.sql.3.7": _term("EXPLAIN", 7), "lang.sql.3.8": _term("project", 8)})
GLYPHS.update({"ss.1": _term("talk", 11), "ss.2": _term("listen", 9), "ss.3": _term("calm", 11), "ss.4": _term("email", 10), "ss.5": _term("time", 11), "ss.6": _term("team", 11), "ss.7": _term("habit", 10)})
GLYPHS.update({"ap.1.1": _term("parts", 10), "ap.1.2": _term("battery", 9), "ap.1.3": _term("screen", 9), "ap.1.4": _term("NFC", 11), "ap.1.5": _term("repair", 9), "ap.1.6": _term("USB-C", 10), "ap.1.7": _term("tether", 9), "ap.1.8": _term("dock", 11), "ap.1.9": _term("5G", 11), "ap.1.10": _term("setup", 10), "ap.1.11": _term("MDM", 11), "ap.1.12": _term("sync", 11), "ap.2.1": _term("TCP/UDP", 9), "ap.2.2": _term("ports", 10), "ap.2.3": _term("ports2", 9), "ap.2.4": _term("Wi-Fi", 10), "ap.2.5": _term("channel", 9), "ap.2.6": _term("RFID", 11), "ap.2.7": _term("servers", 9), "ap.2.8": _term("AAA", 11), "ap.2.9": _term("proxy", 10), "ap.2.10": _term("DNS", 11), "ap.2.11": _term("DHCP", 11), "ap.2.12": _term("VLAN", 11), "ap.2.13": _term("router", 9), "ap.2.14": _term("PoE", 11), "ap.2.15": _term("modem", 10), "ap.2.16": _term("ISP", 11), "ap.2.17": _term("LAN", 11), "ap.2.18": _term("IPv4", 11), "ap.2.19": _term("gateway", 9), "ap.2.20": _term("SOHO", 11), "ap.2.21": _term("crimper", 9), "ap.3.1": _term("cables", 9), "ap.3.2": _term("HDMI", 11), "ap.3.3": _term("board", 10), "ap.3.4": _term("PCIe", 11), "ap.3.5": _term("RAM", 11), "ap.3.6": _term("CPU", 11), "ap.3.7": _term("socket", 9), "ap.3.8": _term("UEFI", 11), "ap.3.9": _term("HDD", 11), "ap.3.10": _term("NVMe", 11), "ap.3.11": _term("RAID", 11), "ap.3.12": _term("flash", 10), "ap.3.13": _term("PSU", 11), "ap.3.14": _term("fans", 11), "ap.3.15": _term("build 1", 9), "ap.3.16": _term("build 2", 9), "ap.3.17": _term("POST", 11), "ap.3.18": _term("LCD", 11), "ap.3.19": _term("laser", 10), "ap.3.20": _term("inkjet", 9), "ap.3.21": _term("toner", 10), "ap.3.22": _term("print", 10), "ap.4.1": _term("VM", 11), "ap.4.2": _term("sandbox", 9), "ap.4.3": _term("SaaS", 11), "ap.4.4": _term("cloud", 10), "ap.5.1": _term("6 steps", 9), "ap.5.2": _term("beeps", 10), "ap.5.3": _term("heat", 11), "ap.5.4": _term("power", 10), "ap.5.5": _term("drive", 10), "ap.5.6": _term("video", 10), "ap.5.7": _term("quality", 9), "ap.5.8": _term("jams", 11), "ap.5.9": _term("mobile", 9), "ap.5.10": _term("wired", 10), "ap.5.11": _term("slow net", 8), "ap.5.12": _term("lab 1", 10), "ap.5.13": _term("lab 2", 10), "ap.5.14": _term("lab 3", 10), "ap.5.15": _term("lab 4", 10), "ap.5.16": _term("lab 5", 10), "ap.6.1": _term("OS", 11), "ap.6.2": _term("NTFS", 11), "ap.6.3": _term("boot", 11), "ap.6.4": _term("install", 9), "ap.6.5": _term("upgrade", 9), "ap.6.6": _term("editions", 8), "ap.6.7": _term("domain", 9), "ap.6.8": _term("taskmgr", 9), "ap.6.9": _term("MMC", 11), "ap.6.10": _term("events", 9), "ap.6.11": _term("utils", 10), "ap.6.12": _term("cmd", 11), "ap.6.13": _term("ipconfig", 8), "ap.6.14": _term("chkdsk", 9), "ap.6.15": _term("panel", 10), "ap.6.16": _term("settings", 8), "ap.6.17": _term("shares", 9), "ap.6.18": _term("net set", 9), "ap.6.19": _term("macOS", 10), "ap.6.20": _term("iCloud", 9), "ap.6.21": _term("Linux", 10), "ap.6.22": _term("chmod", 10), "ap.6.23": _term("ps", 11), "ap.6.24": _term("systemd", 9), "ap.6.25": _term("apps", 11), "ap.6.26": _term("SaaS", 11), "ap.7.1": _term("CIA", 11), "ap.7.2": _term("locks", 10), "ap.7.3": _term("phish", 10), "ap.7.4": _term("attack", 9), "ap.7.5": _term("malware", 9), "ap.7.6": _term("AV", 11), "ap.7.7": _term("MFA", 11), "ap.7.8": _term("UAC", 11), "ap.7.9": _term("AD", 11), "ap.7.10": _term("Defender", 8), "ap.7.11": _term("WPA3", 11), "ap.7.12": _term("router", 9), "ap.7.13": _term("harden", 9), "ap.7.14": _term("wipe", 11), "ap.7.15": _term("hash", 11), "ap.7.16": _term("shred", 10), "ap.7.17": _term("browser", 9), "ap.8.1": _term("remove", 9), "ap.8.2": _term("BSOD", 11), "ap.8.3": _term("slow", 11), "ap.8.4": _term("fix", 11), "ap.8.5": _term("apps", 11), "ap.8.6": _term("jailbrk", 9), "ap.8.7": _term("popups", 9), "ap.8.8": _term("share", 10), "ap.9.1": _term("ticket", 9), "ap.9.2": _term("assets", 9), "ap.9.3": _term("change", 9), "ap.9.4": _term("backup", 9), "ap.9.5": _term("ESD", 11), "ap.9.6": _term("UPS", 11), "ap.9.7": _term("privacy", 9), "ap.9.8": _term("people", 9), "ap.9.9": _term("script", 9), "ap.9.10": _term("remote", 9), "ap.9.11": _term("AI", 11)})
GLYPHS.update({"im7.9": _term("SELECT", 8)})
GLYPHS.update({"im9.7": _term("SIEM", 11), "im9.8": _term("IR", 13), "quickassist.0.1": _term("assist", 9), "av.im10.1": _term("VM 1", 10), "av.im10.2": _term("VM 2", 10), "av.im10.3": _term("VM 3", 10), "av.im10.4": _term("VM 4", 10), "av.im10.5": _term("VM 5", 10), "av.im10.6": _term("VM 6", 10), "av.im10.7": _term("VM 7", 10), "av.im11.1": _term("Cloud 1", 9), "av.im11.2": _term("Cloud 2", 9), "av.im11.3": _term("Cloud 3", 9), "av.im11.4": _term("Cloud 4", 9), "av.im11.5": _term("Cloud 5", 9), "av.im11.6": _term("Cloud 6", 9), "av.im11.7": _term("Cloud 7", 9), "av.im11.8": _term("Cloud 8", 9), "av.im2.1": _term("Win 1", 10), "av.im2.2": _term("Win 2", 10), "av.im2.3": _term("Win 3", 10), "av.im2.4": _term("Win 4", 10), "av.im2.5": _term("Win 5", 10), "av.im2.6": _term("Win 6", 10), "av.im2.7": _term("Win 7", 10), "av.im2.8": _term("Win 8", 10), "av.im5.1": _term("AD 1", 10), "av.im5.2": _term("AD 2", 10), "av.im5.3": _term("AD 3", 10), "av.im5.4": _term("AD 4", 10), "av.im5.5": _term("AD 5", 10), "av.im5.6": _term("AD 6", 10), "av.im5.7": _term("AD 7", 10), "av.im7.1": _term("DB 1", 10), "av.im7.2": _term("DB 2", 10), "av.im7.3": _term("DB 3", 10), "av.im7.4": _term("DB 4", 10), "av.im7.5": _term("DB 5", 10), "av.im7.6": _term("DB 6", 10), "av.im7.7": _term("DB 7", 10), "av.im8.1": _term("Web 1", 10), "av.im8.2": _term("Web 2", 10), "av.im8.3": _term("Web 3", 10), "av.im8.4": _term("Web 4", 10), "av.im8.5": _term("Web 5", 10), "av.im8.6": _term("Web 6", 10), "av.im8.7": _term("Web 7", 10)})
GLYPHS.update({"notepadpp.0.1": _term("N++", 12)})
GLYPHS.update({"bitwarden.0.1": _term("bw", 14), "onepassword.0.1": _term("1P", 14)})

GLYPHS.update({"lang.php.1.1": _term("PHP", 9), "lang.php.1.2": _term("XAMPP", 9), "lang.php.1.3": _term("echo", 9), "lang.php.1.4": _term("$var", 9), "lang.php.1.5": _term("str", 9), "lang.php.1.6": _term("if", 9), "lang.php.1.7": _term("[ ]", 9), "lang.php.1.8": _term("loop", 9), "lang.php.2.1": _term("fn()", 9), "lang.php.2.2": _term("manual", 9), "lang.php.2.3": _term("include", 9), "lang.php.2.4": _term("form", 9), "lang.php.2.5": _term("valid", 9), "lang.php.2.6": _term("session", 9), "lang.php.2.7": _term("files", 9), "lang.php.2.8": _term("debug", 9), "lang.php.3.1": _term("PDO", 9), "lang.php.3.2": _term("CRUD", 9), "lang.php.3.3": _term("safe", 9), "lang.php.3.4": _term("login", 9), "lang.php.3.5": _term("class", 9), "lang.php.3.6": _term("JSON", 9), "lang.php.3.7": _term("comp", 9), "lang.php.3.8": _term("app", 9)})

GLYPHS.update({"xampp.0.1": _term("XAMPP", 8), "phpmyadmin.0.1": _term("PMA", 11), "composer.0.1": _term("comp", 10)})

GLYPHS.update({"lang.javascript.1.1": _term("JS", 9), "lang.javascript.1.2": _term("setup", 9), "lang.javascript.1.3": _term("log", 9), "lang.javascript.1.4": _term("let", 9), "lang.javascript.1.5": _term("type", 9), "lang.javascript.1.6": _term("+ -", 9), "lang.javascript.1.7": _term("`${}`", 9), "lang.javascript.1.8": _term("if", 9), "lang.javascript.2.1": _term("loop", 9), "lang.javascript.2.2": _term("fn()", 9), "lang.javascript.2.3": _term("[ ]", 9), "lang.javascript.2.4": _term("{ }", 9), "lang.javascript.2.5": _term("DOM", 9), "lang.javascript.2.6": _term("click", 9), "lang.javascript.2.7": _term("map", 9), "lang.javascript.2.8": _term("debug", 9), "lang.javascript.3.1": _term("scope", 9), "lang.javascript.3.2": _term("=>", 9), "lang.javascript.3.3": _term("class", 9), "lang.javascript.3.4": _term("async", 9), "lang.javascript.3.5": _term("fetch", 9), "lang.javascript.3.6": _term("JSON", 9), "lang.javascript.3.7": _term("node", 9), "lang.javascript.3.8": _term("todo", 9)})

GLYPHS.update({"microsoft365.1.1": _term("Copilot", 9), "microsoft365.1.2": _term("license", 9), "microsoft365.1.3": _term("admin", 9), "microsoft365.1.4": _term("EAC", 9), "microsoft365.1.5": _term("SPO", 9), "microsoft365.1.6": _term("Teams", 9), "microsoft365.1.7": _term("0 trust", 9), "microsoft365.1.8": _term("XDR", 9), "microsoft365.1.9": _term("Entra", 9), "microsoft365.1.10": _term("CA", 9), "microsoft365.1.11": _term("score", 9), "microsoft365.1.12": _term("Purview", 9), "microsoft365.1.13": _term("label", 9), "microsoft365.1.14": _term("DLP", 9), "microsoft365.1.15": _term("data", 9), "microsoft365.1.16": _term("comply", 9), "microsoft365.1.17": _term("risk", 9), "microsoft365.1.18": _term("DSPM", 9), "microsoft365.1.19": _term("share", 9), "microsoft365.1.20": _term("agents", 9), "microsoft365.1.21": _term("billing", 9), "microsoft365.1.22": _term("assign", 9), "microsoft365.1.23": _term("usage", 9), "microsoft365.1.24": _term("agent", 9), "microsoft365.1.25": _term("govern", 9), "microsoft365.1.26": _term("exam", 9)})

GLYPHS.update({"microsoft365.1.x1": _term("Q&A", 10), "microsoft365.1.x2": _term("mock", 10)})

GLYPHS.update({"tp.1.1": _term("What", 9), "tp.1.2": _term("How", 9), "tp.1.3": _term("Unders", 9), "tp.1.4": _term("Number", 9), "tp.1.5": _term("Decima", 9), "tp.1.6": _term("Conver", 9), "tp.1.7": _term("Bits", 9), "tp.1.8": _term("Speed", 9), "tp.1.9": _term("The", 9), "tp.1.10": _term("Troubl", 9), "tp.1.q": _term("quiz", 9), "tp.2.1": _term("Types", 9), "tp.2.2": _term("Deskto", 9), "tp.2.3": _term("Server", 9), "tp.2.4": _term("IoT", 9), "tp.2.5": _term("Inside", 9), "tp.2.6": _term("CPUs", 9), "tp.2.7": _term("RAM", 9), "tp.2.8": _term("GPUs", 9), "tp.2.9": _term("BIOS", 9), "tp.2.10": _term("HDD", 9), "tp.2.11": _term("RAM", 9), "tp.2.12": _term("Local", 9), "tp.2.13": _term("Periph", 9), "tp.2.14": _term("Wired", 9), "tp.2.15": _term("Wirele", 9), "tp.2.16": _term("Virtua", 9), "tp.2.17": _term("Cloud", 9), "tp.2.18": _term("Comput", 9), "tp.2.19": _term("Router", 9), "tp.2.20": _term("WiFi", 9), "tp.2.q": _term("quiz", 9), "tp.3.1": _term("What", 9), "tp.3.2": _term("Window", 9), "tp.3.3": _term("Mobile", 9), "tp.3.4": _term("File", 9), "tp.3.5": _term("Files", 9), "tp.3.6": _term("Driver", 9), "tp.3.7": _term("GUI", 9), "tp.3.8": _term("Applic", 9), "tp.3.9": _term("Produc", 9), "tp.3.10": _term("Collab", 9), "tp.3.11": _term("Web", 9), "tp.3.12": _term("Browse", 9), "tp.3.13": _term("Introd", 9), "tp.3.14": _term("Genera", 9), "tp.3.15": _term("AI", 9), "tp.3.q": _term("quiz", 9), "tp.4.1": _term("Introd", 9), "tp.4.2": _term("Progra", 9), "tp.4.3": _term("Script", 9), "tp.4.4": _term("Data", 9), "tp.4.5": _term("Variab", 9), "tp.4.6": _term("Functi", 9), "tp.4.7": _term("Pseudo", 9), "tp.4.8": _term("Condit", 9), "tp.4.9": _term("Loops", 9), "tp.4.q": _term("quiz", 9), "tp.5.1": _term("What", 9), "tp.5.2": _term("Collec", 9), "tp.5.3": _term("Databa", 9), "tp.5.4": _term("Relati", 9), "tp.5.5": _term("SQL", 9), "tp.5.6": _term("NonRel", 9), "tp.5.7": _term("Data", 9), "tp.5.8": _term("Report", 9), "tp.5.9": _term("Databa", 9), "tp.5.q": _term("quiz", 9), "tp.6.1": _term("Introd", 9), "tp.6.2": _term("Threat", 9), "tp.6.3": _term("Authen", 9), "tp.6.4": _term("Securi", 9), "tp.6.5": _term("Update", 9), "tp.6.6": _term("Passwo", 9), "tp.6.7": _term("Multif", 9), "tp.6.8": _term("Encryp", 9), "tp.6.9": _term("HTTPS", 9), "tp.6.10": _term("Safe", 9), "tp.6.11": _term("Securi", 9), "tp.6.q": _term("quiz", 9), "tp.e.1": _term("exam", 9), "tp.e.2": _term("exam", 9), "tp.e.3": _term("exam", 9), "tp.e.4": _term("exam", 9), "tp.e.5": _term("exam", 9), "tp.e.6": _term("exam", 9)})

GLYPHS.update({"qradar.0.1": _term("QRadar", 9), "qradar.0.2": _term("logs", 9), "qradar.0.3": _term("events", 9), "qradar.0.4": _term("AQL", 9), "qradar.1.1": _term("offense", 9), "qradar.1.2": _term("rules", 9), "qradar.1.3": _term("report", 9), "qradar.1.4": _term("IR", 9)})

GLYPHS.update({"av.im2.9": _term("Intune", 9), "av.im2.10": _term("deploy", 9), "av.im3.1": _term("bash", 9), "av.im3.2": _term("cron", 9), "av.im3.3": _term("LVM", 9), "av.im3.4": _term("fw", 9), "av.im3.5": _term("harden", 9), "av.im3.6": _term("LAMP", 9), "av.im3.7": _term("perf", 9), "av.im3.8": _term("rsync", 9), "av.im8.8": _term("JWT", 9), "av.im7.8": _term("ETL", 9), "av.im7.9": _term("lake", 9), "av.im7.10": _term("BI", 9), "av.im9.1": _term("ATT&CK", 9), "av.im9.2": _term("phish", 9), "av.im9.3": _term("malware", 9), "av.im9.4": _term("EDR", 9), "av.im9.5": _term("attack", 9), "av.im9.6": _term("IOC", 9), "av.im9.7": _term("CVSS", 9), "av.im9.8": _term("IAM", 9), "av.im9.9": _term("hunt", 9), "av.im9.10": _term("DFIR", 9), "av.im9.11": _term("pentest", 9), "av.im9.12": _term("NIST", 9), "av.im9.13": _term("GRC", 9), "av.im9.14": _term("lab", 9), "av.dev.1": _term("git", 9), "av.dev.2": _term("PR", 9), "av.dev.3": _term("py", 9), "av.dev.4": _term("YAML", 9), "av.dev.5": _term("CI/CD", 9), "av.dev.6": _term("ansible", 9), "av.dev.7": _term("metrics", 9), "av.dev.8": _term("SLO", 9), "av.dev.9": _term("lab", 9)})

GLYPHS.update({"nmap.0.1": _term("nmap", 9), "nmap.0.2": _term("install", 9), "nmap.0.3": _term("scan", 9), "nmap.0.4": _term("ports", 9), "nmap.0.5": _term("zenmap", 9), "nmap.0.6": _term("-sn", 9), "nmap.0.7": _term("-p", 9), "nmap.1.1": _term("-sS", 9), "nmap.1.2": _term("-sV", 9), "nmap.1.3": _term("-O -A", 9), "nmap.1.4": _term("-T4", 9), "nmap.1.5": _term("-oA", 9), "nmap.1.6": _term("NSE", 9), "nmap.1.7": _term("vuln", 9), "nmap.2.1": _term("fw", 9), "nmap.2.2": _term("map", 9), "nmap.2.3": _term("blue", 9), "nmap.2.4": _term("red", 9), "nmap.2.5": _term("exam", 9), "nmap.2.6": _term("lab", 9)})

GLYPHS.update({"phpmyadmin.0.2": _term("table", 9), "phpmyadmin.0.3": _term("rows", 9), "phpmyadmin.0.4": _term("SQL", 9), "phpmyadmin.0.5": _term("backup", 9)})

GLYPHS.update({"xampp.0.2": _term("panel", 9), "xampp.0.3": _term("htdocs", 9), "xampp.0.4": _term("PHP+DB", 9), "xampp.0.5": _term("fix", 9)})

GLYPHS.update({"composer.0.2": _term("require", 9), "composer.0.3": _term("lock", 9), "composer.0.4": _term("update", 9)})

GLYPHS.update({"postman.0.1": _term("API", 9), "postman.0.2": _term("install", 9), "postman.0.3": _term("GET", 9), "postman.0.4": _term("params", 9), "postman.1.1": _term("folders", 9), "postman.1.2": _term("{{var}}", 9), "postman.1.3": _term("auth", 9), "postman.1.4": _term("tests", 9)})

GLYPHS.update({"virtualbox.0.1": _term("VM", 9), "virtualbox.0.2": _term("install", 9), "virtualbox.0.3": _term("ubuntu", 9), "virtualbox.0.4": _term("GA", 9), "virtualbox.1.1": _term("win VM", 9), "virtualbox.1.2": _term("NAT", 9), "virtualbox.1.3": _term("snap", 9), "virtualbox.1.4": _term("OVA", 9)})

GLYPHS.update({"mysqlworkbench.0.1": _term("MySQL", 9), "mysqlworkbench.0.2": _term("tour", 9), "mysqlworkbench.0.3": _term("schema", 9), "mysqlworkbench.0.4": _term("query", 9), "mysqlworkbench.1.1": _term("EER", 9), "mysqlworkbench.1.2": _term("dump", 9), "mysqlworkbench.1.3": _term("GRANT", 9), "mysqlworkbench.1.4": _term("perf", 9)})

GLYPHS.update({"apache.0.1": _term("web", 9), "apache.0.2": _term("install", 9), "apache.0.3": _term("docroot", 9), "apache.0.4": _term("conf", 9), "apache.0.5": _term("restart", 9), "apache.1.1": _term("vhost", 9), "apache.1.2": _term("logs", 9), "apache.1.3": _term("rewrite", 9), "apache.1.4": _term("HTTPS", 9)})

GLYPHS.update({"cp.1.1": _term("Welcome", 9), "cp.1.2": _term("Is", 9), "cp.1.3": _term("Service", 9), "cp.1.4": _term("Shared", 9), "cp.1.5": _term("Regions", 9), "cp.1.6": _term("Burstin", 9), "cp.1.7": _term("Disaste", 9), "cp.1.8": _term("to", 9), "cp.1.9": _term("Network", 9), "cp.1.10": _term("Load", 9), "cp.1.11": _term("VLAN", 9), "cp.1.12": _term("Storage", 9), "cp.1.13": _term("Storage", 9), "cp.1.14": _term("CloudNa", 9), "cp.1.15": _term("Contain", 9), "cp.1.16": _term("Kuberne", 9), "cp.1.17": _term("Virtual", 9), "cp.1.18": _term("Costs", 9), "cp.1.19": _term("Meterin", 9), "cp.1.20": _term("Databas", 9), "cp.1.21": _term("Compute", 9), "cp.1.22": _term("AI", 9), "cp.1.q": _term("quiz", 9), "cp.2.1": _term("Deploym", 9), "cp.2.2": _term("Deploym", 9), "cp.2.3": _term("Migrati", 9), "cp.2.4": _term("Migrati", 9), "cp.2.5": _term("Infrast", 9), "cp.2.6": _term("Configu", 9), "cp.2.7": _term("Provisi", 9), "cp.2.q": _term("quiz", 9), "cp.3.1": _term("Observa", 9), "cp.3.2": _term("Alertin", 9), "cp.3.3": _term("Scaling", 9), "cp.3.4": _term("Backups", 9), "cp.3.5": _term("Replica", 9), "cp.3.6": _term("Life", 9), "cp.3.q": _term("quiz", 9), "cp.4.1": _term("Vulnera", 9), "cp.4.2": _term("Complia", 9), "cp.4.3": _term("Authent", 9), "cp.4.4": _term("Authori", 9), "cp.4.5": _term("Securit", 9), "cp.4.6": _term("Network", 9), "cp.4.7": _term("Cloud", 9), "cp.4.q": _term("quiz", 9), "cp.5.1": _term("Control", 9), "cp.5.2": _term("CI/CD", 9), "cp.5.3": _term("APIs", 9), "cp.5.4": _term("DevOps", 9), "cp.5.q": _term("quiz", 9), "cp.6.1": _term("Trouble", 9), "cp.6.2": _term("Trouble", 9), "cp.6.3": _term("Trouble", 9), "cp.6.q": _term("quiz", 9), "cp.e.1": _term("PBQ", 9), "cp.e.2": _term("PBQ", 9), "cp.e.3": _term("PBQ", 9), "cp.e.4": _term("PBQ", 9), "cp.e.5": _term("exam", 9), "cp.e.6": _term("exam", 9), "cp.e.7": _term("exam", 9), "cp.e.8": _term("exam", 9), "cp.e.9": _term("exam", 9)})

GLYPHS.update({"vscode.0.1": _term("what?", 9), "vscode.0.2": _term("install", 9), "vscode.0.3": _term("files", 9), "vscode.0.4": _term("edit", 9), "vscode.1.1": _term("ext", 9), "vscode.1.2": _term("settings", 9), "vscode.1.3": _term(">_", 9), "vscode.1.4": _term("search", 9), "vscode.2.1": _term("git", 9), "vscode.2.2": _term("debug", 9), "vscode.2.3": _term("remote", 9), "vscode.2.4": _term("AI", 9), "vscode.2.5": _term("project", 9)})

GLYPHS.update({"docker.0.1": _term("what?", 9), "docker.0.2": _term("install", 9), "docker.0.3": _term("run", 9), "docker.0.4": _term("images", 9), "docker.1.1": _term("-p", 9), "docker.1.2": _term("Dockerfile", 9), "docker.1.3": _term("volumes", 9), "docker.1.4": _term("network", 9), "docker.1.5": _term("compose", 9), "docker.2.1": _term("logs", 9), "docker.2.2": _term("slim", 9), "docker.2.3": _term("push", 9), "docker.2.4": _term("secure", 9)})

GLYPHS.update({"lang.python.1.1": _term("Py", 9), "lang.python.1.2": _term("Py", 9), "lang.python.1.3": _term("Py", 9), "lang.python.1.4": _term("Py", 9), "lang.python.1.5": _term("Py", 9), "lang.python.1.6": _term("Py", 9), "lang.python.1.7": _term("Py", 9), "lang.python.1.8": _term("Py", 9), "lang.python.1.9": _term("Py", 9), "lang.python.1.10": _term("Py", 9), "lang.python.2.1": _term("Py", 9), "lang.python.2.2": _term("Py", 9), "lang.python.2.3": _term("Py", 9), "lang.python.2.4": _term("Py", 9), "lang.python.2.5": _term("Py", 9), "lang.python.2.6": _term("Py", 9), "lang.python.2.7": _term("Py", 9), "lang.python.2.8": _term("Py", 9), "lang.python.3.1": _term("Py", 9), "lang.python.3.2": _term("Py", 9), "lang.python.3.3": _term("Py", 9), "lang.python.3.4": _term("Py", 9), "lang.python.3.5": _term("Py", 9), "lang.python.3.6": _term("Py", 9), "lang.python.3.7": _term("Py", 9), "lang.python.3.8": _term("Py", 9), "lang.yaml.1.1": _term("YML", 9), "lang.yaml.1.2": _term("YML", 9), "lang.yaml.1.3": _term("YML", 9), "lang.yaml.1.4": _term("YML", 9), "lang.yaml.1.5": _term("YML", 9), "lang.yaml.1.6": _term("YML", 9), "lang.yaml.1.7": _term("YML", 9), "lang.yaml.2.1": _term("YML", 9), "lang.yaml.2.2": _term("YML", 9), "lang.yaml.2.3": _term("YML", 9), "lang.yaml.2.4": _term("YML", 9), "lang.yaml.2.5": _term("YML", 9), "lang.yaml.2.6": _term("YML", 9), "lang.yaml.3.1": _term("YML", 9), "lang.yaml.3.2": _term("YML", 9), "lang.yaml.3.3": _term("YML", 9), "lang.yaml.3.4": _term("YML", 9), "lang.yaml.3.5": _term("YML", 9), "lang.yaml.3.6": _term("YML", 9)})

GLYPHS.update({"obsidian.0.1": _term("md", 14)})

GLYPHS.update({"virustotal.0.1": _term("VT", 14)})

GLYPHS.update({"linpeas.0.1": _term("PE", 14)})

# lessons that reuse the icon of the matching Intermediate lesson
COPY = {"ap.e2.0": "np.6.1", "ap.e1.1": "np.6.1", "ap.e1.2": "np.6.2", "ap.e2.1": "np.6.1", "ap.e2.2": "np.6.2", "packettracer.0.1": "np.1.1", "packettracer.0.2": "np.5.14", "packettracer.0.3": "n3.10", "packettracer.0.4": "im4.31", "packettracer.0.5": "im4.22", "packettracer.0.6": "im4.38", "packettracer.0.7": "im4.5", "packettracer.0.8": "im8.1", "packettracer.1.1": "av.im4.9", "packettracer.1.2": "nw.ns.6", "packettracer.1.3": "im4.9", "packettracer.1.4": "im4.6", "packettracer.1.5": "nw.sw.2", "packettracer.1.6": "nw.rt.2", "packettracer.1.7": "nw.ns.6", "packettracer.2.1": "nw.sw.3", "packettracer.2.2": "nw.rt.4", "packettracer.2.3": "nw.ns.2", "packettracer.2.4": "im4.10", "packettracer.2.5": "im4.11", "packettracer.2.6": "im4.lab", "packettracer.2.7": "nw.ns.5", "np.6.1": "52", "np.6.2": "im9.lab", "np.1.1": "51", "np.1.2": "im4.12", "np.1.3": "im4.12", "np.1.4": "im4.30", "np.1.5": "im4.31", "np.1.6": "nw.ns.1", "np.1.7": "16", "np.1.8": "im4.38", "np.1.9": "im11.1", "np.1.10": "av.im11.9", "np.1.11": "im11.8", "np.1.12": "im4.7", "np.1.13": "im4.8", "np.1.14": "im4.23", "np.1.15": "im4.15", "np.1.16": "im4.36", "np.1.17": "im4.36", "np.1.18": "im4.36", "np.1.19": "n3.6", "np.1.20": "im4.37", "np.1.21": "58", "np.1.22": "im4.34", "np.1.23": "im4.33", "np.1.24": "im4.21", "np.1.25": "av.im4.1", "np.1.26": "av.im4.6", "np.1.27": "av.im4.7", "np.1.28": "im4.35", "np.1.29": "av.im4.3", "np.2.1": "im4.9", "np.2.2": "nw.rt.2", "np.2.3": "nw.rt.4", "np.2.4": "av.im4.2", "np.2.5": "nw.ha.1", "np.2.6": "im4.32", "np.2.7": "nw.sw.2", "np.2.8": "nw.sw.3", "np.2.9": "nw.sw.4", "np.2.10": "nw.sw.5", "np.2.11": "im4.38", "np.2.12": "im4.38", "np.2.13": "31", "np.2.14": "im4.38", "np.2.15": "im4.39", "np.2.16": "im4.39", "np.2.17": "im4.39", "np.3.1": "im4.40", "np.3.2": "im4.40", "np.3.3": "im4.40", "np.3.4": "nw.tr.4", "np.3.5": "nw.tr.3", "np.3.6": "im9.6", "np.3.7": "av.im4.8", "np.3.8": "nw.ha.3", "np.3.9": "im4.6", "np.3.10": "av.im4.4", "np.3.11": "im4.5", "np.3.12": "av.im4.rec", "np.3.13": "av.im4.5", "np.3.14": "nw.ns.3", "np.3.15": "nw.ns.6", "np.4.1": "im9.1", "np.4.2": "im9.3", "np.4.3": "im9.2", "np.4.4": "nw.ns.4", "np.4.5": "52", "np.4.6": "28", "np.4.7": "28", "np.4.8": "27", "np.4.9": "nw.ns.5", "np.4.10": "im9.2", "np.4.11": "nw.ns.2", "np.4.12": "nw.ns.4", "np.5.1": "im4.11", "np.5.2": "im4.11", "np.5.3": "im4.36", "np.5.4": "nw.tr.5", "np.5.5": "im4.39", "np.5.6": "nw.sw.6", "np.5.7": "im4.13", "np.5.8": "av.im4.dns", "np.5.9": "nw.tr.5", "np.5.10": "im4.38", "np.5.11": "nw.tr.2", "np.5.12": "nw.tr.3", "np.5.13": "n3.10", "np.5.14": "av.im4.9", "np.5.15": "im4.lab", "av.im4.dhcp": "im4.6", "av.im4.dns": "im4.5", "av.im4.natvlan": "im4.10", "nw.tr.tcp": "im4.7", "im4.23": "im4.8"}

if __name__ == "__main__":
    tile = base(); made = []
    for key, fn in GLYPHS.items():
        path = os.path.join(OUT, key + ".png")
        if os.path.exists(path): continue
        layer = Image.new("RGBA", (96 * S, 96 * S), (0, 0, 0, 0)); fn(ImageDraw.Draw(layer))
        im = tile.copy(); im.alpha_composite(layer.resize((96, 96), Image.LANCZOS)); im.save(path); made.append(key)
    import shutil
    for key, src in COPY.items():
        path = os.path.join(OUT, key + ".png")
        if not os.path.exists(path): shutil.copy(os.path.join(OUT, src + ".png"), path); made.append(key)
    print("made", len(made), made)
