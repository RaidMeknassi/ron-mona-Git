/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* One tool: a pyramid of levels (basics at the bottom, expert at the top).
   Click a level to see its certification and the lessons for it. The page takes the colour of the chosen level. */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var qs = new URLSearchParams(location.search), tool = null;
  TOOLS.forEach(function (t) { if (t.id === qs.get("t")) tool = t; });
  if (!tool) { location.replace("tools.html"); return; }
  var done = {}; try { done = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) { done = {}; }
  var main = $("tp"), N = tool.levels.length, sel = parseInt(qs.get("l"), 10);
  var lGiven = sel >= 0 && sel < N; if (!lGiven) sel = 0;   // always open with a level: Level 0 (basics) unless the link names one
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  document.title = tool.name + " · 10-Minute IT Roadmap";

  // hero
  var hero = el("section", "lvhero tp-hero");
  hero.innerHTML = '<nav class="crumb"><a href="index.html#map">Road map</a><span class="sep">›</span><a href="tools.html">Tools</a><span class="sep">›</span><span class="now"></span></nav>' +
    '<div class="tp-title"><img alt="" width="72" height="72"><div><span class="badge"></span><h1></h1></div></div><p class="tp-desc"></p><p class="tp-note"></p>';
  hero.querySelector(".now").textContent = tool.name;
  hero.querySelector("img").src = "assets/tool-icons/" + tool.id + ".png";
  hero.querySelector(".badge").textContent = (TOOL_GROUPS.filter(function (g) { return g.id === tool.group; })[0] || {}).name || "Tool";
  hero.querySelector("h1").textContent = tool.name;
  hero.querySelector(".tp-desc").textContent = tool.desc;
  hero.querySelector(".tp-note").textContent = tool.note || "";
  var ROAD = { microsoft365: ["microsoft.html", "See the other Microsoft areas (Azure, Security, Data, AI\u2026) \u2192"], googleworkspace: ["gcloud.html#gwa", "See all Google certifications on the Google Cloud roadmap \u2192"] }[tool.id];
  if (ROAD) { var rl = el("a", "tp-road", ROAD[1]); rl.href = ROAD[0]; hero.appendChild(rl); }
  main.appendChild(hero);

  // pyramid
  var pyr = el("section", "pyr"); pyr.setAttribute("aria-label", tool.name + " levels");
  if (!tool.single) main.appendChild(el("p", "pyr-hint", tool.paths ? "Click a level to see its lessons. Level 1 is the base for everyone; the levels above are separate career paths, so pick the one you want." : "Click a level to see its lessons. Level 0 is the base; the top is expert."));
  /* tools with up to 3 levels: three rising "signal" bars (red, orange, green) instead of a pyramid */
  var SIG = !tool.single && N <= 3, SIGCOL = N === 3 ? ["#f00000", "#fca51e", "#34d90a"] : ["#fca51e", "#34d90a"], SIGH = 190;
  if (SIG) { pyr.classList.add("sig"); var hint = main.querySelector(".pyr-hint:last-of-type"); if (hint) hint.textContent = "Click a level on the gauge to see its lessons. Level 1 is the start."; }
  for (var j = 0; j < N; j++) {
    var i = SIG ? j : N - 1 - j, lv = tool.levels[i];
    var top = j / N, bot = (j + 1) / N;
    var row = el("a", "pyr-row"); row.href = "tool.html?t=" + tool.id + "&l=" + i; row.dataset.i = i; row.style.setProperty("--c", lv.color);
    var lvDone = rowsDone(lv.lessons.concat(lv.exam || [])); if (lvDone) row.classList.add("is-done");
    if (typeof toolLevelReady === "function" && !toolLevelReady(tool, i)) row.classList.add("pyr-soon");
    row.innerHTML = '<span class="pyr-l"></span><span class="pyr-mid"><span class="pyr-shape"></span><span class="pyr-num"></span></span><span class="pyr-r"></span>';
    row.querySelector(".pyr-shape").style.clipPath = "polygon(" + (50 - 50 * top) + "% 0," + (50 + 50 * top) + "% 0," + (50 + 50 * bot) + "% 100%," + (50 - 50 * bot) + "% 100%)";
    if (SIG) {
      var hl = SIGH * (0.22 + 0.78 * i / N), hr = SIGH * (0.22 + 0.78 * (i + 1) / N), mid = row.querySelector(".pyr-mid");
      mid.style.height = hr + "px"; row.querySelector(".pyr-shape").style.clipPath = "polygon(0 " + (hr - hl) + "px, 100% 0, 100% 100%, 0 100%)";
      row.querySelector(".pyr-shape").style.background = SIGCOL[i]; row.style.setProperty("--c", SIGCOL[i]);
    }
    row.querySelector(".pyr-num").textContent = lvDone ? "✓" : "L" + (i + 1);
    row.querySelector(".pyr-l").textContent = lv.cert ? lv.cert[0] : "Level " + (i + 1);
    var pb = toolBadgeSrc(tool.id, i); if (pb) { var pim = el("img", "pyr-badge"); pim.src = pb; pim.alt = ""; row.querySelector(".pyr-l").prepend(pim); }
    row.querySelector(".pyr-r").textContent = lv.role || lv.title;
    row.addEventListener("click", function (e) { e.preventDefault(); pick(parseInt(this.dataset.i, 10), true); });
    pyr.appendChild(row);
  }
  /* tools with up to 3 levels: a gauge with a needle, like the language pages */
  var gWrap = null, GPAL = N === 3 ? ["#f2d43d", "#f7863a", "#e8253f"] : ["#f2d43d", "#e8253f"];
  if (SIG) { gWrap = el("section", "lg-big tool-gauge"); main.appendChild(gWrap); }
  else if (!tool.single) main.appendChild(pyr);
  function toolGauge(sel) {
    var cx = 100, cy = 100, R = 92, r = 56, gap = 3, out = [], step = 180 / N, PAL = GPAL;
    function pt(a, rad) { var t = a * Math.PI / 180; return [cx + rad * Math.cos(t), cy - rad * Math.sin(t)]; }
    function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
    tool.levels.forEach(function (lv, i) {
      var a0 = 180 - i * step - (i ? gap / 2 : 0), a1 = 180 - (i + 1) * step + (i < N - 1 ? gap / 2 : 0);
      var p0 = pt(a0, R), p1 = pt(a1, R), p2 = pt(a1, r), p3 = pt(a0, r);
      var d = "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + R + " " + R + " 0 0 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1) + " A" + r + " " + r + " 0 0 0 " + p3[0].toFixed(1) + " " + p3[1].toFixed(1) + " Z";
      var soon = typeof toolLevelReady === "function" && !toolLevelReady(tool, i), done = rowsDone(lv.lessons.concat(lv.exam || []));
      var dim = sel !== i && ((sel != null && sel >= 0) || soon);
      out.push('<path class="g-seg' + (sel === i ? " on" : "") + '" data-i="' + i + '" d="' + d + '" fill="' + PAL[i] + '"' + (dim ? ' opacity="' + (soon ? 0.4 : 0.62) + '"' : "") + '><title>' + esc(lv.title) + (soon ? " (coming soon)" : "") + '</title></path>');
      var mc = pt(180 - i * step - step / 2, (R + r) / 2);
      out.push('<text x="' + mc[0].toFixed(1) + '" y="' + (mc[1] + 4).toFixed(1) + '" text-anchor="middle" class="g-num">' + (done ? "✓" : "L" + (i + 1)) + '</text>');
      var words = String(lv.cert ? lv.cert[0] : (lv.role || lv.title)).split(" "), lines = [""];
      words.forEach(function (w) { var l = lines[lines.length - 1]; if (l && (l + " " + w).length > 13) lines.push(w); else lines[lines.length - 1] = l ? l + " " + w : w; });
      var m = pt(180 - i * step - step / 2, R + 18), y0 = m[1] + 4 - (lines.length - 1) * 5.5;
      out.push('<text x="' + m[0].toFixed(1) + '" y="' + y0.toFixed(1) + '" text-anchor="middle" class="g-lbl">' + lines.map(function (l, k) { return '<tspan x="' + m[0].toFixed(1) + '" dy="' + (k ? 11 : 0) + '">' + esc(l.toUpperCase()) + '</tspan>'; }).join("") + '</text>');
    });
    var pos = sel == null || sel < 0 ? -1 : sel, ang = pos < 0 ? 90 : 180 - pos * step - step / 2, tip = pt(ang, R - 12), b1 = pt(ang + 90, 6), b2 = pt(ang - 90, 6);
    out.push('<polygon class="g-needle" points="' + tip[0].toFixed(1) + "," + tip[1].toFixed(1) + " " + b1[0].toFixed(1) + "," + b1[1].toFixed(1) + " " + b2[0].toFixed(1) + "," + b2[1].toFixed(1) + '"/>');
    out.push('<circle class="g-hub" cx="' + cx + '" cy="' + cy + '" r="10"/>');
    return '<svg class="lang-gauge big" viewBox="-50 -26 300 138" role="img" aria-label="' + esc(tool.name) + ' level gauge">' + out.join("") + '</svg>';
  }
  function drawGauge(i) {
    var prev = drawGauge.last; drawGauge.last = i;
    gWrap.innerHTML = toolGauge(i);
    var nd = gWrap.querySelector(".g-needle"), step = 180 / N;
    if (nd && prev != null && prev !== i) {
      var pa = prev < 0 ? 90 : 180 - prev * step - step / 2, na = i < 0 ? 90 : 180 - i * step - step / 2;
      nd.style.transformOrigin = "100px 100px"; nd.style.transformBox = "view-box"; nd.style.transform = "rotate(" + (na - pa) + "deg)";
      nd.getBoundingClientRect(); nd.style.transition = "transform .45s cubic-bezier(.3,1.4,.5,1)"; nd.style.transform = "rotate(0deg)";
    }
    gWrap.querySelectorAll(".g-seg").forEach(function (sg) { sg.addEventListener("click", function () { pick(parseInt(sg.getAttribute("data-i"), 10), true); }); });
  }
  var panel = el("section", "tp-panel"); main.appendChild(panel);

  function pick(i, user) {
    sel = i;
    pyr.querySelectorAll(".pyr-row").forEach(function (r) { r.classList.toggle("on", parseInt(r.dataset.i, 10) === i); });
    pyr.classList.toggle("has-sel", i >= 0);
    if (gWrap) drawGauge(i);
    var color = i >= 0 ? (SIG ? GPAL[i] : tool.levels[i].color) : tool.color;   // gauge tools: the page colour follows the gauge, like the language pages
    document.body.style.setProperty("--c", color); main.style.setProperty("--c", color);
    if (user) history.replaceState(null, "", "tool.html?t=" + tool.id + (i >= 0 ? "&l=" + i : ""));
    panel.innerHTML = "";
    if (i < 0) return;
    var lv = tool.levels[i], c = 0;
    panel.style.setProperty("--c", SIG ? GPAL[i] : lv.color);
    var head = el("div", "tp-head");
    if (lv.cert) {
      head.innerHTML = '<div class="cx-badge"><small></small><b></b></div>';
      head.querySelector(".cx-badge").style.setProperty("--vc", SIG ? GPAL[i] : lv.color);
      head.querySelector("small").textContent = lv.cert[2]; head.querySelector("b").textContent = lv.cert[0];
    } else head.innerHTML = '<div class="tp-lvnum"></div>';
    var info = el("div", "tp-info");
    info.innerHTML = '<p class="lp-track"></p><h2></h2><p class="tp-cert"></p>';
    info.querySelector(".lp-track").textContent = tool.single ? "Lesson" : "Level " + (i + 1) + " of " + N + " · " + (lv.role || "");
    info.querySelector("h2").textContent = lv.title;
    if (lv.cert) { var p = info.querySelector(".tp-cert"); p.textContent = "Certification: " + lv.cert[1] + " (" + lv.cert[2] + ") "; var a = el("a", "", "View in Certifications →"); a.href = "certs.html?q=" + encodeURIComponent(lv.cert[0]); p.appendChild(a); }
    else info.querySelector(".tp-cert").textContent = lv.assess ? "No separate current certification: professional training with practical assessments." : "No exam at this level: just the skills you need on the job.";
    if (!lv.cert) head.querySelector(".tp-lvnum").textContent = "L" + (i + 1);
    if (lv.cert && rowsDone(lv.lessons.concat(lv.exam || []))) { info.appendChild(el("p", "cert-done", "✓ Certification course completed")); head.classList.add("is-done-head"); }
    if (lv.desc) { var dsc = el("p", "tp-lvdesc", lv.desc); info.insertBefore(dsc, info.querySelector(".tp-cert")); }
    var bsrc = toolBadgeSrc(tool.id, i);
    if (bsrc) { var bimg = el("img", "tp-badge-img"); bimg.src = bsrc; bimg.alt = lv.cert ? lv.cert[0] : lv.title; var old = head.querySelector(".cx-badge, .tp-lvnum"); if (old) old.replaceWith(bimg); else head.insertBefore(bimg, head.firstChild); }
    head.appendChild(info); panel.appendChild(head);
    var ab = lv.cert ? certAbout(tool.id + "-" + i) : null; if (ab) panel.appendChild(ab);
    var lvReady = typeof toolLevelReady !== "function" || toolLevelReady(tool, i);
    if (!lvReady) panel.appendChild(soonNote("The lessons for this level are being recorded. Here is a preview of what you will learn."));
    {
    function lessonCard(r) {
      var a = el("a", "lc" + (done[r[0]] ? " done" : "")); a.href = "lesson.html?n=" + encodeURIComponent(r[0]) + "&from=" + encodeURIComponent(tool.id + "-" + i);
      a.innerHTML = '<span class="cl-ico"></span><span class="lc-body"><b></b><small></small></span><span class="lc-tags"></span><span class="lc-check">✓</span>';
      a.querySelector(".cl-ico").textContent = LBL[r[0]];
      a.querySelector("b").textContent = r[1];
      a.querySelector("small").textContent = "Lesson " + LBL[r[0]] + " · 10 min";
      a.querySelector(".lc-tags").appendChild(function () { var w = document.createDocumentFragment(); lessonTags(r[0]).forEach(function (t) { w.appendChild(el("span", "tg " + t[1], t[0])); }); return w; }());
      return a;
    }
    var all = lv.lessons.concat(lv.exam || []);
    all.forEach(function (r) { if (done[r[0]]) c++; });
    panel.appendChild(el("p", "lv-meta", all.length + (all.length === 1 ? " lesson · " : " lessons · ") + c + " / " + all.length + " done"));
    var list = el("div", "lvlist");
    var gi = 0, gleft = 0;
    lv.lessons.forEach(function (r) {
      if (lv.groups && gleft === 0 && lv.groups[gi]) {
        var g = lv.groups[gi++], gl = g[1], gd = 0; gleft = gl;
        var seg = lv.lessons.slice(lv.lessons.indexOf(r), lv.lessons.indexOf(r) + gl); seg.forEach(function (x) { if (done[x[0]]) gd++; });
        var gh = el("div", "grp-head"); gh.innerHTML = "<h2></h2><p></p>"; gh.querySelector("h2").textContent = g[0]; gh.querySelector("p").textContent = gl + " lesson" + (gl > 1 ? "s" : "") + " · " + gd + " / " + gl + " done";
        list.appendChild(gh);
      }
      list.appendChild(lessonCard(r)); if (gleft > 0) gleft--;
    });
    panel.appendChild(list);
    if (lv.exam && lv.exam.length) {
      var ex = el("div", "exam-sec");
      ex.innerHTML = '<div class="exam-head"><span class="exam-ico">📝</span><div><h3></h3><p></p></div></div>';
      ex.querySelector("h3").textContent = lv.cert ? "Exam Preparation · " + lv.cert[0] : (lv.assessTitle || "Practical Assessment · Advanced");
      ex.querySelector("p").textContent = lv.cert ? "Get ready for the " + lv.cert[1] + " exam (" + lv.cert[2] + "): know the format, check every objective, practise, then take a full mock exam." : (lv.assessText || "No separate certification at this level: prove your skills with hands-on scenarios, labs and a final project.");
      if (!lv.cert) ex.querySelector(".exam-ico").textContent = "\uD83D\uDEE0";
      if (lv.examNote) ex.appendChild(el("p", "exam-note", lv.examNote));
      var el2 = el("div", "lvlist"); lv.exam.forEach(function (r) { el2.appendChild(lessonCard(r)); }); ex.appendChild(el2);
      panel.appendChild(ex);
    }
    }
    panel.classList.remove("lv-soon-list"); if (!lvReady) lockLessonCards(panel);
    var nav = el("nav", "lv-nav");
    function nb(j, txt) { var a = el("a", "lv-nl", txt); a.href = "tool.html?t=" + tool.id + "&l=" + j; a.style.setProperty("--c", tool.levels[j].color); a.addEventListener("click", function (e) { e.preventDefault(); pick(j, true); panel.scrollIntoView({ behavior: "smooth", block: "start" }); }); return a; }
    if (!tool.single) nav.appendChild(i > 0 ? nb(i - 1, "← Level " + i) : el("span"));
    if (!tool.single) nav.appendChild(i < N - 1 ? nb(i + 1, "Level " + (i + 2) + " →") : el("span"));
    panel.appendChild(nav);
    if (user) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (tool.single) sel = 0;
  /* after a lesson is ticked from the list: update the pyramid ticks and the panel without reloading */
  window.__progressRefresh = function () {
    try { done = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) { done = {}; }
    pyr.querySelectorAll(".pyr-row").forEach(function (r) { var i = parseInt(r.dataset.i, 10), l = tool.levels[i], d = rowsDone(l.lessons.concat(l.exam || [])); r.classList.toggle("is-done", d); r.querySelector(".pyr-num").textContent = d ? "\u2713" : "L" + (i + 1); });
    if (sel >= 0) pick(sel, false);
  };
  pick(sel, false);
  if (lGiven && !tool.single) setTimeout(function () { panel.scrollIntoView({ block: "start" }); }, 50);
  var y = $("year"); if (y) y.textContent = new Date().getFullYear();
})();
