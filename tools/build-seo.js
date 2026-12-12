/* Builds the search-friendly pages: learn/<lesson>/index.html, learn/index.html, sitemap.xml and llms.txt.
   Run from the project folder:  node tools/build-seo.js
   It reads the same data files as the app, so run it again after adding videos, summaries or quizzes. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), SITE = "https://10minitroadmap.com";
const files = ["roadmap.js", "release.js", "spec-tracks.js", "lesson-extras.js", "objectives.js", "courses.js", "languages-data.js"];
const stub = { document: { querySelector() { return null; }, getElementById() { return null; }, addEventListener() {}, createElement() { return { style: {}, setAttribute() {}, appendChild() {} }; }, body: { appendChild() {} } },
  localStorage: { getItem() { return null; }, setItem() {} }, location: { search: "", href: "" }, navigator: {}, console, setTimeout() {}, setInterval() {}, addEventListener() {}, URLSearchParams };
stub.window = stub; const ctx = vm.createContext(stub);
let code = files.map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n;\n");
code += '\n;this.__d={AP:typeof APLUS_COURSE!=="undefined"?APLUS_COURSE:null,TP:typeof TECHPLUS_COURSE!=="undefined"?TECHPLUS_COURSE:null,CP:typeof CLOUDPLUS_COURSE!=="undefined"?CLOUDPLUS_COURSE:null,LG:typeof LANGS!=="undefined"?LANGS:[],LGL:typeof LANG_LEVELS!=="undefined"?LANG_LEVELS:[],VIDEOS,SUMMARIES,QUIZZES,LESSON_OBJECTIVES,LBL:typeof LBL!=="undefined"?LBL:{},LEVELS,IL:typeof INTERMEDIATE_LEVELS!=="undefined"?INTERMEDIATE_LEVELS:[],AL:typeof ADVANCED_LEVELS!=="undefined"?ADVANCED_LEVELS:[],TOOLS,ITIL:typeof ITIL_COURSE!=="undefined"?ITIL_COURSE:null,NP:typeof NETPLUS_COURSE!=="undefined"?NETPLUS_COURSE:null,SPEC:typeof SPEC_LESSONS!=="undefined"?SPEC_LESSONS:{},X:[typeof LEVEL55!=="undefined"?LEVEL55:null,typeof LEVEL54!=="undefined"?LEVEL54:null,typeof LEVEL52!=="undefined"?LEVEL52:null,typeof LEVEL53!=="undefined"?LEVEL53:null].filter(Boolean)};';
vm.runInContext(code, ctx); const D = ctx.__d;

/* ---------- where each lesson lives (first match wins) ---------- */
const where = {}, groups = [];
function add(group, href, rows) {
  const g = { name: group, href, lessons: [] };
  (rows || []).forEach(r => { const k = Array.isArray(r) ? r[0] : null; if (!k || !D.VIDEOS[k] || where[k]) return; where[k] = { group: g, title: r[1] }; g.lessons.push(k); });
  if (g.lessons.length) groups.push(g);
}
D.LEVELS.forEach(l => add("Beginner · " + l.name + ": " + l.title, "level.html?l=" + l.id, l.lessons));
D.X.forEach(l => add("Beginner · " + l.name + ": " + l.title, "level.html?l=" + l.id, l.lessons));
D.IL.forEach(l => add("Intermediate · " + l.name + ": " + l.title, "level.html?l=" + l.id, l.lessons));
D.AL.forEach(l => add("Advanced · " + l.title, "level.html?l=" + l.id, l.lessons));
if (D.ITIL) D.ITIL.levels.forEach(l => add("ITIL Version 5 Foundation · " + l.title, "course.html?c=itil", l.lessons));
if (D.NP) D.NP.domains.forEach((d, i) => add("CompTIA Network+ (N10-009) · Domain " + d.code + ": " + d.title, "comptia.html?d=" + (i + 1) + "#network", d.lessons));
D.TOOLS.forEach(t => t.levels.forEach((l, i) => add("Tools · " + t.name + (t.levels.length > 1 ? " · Level " + (i + 1) + ": " + l.title : ""), "tool.html?t=" + t.id, (l.lessons || []).concat(l.exam || []))));
Object.keys(D.SPEC).forEach(n => add("Specialization · " + n, "spec.html", D.SPEC[n].lessons));
/* added last so earlier page addresses never change */
if (D.CP) D.CP.domains.forEach((d, i) => add("CompTIA Cloud+ · " + (d.exam ? "Exam Assessment" : "Domain " + d.code + ": " + d.title), "comptia.html?d=" + (i + 1) + "#cloud", d.lessons));
if (D.TP) D.TP.domains.forEach((d, i) => add("CompTIA Tech+ · " + (d.exam ? "Exam Assessment" : "Domain " + d.code + ": " + d.title), "comptia.html?d=" + (i + 1) + "#tech", d.lessons));
if (D.AP) D.AP.domains.forEach((d, i) => add("CompTIA A+ · Core " + d.core + " · Domain " + d.code + ": " + d.title, "comptia.html?d=" + (i + 1) + "#a", d.lessons));
D.LG.forEach(L => L.lv.forEach((rows, i) => add("Languages · " + L.name + " · " + (D.LGL[i] ? D.LGL[i].name : "Level " + (i + 1)), "language.html?l=" + L.id + "&v=" + (i + 1), rows)));

/* ---------- helpers ---------- */
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const used = {};
function slugOf(k, t) {
  let s = t.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");
  if (used[s]) s += "-" + k.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  used[s] = 1; return s;
}
function short(s, n) { s = String(s || ""); if (s.length <= n) return s; return s.slice(0, s.lastIndexOf(" ", n - 1)) + "…"; }
const CSS = "*{box-sizing:border-box}body{margin:0;background:#0a0a14;color:#e7e7f0;font:16px/1.65 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}a{color:#7dd3fc}main{max-width:820px;margin:0 auto;padding:24px 16px 60px}header{border-bottom:1px solid #22223a;padding:12px 16px;display:flex;gap:16px;align-items:center;flex-wrap:wrap}header b{color:#fff}header a{text-decoration:none;color:#c4c4d8;font-size:14px}.crumb{font-size:14px;color:#9a9ab3}.crumb a{color:#9a9ab3}h1{font-size:30px;line-height:1.2;margin:10px 0 6px}h2{font-size:20px;margin:28px 0 8px}.goal{background:#1b1424;border-left:4px solid #f472b6;padding:10px 14px;border-radius:8px}.video{display:block;position:relative;border-radius:12px;overflow:hidden;margin:18px 0;aspect-ratio:16/9;background:#13131f}.video img{width:100%;height:100%;object-fit:cover;display:block}.video span{position:absolute;inset:auto 12px 12px auto;background:#e11d48;color:#fff;padding:6px 12px;border-radius:999px;font-weight:700;font-size:14px}.cta{display:inline-block;background:#f472b6;color:#14101c;font-weight:700;padding:10px 18px;border-radius:999px;text-decoration:none;margin:6px 8px 6px 0}.cta.alt{background:#1e1e33;color:#e7e7f0}details{background:#13131f;border:1px solid #22223a;border-radius:10px;padding:10px 14px;margin:8px 0}summary{cursor:pointer;font-weight:600}ol.opts{margin:6px 0}.ans{color:#4ade80}footer{color:#77779a;font-size:13px;text-align:center;padding:30px 16px}ul.list li{margin:3px 0}";
function shell(title, desc, canon, body, ld) {
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + esc(title) + '</title>\n<meta name="description" content="' + esc(desc) + '">\n<meta name="robots" content="index,follow,max-image-preview:large">\n<link rel="canonical" href="' + canon + '">\n<meta property="og:type" content="article">\n<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n<meta property="og:url" content="' + canon + '">\n<meta property="og:site_name" content="10-Minute IT Roadmap">\n<link rel="icon" type="image/png" href="/assets/favicon.png">\n' + (ld ? '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + '</script>\n' : "") + '<style>' + CSS + '</style>\n</head>\n<body>\n<header><a href="/"><b>10-Minute IT Roadmap</b></a><a href="/learn/">All lessons</a><a href="/index.html#map">Road map</a><a href="/certs.html">Certifications</a><a href="/tools.html">Tools</a><a href="/labs.html">Labs</a></header>\n<main>\n' + body + '\n</main>\n<footer>© ' + new Date().getFullYear() + ' 10-Minute IT Roadmap · Free IT lessons from complete beginner to specialist</footer>\n</body>\n</html>\n';
}
function quizHtml(q) {
  if (!q) return "";
  let h = "", n = 0;
  if (q.type === "mcq" || q.type === "tf" || q.type === "fill") {
    (q.items || []).forEach(it => {
      n++;
      let ans = q.type === "mcq" ? it.o[it.a] : q.type === "tf" ? (it.a ? "True" : "False") : (it.a || [])[0];
      h += "<details><summary>" + n + ". " + esc(q.type === "tf" ? "True or false: " + it.q : it.q) + "</summary>";
      if (q.type === "mcq") h += '<ol class="opts" type="A">' + it.o.map(o => "<li>" + esc(o) + "</li>").join("") + "</ol>";
      h += '<p class="ans"><b>Answer:</b> ' + esc(ans) + "</p>" + (it.e ? "<p>" + esc(it.e) + "</p>" : "") + "</details>\n";
    });
  } else if (q.type === "match") {
    h += "<p>Match each item with its meaning:</p><ul class=\"list\">" + q.pairs.map(p => "<li><b>" + esc(p[0]) + "</b> — " + esc(p[1]) + "</li>").join("") + "</ul>";
  } else if (q.type === "order") {
    h += "<p>The right order:</p><ol>" + q.steps.map(s => "<li>" + esc(s) + "</li>").join("") + "</ol>";
  }
  return h ? "<h2>Practice questions</h2>\n" + h : "";
}

/* ---------- lesson pages ---------- */
const outDir = path.join(ROOT, "learn");
fs.rmSync(outDir, { recursive: true, force: true }); fs.mkdirSync(outDir);
const pages = [];
groups.forEach(g => g.lessons.forEach(k => {
  const w = where[k], title = w.title, vid = D.VIDEOS[k], S = D.SUMMARIES[k], O = D.LESSON_OBJECTIVES[k], Q = D.QUIZZES[k];
  const slug = slugOf(k, title), url = SITE + "/learn/" + slug + "/";
  const desc = short(S ? S.s : (O || "Free 10-minute IT lesson: " + title + "."), 158);
  const app = "/lesson.html?n=" + encodeURIComponent(k);
  let body = '<p class="crumb"><a href="/learn/">All lessons</a> › <a href="/' + esc(g.href) + '">' + esc(g.name) + '</a></p>\n<h1>' + esc(title) + '</h1>\n<p class="crumb">Lesson ' + esc(D.LBL[k] || "") + ' · 10 minutes · free</p>\n';
  if (O) body += '<p class="goal"><b>Objective:</b> by the end of this lesson you will be able to ' + esc(O.charAt(0).toLowerCase() + O.slice(1)) + "</p>\n";
  body += '<a class="video" href="https://www.youtube.com/watch?v=' + esc(vid) + '" rel="noopener"><img src="https://i.ytimg.com/vi/' + esc(vid) + '/hqdefault.jpg" alt="' + esc(title) + ' video lesson" width="480" height="360" loading="lazy"><span>▶ Watch on YouTube</span></a>\n';
  body += '<p><a class="cta" href="' + app + '">Open the interactive lesson</a><a class="cta alt" href="/' + esc(g.href) + '">See the whole module</a></p>\n';
  if (S) body += "<h2>Summary</h2>\n<p>" + esc(S.s) + "</p>\n" + (S.k && S.k.length ? "<h2>Key points</h2>\n<ul class=\"list\">" + S.k.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>\n" : "");
  body += quizHtml(Q);
  const i = g.lessons.indexOf(k), prev = g.lessons[i - 1], next = g.lessons[i + 1];
  pages.push({ k, slug, url, title, desc, group: g.name, prev, next });
  const ld = { "@context": "https://schema.org", "@type": "LearningResource", name: title, description: desc, url, inLanguage: "en", isAccessibleForFree: true, learningResourceType: "Video lesson", timeRequired: "PT10M", educationalLevel: g.name.split(" · ")[0],
    teaches: O || undefined, isPartOf: { "@type": "Course", name: g.name, url: SITE + "/" + g.href, provider: { "@type": "Organization", name: "10-Minute IT Roadmap", url: SITE } },
    video: { "@type": "VideoObject", name: title, description: desc, thumbnailUrl: "https://i.ytimg.com/vi/" + vid + "/hqdefault.jpg", embedUrl: "https://www.youtube.com/embed/" + vid } };
  pages[pages.length - 1].html = [body, ld];
}));
const bySlug = {}; pages.forEach(p => bySlug[p.k] = p);
pages.forEach(p => {
  let [body, ld] = p.html, nav = "";
  if (p.prev || p.next) nav = '<p style="margin-top:28px">' + (p.prev ? '← <a href="/learn/' + bySlug[p.prev].slug + '/">' + esc(bySlug[p.prev].title) + "</a>" : "") + (p.prev && p.next ? " &nbsp;·&nbsp; " : "") + (p.next ? '<a href="/learn/' + bySlug[p.next].slug + '/">' + esc(bySlug[p.next].title) + "</a> →" : "") + "</p>";
  fs.mkdirSync(path.join(outDir, p.slug));
  fs.writeFileSync(path.join(outDir, p.slug, "index.html"), shell(p.title + " – Free 10-Minute IT Lesson", p.desc, p.url, body + nav, ld));
});

/* ---------- index of all lessons ---------- */
let idx = '<h1>All free IT lessons</h1>\n<p>' + pages.length + ' short video lessons, from complete beginner to IT specialist: computers, operating systems, networking, cybersecurity, Windows and Linux administration, Active Directory, databases, web, virtualization, cloud, ITIL and ServiceNow. Each lesson has a summary, an objective and practice questions.</p>\n';
groups.forEach(g => { idx += "<h2>" + esc(g.name) + "</h2>\n<ul class=\"list\">" + g.lessons.map(k => '<li><a href="/learn/' + bySlug[k].slug + '/">' + esc(bySlug[k].title) + "</a></li>").join("") + "</ul>\n"; });
fs.writeFileSync(path.join(outDir, "index.html"), shell("All Free IT Lessons – 10-Minute IT Roadmap", "Free 10-minute IT lessons from beginner to specialist: networking, cybersecurity, Windows, Linux, Active Directory, cloud, ITIL and ServiceNow.", SITE + "/learn/", idx,
  { "@context": "https://schema.org", "@type": "ItemList", name: "All free IT lessons", itemListElement: pages.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: p.url, name: p.title })) }));

/* ---------- sitemap.xml ---------- */
const today = new Date().toISOString().slice(0, 10);
const main = ["", "index.html", "intermediate.html", "advanced.html", "spec.html", "languages.html", "certs.html", "tools.html", "labs.html", "comptia.html", "cisco.html", "isc2.html", "microsoft.html", "aws.html", "gcloud.html", "learn/"];
const urls = main.map(u => SITE + "/" + u).concat(pages.map(p => p.url));
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => "  <url><loc>" + u + "</loc><lastmod>" + today + "</lastmod></url>").join("\n") + "\n</urlset>\n");

/* ---------- llms.txt (a plain guide for AI assistants) ---------- */
let llm = "# 10-Minute IT Roadmap\n\n> Free IT learning roadmap at " + SITE + ": short 10-minute video lessons that take a complete beginner to an IT specialist. Every lesson has an objective, a summary and practice questions. It also has certification roadmaps (CompTIA, Cisco, Microsoft, AWS, Google Cloud, ISC2) and courses for tools such as ServiceNow, Microsoft 365, Google Workspace and Jira.\n\n";
llm += "## Main pages\n\n- [Road map](" + SITE + "/): Beginner modules 1 to 10\n- [Intermediate modules](" + SITE + "/intermediate.html)\n- [Advanced modules](" + SITE + "/advanced.html)\n- [Specializations](" + SITE + "/spec.html)\n- [Certification roadmaps](" + SITE + "/certs.html)\n- [Tools and courses](" + SITE + "/tools.html)\n- [Practice labs](" + SITE + "/labs.html): hands-on browser labs\n- [All lessons](" + SITE + "/learn/)\n\n";
groups.forEach(g => { llm += "## " + g.name + "\n\n" + g.lessons.map(k => "- [" + bySlug[k].title + "](" + bySlug[k].url + "): " + short(bySlug[k].desc, 140)).join("\n") + "\n\n"; });
fs.writeFileSync(path.join(ROOT, "llms.txt"), llm);
console.log("lesson pages:", pages.length, "groups:", groups.length, "sitemap urls:", urls.length);

require("./build-index.js");
