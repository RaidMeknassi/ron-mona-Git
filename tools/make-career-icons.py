"""Draws the career logos on the specialization pages (assets/career-icons/<career-name>.svg)
in the same style as the Cybersecurity ones: dark outline, blue fills, white details.
Run from the project folder: python3 tools/make-career-icons.py"""
import os, re
N = "#0c1b3a"; B = "#1d6fe8"; B2 = "#3f8ff7"; L = "#a9cdff"; W = "#ffffff"; G = "#7ee0a1"; R = "#ef4444"; Y = "#fbbf24"
OUT = "assets/career-icons"

def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none" stroke="{N}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">{body}</svg>'
def g(x, y, s, body): return f'<g transform="translate({x} {y}) scale({s})">{body}</g>'
def halo(d): return f'<path d="{d}" fill="{W}" stroke="{W}" stroke-width="22"/>'
SH = "M50 4 92 18v34c0 30-18 48-42 58C26 100 8 82 8 52V18z"
def shield(x, y, s, inner=""): return g(x, y, s, halo(SH) + f'<path d="{SH}" fill="{B}"/><path d="M50 4 92 18v34c0 30-18 48-42 58z" fill="{B2}" stroke="none"/><path d="{SH}"/>' + inner)
LOCK = f'<rect x="30" y="50" width="40" height="32" rx="6" fill="{W}" stroke="none"/><path d="M38 50V40a12 12 0 0 1 24 0v10" stroke="{W}" stroke-width="8"/><circle cx="50" cy="64" r="5" fill="{N}" stroke="none"/><path d="M50 66v8" stroke-width="5"/>'
CHECK = f'<path d="M30 56l14 14 28-30" stroke="{W}" stroke-width="11"/>'
def server(x, y, w=120, h=38, c=B): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="9" fill="{c}"/><circle cx="{x+20}" cy="{y+h/2}" r="4" fill="{W}" stroke="none"/><circle cx="{x+36}" cy="{y+h/2}" r="4" fill="{G}" stroke="none"/><path d="M{x+w-46} {y+h/2}h28" stroke="{W}" stroke-width="7"/>'
def stack(x, y, w=120, n=3, h=36, gap=8): return "".join(server(x, y + i * (h + gap), w, h, B if i % 2 == 0 else B2) for i in range(n))
def cloud(x, y, s=1.0, c=B2): return g(x, y, s, f'<path d="M48 100a40 40 0 0 1 4-79 54 54 0 0 1 102 12 36 36 0 0 1-4 67z" fill="{c}"/>')
def gear(x, y, s=1.0, c=B, hole=W):
    teeth = "".join(f'<rect x="-13" y="-98" width="26" height="30" rx="5" fill="{c}" transform="rotate({a})"/>' for a in range(0, 360, 45))
    return g(x, y, s, teeth + f'<circle r="72" fill="{c}"/><circle r="36" fill="{hole}"/>')
def monitor(x, y, w=190, h=124, inner="", c=B): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{N}"/><rect x="{x+10}" y="{y+10}" width="{w-20}" height="{h-20}" rx="5" fill="{c}" stroke="none"/>{inner}<path d="M{x+w/2} {y+h}v24M{x+w/2-40} {y+h+26}h80"/>'
def window(x, y, w=170, h=120, inner="", c=B2): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{c}"/><path d="M{x} {y+28}h{w}"/><circle cx="{x+18}" cy="{y+14}" r="4" fill="{W}" stroke="none"/><circle cx="{x+32}" cy="{y+14}" r="4" fill="{W}" stroke="none"/>{inner}'
def code(cx, cy, s=1.0): return g(cx, cy, s, f'<path d="m-22-16-16 16 16 16M22-16l16 16-16 16M9-22-9 22" stroke="{W}" stroke-width="8"/>')
def terminal(cx, cy, s=1.0): return g(cx, cy, s, f'<path d="m-30-14 16 14-16 14M-4 16h30" stroke="{W}" stroke-width="8"/>')
def bars(x, y, s=1.0, c=W): return g(x, y, s, "".join(f'<rect x="{i*22}" y="{-hh}" width="14" height="{hh}" rx="3" fill="{c}" stroke="none"/>' for i, hh in enumerate((22, 38, 30, 56))))
def db(x, y, w=110, h=120, c=B): return f'<path d="M{x} {y+18}v{h-36}a{w/2} 18 0 0 0 {w} 0V{y+18}" fill="{c}"/><path d="M{x} {y+18+(h-36)/2}a{w/2} 18 0 0 0 {w} 0"/><ellipse cx="{x+w/2}" cy="{y+18}" rx="{w/2}" ry="18" fill="{B2}"/>'
def person(cx, cy, s=1.0, c=B): return g(cx, cy, s, f'<path d="M-44 70a44 44 0 0 1 88 0z" fill="{c}"/><circle cy="-16" r="30" fill="{L}"/>')
def brain(cx, cy, s=1.0): return g(cx, cy, s, f'<path d="M0-58c-14-14-44-8-46 14-18 6-22 30-8 42-6 20 10 38 30 34 6 12 18 14 24 6z" fill="{B2}"/><path d="M0-58c14-14 44-8 46 14 18 6 22 30 8 42 6 20-10 38-30 34-6 12-18 14-24 6z" fill="{B}"/><path d="M0-58V38M-22-18q10 6 22 0M22 6q-10-8-22 0M-30 14q10-6 18 2M30-20q-10-6-18 2" stroke="{W}" stroke-width="6"/>')
def chip(cx, cy, s=1.0, label="AI"): return g(cx, cy, s, "".join(f'<path d="M{-30+i*30}-62v-18M{-30+i*30} 62v18M-62 {-30+i*30}h-18M62 {-30+i*30}h18" />' for i in range(3)) + f'<rect x="-62" y="-62" width="124" height="124" rx="18" fill="{B}"/><rect x="-38" y="-38" width="76" height="76" rx="10" fill="{B2}"/><text x="0" y="14" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="40" fill="{W}" stroke="none">{label}</text>')
def badge(x, y, r, txt, c=B, fs=None): return f'<circle cx="{x}" cy="{y}" r="{r+8}" fill="{W}" stroke="none"/><circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/><text x="{x}" y="{y+ (fs or r*0.7)*0.36}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="{fs or r*0.7}" fill="{W}" stroke="none">{txt}</text>'
def wrench(x, y, s=1.0, rot=45): return f'<g transform="translate({x} {y}) scale({s}) rotate({rot})"><path d="M-12-70a30 30 0 1 0 24 0v24h-24zM-12-16h24v86a12 12 0 0 1-24 0z" fill="{L}"/></g>'
def loop(cx, cy, s=1.0): return g(cx, cy, s, f'<path d="M-40 0a30 30 0 1 1 0 .1M40 0a30 30 0 1 0 0 .1" stroke="{N}" stroke-width="26"/><path d="M-40 0a30 30 0 1 1 0 .1" stroke="{B2}" stroke-width="12"/><path d="M40 0a30 30 0 1 0 0 .1" stroke="{B}" stroke-width="12"/>')
def laptop(x, y, w=180, inner=""): return f'<rect x="{x+16}" y="{y}" width="{w-32}" height="{w*0.55}" rx="10" fill="{N}"/><rect x="{x+26}" y="{y+10}" width="{w-52}" height="{w*0.55-20}" rx="4" fill="{B}" stroke="none"/>{inner}<path d="M{x} {y+w*0.55+8}h{w}l-10 18H{x+10}z" fill="{L}"/>'
def doc(x, y, w=110, h=140, c=W): return f'<path d="M{x} {y+10}a10 10 0 0 1 10-10h{w-40}l30 30v{h-40}a10 10 0 0 1-10 10H{x+10}a10 10 0 0 1-10-10z" fill="{c}"/><path d="M{x+w-30} {y}v30h30M{x+20} {y+56}h{w-40}M{x+20} {y+80}h{w-40}M{x+20} {y+104}h{w-64}" stroke-width="7"/>'
def headset(cx, cy, s=1.0): return g(cx, cy, s, f'<path d="M-56 10v-14a56 56 0 0 1 112 0v14"/><rect x="-70" y="6" width="28" height="48" rx="10" fill="{B}"/><rect x="42" y="6" width="28" height="48" rx="10" fill="{B}"/><path d="M56 54c0 20-20 26-44 26"/><rect x="-6" y="70" width="22" height="18" rx="8" fill="{L}"/>')
def hexa(cx, cy, r, c=B): 
    import math
    pts = " ".join(f"{cx + r*math.cos(math.radians(a)):.1f},{cy + r*math.sin(math.radians(a)):.1f}" for a in range(30, 390, 60))
    return f'<polygon points="{pts}" fill="{c}"/>'
def wheel(cx, cy, r):
    import math
    sp = "".join(f'<path d="M{cx} {cy}L{cx + (r-14)*math.cos(math.radians(a)):.1f} {cy + (r-14)*math.sin(math.radians(a)):.1f}" stroke="{W}" stroke-width="8"/>' for a in range(-90, 270, 51))
    return hexa(cx, cy, r) + sp + f'<circle cx="{cx}" cy="{cy}" r="{r*0.2}" fill="{W}" stroke="none"/>'
def scales(cx, cy, s=1.0): return g(cx, cy, s, f'<path d="M0-60v110M-40 54h80M-56-40h112" stroke-width="10"/><path d="M-56-40l-24 50h48zM56-40l-24 50h48z" fill="{L}"/><circle cy="-60" r="9" fill="{B2}"/>')
def gauge(cx, cy, s=1.0): return g(cx, cy, s, f'<path d="M-70 30a70 70 0 0 1 140 0z" fill="{B}"/><path d="M-46 30a46 46 0 0 1 92 0" stroke="{W}" stroke-width="8"/><path d="M0 30 30-18" stroke="{W}" stroke-width="9"/><circle cy="30" r="9" fill="{W}" stroke="none"/>')

I = {}
# ---- Network Engineering
I["Network Engineer"] = f'<path d="M128 120V70M128 70H60V56M128 70h68V56M128 70V52"/><rect x="36" y="18" width="48" height="40" rx="8" fill="{B2}"/><rect x="104" y="14" width="48" height="40" rx="8" fill="{L}"/><rect x="172" y="18" width="48" height="40" rx="8" fill="{B2}"/><rect x="30" y="120" width="196" height="62" rx="14" fill="{B}"/><circle cx="62" cy="151" r="7" fill="{W}" stroke="none"/><circle cx="88" cy="151" r="7" fill="{G}" stroke="none"/><path d="M122 151h76" stroke="{W}" stroke-width="9"/><path d="M70 182v26M186 182v26M48 214h160"/><path d="M96 98q32-30 64 0" stroke="{B2}"/>'
I["Network Security Engineer"] = "".join(f'<rect x="{x}" y="{y}" width="{w}" height="40" rx="6" fill="{c}"/>' for x, y, w, c in ((20,20,60,B2),(88,20,82,B),(20,68,34,B),(62,68,60,B2),(130,68,40,B),(20,116,60,B2),(88,116,50,B),(20,164,34,B),(62,164,60,B2))) + shield(112, 96, 1.35, LOCK)
I["Cloud and Data Center Network Engineer"] = cloud(30, 12, 1.0) + f'<path d="M96 78q32-28 64 0M112 94q16-13 32 0" stroke="{W}" stroke-width="8"/><path d="M128 112v30M128 142H70v14M128 142h58v14"/>' + server(18,156,104,36) + server(134,156,104,36,B2) + server(18,200,104,36,B2) + server(134,200,104,36)
I["Network Automation Architect"] = gear(108, 112) + window(92, 128, 150, 104, code(167, 196))
# ---- Systems Engineering
I["Windows Server Administrator"] = stack(20, 60, 150, 3, 44, 10) + g(140, 110, 1, f'<rect x="-8" y="-8" width="116" height="116" rx="14" fill="{W}" stroke="{W}" stroke-width="14"/><rect x="0" y="0" width="100" height="100" rx="10" fill="{B}"/><path d="M50 0v100M0 50h100" stroke="{W}" stroke-width="10"/><rect x="0" y="0" width="100" height="100" rx="10"/>')
I["Linux Systems Administrator"] = stack(16, 110, 130, 3, 38, 8) + window(84, 24, 160, 116, terminal(164, 98, 1.1), N) 
I["Virtualization Engineer"] = f'<rect x="24" y="150" width="208" height="78" rx="14" fill="{B}"/><circle cx="56" cy="189" r="7" fill="{G}" stroke="none"/><path d="M130 189h74" stroke="{W}" stroke-width="9"/>' + "".join(f'<rect x="{x}" y="{y}" width="84" height="68" rx="12" fill="{c}"/><path d="M{x} {y+20}h84"/><text x="{x+42}" y="{y+54}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="26" fill="{W}" stroke="none">VM</text>' for x, y, c in ((28,62,B2),(144,62,B2),(86,16,L))) + f'<path d="M70 130v20M186 130v20"/>'
I["Infrastructure Engineer"] = stack(22, 84, 130, 3, 44, 10) + gear(180, 84, 0.62) + g(178, 182, 0.78, f'<circle r="74" fill="{W}" stroke="none"/>') + gauge(178, 176, 0.86)
# ---- Cloud Computing
I["Azure Administrator"] = cloud(8, 40, 1.45) + badge(128, 124, 44, "Az", B, 44) + person(204, 178, 0.62)
I["AWS Cloud Engineer"] = cloud(8, 30, 1.45, "#f8a13b") + hexa(128, 186, 50, B) + f'<path d="M128 136v50M128 186l-43 25M128 186l43 25" stroke="{W}" stroke-width="7"/>' + hexa(128, 186, 50, "none")
I["Google Cloud Engineer"] = cloud(8, 40, 1.45) + "".join(f'<circle cx="{x}" cy="124" r="15" fill="{c}"/>' for x, c in ((84, "#ea4335"), (114, "#fbbc05"), (144, "#34a853"), (174, W))) + f'<path d="M64 196h128M96 196v24M160 196v24M76 224h104"/>'
I["Cloud Security Engineer"] = cloud(4, 20, 1.5) + shield(92, 104, 1.3, LOCK)
# ---- DevOps
I["DevOps Engineer"] = loop(128, 96, 1.5) + gear(70, 196, 0.42) + window(110, 160, 124, 78, code(172, 212, 0.8))
I["Kubernetes Engineer"] = wheel(128, 110, 96) + "".join(f'<rect x="{x}" y="196" width="50" height="40" rx="8" fill="{c}"/>' for x, c in ((38, B2), (103, L), (168, B2)))
I["Infrastructure as Code Engineer"] = doc(28, 28, 124, 170) + code(90, 186, 0.9).replace(W, B) + cloud(108, 30, 0.86) + stack(128, 132, 110, 2, 40, 8)
I["Site Reliability Engineer"] = monitor(24, 26, 208, 140, f'<path d="M44 108h34l16-44 26 76 20-50 14 18h38" stroke="{W}" stroke-width="9"/>') + shield(150, 122, 1.0, CHECK)
# ---- Software Development
I["Frontend Developer"] = window(22, 30, 212, 160, f'<rect x="42" y="78" width="70" height="92" rx="8" fill="{W}" stroke="none"/><rect x="124" y="78" width="90" height="38" rx="8" fill="{L}" stroke="none"/><rect x="124" y="126" width="90" height="12" rx="6" fill="{W}" stroke="none"/><rect x="124" y="148" width="60" height="12" rx="6" fill="{W}" stroke="none"/>') + g(170, 160, 1, f'<path d="M0 0l56 22-24 10 18 26-14 10-18-26-16 20z" fill="{W}" stroke="{W}" stroke-width="16"/><path d="M0 0l56 22-24 10 18 26-14 10-18-26-16 20z" fill="{B}"/>')
I["Backend Developer"] = stack(20, 44, 140, 3, 46, 10) + db(126, 110, 110, 124, B)
I["Cloud and AI Developer"] = cloud(8, 14, 1.45) + chip(128, 170, 0.78)
I["QA and Test Automation Engineer"] = window(22, 28, 190, 150, "".join(f'<circle cx="52" cy="{y}" r="9" fill="{c}" stroke="none"/><rect x="72" y="{y-6}" width="{w}" height="12" rx="6" fill="{W}" stroke="none"/>' for y, c, w in ((82, G, 110), (112, G, 90), (142, R, 100)))) + g(160, 150, 1, f'<circle r="44" fill="{W}" stroke="{W}" stroke-width="12"/><circle r="44" fill="{L}"/><path d="M-20 0l14 14 26-28" stroke="{B}" stroke-width="12"/><path d="M32 32l34 34" stroke-width="20"/><path d="M32 32l34 34" stroke="{B}" stroke-width="9"/>')
# ---- Data and AI
I["Data Analyst"] = monitor(24, 30, 208, 150, bars(60, 150, 1.5) + f'<path d="M150 84a34 34 0 1 1 0 .1" fill="{L}" stroke="{N}" stroke-width="7"/><path d="M184 84h-34V50" stroke-width="7"/>') 
I["Database Administrator"] = db(30, 34, 150, 180) + gear(190, 186, 0.5)
I["Data Engineer"] = db(14, 24, 84, 96, B) + db(158, 136, 84, 96, B) + f'<path d="M98 72h46a20 20 0 0 1 20 20v30" stroke-width="22"/><path d="M98 72h46a20 20 0 0 1 20 20v30" stroke="{B2}" stroke-width="9"/><path d="M148 110l16 18 16-18" stroke-width="9"/>' + gear(60, 190, 0.42) + f'<rect x="150" y="26" width="84" height="64" rx="10" fill="{L}"/><path d="M150 48h84M178 26v64M206 26v64"/>'
I["AI and Machine Learning Engineer"] = brain(104, 108, 1.45) + chip(186, 190, 0.5)
# ---- IT Support
I["Help Desk Technician"] = person(128, 150, 1.5) + headset(128, 96, 1.05) + g(186, 30, 1, f'<path d="M0 0h56a10 10 0 0 1 10 10v30a10 10 0 0 1-10 10H26L8 66V50H0a10 10 0 0 1-10-10V10A10 10 0 0 1 0 0z" fill="{W}"/><path d="M8 18h38M8 32h24" stroke="{B}" stroke-width="7"/>')
I["Desktop Support Engineer"] = laptop(20, 60, 200) + wrench(156, 124, 1.0, 40) + g(60, 100, 1, f'<path d="M0 0h70M0 22h46" stroke="{W}" stroke-width="9"/>')
I["Workplace Administrator"] = "".join(f'<rect x="{x}" y="{y}" width="72" height="72" rx="16" fill="{c}"/>' for x, y, c in ((24,24,B),(108,24,B2),(24,108,B2),(108,108,L))) + f'<path d="M42 60h36M42 46h36M132 44l12 14 20-22M44 144a16 16 0 1 0 32 0a16 16 0 1 0-32 0M130 130h28v28h-28z" stroke="{W}" stroke-width="7"/>' + person(196, 190, 0.72) + gear(196, 56, 0.34)
I["Service Desk Lead"] = person(60, 170, 0.8, B2) + person(196, 170, 0.8, B2) + person(128, 150, 1.25) + g(128, 38, 1, f'<path d="M0-30l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z" fill="{Y}"/>')
# ---- Enterprise Systems
def cube(cx, cy, s=1.0): return g(cx, cy, s, f'<path d="M0-70 60-36v70L0 70-60 34v-70z" fill="{B}"/><path d="M0-70 60-36 0 0-60-36z" fill="{L}"/><path d="M0 0v70M0 0l60-36M0 0l-60-36"/>')
I["SAP Functional Consultant"] = doc(24, 30, 130, 180) + bars(48, 196, 1.2, B) + person(190, 176, 0.86) + g(190, 60, 1, f'<rect x="-44" y="-26" width="88" height="52" rx="10" fill="{B}"/><text y="12" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="30" fill="{W}" stroke="none">ERP</text>')
I["SAP Technical Specialist"] = cube(104, 112, 1.25) + gear(190, 186, 0.52) 
I["Salesforce Administrator"] = cloud(8, 20, 1.45) + person(128, 118, 0.62, W).replace(L, W) + gear(196, 192, 0.44) + f'<path d="M36 196h96M36 220h70" stroke-width="20"/><path d="M36 196h96M36 220h70" stroke="{L}" stroke-width="9"/>'
I["Salesforce Consultant and Developer"] = cloud(8, 14, 1.45) + window(64, 124, 150, 104, code(139, 190))
# ---- Artificial Intelligence
I["AI Practitioner"] = brain(128, 104, 1.5) + g(128, 222, 1, f'<path d="M-70 0h140" stroke-width="20"/><path d="M-70 0h140" stroke="{B2}" stroke-width="9"/>') + g(206, 46, 1, f'<path d="M0-26l7 19 19 7-19 7-7 19-7-19-19-7 19-7z" fill="{Y}"/>')
I["AI Security Specialist"] = chip(100, 104, 0.95) + shield(118, 110, 1.25, LOCK)
I["AI Cloud Engineer"] = cloud(8, 14, 1.45) + chip(128, 176, 0.72)
I["AI Application Builder"] = window(22, 30, 212, 160, f'<rect x="42" y="78" width="110" height="34" rx="14" fill="{W}" stroke="none"/><rect x="104" y="124" width="110" height="34" rx="14" fill="{L}" stroke="none"/>') + chip(70, 196, 0.42) + wrench(196, 196, 0.62, 40)
I["AI Governance Specialist"] = g(128, 120, 1, f'<circle r="100" fill="{B}"/><circle r="100"/>') + scales(128, 122, 1.1).replace(f'stroke-width="10"', f'stroke="{W}" stroke-width="10"') + chip(200, 200, 0.42)

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, body in I.items():
        slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
        open(os.path.join(OUT, slug + ".svg"), "w").write(svg(body))
    print("made", len(I))
