/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
(function () {
  var road = document.getElementById("road");
  var svg = document.getElementById("road-lines");
  var levelsEl = document.getElementById("map");
  var overlay = document.getElementById("overlay");
  var current = null;
  var LEVEL_MODE = false;

  // ----- saved progress (stays in this browser only) -----
  var KEY = "itroadmap-v2-done";
  var done = {};
  try { done = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { done = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} }

  var entries = [];   // 0..5 = Levels 0-5, 6 = Level 6 (paths)
  var total = 0;

  var LEVEL6 = { id: "l6", desc: "Choose a professional career path and develop deeper technical skills.", name: "Stage 3", title: "Advanced Specializations", color: "#f472b6" };

  // ----- level chips (jump links) -----
  var chips = document.getElementById("chips");
  if (chips) LEVELS.concat([LEVEL55, LEVEL54, LEVEL52, LEVEL53, INTERMEDIATE, LEVEL6]).forEach(function (lv) {
    var a = document.createElement("a");
    a.href = "#" + lv.id;
    a.style.setProperty("--c", lv.color);
    a.innerHTML = "<i></i>" + lv.name;
    chips.appendChild(a);
  });

  // ----- containers: trunk (Levels 0-2), three branches (Levels 3-5), final (Level 6) -----
  var trunk = document.createElement("div");   trunk.className = "trunk";
  var branches = document.createElement("div"); branches.className = "branches";
  var l5El = document.createElement("div");  l5El.className = "final l5";
  var l55El = document.createElement("div"); l55El.className = "final l55";
  var l54El = document.createElement("div"); l54El.className = "final l54";
  var l52El = document.createElement("div"); l52El.className = "final l52";
  var l53El = document.createElement("div"); l53El.className = "final l53";
  var l56El = document.createElement("div"); l56El.className = "final l56";
  // ITIL Foundation: clickable node, hover shows its course levels and lessons
  var certEl = document.createElement("div"); certEl.className = "final cert-rec-node";
  var certLv = document.createElement("div"); certLv.className = "lv cert-lv"; certLv.style.setProperty("--c", ITIL_COURSE.color);
  certLv.innerHTML = '<a class="cert-node-card" href="course.html?c=itil">' + itilBadgeImg("foundation", 76) + '<div class="cert-node-text"><b>ITIL Foundation</b><span>Recommended Certification · ' + ITIL_COURSE.levels.length + ' levels</span></div></a>' +
    '<div class="flyout"><div class="flyout-card"><div class="fl-head">ITIL Foundation · Course</div><div class="fl-list"></div></div></div>';
  (function () {
    var list = certLv.querySelector(".fl-list");
    ITIL_COURSE.levels.forEach(function (lv, i) {
      var h = document.createElement("a"); h.className = "fl-group fl-group-link"; h.href = "course.html?c=itil#lv" + i; h.textContent = "Level " + (i + 1) + " · " + lv.title; list.appendChild(h);
      lv.lessons.forEach(function (r) {
        var b = document.createElement("a"); b.className = "fl-item fl-sub"; b.href = "lesson.html?n=" + encodeURIComponent(r[0]);
        b.innerHTML = '<span class="fl-dot"></span><span class="fl-title"></span>'; b.querySelector(".fl-title").textContent = r[1]; list.appendChild(b);
      });
    });
  })();
  (function () { var r = []; ITIL_COURSE.levels.forEach(function (l) { r = r.concat(l.lessons); }); if (rowsDone(r)) certLv.querySelector(".cert-node-card").classList.add("is-done"); })();
  function comptiaCard(id, name) {   // recommended CompTIA certificate card (opens the CompTIA roadmap)
    var a = document.createElement("a"); a.className = "cert-node-card ct-tree"; a.href = "comptia.html#" + id;
    a.innerHTML = '<img class="cr-badge" src="assets/comptia/' + id + '.png" alt="" width="58" height="58"><div class="cert-node-text"><b></b><span>Recommended Certification</span></div>';
    a.querySelector("b").textContent = "CompTIA " + name; a.addEventListener("click", function (e) { e.stopPropagation(); }); return a;
  }
  var certPair = document.createElement("div"); certPair.className = "cert-pair";
  certPair.appendChild(certLv); if (typeof comptiaRecNode === "function") certPair.appendChild(comptiaRecNode("l5"));
  certEl.appendChild(certPair);
  var certCard = certPair;   // the lines go to / from the whole pair (ITIL Foundation + CompTIA A+)
  var certLink = certLv.querySelector(".cert-node-card");

  // Essential tools: every tool opens its own page
  var toolsEl = document.createElement("div"); toolsEl.className = "final tools-rec-node";
  toolsEl.innerHTML = '<div class="tools-node-card tools-icons-only"><a class="tools-node-header" href="tools.html"><b>Advanced paths you can pursue</b></a><p class="tool-hint">Like ITIL, ITSM or service desk work? Pick the platform you enjoy most and follow its path from certification to senior administrator.</p><div class="tool-icons"></div></div>';
  (function () {
    var box = toolsEl.querySelector(".tool-icons");
    ["servicenow", "jira", "microsoft365", "googleworkspace", "slack"].forEach(function (id) {   // tools with advanced certification paths
      var t = TOOLS.filter(function (x) { return x.id === id; })[0]; if (!t) return;
      var a = document.createElement("a"); a.className = "tool-icon"; a.href = "tool.html?t=" + t.id; a.title = t.name; a.setAttribute("aria-label", t.name); a.style.setProperty("--tc", t.color);
      a.innerHTML = '<img src="assets/tool-icons/' + t.id + '.png" alt="" width="52" height="52">';
      var nm = { servicenow: "ServiceNow Admin", jira: "Jira Service Mgmt", microsoft365: "Microsoft 365 Admin", googleworkspace: "Google Workspace Admin", slack: "Slack Admin" }[t.id] || t.name;
      var wr = document.createElement("div"); wr.className = "tool-wrap"; wr.appendChild(a); var lb = document.createElement("span"); lb.className = "tool-label"; lb.textContent = nm; wr.appendChild(lb);
      box.appendChild(wr);
    });
  })();
  var toolsCard = toolsEl.querySelector(".tools-node-card");

  var midEl = document.createElement("div");  midEl.className = "final l6m";
  var finalEl = document.createElement("div");  finalEl.className = "final";
  midEl.style.display = "none"; finalEl.style.display = "none";   // Intermediate / Advanced have their own pages now: not part of the beginner tree
  var trackEl = document.createElement("div");  trackEl.className = "final track";
  if (levelsEl) { levelsEl.appendChild(trunk); levelsEl.appendChild(branches); levelsEl.appendChild(l5El); levelsEl.appendChild(certEl); levelsEl.appendChild(l55El); levelsEl.appendChild(l54El); levelsEl.appendChild(l52El); levelsEl.appendChild(l53El); levelsEl.appendChild(l56El); levelsEl.appendChild(toolsEl); levelsEl.appendChild(midEl); levelsEl.appendChild(finalEl); levelsEl.appendChild(trackEl); }

  function closeAll(except) {
    entries.forEach(function (en) { if (en.lv !== except) en.lv.classList.remove("open"); });
  }

  function makeLevel(info, container, flip) {
    var lv = document.createElement("div");
    lv.className = "lv" + (flip ? " flip" : "");
    lv.id = info.id;
    lv.style.setProperty("--c", info.color);
    lv.innerHTML =
      '<button type="button" class="lv-card" aria-haspopup="true">' +
        '<span class="badge"></span>' +
        '<img class="im-icon" src="assets/beg-icons/' + info.id + '.png" alt="" aria-hidden="true" width="72" height="72" onerror="this.remove()">' +
        '<h2></h2><p class="lv-desc"></p><div class="lv-meta"></div>' +
        '<div class="lv-bar"><i></i></div>' +
      '</button>' +
      '<div class="flyout"><div class="flyout-card"><div class="fl-head"></div><div class="fl-list"></div></div></div>';
    lv.querySelector(".badge").textContent = info.name;
    var dEl = lv.querySelector(".lv-desc"); if (info.desc) dEl.textContent = info.desc; else dEl.remove();
    lv.querySelector("h2").textContent = info.title;
    lv.querySelector(".fl-head").textContent = info.name + " · " + info.title;
    container.appendChild(lv);

    var card = lv.querySelector(".lv-card");
    card.addEventListener("click", function (e) {
      e.stopPropagation();
      location.href = info.href || ("level.html?l=" + info.id);
    });

    var en = { info: info, lv: lv, card: card, metaEl: lv.querySelector(".lv-meta"),
               barEl: lv.querySelector(".lv-bar i"), barWrap: lv.querySelector(".lv-bar"), items: [] };
    if ((info.id === "l2" || info.id === "l3" || info.id === "l4" || info.id === "l52") && typeof comptiaRecNode === "function") { en.tail = comptiaRecNode(info.id); lv.insertBefore(en.tail, lv.querySelector(".flyout")); if (info.id === "l52") { en.tail.style.position = "relative"; en.tail.style.zIndex = "3"; en.tail.style.background = "#150b1d"; } }   // Tech+ fits after Levels 0-2
    if ((info.id === "l2" || info.id === "l4") && typeof levelToolsBox === "function") {
      var rtb = levelToolsBox(info.id);
      if (rtb) { var rtt = document.createElement("div"); rtt.className = "lang-sugg-t"; rtt.textContent = "Recommended tools to learn"; rtb.insertBefore(rtt, rtb.firstChild); rtb.querySelectorAll(".tools-group-title").forEach(function (x) { x.remove(); }); rtb.classList.add("ct-rec"); lv.insertBefore(rtb, lv.querySelector(".flyout")); en.tail = rtb; }   // tree lines start below the tool box
    }
    entries.push(en);
    return en;
  }

  // Levels 0-5: lessons
  if (!LEVEL_MODE) LEVELS.forEach(function (lv, li) {
    var en = makeLevel(lv, li < 3 ? trunk : (li < 5 ? branches : l5El), li === 4);
    var list = en.lv.querySelector(".fl-list");
    if (lv.jobReady && lv.id !== "l5") { var fl = document.createElement("span"); fl.className = "job-tag"; fl.textContent = "\u2714 " + lv.jobReady; en.card.appendChild(fl); }
    lv.lessons.forEach(function (row, rk) {
      var lesson = { n: row[0], title: row[1], lab: !!row[2], level: lv, tool: !!row[3] };
      total++;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "fl-item";
      b.innerHTML = '<span class="ico"></span><span class="fl-num"></span><span class="fl-title"></span>' + (hasLab(lesson.n) ? '<span class="fl-lock" title="Has a lab">🧪</span>' : "");
      b.querySelector(".fl-num").textContent = lv.lbl ? lv.lbl(rk) : (LBL[lesson.n] || lesson.n);
      var ic = b.querySelector(".ico"); ic.style.setProperty("--c", lv.color);
      ic.innerHTML = '<img src="assets/lesson-icons/' + lesson.n + '.png" alt="" width="28" height="28" style="border-radius:8px;vertical-align:middle;">';
      b.querySelector(".fl-title").textContent = lesson.title;
      b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "lesson.html?n=" + encodeURIComponent(lesson.n) + "&from=" + encodeURIComponent(lv.id); });
      list.appendChild(b);
      if (typeof isUnready === "function" && isUnready(lesson.n)) b = soonItem(b);
      en.items.push({ el: b, lesson: lesson });
    });
  });

  // Level 6: Intermediate (opens its own path-tree page)
  if (!LEVEL_MODE) (function () {
    var info = { id: INTERMEDIATE.id, desc: INTERMEDIATE.desc, name: INTERMEDIATE.name, title: INTERMEDIATE.title, color: INTERMEDIATE.color, href: "intermediate.html" };
    var en = makeLevel(info, midEl, false), list = en.lv.querySelector(".fl-list");
    en.barWrap.style.display = "none";
    INTERMEDIATE.items.forEach(function (it) {
      var b = document.createElement("button"); b.type = "button"; b.className = "fl-item"; b.style.setProperty("--c", info.color);
      b.innerHTML = '<span class="fl-dot"></span><span class="fl-title"></span>'; b.querySelector(".fl-title").textContent = it[0];
      b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "intermediate.html"; });
      list.appendChild(b);
    });
    en.metaEl.textContent = INTERMEDIATE.items.length + " topics \u00B7 coming soon";
  })();

  // Level 7: specialization paths
  if (!LEVEL_MODE) (function () {
    var en = makeLevel(LEVEL6, finalEl, false);
    var list = en.lv.querySelector(".fl-list");
    en.barWrap.style.display = "none";
    en.metaEl.textContent = PATHS.length + " paths · choose one";
    PATHS.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "fl-item";
      b.style.setProperty("--c", p.color);
      b.innerHTML = '<span class="fl-dot"></span><span class="fl-title"></span>';
      b.querySelector(".fl-title").textContent = p.name;
      b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "spec.html?s=" + PATHS.indexOf(p); });
      list.appendChild(b);
    });
  })();

  // Level 5.5: IT Support Fundamentals (entries[8], placed after the ITIL box)
  if (!LEVEL_MODE) [LEVEL55].forEach(function (lv) {
    var en = makeLevel(lv, l55El, false);
    var list = en.lv.querySelector(".fl-list");
    if (lv.jobReady) { var fl = document.createElement("span"); fl.className = "job-tag"; fl.textContent = "\uD83D\uDD12 " + lv.jobReady; en.card.appendChild(fl); }
    lv.lessons.forEach(function (row, rk) {
      var lesson = { n: row[0], title: row[1], lab: !!row[2], level: lv, tool: !!row[3] };
      total++;
      var b = document.createElement("button");
      b.type = "button"; b.className = "fl-item";
      b.innerHTML = '<span class="ico"></span><span class="fl-num"></span><span class="fl-title"></span>' + (hasLab(lesson.n) ? '<span class="fl-lock" title="Has a lab">🧪</span>' : "");
      b.querySelector(".fl-num").textContent = lv.lbl ? lv.lbl(rk) : (LBL[lesson.n] || lesson.n);
      var ic = b.querySelector(".ico"); ic.style.setProperty("--c", lv.color);
      ic.innerHTML = '<img src="assets/lesson-icons/' + lesson.n + '.png" alt="" width="28" height="28" style="border-radius:8px;vertical-align:middle;">';
      b.querySelector(".fl-title").textContent = lesson.title;
      b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "lesson.html?n=" + encodeURIComponent(lesson.n) + "&from=" + encodeURIComponent(lv.id); });
      list.appendChild(b);
      if (typeof isUnready === "function" && isUnready(lesson.n)) b = soonItem(b);
      en.items.push({ el: b, lesson: lesson });
    });
  });
  // tool chips under Level 5 (job-search platforms) and Level 5.2 (ticketing systems)
  if (!LEVEL_MODE) { var tb5 = levelToolsBox("l5"); if (tb5) l5El.appendChild(tb5); }
  // Level 5.2: Microsoft 365 for Everyday Support (entries[9], placed after Level 5.1)
  if (!LEVEL_MODE) [LEVEL52].forEach(function (lv) {
    var en = makeLevel(lv, l52El, false);
    var tb52 = levelToolsBox("l52"); if (tb52) l52El.appendChild(tb52);
    var list = en.lv.querySelector(".fl-list");
    if (false) { var fl = document.createElement("span"); fl.className = "job-tag"; fl.textContent = "\uD83D\uDD12 " + lv.jobReady; en.card.appendChild(fl); }
    lv.lessons.forEach(function (row, rk) {
      var lesson = { n: row[0], title: row[1], lab: !!row[2], level: lv };
      total++;
      var b = document.createElement("button");
      b.type = "button"; b.className = "fl-item";
      b.innerHTML = '<span class="ico"></span><span class="fl-num"></span><span class="fl-title"></span>' + (hasLab(lesson.n) ? '<span class="fl-lock" title="Has a lab">🧪</span>' : "");
      b.querySelector(".fl-num").textContent = lv.lbl(rk);
      var ic = b.querySelector(".ico"); ic.style.setProperty("--c", lv.color);
      b.querySelector(".fl-title").textContent = lesson.title;
      b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "lesson.html?n=" + encodeURIComponent(lesson.n) + "&from=" + encodeURIComponent(lv.id); });
      list.appendChild(b);
      if (typeof isUnready === "function" && isUnready(lesson.n)) b = soonItem(b);
      en.items.push({ el: b, lesson: lesson });
    });
  });
  // Level 5.2: Communication & Remote Support Tools (entries[11] in code order, drawn between Level 5.1 and Microsoft 365)
  if (!LEVEL_MODE) [LEVEL54].forEach(function (lv) {
    var en = makeLevel(lv, l54El, false);
    var list = en.lv.querySelector(".fl-list");
    lv.lessons.forEach(function (row, rk) {
      var lesson = { n: row[0], title: row[1], lab: !!row[2], level: lv };
      total++;
      var b = document.createElement("button");
      b.type = "button"; b.className = "fl-item";
      b.innerHTML = '<span class="ico"></span><span class="fl-num"></span><span class="fl-title"></span>' + (hasLab(lesson.n) ? '<span class="fl-lock" title="Has a lab">🧪</span>' : "");
      b.querySelector(".fl-num").textContent = lv.lbl(rk);
      var ic = b.querySelector(".ico"); ic.style.setProperty("--c", lv.color);
      ic.innerHTML = '<img src="assets/lesson-icons/' + lesson.n + '.png" alt="" width="28" height="28" style="border-radius:8px;vertical-align:middle;">';
      b.querySelector(".fl-title").textContent = lesson.title;
      b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "lesson.html?n=" + encodeURIComponent(lesson.n) + "&from=" + encodeURIComponent(lv.id); });
      list.appendChild(b);
      if (typeof isUnready === "function" && isUnready(lesson.n)) b = soonItem(b);
      en.items.push({ el: b, lesson: lesson });
    });
  });
  // Level 5.4: Google Workspace for Everyday Support (entries[10], placed after Microsoft 365)
  if (!LEVEL_MODE) [LEVEL53].forEach(function (lv) {
    var en = makeLevel(lv, l53El, false);
    var tb53 = levelToolsBox("l53"); if (tb53) l53El.appendChild(tb53);
    var jr = LEVELS[5] && LEVELS[5].jobReady; if (jr) { var note = document.createElement("div"); note.className = "job-note"; note.textContent = "\u2714 " + jr; l53El.appendChild(note); }
    var list = en.lv.querySelector(".fl-list");
    if (false) { var fl = document.createElement("span"); fl.className = "job-tag"; fl.textContent = "\uD83D\uDD12 " + lv.jobReady; en.card.appendChild(fl); }
    lv.lessons.forEach(function (row, rk) {
      var lesson = { n: row[0], title: row[1], lab: !!row[2], level: lv };
      total++;
      var b = document.createElement("button");
      b.type = "button"; b.className = "fl-item";
      b.innerHTML = '<span class="ico"></span><span class="fl-num"></span><span class="fl-title"></span>' + (hasLab(lesson.n) ? '<span class="fl-lock" title="Has a lab">🧪</span>' : "");
      b.querySelector(".fl-num").textContent = lv.lbl(rk);
      var ic = b.querySelector(".ico"); ic.style.setProperty("--c", lv.color);
      b.querySelector(".fl-title").textContent = lesson.title;
      b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "lesson.html?n=" + encodeURIComponent(lesson.n) + "&from=" + encodeURIComponent(lv.id); });
      list.appendChild(b);
      if (typeof isUnready === "function" && isUnready(lesson.n)) b = soonItem(b);
      en.items.push({ el: b, lesson: lesson });
    });
  });

  // Module 11: Soft Skills for IT (placed after Google Workspace)
  if (!LEVEL_MODE && typeof LEVEL56 !== "undefined") [LEVEL56].forEach(function (lv) {
    var en = makeLevel(lv, l56El, false);
    var tb56 = levelToolsBox("l56"); if (tb56) l56El.appendChild(tb56);
    var list = en.lv.querySelector(".fl-list");
    if (false) { var fl = document.createElement("span"); fl.className = "job-tag"; fl.textContent = "\uD83D\uDD12 " + lv.jobReady; en.card.appendChild(fl); }
    lv.lessons.forEach(function (row, rk) {
      var lesson = { n: row[0], title: row[1], lab: !!row[2], level: lv };
      total++;
      var b = document.createElement("button");
      b.type = "button"; b.className = "fl-item";
      b.innerHTML = '<span class="ico"></span><span class="fl-num"></span><span class="fl-title"></span>' + (hasLab(lesson.n) ? '<span class="fl-lock" title="Has a lab">🧪</span>' : "");
      b.querySelector(".fl-num").textContent = lv.lbl(rk);
      var ic = b.querySelector(".ico"); ic.style.setProperty("--c", lv.color);
      b.querySelector(".fl-title").textContent = lesson.title;
      b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "lesson.html?n=" + encodeURIComponent(lesson.n) + "&from=" + encodeURIComponent(lv.id); });
      list.appendChild(b);
      if (typeof isUnready === "function" && isUnready(lesson.n)) b = soonItem(b);
      en.items.push({ el: b, lesson: lesson });
    });
  });

  // Level 6 splits into one separate card per specialization. Cybersecurity continues down into Levels 7 and 8.
  if (false) (function () {
    function spec(p, i, flip) {
      var info = { id: "s" + i, desc: (i === 0 ? "Blue team, red team and security operations." : "Optional path: " + p.items.slice(0, 2).join(", ") + " and more."), name: "Specialization", title: p.name, color: p.color, href: "spec.html?s=" + i };
      var en = makeLevel(info, trackEl, flip), list = en.lv.querySelector(".fl-list");
      en.barWrap.style.display = "none";
      en.lv.classList.add("spec");
      p.items.forEach(function (t) {
        var b = document.createElement("button"); b.type = "button"; b.className = "fl-item"; b.style.setProperty("--c", p.color);
        b.innerHTML = '<span class="fl-dot"></span><span class="fl-title"></span>'; b.querySelector(".fl-title").textContent = t;
        b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "spec.html?s=" + i; });
        list.appendChild(b);
      });
      en.metaEl.textContent = p.items.length + " topics \u00B7 coming soon";
      return en;
    }
    function track(lvInfo, row) {
      var groups = TRACKS[lvInfo.id], en = makeLevel(lvInfo, trackEl, false), list = en.lv.querySelector(".fl-list"), count = 0;
      en.barWrap.style.display = "none"; en.lv.style.setProperty("--c8", "1"); en.lv.style.setProperty("--r8", String(row)); en.lv.style.setProperty("--c4", "1"); en.lv.style.setProperty("--r4", String(row)); en.lv.classList.add("gp");
      groups.forEach(function (g, gi) {
        var h = document.createElement("div"); h.className = "fl-group"; h.style.setProperty("--c", g.color); h.textContent = g.name; list.appendChild(h);
        g.paths.forEach(function (pt, pi) {
          count++;
          var b = document.createElement("button"); b.type = "button"; b.className = "fl-item"; b.style.setProperty("--c", g.color);
          b.innerHTML = '<span class="fl-dot"></span><span class="fl-title"></span>'; b.querySelector(".fl-title").textContent = pt.name;
          b.addEventListener("click", function (e) { e.stopPropagation(); location.href = "lesson.html?t=" + lvInfo.id + "&g=" + gi + "&p=" + pi; });
          list.appendChild(b);
        });
      });
      en.metaEl.textContent = groups.length + " groups \u00B7 " + count + " paths";
    }
    // entries: 7..14 = the 8 specializations (one row on wide screens, 4 per row on medium screens)
    PATHS.forEach(function (p, j) {
      var en = spec(p, j, (j % 4) >= 2);
      en.lv.style.setProperty("--c8", String(1 + j)); en.lv.style.setProperty("--r8", "1");
      en.lv.style.setProperty("--c4", String(1 + (j % 4))); en.lv.style.setProperty("--r4", String(1 + Math.floor(j / 4)));
      en.lv.classList.add("gp"); if (j >= 4) en.lv.classList.add("flip8");
    });
  })();

  // ----- connecting lines between the level nodes -----
  function drawRoad() {
    if (!svg || !road || entries.length < 9) return;
    var base = road.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + base.width + " " + base.height);
    var stacked = window.innerWidth <= 720;
    var out = "";

    function link(i, j, colorIdx) {
      var a = (entries[i].tail || entries[i].card).getBoundingClientRect();
      var b = entries[j].card.getBoundingClientRect();
      var x1 = a.left + a.width / 2 - base.left, y1 = a.bottom - base.top;
      var x2 = b.left + b.width / 2 - base.left, y2 = b.top - base.top;
      var my = (y1 + y2) / 2;
      var d = Math.abs(x1 - x2) < 1
        ? "M" + x1 + " " + y1 + " L" + x2 + " " + y2
        : "M" + x1 + " " + y1 + " C" + x1 + " " + my + "," + x2 + " " + my + "," + x2 + " " + y2;
      var cls = entries[i].complete ? "done" : "";
      out += '<path class="' + cls + '" stroke="' + entries[colorIdx].info.color + '" d="' + d + '"/>';
    }

    function linkDashed(fromRect, toRect, color) {
      var x1 = fromRect.left + fromRect.width / 2 - base.left, y1 = fromRect.bottom - base.top;
      var x2 = toRect.left + toRect.width / 2 - base.left, y2 = toRect.top - base.top;
      var my = (y1 + y2) / 2;
      var d = Math.abs(x1 - x2) < 1
        ? "M" + x1 + " " + y1 + " L" + x2 + " " + y2
        : "M" + x1 + " " + y1 + " C" + x1 + " " + my + "," + x2 + " " + my + "," + x2 + " " + y2;
      out += '<path stroke="' + color + '" stroke-dasharray="6 5" opacity="0.7" d="' + d + '"/>';
    }

    link(0, 1, 1);
    link(1, 2, 2);
    var certRect  = certCard.getBoundingClientRect();
    var toolsRect = toolsCard.getBoundingClientRect();
    var l5Rect    = l5El.getBoundingClientRect();
    var l6mRect   = entries[6].card.getBoundingClientRect();
    var l55Rect   = entries[8].card.getBoundingClientRect();
    var l52Rect   = entries[9] ? entries[9].card.getBoundingClientRect() : null, l52Box = l52El.getBoundingClientRect();
    var l53Rect   = entries[10] ? entries[10].card.getBoundingClientRect() : null, l53Box = l53El.getBoundingClientRect();
    var l56E = entries.filter(function (e) { return e.info.id === "l56"; })[0], l56Rect = l56E ? l56E.card.getBoundingClientRect() : null, l56Box = l56El.getBoundingClientRect();
    var l54Rect   = entries[11] ? entries[11].card.getBoundingClientRect() : null, l54Box = l54El.getBoundingClientRect();
    if (stacked) {
      link(2, 3, 3); link(3, 4, 4); link(4, 5, 5);
      linkDashed(l5Rect, certRect, "#4ade80");
      linkDashed(certRect, l55Rect, "#f59e0b");
      if (l52Rect) { if (l54Rect) { linkDashed(l55Rect, l54Rect, "#8b5cf6"); linkDashed(l54Box, l52Rect, "#d83b01"); } else linkDashed(l55Rect, l52Rect, "#d83b01"); if (l53Rect) { linkDashed(l52Box, l53Rect, "#4285f4"); if (l56Rect) { linkDashed(l53Box, l56Rect, "#ec4899"); linkDashed(l56Box, toolsRect, "#38bdf8"); } else linkDashed(l53Box, toolsRect, "#38bdf8"); } else linkDashed(l52Box, toolsRect, "#38bdf8"); } else linkDashed(l55Rect, toolsRect, "#38bdf8");
    } else {
      link(2, 3, 3); link(2, 4, 4);
      link(3, 5, 3); link(4, 5, 4);
      linkDashed(l5Rect, certRect, "#4ade80");
      linkDashed(certRect, l55Rect, "#f59e0b");
      if (l52Rect) { if (l54Rect) { linkDashed(l55Rect, l54Rect, "#8b5cf6"); linkDashed(l54Box, l52Rect, "#d83b01"); } else linkDashed(l55Rect, l52Rect, "#d83b01"); if (l53Rect) { linkDashed(l52Box, l53Rect, "#4285f4"); if (l56Rect) { linkDashed(l53Box, l56Rect, "#ec4899"); linkDashed(l56Box, toolsRect, "#38bdf8"); } else linkDashed(l53Box, toolsRect, "#38bdf8"); } else linkDashed(l52Box, toolsRect, "#38bdf8"); } else linkDashed(l55Rect, toolsRect, "#38bdf8");
    }
    svg.innerHTML = out;
  }

  // ----- progress -----
  function refresh() {
    var n = 0;
    entries.forEach(function (en, i) {
      if (!en.items.length) return;
      var c = 0;
      en.items.forEach(function (it) {
        var d = !!done[it.lesson.n];
        if (d) { n++; c++; }
        it.el.classList.toggle("done", d);
      });
      en.complete = (c === en.items.length);
      en.metaEl.textContent = en.items.length + " lessons · " + c + " / " + en.items.length + " done";
      en.barEl.style.width = (c / en.items.length * 100) + "%";
    });
    var pt = document.getElementById("progress-text"), bf = document.getElementById("bar-fill");
    if (pt && total) pt.textContent = n + " / " + total + " lessons";
    if (bf && total) bf.style.width = (n / total * 100) + "%";
    drawRoad();
  }

  // ----- panel (lesson or specialization path) -----
  function showPanel(isLesson) {
    document.getElementById("p-video").style.display = isLesson ? "" : "none";
    document.getElementById("p-topics").hidden = isLesson;
    document.getElementById("p-done").style.display = isLesson ? "" : "none";
    overlay.hidden = false;
  }

  function openLesson(l) {
    current = l;
    closeAll();
    var tr = document.getElementById("p-track");
    tr.textContent = l.level.name + " · Lesson " + (LBL[l.n] || l.n) + " · 10 min";
    tr.style.color = l.level.color;
    var pt = document.getElementById("p-title");
    pt.innerHTML = '<span class="ico ico-big"></span><span class="pt-text"></span>';
    pt.querySelector(".ico").style.setProperty("--c", l.level.color);
    pt.querySelector(".ico").innerHTML = iconSVG(l.n, l.level.color);
    pt.querySelector(".pt-text").textContent = l.title;

    var v = document.getElementById("p-video");
    v.innerHTML = ""; v.classList.remove("lab-view");
    var oldA = document.querySelector(".open-full"); if (oldA) oldA.remove();
    var page = (typeof LESSON_PAGES !== "undefined") ? LESSON_PAGES[l.n] : "";
    var id = (typeof VIDEOS !== "undefined") ? VIDEOS[l.n] : "";
    document.querySelector(".panel").classList.toggle("wide", !!page);
    if (page && window.innerWidth <= 720) {
      v.innerHTML = '<a class="launch" href="' + page + '" target="_blank" rel="noopener"><span>\u25B6</span>Open the lesson<small>Opens full screen. Turn your phone sideways.</small></a>';
    } else if (page) {
      var f = document.createElement("iframe");
      f.src = page;
      f.title = l.title;
      f.allow = "autoplay; fullscreen";
      f.allowFullscreen = true;
      v.appendChild(f);
      var a = document.createElement("a");
      a.className = "open-full";
      a.href = page; a.target = "_blank"; a.rel = "noopener";
      a.textContent = "Open full screen \u2197";
      v.parentNode.insertBefore(a, v.nextSibling);
    } else if (id) {
      var f2 = document.createElement("iframe");
      f2.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id);
      f2.title = l.title;
      f2.loading = "lazy";
      f2.allow = "accelerometer; encrypted-media; picture-in-picture";
      f2.allowFullscreen = true;
      v.appendChild(f2);
    } else {
      v.innerHTML = '<div class="soon">Lesson coming soon</div>';
    }

    var qb = document.getElementById("p-quizbtn"), qbox = document.getElementById("p-quiz");
    qbox.hidden = true; qbox.innerHTML = "";
    var hasQuiz = (typeof QUIZZES !== "undefined") && QUIZZES[l.n];
    qb.hidden = !hasQuiz;
    qb.onclick = function () {
      qb.hidden = true; qbox.hidden = false;
      renderQuiz(l.n, qbox, function (s, t) { try { var k = JSON.parse(localStorage.getItem("itroadmap-v2-quiz") || "{}"); if (!k[l.n] || s > k[l.n]) k[l.n] = s; localStorage.setItem("itroadmap-v2-quiz", JSON.stringify(k)); } catch (e) {} });
      qbox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    var lab = (typeof LABS !== "undefined") ? LABS[l.n] : null;
    document.getElementById("p-lab").innerHTML = lab
      && realLab(l.n) ? "🧪 <b>Lab: " + lab.title + "</b><br>" + lab.text
      : "This lesson has no lab. Just watch and learn.";
    var labPage = (typeof LAB_PAGES !== "undefined") ? LAB_PAGES[l.n] : "";
    if (labPage && lab) {
      var lb = document.createElement("button");
      lb.type = "button"; lb.className = "btn btn-full lab-start"; lb.textContent = "\u25B6 Start the lab";
      var mobile = window.innerWidth <= 720, inLab = false;
      lb.onclick = function () {
        if (mobile) { window.open(labPage, "_blank", "noopener"); return; }
        var vv = document.getElementById("p-video"), oa = document.querySelector(".open-full");
        inLab = !inLab; vv.innerHTML = "";
        var ff = document.createElement("iframe");
        ff.src = inLab ? labPage : (page || "");
        ff.title = inLab ? lab.title : l.title;
        ff.allow = "autoplay; fullscreen"; ff.allowFullscreen = true;
        if (inLab || page) vv.appendChild(ff);
        vv.classList.toggle("lab-view", inLab);
        if (oa) oa.href = inLab ? labPage : page;
        lb.textContent = inLab ? "\u2190 Back to the lesson" : "\u25B6 Start the lab";
        document.querySelector(".panel").classList.add("wide");
        vv.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      document.getElementById("p-lab").appendChild(document.createElement("br"));
      document.getElementById("p-lab").appendChild(lb);
    }
    document.getElementById("p-done").textContent = done[l.n] ? "Mark as not done" : "Mark as done";
    showPanel(true);
  }

  function openPath(p) {
    current = null;
    closeAll();
    var tr = document.getElementById("p-track");
    tr.textContent = "Stage 3 · Specialization path";
    tr.style.color = p.color;
    document.querySelector(".panel").classList.remove("wide");
    var oa = document.querySelector(".open-full"); if (oa) oa.remove();
    document.getElementById("p-title").textContent = p.name;
    var ul = document.getElementById("p-topics");
    ul.innerHTML = "";
    p.items.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
    document.getElementById("p-lab").innerHTML = "Detailed lessons for this path are <b>coming soon</b>.";
    showPanel(false);
  }

  function closePanel() { overlay.hidden = true; document.getElementById("p-video").innerHTML = ""; document.getElementById("p-video").classList.remove("lab-view"); document.getElementById("p-quiz").innerHTML = ""; var a = document.querySelector(".open-full"); if (a) a.remove(); }

  document.getElementById("p-close").addEventListener("click", closePanel);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closePanel(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closePanel(); closeAll(); drawRoad(); } });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".lv")) { var any = document.querySelector(".lv.open"); closeAll(); if (any) drawRoad(); }
  });
  document.getElementById("p-done").addEventListener("click", function () {
    if (!current) return;
    if (done[current.n]) delete done[current.n]; else done[current.n] = true;
    save(); if (window.__progressSaved) window.__progressSaved(); refresh(); closePanel();
  });

  // ----- certifications -----
  if (document.getElementById("certs-grid")) (function () {
    var grid = document.getElementById("certs-grid");
    CERTS.forEach(function (c) {
      var card = document.createElement("div");
      card.className = "cert-card";
      card.style.setProperty("--c", c.color);
      card.innerHTML = '<span class="badge"></span><h3></h3><ul></ul>';
      card.querySelector(".badge").textContent = c.stage;
      card.querySelector("h3").textContent = c.title;
      var ul = card.querySelector("ul");
      c.items.forEach(function (t) {
        var li = document.createElement("li");
        li.textContent = t;
        ul.appendChild(li);
      });
      grid.appendChild(card);
    });

  })();

  var sb = document.getElementById("subscribe-btn"); if (sb) sb.addEventListener("click", function (e) { e.preventDefault(); });
  var yr = document.getElementById("year"); if (yr) yr.textContent = new Date().getFullYear();

  // coming back with the Back button must not leave a lesson list open
  window.addEventListener("pageshow", function () { var a = document.activeElement; if (a && a.blur && a !== document.body) a.blur(); closeAll(); });
  var timer;
  window.addEventListener("resize", function () { clearTimeout(timer); timer = setTimeout(drawRoad, 80); });
  window.addEventListener("load", drawRoad);
  refresh();
})();
