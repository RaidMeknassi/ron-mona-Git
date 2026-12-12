/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Level page: every lesson of the level as a card. A card opens that lesson on its own page. */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var imLevels = (typeof INTERMEDIATE_LEVELS !== "undefined") ? INTERMEDIATE_LEVELS : [];
  var ALL = LEVELS.concat([LEVEL55, LEVEL54, LEVEL52, LEVEL53]).concat(imLevels).concat((typeof ADVANCED_LEVELS !== "undefined") ? ADVANCED_LEVELS : []).concat([{ id: "l6m", name: INTERMEDIATE.name, title: INTERMEDIATE.title, color: INTERMEDIATE.color }, { id: "l6", name: "Level 7", title: "Advanced Specializations", color: "#f472b6" }]);
  var done = {}; try { done = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) { done = {}; }
  var idx = -1, id = new URLSearchParams(location.search).get("l");
  ALL.forEach(function (x, i) { if (x.id === id) idx = i; });
  if (idx < 0) { location.replace("index.html"); return; }
  if (ALL[idx].id === "l6m") { location.replace("intermediate.html"); return; }
  var lv = ALL[idx], isPaths = lv.id === "l6";
  document.title = lv.name + " · " + lv.title + " · 10-Minute IT Roadmap";
  document.body.style.setProperty("--c", lv.color);
  $("lv-badge").textContent = lv.name; $("lv-title").textContent = lv.title;
  var soonLv = typeof isLive === "function" && !isLive(lv.id);   // module not released yet: lessons are shown greyed and locked
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function tag(t, cls) { return el("span", "tg " + cls, t); }
  var list = $("level-list");
  /* objective of the whole level, above the lessons */
  (function () {
    var goals = (typeof LEVEL_OBJECTIVES !== "undefined" && LEVEL_OBJECTIVES[lv.id]) || null;
    if (!goals || isPaths) return;
    var ob = el("div", "obj-box"); ob.appendChild(el("h3", "", "🎯 Objective"));
    ob.appendChild(el("p", "", "By the end of this level you will be able to:"));
    var ul = el("ul"); goals.forEach(function (g) { ul.appendChild(el("li", "", g)); }); ob.appendChild(ul);
    var lw = typeof LEVEL_WHY !== "undefined" && LEVEL_WHY[lv.id]; if (lw) whyRows(ob, null, lw[1]);
    list.parentNode.insertBefore(ob, list);
  })();

  if (TRACKS[lv.id]) {
    var groups = TRACKS[lv.id], total = 0;
    $("lv-bar").style.display = "none";
    list.className = "lvlist groups";
    if (lv.id === "l8") { var note = el("p", "lv-note", "You work through real attacks step by step, only inside safe practice labs that we provide. Never try these techniques on systems you do not own or have written permission to test."); list.parentNode.insertBefore(note, list); }
    else { var note7 = el("p", "lv-note", "Pick the career you want. Each group is a set of paths, from beginner to advanced."); list.parentNode.insertBefore(note7, list); }
    groups.forEach(function (g, gi) {
      var head = el("div", "grp-head"); head.style.setProperty("--c", g.color);
      head.innerHTML = "<h2></h2><p></p>"; head.querySelector("h2").textContent = g.name; head.querySelector("p").textContent = g.blurb; list.appendChild(head);
      g.paths.forEach(function (pt, pi) {
        total++;
        var a = el("div", "lc is-soon"); a.style.setProperty("--c", g.color);
        a.innerHTML = '<span class="lc-dot"></span><span class="lc-body"><b></b><small></small></span><span class="lc-tags"><span class="tg t-soon">Coming soon</span></span>';
        a.querySelector("b").textContent = pt.name; a.querySelector("small").textContent = pt.topics.length + " topics";
        list.appendChild(a);
      });
    });
    $("lv-meta").textContent = groups.length + " groups \u00B7 " + total + " paths";
  } else if (isPaths) {
    $("lv-bar").style.display = "none"; $("lv-meta").textContent = PATHS.length + " paths · choose one";
    /* the specializations as a colour ring */
    var NS = "http://www.w3.org/2000/svg", C = 450, RO = 430, RI = 185, N = PATHS.length;
    var ICON = [
      '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L15.5 9.5"/>',
      '<rect x="9.5" y="3" width="5" height="4" rx="1"/><rect x="3" y="17" width="5" height="4" rx="1"/><rect x="16" y="17" width="5" height="4" rx="1"/><path d="M12 7v4M12 11l-6.5 6M12 11l6.5 6"/>',
      '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M7.5 7h.01M7.5 17h.01M12 10v4"/>',
      '<path d="M7 18a4 4 0 0 1-.6-7.9 5.5 5.5 0 0 1 10.6-1.2A4.5 4.5 0 0 1 17 18z"/>',
      '<path d="M6 9a3 3 0 1 0 0 6c4 0 6-6 12-6a3 3 0 1 1 0 6c-6 0-8-6-12-6z"/>',
      '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"/>',
      '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
      '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20c0 1.5-2 2-5 2"/>',
      '<path d="M4 21V5l8-2v18M12 8h8v13M7 9h2M7 13h2M7 17h2M15 12h2M15 16h2M3 21h18"/>'];
    var SHORT = { "Data and Artificial Intelligence": "Data and AI", "DevOps and Automation": "DevOps and Automation", "IT Support Engineering": "IT Support" };
    function pt(r, deg) { var t = deg * Math.PI / 180; return [C + r * Math.cos(t), C + r * Math.sin(t)]; }
    var svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 900 900"); svg.setAttribute("class", "sp-ring"); svg.setAttribute("role", "list");
    PATHS.forEach(function (p, i) {
      var a0 = -90 + i * 360 / N, a1 = a0 + 360 / N, mid = (a0 + a1) / 2, o0 = pt(RO, a0), o1 = pt(RO, a1), i1 = pt(RI, a1), i0 = pt(RI, a0);
      var g = document.createElementNS(NS, "a"); g.setAttribute("href", "spec.html?s=" + i); g.setAttribute("class", "sp-seg"); g.style.setProperty("--c", p.color); g.setAttribute("role", "listitem");
      var d = "M" + o0 + " A" + RO + " " + RO + " 0 0 1 " + o1 + " L" + i1 + " A" + RI + " " + RI + " 0 0 0 " + i0 + " Z";
      var path = document.createElementNS(NS, "path"); path.setAttribute("d", d); g.appendChild(path);
      var m = pt((RO + RI) / 2, mid), label = SHORT[p.name] || p.name, words = label.split(" "), lines = [], cur = "";
      words.forEach(function (w) { if ((cur + " " + w).trim().length > 13 && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }); lines.push(cur);
      var ic = document.createElementNS(NS, "g"); ic.setAttribute("class", "sp-ico"); ic.setAttribute("transform", "translate(" + (m[0] - 21) + " " + (m[1] - 38 - lines.length * 11) + ") scale(1.75)"); ic.innerHTML = PATHS[i].name === "Artificial Intelligence" ? '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' : (ICON[i] || ICON[0]); g.appendChild(ic);
      var tx = document.createElementNS(NS, "text"); tx.setAttribute("x", m[0]); tx.setAttribute("text-anchor", "middle");
      lines.forEach(function (ln, k) { var ts = document.createElementNS(NS, "tspan"); ts.setAttribute("x", m[0]); ts.setAttribute("y", m[1] + 28 - lines.length * 11 + k * 24); ts.textContent = ln; tx.appendChild(ts); });
      g.appendChild(tx);
      var ti = document.createElementNS(NS, "title"); ti.textContent = p.name; g.appendChild(ti);
      svg.appendChild(g);
    });
    var ct = document.createElementNS(NS, "text"); ct.setAttribute("class", "sp-center"); ct.setAttribute("text-anchor", "middle");
    [["Specializations", 450, 440, "sp-c1"], ["Choose one path", 450, 480, "sp-c2"]].forEach(function (r) { var ts = document.createElementNS(NS, "tspan"); ts.setAttribute("x", r[1]); ts.setAttribute("y", r[2]); ts.setAttribute("class", r[3]); ts.textContent = r[0]; ct.appendChild(ts); });
    svg.appendChild(ct);
    var wrap = el("div", "sp-ring-wrap"); wrap.appendChild(svg); list.appendChild(wrap);
  } else {
    var c = 0;
    lv.lessons.forEach(function (row, rk) {
      (lv.sections || []).forEach(function (sc) { if (sc.from === rk) list.appendChild(el("h3", "adv-sec", sc.title)); });
      var n = row[0], a = el("a", "lc" + (done[n] ? " done" : "")); a.href = "lesson.html?n=" + encodeURIComponent(n) + "&from=" + encodeURIComponent(lv.id);
      if (done[n]) c++;
      a.innerHTML = '<span class="ico"></span><span class="lc-body"><b></b><small></small></span><span class="lc-tags"></span><span class="lc-check">✓</span>';
      var iconSrc = /^im\d+\./.test(n) ? "assets/lesson-icons/" + n + ".png" : "assets/lesson-icons/" + n + ".png";
      a.querySelector(".ico").innerHTML = '<img src="' + iconSrc + '" alt="" width="28" height="28" style="border-radius:8px;vertical-align:middle;">';
      (function (ic, lab) { var im = ic.querySelector("img"); if (im) im.onerror = function () { ic.textContent = lab; ic.style.fontWeight = "800"; ic.style.fontSize = "12px"; }; })(a.querySelector(".ico"), (lv.lbl ? lv.lbl(rk) : (LBL[n] || n)));
      a.querySelector("b").textContent = row[1]; a.querySelector("small").textContent = "Lesson " + (lv.lbl ? lv.lbl(rk) : (LBL[n] || n)) + " · 10 min";
      var tg = a.querySelector(".lc-tags"), has = LESSON_PAGES[n] || VIDEOS[n];
      if (has) tg.appendChild(tag("Lesson", "t-les"));
      if (QUIZZES[n]) tg.appendChild(tag("Quiz", "t-quiz"));
      if (hasLab(n)) tg.appendChild(tag("Lab", "t-lab"));
      if (!has && !QUIZZES[n] && !hasLab(n)) { tg.appendChild(tag("Coming soon", "t-soon")); if (typeof markSoon === "function") { markSoon(a); a.classList.add("lc-one-soon"); } }
      list.appendChild(a);
    });
    $("lv-meta").textContent = lv.lessons.length + " lessons · " + c + " / " + lv.lessons.length + " done";
    document.querySelector("#lv-bar i").style.width = (c / lv.lessons.length * 100) + "%";
    /* ticking a lesson (tick.js) recounts from the level's own data, so locked "coming soon" cards still count */
    if (!soonLv) window.__progressRefresh = function () {
      var dm = {}; try { dm = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) {}
      var cc = 0; lv.lessons.forEach(function (r) { if (dm[r[0] || r.n]) cc++; });
      $("lv-meta").textContent = lv.lessons.length + " lessons · " + cc + " / " + lv.lessons.length + " done";
      document.querySelector("#lv-bar i").style.width = (cc / lv.lessons.length * 100) + "%";
      list.querySelectorAll("a.lc").forEach(function (x) { var m = /[?&]n=([^&]+)/.exec(x.getAttribute("href") || ""); if (m) x.classList.toggle("done", !!dm[decodeURIComponent(m[1])]); });
    };
    if (soonLv) {
      $("lv-meta").textContent = "\uD83D\uDEA7 Coming soon \u00B7 " + lv.lessons.length + " lessons"; $("lv-bar").style.display = "none";
      list.classList.add("lv-soon-list"); list.querySelectorAll("a.lc").forEach(function (x) { markSoon(x); });
      var bn = el("div", "soon-banner"); bn.innerHTML = "<b>\uD83D\uDEA7 Coming soon</b><span>This module is still being recorded. Here is a preview of its lessons. They will open as soon as they are ready.</span>";
      list.parentNode.insertBefore(bn, list);
    }

    var lbx = (typeof levelLabsBox === "function") ? levelLabsBox(lv.id) : null;   // practice labs that fit this module
    if (lbx) { var lh = el("h3", "cert-rec-title", "\uD83E\uDDEA Practice labs for this module"); var lwrap = el("div", "lv-toolsbox"); lwrap.appendChild(lh); lwrap.appendChild(lbx); list.parentNode.insertBefore(lwrap, list.nextSibling); }
    var tbx = levelToolsBox(lv.id);
    if (tbx) { var th = el("h3", "cert-rec-title", (/^(im\d+|adv-)/.test(lv.id) ? "\uD83D\uDEE0 Recommended tools to learn" : "\uD83D\uDEE0 Tools for this level")); var wrap = el("div", "lv-toolsbox"); wrap.appendChild(th); wrap.appendChild(tbx); list.parentNode.insertBefore(wrap, list.nextSibling); }
    var cw = (typeof comptiaLevelBox === "function") ? comptiaLevelBox(lv.id) : null;   // CompTIA certificate(s) recommended for this level / module
    if (cw) list.parentNode.insertBefore(cw, list.nextSibling);
    var lgb = (/^im\d+$/.test(lv.id) && typeof langSuggestBox === "function") ? langSuggestBox(lv.id) : null;
    if (lgb) { var lt = lgb.querySelector(".lang-sugg-t"); if (lt) lt.remove(); var lhh = lgb.querySelector(".lang-sugg-h"); if (lhh) lhh.style.textAlign = "left"; lgb.className = "lang-sugg lv-langbox"; var lh = el("h3", "cert-rec-title", "\uD83D\uDCBB Languages to learn"); var lw = el("div", "lv-toolsbox"); lw.appendChild(lh); lw.appendChild(lgb); list.parentNode.insertBefore(lw, list.nextSibling); }
  }
  /* previous / next level stay inside the same section (Beginner, Intermediate or Advanced) and the back link goes to that section */
  var section = /^im\d+$/.test(lv.id) ? imLevels : /^adv-/.test(lv.id) ? ((typeof ADVANCED_LEVELS !== "undefined") ? ADVANCED_LEVELS : []) : LEVELS.concat([LEVEL55, LEVEL54, LEVEL52, LEVEL53]);
  var si = section.indexOf(lv); if (si < 0) section = [lv], si = 0;
  var backEl = document.querySelector(".lvhero .back");
  if (backEl) {
    var bl = "Back to the road map";
    if (/^im\d+$/.test(lv.id)) { backEl.href = "intermediate.html"; bl = "Back to Intermediate"; } else if (/^adv-/.test(lv.id)) { backEl.href = "advanced.html"; bl = "Back to Advanced"; }
    backEl.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
    backEl.title = bl; backEl.setAttribute("aria-label", bl); backEl.classList.add("back-icon"); backEl.style.setProperty("--c", lv.color);
  }
  if (isPaths) { if (backEl) backEl.style.display = "none"; $("lv-badge").style.display = "none"; }   // Specializations is a top-menu page: no back button, no level number
  var nav = $("lv-nav"), prev = section[si - 1], next = section[si + 1];
  nav.classList.add("lp-foot");
  var ICON_PREV = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var ICON_NEXT = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  function nl(x, dir) {
    var a = el("a", "lp-btn lp-arrow lp-" + dir); a.href = "level.html?l=" + x.id; a.innerHTML = dir === "prev" ? ICON_PREV : ICON_NEXT;
    var lbl = (dir === "prev" ? "Previous: " : "Next: ") + x.name + " \u00B7 " + x.title; a.title = lbl; a.setAttribute("aria-label", lbl); a.style.setProperty("--c", x.color); nav.appendChild(a);
  }
  if (prev) nl(prev, "prev"); else nav.appendChild(el("span", "lp-arrow-gap"));
  var midTxt = /^im\d+$/.test(lv.id) ? ["All Intermediate modules", "intermediate.html"] : /^adv-/.test(lv.id) ? ["All Advanced modules", "advanced.html"] : ["Road map", "index.html#map"];
  var mid = el("a", "lp-btn lp-mid", midTxt[0]); mid.href = midTxt[1]; mid.style.setProperty("--c", lv.color); nav.appendChild(mid);
  if (next) nl(next, "next"); else nav.appendChild(el("span", "lp-arrow-gap"));
  if (isPaths) nav.style.display = "none";   // Specializations page: no "Road map" button under the ring
  var y = $("year"); if (y) y.textContent = new Date().getFullYear();
})();
