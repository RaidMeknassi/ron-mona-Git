/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Specialization page: its own progress tree, with its own background colour. */
(function () {
  var qs = new URLSearchParams(location.search), MID = qs.get("m") === "1";
  var i = parseInt(qs.get("s"), 10);
  if (!MID && (isNaN(i) || !PATHS[i])) { location.replace("index.html"); return; }
  var P = MID ? { name: INTERMEDIATE.title, color: INTERMEDIATE.color } : PATHS[i];
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  document.body.style.setProperty("--c", P.color);
  document.title = P.name + " · 10-Minute IT Roadmap";
  var tree = document.getElementById("sp-tree");

  function pathCard(name, href, color, sub) {
    var a = el(href ? "a" : "div", "sp-path");
    if (href) a.href = href; else if (/coming soon/i.test(sub || "Coming soon")) a.classList.add("is-soon");
    a.style.setProperty("--pc", color || P.color);
    a.appendChild(el("b", "", name));
    a.appendChild(el("span", "sp-state", sub || "Coming soon"));
    var bar = el("div", "sp-bar"); bar.appendChild(el("i")); a.appendChild(bar);
    return a;
  }
  function stage(title, text) {
    var s = el("div", "sp-stage"); s.appendChild(el("h2", "", title)); if (text) s.appendChild(el("p", "", text)); return s;
  }
  function link() { return el("div", "sp-link"); }
  function slug(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  /* "Languages to learn" box for this specialization */
  function langStage() {
    if (MID || typeof SPEC_LANGS === "undefined" || !SPEC_LANGS[P.name] || typeof langSuggestBox !== "function") return;
    var box = langSuggestBox(SPEC_LANGS[P.name]); if (!box) return;
    tree.appendChild(link());
    var st = stage("Languages to learn", "Languages and formats you will use in this specialization.");
    box.classList.add("sp-langs"); st.appendChild(box); tree.appendChild(st);
  }
  function certStage() {
    var row = PATH_CERTS.filter(function (r) { return r[0] === P.name; })[0];
    if (!row) return;
    tree.appendChild(link());
    var st = stage("Recommended Certifications", "Optional exams you can aim for in this specialization.");
    var ul = el("ul", "sp-certs"); row[2].forEach(function (t) { ul.appendChild(el("li", "", t)); }); st.appendChild(ul);
    tree.appendChild(st);
  }

  /* a specialization path that already has lessons: card with its lesson list */
  var TOOLS_AFTER = { "Security Analyst": 0 };   // Security Analyst: SIEM tools right after SOC Level 1
  function specLessonsCard(t) {
    var S = (typeof SPEC_LESSONS !== "undefined") && SPEC_LESSONS[t]; if (!S) return null;
    if (typeof specPathReady === "function" && !specPathReady(t)) return pathCard(t, null, P.color, S.lessons.length + " lessons \u00B7 coming soon");
    var doneMap = {}; try { doneMap = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) {}
    var d = 0; S.lessons.forEach(function (r) { if (doneMap[r[0]]) d++; });
    var card = pathCard(t, null, P.color, S.lessons.length + " lessons \u00B7 " + d + " / " + S.lessons.length + " done");
    card.classList.add("sp-has-lessons"); card.querySelector(".sp-bar i").style.width = (d / S.lessons.length * 100) + "%";
    var list = el("div", "lvlist sp-lessons");
    S.lessons.forEach(function (r) {
      var a = el("a", "lc" + (doneMap[r[0]] ? " done" : "")); a.href = "lesson.html?n=" + encodeURIComponent(r[0]);
      a.innerHTML = '<span class="cl-ico"></span><span class="lc-body"><b></b><small></small></span><span class="lc-tags"></span><span class="lc-check">\u2713</span>';
      a.querySelector(".cl-ico").textContent = LBL[r[0]]; a.querySelector("b").textContent = r[1];
      a.querySelector("small").textContent = "Lesson " + LBL[r[0]] + " \u00B7 10 min";
      var tg = (typeof lessonTags === "function") ? lessonTags(r[0]) : (VIDEOS[r[0]] ? [["Lesson", "t-les"]] : [["Coming soon", "t-soon"]]);
      tg.forEach(function (x) { a.querySelector(".lc-tags").appendChild(el("span", "tg " + x[1], x[0])); });
      list.appendChild(a);
    });
    card.appendChild(list);
    return card;
  }

  var lvCard = function (card, name) {
    card.classList.add("sp-lv");
    var im = document.createElement("img"); im.className = "sp-lv-ico"; im.alt = ""; im.width = 64; im.height = 64;
    im.src = "assets/spec-icons/" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".png?v=1"; im.onerror = function () { im.remove(); };
    card.insertBefore(im, card.firstChild); return card;
  };
  tree.classList.add("sp-compact", "sp-treeview");
  if (MID) {
    document.title = "Intermediate · 10-Minute IT Roadmap";
    document.getElementById("sp-title").textContent = "Intermediate Learning Roadmap";
    document.getElementById("sp-sub").textContent = INTERMEDIATE.desc + " Work through these topics in order. Lessons are coming soon.";
    tree.appendChild(stage("Stage 2 \u00B7 Intermediate", "You finished the beginner modules. Now learn how real IT technologies work."));
    INTERMEDIATE.items.forEach(function (it) {
      tree.appendChild(link());
      var c = lvCard(pathCard(it[0], null, INTERMEDIATE.color, it[1]), it[0]);
      if (it[2]) { var ul = el("ul", "sp-subs"); it[2].forEach(function (t) { ul.appendChild(el("li", "", t)); }); c.insertBefore(ul, c.querySelector(".sp-bar")); }
      tree.appendChild(c);
    });
    tree.appendChild(link());
    tree.appendChild(stage("What's next?", "Continue to Stage 3 and choose your Advanced Specialization."));
    var go = el("a", "sp-go", "Stage 3 \u00B7 Advanced Specializations \u2192"); go.href = "level.html?l=l6"; tree.appendChild(go);
  } else if (i === 0 || (typeof SPEC_TREE !== "undefined" && SPEC_TREE["sp" + i])) {
    /* career tree: foundations, then one column per career (paths, tools, certificates) */
    var tid = i === 0 ? "l7" : "sp" + i, cfg = i === 0 ? null : SPEC_TREE[tid];
    document.getElementById("sp-title").textContent = cfg ? cfg.title : "Cyber Security Learning Roadmap";
    document.getElementById("sp-sub").textContent = cfg ? cfg.sub : "From fundamental principles to advanced techniques, this roadmap provides clear steps and essential resources to help you build a robust skill set.";
    /* progress of the level / module / language a base card links to (the same ticks as everywhere else) */
    function baseProgress(href, only) {
      var G = function (n) { try { return eval(n); } catch (e) { return undefined; } };
      var beg = (typeof LEVELS !== "undefined" ? LEVELS : []).concat([G("LEVEL55"), G("LEVEL54"), G("LEVEL52"), G("LEVEL53"), G("LEVEL56")].filter(Boolean));
      var im = typeof INTERMEDIATE_LEVELS !== "undefined" ? INTERMEDIATE_LEVELS : [], adv = typeof ADVANCED_LEVELS !== "undefined" ? ADVANCED_LEVELS : [];
      var live = function (id) { return typeof isLive !== "function" || isLive(id); }, rows = null, soon = false, m;
      if (!href) return null;
      if ((m = /level\.html\?l=([^&#]+)/.exec(href))) { var lv = beg.concat(im, adv).filter(function (x) { return x.id === m[1]; })[0]; if (!lv) return null; soon = !live(lv.id); rows = lv.lessons; }
      else if (/^index\.html/.test(href)) { rows = []; beg.forEach(function (x) { rows = rows.concat(x.lessons); }); }
      else if (/^intermediate\.html/.test(href)) { rows = []; im.forEach(function (x) { if (live(x.id) && (!only || only.indexOf(x.id) >= 0)) rows = rows.concat(x.lessons); }); }
      else if ((m = /language\.html\?l=([^&#]+)/.exec(href)) && typeof langById === "function") { var L = langById(m[1]); if (!L) return null; soon = typeof langReady === "function" && !langReady(L); rows = L.lv[0].concat(L.lv[1], L.lv[2]); }
      if (!rows) return null;
      var dm = {}; try { dm = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) {}
      var seen = {}, n = 0, c = 0; rows.forEach(function (r) { if (seen[r[0]]) return; seen[r[0]] = 1; n++; if (dm[r[0]]) c++; });
      return { n: n, c: c, soon: soon };
    }
    function baseCard(bc) {
      var pr = baseProgress(bc[1], bc[3]), card = pathCard(bc[0], pr && pr.soon ? null : bc[1], P.color, bc[2] + (pr ? (pr.soon ? " \u00B7 coming soon" : pr.n && pr.c === pr.n ? " \u00B7 \u2713 Completed" : " \u00B7 " + pr.c + " / " + pr.n + " done") : ""));
      if (pr && !pr.soon && pr.n) { card.querySelector(".sp-bar i").style.width = (pr.c / pr.n * 100) + "%"; if (pr.c === pr.n) card.classList.add("is-done"); }
      return lvCard(card, bc[0]);
    }
    /* Required → Recommended → Fundamentals: three labelled rows of links (with progress), nothing copied or locked */
    var PQ = typeof SPEC_PREREQ !== "undefined" && SPEC_PREREQ[i === 0 ? "sp0" : tid];
    var COMPACT = !!PQ;   // "before you start" as three interlocking arrows, on every specialization
    if (COMPACT) {
      var bar = el("div", "sp-prebar"); bar.style.setProperty("--pc", P.color);
      [["req", "Required first", "Learn these before you start."], ["rec", "Recommended", "Helpful, not required."], ["fund", "Fundamentals", "Where this field really starts."]].forEach(function (g, gi) {
        var PBC = ["#3b82f6", "#8b5cf6", "#ec4899"], PBI = [
          '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
          '<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z"/>',
          '<path d="M6 21V4M6 5h11l-2.5 4 2.5 4H6"/>'];
        var col = el("div", "sp-pb sp-pb-" + g[0]), h = el("div", "sp-pb-h"); col.style.setProperty("--pbc", PBC[gi]);
        var ico = el("span", "sp-pb-ico"); ico.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PBI[gi] + '</svg>'; col.appendChild(ico);
        var chev = el("div", "sp-pb-chev"); chev.appendChild(el("b", "", (gi + 1) + " \u00B7 " + g[1])); h.appendChild(chev); h.appendChild(el("span", "", g[2])); col.appendChild(h);
        var list = el("div", "sp-pb-list");
        PQ[g[0]].forEach(function (bc) {
          var pr = baseProgress(bc[1], bc[3]), soon = pr && pr.soon, done = pr && pr.n && pr.c === pr.n, pct = pr && pr.n && !soon ? Math.round(pr.c / pr.n * 100) : 0;
          var a = el(soon ? "span" : "a", "sp-orb" + (soon ? " is-soon" : "") + (done ? " is-done" : "")); if (!soon) a.href = bc[1];
          a.title = bc[2] + (soon ? " \u00B7 coming soon" : pr && pr.n ? " \u00B7 " + pr.c + " / " + pr.n + " done" : "");
          var ring = el("span", "sp-orb-ring"); ring.style.setProperty("--p", pct + "%");
          function ini() { return el("span", "sp-orb-ini", bc[0].split(/\s+/).filter(function (w) { return /^[A-Z0-9]/.test(w); }).slice(0, 2).map(function (w) { return w.charAt(0); }).join("")); }
          var m = /level\.html\?l=(?:adv-)?([^&#]+)/.exec(bc[1]), lm = /language\.html\?l=([^&#]+)/.exec(bc[1]);
          if (lm && typeof langById === "function" && langById(lm[1])) ring.innerHTML = langIcon(langById(lm[1]), 46);
          else if (m) { var im = document.createElement("img"); im.alt = ""; im.src = "assets/" + (/^im/.test(m[1]) ? "int-icons" : "beg-icons") + "/" + m[1] + ".png"; im.onerror = function () { im.remove(); ring.insertBefore(ini(), ring.firstChild); }; ring.appendChild(im); }
          else ring.appendChild(ini());
          if (done) ring.appendChild(el("em", "", "\u2713"));
          a.appendChild(ring); a.appendChild(el("b", "", bc[0])); a.appendChild(el("small", "", soon ? "soon" : done ? "done" : pr && pr.n ? pr.c + " / " + pr.n : ""));
          list.appendChild(a);
        });
        col.appendChild(list); bar.appendChild(col);
      });
      tree.appendChild(bar);
    }
    else if (PQ) [["req", "1 · Required first", "Learn these before you start. They are the base of this field."],
             ["rec", "2 · Recommended", "Helpful, not required. Learn them before or alongside the specialization."],
             ["fund", "3 · Fundamentals", "The core of this field: where the specialization really starts."]].forEach(function (g, gi) {
      if (gi) tree.appendChild(link());
      var box = el("div", "sp-pre sp-pre-" + g[0]); var h = el("div", "sp-pre-h"); h.appendChild(el("b", "", g[1])); h.appendChild(el("span", "", g[2])); box.appendChild(h);
      var row = el("div", "sp-pre-row"); PQ[g[0]].forEach(function (bc) { row.appendChild(baseCard(bc)); }); box.appendChild(row);
      tree.appendChild(box);
    });
    else if (cfg) cfg.base.forEach(function (bc, k) { if (k) tree.appendChild(link()); tree.appendChild(baseCard(bc)); });
    else { tree.appendChild(lvCard(pathCard("Pre-Security Basics"), "Pre-Security Basics"));
      tree.appendChild(link()); tree.appendChild(lvCard(pathCard("Cybersecurity Foundations 101"), "Cybersecurity Foundations 101")); }
    tree.appendChild(link());
    var note = stage(cfg ? cfg.note : "Cyber Security Career Skills", "Master the specific skills necessary for your career of interest. Not sure which career path is right for you? Look at the groups below and pick the one that fits you.");
    note.classList.add("sp-note"); tree.appendChild(note);
    tree.appendChild(link());
    var grid = el("div", "sp-groups");
    var groups = TRACKS[tid].concat([]);
    if (groups.length !== 4) grid.style.gridTemplateColumns = "repeat(" + groups.length + ", minmax(0, 1fr))";
    groups.forEach(function (g, gi) {
      var col = el("div", "sp-group"); col.style.setProperty("--pc", g.color);
      col.appendChild(el("span", "sp-bt")); col.appendChild(el("span", "sp-stub"));
      var CIMG = { "Security Analyst": "analyst", "Penetration Tester": "pentester", "Security Engineer": "engineer", "AI Security": "ai" };
      var gh = el("div", "sp-ghead"), ws = g.name.split(" "), lt = el("div", "sp-gl");
      lt.appendChild(el("span", "", ws.slice(0, -1).join(" "))); lt.appendChild(el("b", "", ws[ws.length - 1]));
      var CSVG = typeof CAREER_SVG !== "undefined" && CAREER_SVG.indexOf(g.name) > -1;   // logos drawn by tools/make-career-icons.py
      if (CIMG[g.name] || CSVG) { gh.classList.add("sp-gimg"); var gi2 = document.createElement("img"); gi2.src = CIMG[g.name] ? "assets/career-icons/" + CIMG[g.name] + ".png?v=2" : "assets/career-icons/" + g.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".svg?v=1"; gi2.alt = ""; gi2.title = g.blurb; gh.appendChild(gi2); gh.appendChild(lt); gh.title = g.blurb; }
      else if (g.icon) { gh.classList.add("sp-gimg", "sp-gsvg"); var ic = el("div", "sp-gico"); ic.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + g.icon + '</svg>'; gh.appendChild(ic); gh.appendChild(lt); gh.title = g.blurb; }
      else { gh.appendChild(el("h3", "", g.name)); gh.appendChild(el("p", "", g.blurb)); }
      col.appendChild(gh);
      var key = "spec-" + (CIMG[g.name] || tid + "-" + gi);
      if (g.tools && g.tools.length && typeof LEVEL_TOOLS !== "undefined") LEVEL_TOOLS[key] = g.tools;
      if (g.certs && g.certs.length && typeof COMPTIA_REC !== "undefined") COMPTIA_REC[key] = g.certs;
      var tb = (typeof levelToolsBox === "function") ? levelToolsBox(key) : null;
      if (tb) { var tt = el("div", "lang-sugg-t", "Recommended tools"); tb.insertBefore(tt, tb.firstChild); tb.querySelectorAll(".tools-group-title").forEach(function (x) { x.remove(); }); tb.classList.add("sp-extra"); }
      var toolsAt = typeof TOOLS_AFTER !== "undefined" && TOOLS_AFTER[g.name] !== undefined ? TOOLS_AFTER[g.name] : -1;   // show the tools right after this path card
      g.paths.forEach(function (pt, pi) {
        col.appendChild(link());
        var SL = typeof SPEC_LESSONS !== "undefined" && SPEC_LESSONS[pt.name] && SPEC_LESSONS[pt.name].path === P.name && (typeof specPathReady !== "function" || specPathReady(pt.name)) ? SPEC_LESSONS[pt.name] : null;   // this path already has lessons
        var slDone = 0; if (SL) { var dmS = {}; try { dmS = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) {} SL.lessons.forEach(function (r) { if (dmS[r[0]]) slDone++; }); }
        var pcard = SL ? pathCard(pt.name, "lesson.html?t=" + tid + "&g=" + gi + "&p=" + pi, g.color, SL.lessons.length + " lessons \u00B7 " + (slDone === SL.lessons.length ? "\u2713 Completed" : slDone + " / " + SL.lessons.length + " done"))
          : pathCard(pt.name, null, g.color, pt.topics.length + " topics · coming soon");
        if (SL) { pcard.querySelector(".sp-bar i").style.width = (slDone / SL.lessons.length * 100) + "%"; if (slDone === SL.lessons.length) pcard.classList.add("is-done"); }
        col.appendChild(lvCard(pcard, pt.name));
        if (tb && pi === toolsAt) { col.appendChild(link()); col.appendChild(tb); }
      });
      /* tools and certificates for this career */
      /* tools after the last path, unless placed earlier */
      if (tb && toolsAt < 0) { col.appendChild(link()); col.appendChild(tb); }
      var lb = (typeof levelLabsBox === "function") ? levelLabsBox(key) : null;
      if (lb) { col.appendChild(link()); lb.insertBefore(el("div", "lang-sugg-t", "Practice labs"), lb.firstChild); lb.classList.add("sp-extra"); col.appendChild(lb); }
      var cr = (typeof comptiaRecNode === "function") ? comptiaRecNode(key) : null;
      if (cr) { col.appendChild(link()); cr.classList.add("sp-extra"); col.appendChild(cr); }
      col.appendChild(el("span", "sp-fill")); col.appendChild(el("span", "sp-bb")); col.appendChild(el("span", "sp-trunk"));
      grid.appendChild(col);
    });
    tree.appendChild(grid);
    if (cfg) { langStage(); }
  } else {
    document.getElementById("sp-title").textContent = P.title || (P.name + " Learning Roadmap");
    document.getElementById("sp-sub").textContent = "This specialization is coming soon. Here is the path we are planning, step by step.";
    tree.appendChild(stage("Start here", "Finish Beginner Modules 1 to 6 on the main road map first, then follow this path."));
    function nodeRow(items, join) {
      var row = el("div", "nt-row" + (join ? " nt-join" : "")); row.style.setProperty("--n", items.length);
      items.forEach(function (it) {
        var col = el("div", "nt-col");
        col.appendChild(el("span", "nt-stub nt-top"));
        var n = el(it.href ? "a" : "div", "nt-node" + (it.href ? "" : " nt-off")); if (it.href) n.href = it.href;
        n.appendChild(el("b", "", it.t)); n.appendChild(el("small", "", it.sub));
        col.appendChild(n);
        if (join) col.appendChild(el("span", "nt-stub nt-bot"));
        row.appendChild(col);
      });
      return row;
    }
    function ntBox(t, href, sub) { var n = el(href ? "a" : "div", "nt-node nt-wide"); if (href) n.href = href; n.appendChild(el("b", "", t)); if (sub) n.appendChild(el("small", "", sub)); return n; }
    function cnt(name) { return SPEC_LESSONS[name] && (typeof specPathReady !== "function" || specPathReady(name)) ? SPEC_LESSONS[name].lessons.length + " lessons" : "coming soon"; }
    function anc(name) { return SPEC_LESSONS[name] && (typeof specPathReady !== "function" || specPathReady(name)) ? "#" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-") : null; }
    if (i === 1) {
      /* Network Engineering: roadmap map (fundamentals -> advanced -> five branches -> professional specializations -> careers) */
      document.getElementById("sp-title").textContent = P.title;
      document.getElementById("sp-sub").textContent = "A map from networking basics to a professional network career. Click a box to jump to its lessons.";
      tree.classList.add("nt-map");
      tree.innerHTML = "";   // the map starts at Networking Fundamentals
      tree.appendChild(ntBox("Networking Fundamentals", "level.html?l=l3", "Beginner Module 4 + Intermediate Module 1")); tree.appendChild(link());
      tree.appendChild(ntBox("Advanced Networking", null, "Configure, operate, troubleshoot and secure real networks")); tree.appendChild(link());
      tree.appendChild(nodeRow([
        { t: "Advanced Switching", href: anc("Switching Technologies"), sub: cnt("Switching Technologies") },
        { t: "Advanced Routing", href: anc("Routing Technologies"), sub: cnt("Routing Technologies") },
        { t: "Network Security", href: anc("Network Security"), sub: cnt("Network Security") },
        { t: "Troubleshooting", href: anc("Troubleshooting and Monitoring"), sub: cnt("Troubleshooting and Monitoring") },
        { t: "High Availability", href: anc("High Availability"), sub: cnt("High Availability") }], true));
      tree.appendChild(link());
      tree.appendChild(ntBox("Professional Specializations", null, "Choose the field you want. You do not need to study every one.")); tree.appendChild(link());
      tree.appendChild(nodeRow([
        { t: "Network Engineer", href: null, sub: "core path" },
        { t: "Network Security Engineer", href: anc("Advanced Network Security"), sub: cnt("Advanced Network Security") },
        { t: "Cloud Network Engineer", href: anc("Cloud Networking"), sub: cnt("Cloud Networking") },
        { t: "Wireless Network Engineer", href: anc("Wireless Networking"), sub: cnt("Wireless Networking") },
        { t: "Data Center Engineer", href: anc("Data Center Networking"), sub: cnt("Data Center Networking") },
        { t: "Network Automation Engineer", href: anc("Network Automation and Programmability"), sub: cnt("Network Automation and Programmability") },
        { t: "ISP / Telecom Engineer", href: anc("Service Provider and Telecom Networking"), sub: cnt("Service Provider and Telecom Networking") },
        { t: "Network Architect", href: anc("Network Architecture and Design"), sub: cnt("Network Architecture and Design") }], false));
      P.groups.forEach(function (g) {
        tree.appendChild(link()); tree.appendChild(stage(g.title + " · lessons", g.text));
        g.items.forEach(function (t) {
          tree.appendChild(link());
          var c = specLessonsCard(t); c.id = t.toLowerCase().replace(/[^a-z0-9]+/g, "-"); tree.appendChild(c);
        });
      });
      tree.appendChild(link()); langStage(); certStage();
      tree.appendChild(link());
      tree.appendChild(stage("What's next?", "Lessons for this path will appear here as they are published."));
      return;
    }
    function addItem(t) {
      tree.appendChild(link());
      var note = (typeof PATH_NOTES !== "undefined") && PATH_NOTES[t];
      tree.appendChild(specLessonsCard(t) || lvCard(pathCard(t, null, P.color, note ? note + " \u00B7 coming soon" : null), t));
    }
    if (P.groups) P.groups.forEach(function (g) { tree.appendChild(link()); tree.appendChild(stage(g.title, g.text)); g.items.forEach(addItem); });
    else P.items.forEach(addItem);
    tree.appendChild(link());
    langStage();
    certStage();
    tree.appendChild(link());
    tree.appendChild(stage("What's next?", "Lessons for this path will appear here as they are published."));
  }
})();
