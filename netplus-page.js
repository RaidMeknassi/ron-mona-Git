/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* CompTIA Network+ (N10-009) course page: the 5 official exam domains as cards; click one to see its lessons. */
/* renderNetplusCourse(main): draws the Network+ course (progress, domain cards, lesson list) inside `main`.
   Used on the CompTIA page under the Network+ card; URLs stay on comptia.html (?d=N#network). */
function renderNetplusCourse(main, course, hash) {
  var C = course || NETPLUS_COURSE, H = hash || "network"; main.innerHTML = "";
  var done = {}; try { done = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) { done = {}; }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function cnt(rows) { var c = 0; rows.forEach(function (r) { if (done[r[0]]) c++; }); return c; }
  var all = []; C.domains.forEach(function (d) { all = all.concat(d.lessons); });
  var qs = new URLSearchParams(location.search), sel = parseInt(qs.get("d"), 10);
  if (!(sel >= 1 && sel <= C.domains.length)) sel = 0;

  var hero = el("section", "np-head");
  hero.innerHTML = '<span class="badge">Full certification course</span><h2></h2><p class="tp-desc"></p><p class="tp-note"></p>' +
    '<div class="np-total"><div class="lv-bar"><i></i></div><small></small></div>';
  hero.querySelector("h2").textContent = C.name + " course";
  hero.querySelector(".tp-desc").textContent = C.desc;
  hero.querySelector(".tp-note").textContent = C.note;
  function drawTotal() { var tc = cnt(all);
    hero.querySelector(".np-total i").style.width = (tc / all.length * 100) + "%";
    hero.querySelector(".np-total small").textContent = all.length + " lessons · " + tc + " / " + all.length + " done" + (tc === all.length ? " · ✓ course completed" : ""); }
  drawTotal();
  main.appendChild(hero);

  main.appendChild(el("p", "pyr-hint", C.parts ? "The exam domains of both exams. Click a card to see its lessons." : "The " + (C.domains.length - 1) + " exam domains, then the exam assessment. Click a card to see its lessons."));
  var grid = el("section", "np-grid"); main.appendChild(grid);
  var panel = el("section", "tp-panel"); main.appendChild(panel);

  function drawGrid() { grid.innerHTML = ""; var lastCore = 0; C.domains.forEach(function (d, i) {
    if (C.parts && d.core !== lastCore) { lastCore = d.core; var ph = el("h3", "np-part", C.parts[d.core]); ph.style.cssText = "grid-column:1/-1;margin:14px 0 2px;font-size:17px"; grid.appendChild(ph); }
    var c = cnt(d.lessons), a = el("a", "np-dom" + (c === d.lessons.length ? " is-done" : "")); a.href = "comptia.html?d=" + (i + 1) + "#" + H; a.style.setProperty("--c", d.color); a.dataset.i = i + 1;
    a.innerHTML = '<span class="np-code"></span><span class="np-w"></span><h3></h3><p></p><div class="lv-bar"><i></i></div><small></small>';
    a.querySelector(".np-code").textContent = C.parts ? "C" + d.core + " · " + d.code : d.code; a.querySelector(".np-w").textContent = d.exam ? "Practice" : d.weight + " of exam"; if (d.exam) a.classList.add("np-exam");
    a.querySelector("h3").textContent = d.title; a.querySelector("p").textContent = d.desc;
    a.querySelector(".lv-bar i").style.width = (c / d.lessons.length * 100) + "%";
    a.querySelector("small").textContent = d.exam ? (C.examNote || "20-question quiz + 90-question mock exam") : d.lessons.length + " lessons · " + c + " done";
    a.addEventListener("click", function (e) { e.preventDefault(); pick(i + 1, true); });
    grid.appendChild(a);
  }); }
  drawGrid();

  function lessonCard(r) {
    var a = el("a", "lc" + (done[r[0]] ? " done" : "")); a.href = "lesson.html?n=" + encodeURIComponent(r[0]);
    a.innerHTML = '<span class="ico"></span><span class="lc-body"><b></b><small></small></span><span class="lc-tags"></span><span class="lc-check">✓</span>';
    var ic = a.querySelector(".ico"); ic.innerHTML = '<img src="assets/lesson-icons/' + r[0] + '.png" alt="" width="28" height="28" style="border-radius:8px;vertical-align:middle;">';
    ic.querySelector("img").onerror = function () { ic.textContent = LBL[r[0]]; ic.style.fontWeight = "800"; ic.style.fontSize = "12px"; };
    a.querySelector("b").textContent = r[1]; a.querySelector("small").textContent = /^np\.6\./.test(r[0]) ? (r[0] === "np.6.2" ? "90 questions · 90 min" : "20 questions · about 20 min") : (/^(ap|tp|cp)\.e|\.q$/.test(r[0]) ? r[3] : "Lesson " + LBL[r[0]] + " · " + (r[3] || "5 min"));
    lessonTags(r[0]).forEach(function (t) { a.querySelector(".lc-tags").appendChild(el("span", "tg " + t[1], t[0])); });
    return a;
  }
  function pick(i, user) {
    sel = i;
    grid.querySelectorAll(".np-dom").forEach(function (a) { a.classList.toggle("on", +a.dataset.i === i); });
    grid.classList.toggle("has-sel", i > 0);
    var col = i > 0 ? C.domains[i - 1].color : C.color;
    main.style.setProperty("--c", col); panel.style.setProperty("--c", col);
    if (user) try { history.replaceState(null, "", "comptia.html" + (i > 0 ? "?d=" + i : "") + "#" + H); } catch (e) {}
    panel.innerHTML = "";
    if (!i) return;
    var d = C.domains[i - 1], c = cnt(d.lessons);
    var head = el("div", "tp-head"); head.innerHTML = '<div class="tp-lvnum"></div><div class="tp-info"><p class="lp-track"></p><h2></h2><p class="tp-cert"></p></div>';
    head.querySelector(".tp-lvnum").textContent = d.exam ? "✓" : (C.parts ? d.core + "." + d.n : d.code);
    head.querySelector(".lp-track").textContent = d.exam ? "Exam assessment · test yourself" : (C.parts ? C.parts[d.core] + " · " : "") + "Domain " + d.code + " · " + d.weight + " of the exam";
    head.querySelector("h2").textContent = d.title;
    head.querySelector(".tp-cert").textContent = d.lessons.length + " lessons · " + c + " / " + d.lessons.length + " done";
    panel.appendChild(head);
    var goals = typeof LEVEL_OBJECTIVES !== "undefined" && LEVEL_OBJECTIVES[C.id + "-" + i];
    if (goals) { var ob = el("div", "obj-box"); ob.appendChild(el("h3", "", "🎯 Objective")); ob.appendChild(el("p", "", "By the end of this domain you will be able to:")); var ul = el("ul"); goals.forEach(function (g) { ul.appendChild(el("li", "", g)); }); ob.appendChild(ul); var lw = typeof LEVEL_WHY !== "undefined" && LEVEL_WHY[C.id + "-" + i]; if (lw) whyRows(ob, null, lw[1]); panel.appendChild(ob); }
    var list = el("div", "lvlist"); d.lessons.forEach(function (r) { list.appendChild(lessonCard(r)); }); panel.appendChild(list);
    var nav = el("nav", "lv-nav");
    function nb(j, txt) { var a = el("a", "lv-nl", txt); a.href = "comptia.html?d=" + j + "#" + H; a.style.setProperty("--c", C.domains[j - 1].color); a.addEventListener("click", function (e) { e.preventDefault(); pick(j, true); panel.scrollIntoView({ behavior: "smooth" }); }); return a; }
    nav.appendChild(i > 1 ? nb(i - 1, "← " + C.domains[i - 2].title) : el("span"));
    nav.appendChild(i < C.domains.length ? nb(i + 1, C.domains[i].title + " →") : el("span"));
    panel.appendChild(nav);
    if (user) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  pick(sel, false);
  /* ticking a lesson's circle (tick.js) redraws every count, bar and ✓ straight away, no refresh needed */
  window.__progressRefresh = function () {
    try { done = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) { done = {}; }
    drawTotal(); drawGrid(); pick(sel, false);
  };
  if (sel) setTimeout(function () { panel.scrollIntoView({ block: "start" }); }, 200);
}
