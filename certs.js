/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Certifications page: search + filters by level and by specialization. */
(function () {
  var LEVELS_F = [["b", "Beginner"], ["i", "Intermediate"], ["a", "Advanced"]];
  var STAGE = { l02: "b", l3: "b", l4: "b", l5: "b", l6: "i", l7: "a", b: "b", i: "i", a: "a" };
  var SPECS_F = ["Cybersecurity", "Network Engineering", "Systems Engineering", "Cloud Computing", "DevOps and Automation", "Software Development", "Data and Artificial Intelligence", "Artificial Intelligence", "IT Support Engineering"];
  var V = { CompTIA: "#ef4444", Cisco: "#0ea5e9", Microsoft: "#38bdf8", Google: "#34a853", AWS: "#f59e0b", "Red Hat": "#f43f5e", ISC2: "#84cc16", PeopleCert: "#a855f7", "Scrum.org": "#38bdf8", "Scrum Alliance": "#fb923c", PMI: "#a78bfa", "Scaled Agile": "#22d3ee", ServiceNow: "#62d84e", Atlassian: "#2684ff", Salesforce: "#c084fc", HashiCorp: "#8b5cf6", GitHub: "#94a3b8", VMware: "#2dd4bf", "Python Institute": "#facc15", CNCF: "#3b82f6", OffSec: "#fb923c" };
  /* [name, vendor, badge text, levels, specializations] */
  var C = [
    ["CompTIA Tech+", "CompTIA", "Tech+", ["l02"], ["IT Support Engineering"]],
    ["CompTIA A+", "CompTIA", "A+", ["l02", "l5"], ["IT Support Engineering"]],
    ["Google IT Support Professional Certificate", "Google", "IT", ["l02"], ["IT Support Engineering"]],
    ["CompTIA Network+", "CompTIA", "N+", ["l3"], ["Network Engineering"]],
    ["Cisco CCNA", "Cisco", "CCNA", ["l3"], ["Network Engineering"]],
    ["CompTIA Security+", "CompTIA", "SEC+", ["l4"], ["Cybersecurity"]],
    ["ISC2 Certified in Cybersecurity (CC)", "ISC2", "CC", ["l4"], ["Cybersecurity"]],
    ["Microsoft SC-900", "Microsoft", "SC-900", ["l4"], ["Cybersecurity"]],
    ["ITIL Foundation", "PeopleCert", "ITIL", ["l5"], ["IT Support Engineering"], "course.html?c=itil", "foundation"],
    ["CompTIA Linux+", "CompTIA", "LNX+", ["l6"], ["Systems Engineering"]],
    ["Red Hat RHCSA", "Red Hat", "RHCSA", ["l6", "l7"], ["Systems Engineering"]],
    ["Google Cloud Digital Leader (CDL)", "Google", "CDL", ["l6"], ["Cloud Computing"]],
    ["Microsoft AZ-900 Azure Fundamentals", "Microsoft", "AZ-900", ["l6", "l7"], ["Cloud Computing"]],
    ["AWS Cloud Practitioner", "AWS", "CLF", ["l6", "l7"], ["Cloud Computing"]],
    ["Microsoft DP-900 Data Fundamentals", "Microsoft", "DP-900", ["l6", "l7"], ["Data and Artificial Intelligence"]],
    ["Python Institute PCEP", "Python Institute", "PCEP", ["l6", "l7"], ["Software Development"]],
    ["Microsoft SC-200", "Microsoft", "SC-200", ["l7"], ["Cybersecurity"]],
    ["Microsoft SC-300 Identity and Access Administrator", "Microsoft", "SC-300", ["l7"], ["Cybersecurity", "Systems Engineering"]],
    ["CompTIA CySA+", "CompTIA", "CySA+", ["l7"], ["Cybersecurity"]],
    ["CompTIA PenTest+", "CompTIA", "PT+", ["l7"], ["Cybersecurity"]],
    ["OffSec OSCP", "OffSec", "OSCP", ["l7"], ["Cybersecurity"]],
    ["Cisco CCNP Enterprise", "Cisco", "CCNP", ["l7"], ["Network Engineering"]],
    ["Cisco CCNP Security", "Cisco", "CCNP SEC", ["l7"], ["Network Engineering", "Cybersecurity"]],
    ["Microsoft AZ-802 Windows Server Administrator", "Microsoft", "AZ-802", ["l6", "l7"], ["Systems Engineering"]],
    ["VMware VCP", "VMware", "VCP", ["l7"], ["Systems Engineering"]],
    ["Microsoft AZ-104 Azure Administrator", "Microsoft", "AZ-104", ["l7"], ["Cloud Computing"]],
    ["AWS Solutions Architect Associate", "AWS", "SAA", ["l7"], ["Cloud Computing"]],
    ["Google Associate Cloud Engineer", "Google", "ACE", ["l7"], ["Cloud Computing"]],
    ["Certified Kubernetes Administrator (CKA)", "CNCF", "CKA", ["l7"], ["DevOps and Automation"]],
    ["HashiCorp Terraform Associate", "HashiCorp", "TF", ["l7"], ["DevOps and Automation"]],
    ["GitHub Foundations", "GitHub", "GH", ["l7"], ["DevOps and Automation", "Software Development"]],
    ["Python Institute PCAP", "Python Institute", "PCAP", ["l7"], ["Software Development"]],
    ["Microsoft AI-200 Azure AI Cloud Developer", "Microsoft", "AI-200", ["l7"], ["Software Development"]],
    ["Microsoft AI-900 Azure AI Fundamentals", "Microsoft", "AI-900", ["l7"], ["Data and Artificial Intelligence"]],
    ["Google Data Analytics Certificate", "Google", "DATA", ["l7"], ["Data and Artificial Intelligence"]]
  ];
  /* the other CompTIA certifications (all CompTIA ones get their badge picture and open the CompTIA roadmap) */
  [["CompTIA Server+", "Server+", "i", ["Systems Engineering"]], ["CompTIA Cloud+", "Cloud+", "i", ["Cloud Computing"]], ["CompTIA Project+", "Project+", "i", ["IT Support Engineering"]],
   ["CompTIA DataSys+", "DataSys+", "i", ["Data and Artificial Intelligence"]], ["CompTIA Data+", "Data+", "a", ["Data and Artificial Intelligence"]], ["CompTIA DataAI", "DataAI", "a", ["Data and Artificial Intelligence"]],
   ["CompTIA SecAI+", "SecAI+", "a", ["Cybersecurity", "Data and Artificial Intelligence"]], ["CompTIA SecOT+", "SecOT+", "a", ["Cybersecurity"]], ["CompTIA SecurityX", "SecurityX", "a", ["Cybersecurity"]],
   ["CompTIA CloudNetX", "CloudNetX", "a", ["Cloud Computing", "Network Engineering"]]].forEach(function (x) { C.push([x[0], "CompTIA", x[1], [x[2]], x[3]]); });
  [["Cisco CCST Networking", "CCST NET", "b", ["Network Engineering", "IT Support Engineering"]], ["Cisco CCNA Cybersecurity", "CCNA CYBER", "i", ["Cybersecurity"]], ["Cisco CCNA Automation", "CCNA AUTO", "a", ["Network Engineering", "DevOps and Automation"]], ["Cisco CCNP Cybersecurity", "CCNP CYBER", "a", ["Cybersecurity"]]].forEach(function (x) { C.push([x[0], "Cisco", x[1], [x[2]], x[3]]); });
  [["ISC2 SSCP", "SSCP", "a", ["Cybersecurity"]], ["ISC2 CISSP", "CISSP", "a", ["Cybersecurity"]], ["ISC2 CCSP", "CCSP", "a", ["Cybersecurity", "Cloud Computing"]], ["ISC2 CSSLP", "CSSLP", "a", ["Cybersecurity", "Software Development"]], ["ISC2 CGRC", "CGRC", "a", ["Cybersecurity"]]].forEach(function (x) { C.push([x[0], "ISC2", x[1], [x[2]], x[3]]); });
  var IS_ID = { "ISC2 Certified in Cybersecurity (CC)": "cc", "ISC2 SSCP": "sscp", "ISC2 CISSP": "cissp", "ISC2 CCSP": "ccsp", "ISC2 CSSLP": "csslp", "ISC2 CGRC": "cgrc" };
  C.forEach(function (c) { if (IS_ID[c[0]]) { c[5] = c[5] || "isc2.html#" + IS_ID[c[0]]; c[8] = "assets/isc2/" + IS_ID[c[0]] + ".png"; } });
  [["Microsoft AZ-700 Azure Network Engineer", "AZ-700", "a", ["Network Engineering", "Cloud Computing"]], ["Microsoft AZ-305 Azure Solutions Architect", "AZ-305", "a", ["Cloud Computing"]], ["Microsoft SC-500 Cloud and AI Security Engineer", "SC-500", "a", ["Cybersecurity", "Cloud Computing"]],
   ["Microsoft SC-100 Cybersecurity Architect", "SC-100", "a", ["Cybersecurity"]], ["Microsoft PL-300 Power BI Data Analyst", "PL-300", "i", ["Data and Artificial Intelligence"]], ["Microsoft DP-300 Azure Database Administrator", "DP-300", "a", ["Data and Artificial Intelligence"]],
   ["Microsoft AZ-400 DevOps Engineer", "AZ-400", "a", ["DevOps and Automation"]]].forEach(function (x) { C.push([x[0], "Microsoft", x[1], [x[2]], x[3]]); });
  C.forEach(function (c) { if (c[1] === "Microsoft" && !c[5] && c[2] === "AB-900") c[5] = "tool.html?t=microsoft365&l=1"; if (c[1] === "Microsoft" && !c[5] && /^[A-Z]{2}-\d{3}$/.test(c[2])) c[5] = "microsoft.html#" + (c[2] === "AI-900" ? "ai-901" : c[2].toLowerCase()); if (c[0] === "GitHub Foundations" && !c[5]) c[5] = "microsoft.html#gh-900"; });
  [["AWS AI Practitioner", "AWS", "AIF", "i", ["Data and Artificial Intelligence", "Cloud Computing"]], ["AWS Developer Associate", "AWS", "DVA", "a", ["Software Development", "Cloud Computing"]], ["AWS CloudOps Engineer Associate", "AWS", "SOA", "a", ["Cloud Computing"]],
   ["AWS Solutions Architect Professional", "AWS", "SAP", "a", ["Cloud Computing"]], ["AWS DevOps Engineer Professional", "AWS", "DOP", "a", ["DevOps and Automation"]], ["AWS Security Specialty", "AWS", "SCS", "a", ["Cybersecurity", "Cloud Computing"]],
   ["Google Professional Cloud Architect", "Google", "PCA", "a", ["Cloud Computing"]], ["Google Professional Cloud Security Engineer", "Google", "PCSE", "a", ["Cybersecurity", "Cloud Computing"]], ["Google Professional Data Engineer", "Google", "PDE", "a", ["Data and Artificial Intelligence"]]].forEach(function (x) { C.push([x[0], x[1], x[2], [x[3]], x[4]]); });
  C.forEach(function (c) { if (c[5]) return; if (c[1] === "AWS") c[5] = "aws.html#" + c[2].toLowerCase(); if (c[1] === "Google" && /Cloud|Professional/.test(c[0]) && !/Certificate/.test(c[0])) c[5] = "gcloud.html#" + c[2].toLowerCase(); });
  var MS_IMG = { "AZ-900": "az900", "SC-900": "sc900", "DP-900": "dp900", "AI-900": "ai901", "AI-901": "ai901", "AB-900": "ab900", "MD-102": "md102", "MS-700": "ms700", "MS-721": "ms721", "AB-650": "ab650" };
  C.forEach(function (c) { if (c[1] === "Microsoft" && MS_IMG[c[2]] && !c[8]) c[8] = "assets/microsoft/" + MS_IMG[c[2]] + ".png"; if (c[0] === "GitHub Foundations" && !c[8]) c[8] = "assets/microsoft/ghf.png"; });
  var CS_ID = { "Cisco CCNA": "ccna", "Cisco CCNP Enterprise": "ccnpent", "Cisco CCNP Security": "ccnpsec", "Cisco CCST Networking": "ccstnet", "Cisco CCNA Cybersecurity": "ccnacyber", "Cisco CCNA Automation": "ccnaauto", "Cisco CCNP Cybersecurity": "ccnpcyber" };
  C.forEach(function (c) { if (CS_ID[c[0]]) { c[5] = c[5] || "cisco.html#" + CS_ID[c[0]]; c[8] = "assets/cisco/" + CS_ID[c[0]] + ".png"; } });
  var CT_ID = { "Tech+": "tech", "A+": "a", "N+": "network", "SEC+": "security", "LNX+": "linux", "CySA+": "cysa", "PT+": "pentest", "Server+": "server", "Cloud+": "cloud", "Project+": "project",
    "DataSys+": "datasys", "Data+": "data", "DataAI": "dataai", "SecAI+": "secai", "SecOT+": "secot", "SecurityX": "securityx", "CloudNetX": "cloudnetx" };
  C.forEach(function (c) { var id = c[1] === "CompTIA" && CT_ID[c[2]]; if (id) { c[5] = c[5] || "comptia.html#" + id; c[8] = "assets/comptia/" + id + ".png"; } });
  /* Network+ has a full course on the site: link to it and track its lessons (progress, ready, done) */
  if (typeof NETPLUS_COURSE !== "undefined") C.forEach(function (c) { if (c[1] === "CompTIA" && c[2] === "N+") { c[5] = "comptia.html#network"; c[7] = function () { var r = []; NETPLUS_COURSE.domains.forEach(function (d) { r = r.concat(d.lessons); }); return r; }; } });
  if (typeof CLOUDPLUS_COURSE !== "undefined") C.forEach(function (c) { if (c[1] === "CompTIA" && c[2] === "Cloud+") { c[5] = "comptia.html#cloud"; c[7] = function () { var r = []; CLOUDPLUS_COURSE.domains.forEach(function (d) { r = r.concat(d.lessons); }); return r; }; } });
  if (typeof TECHPLUS_COURSE !== "undefined") C.forEach(function (c) { if (c[1] === "CompTIA" && c[2] === "Tech+") { c[5] = "comptia.html#tech"; c[7] = function () { var r = []; TECHPLUS_COURSE.domains.forEach(function (d) { r = r.concat(d.lessons); }); return r; }; } });
  if (typeof APLUS_COURSE !== "undefined") C.forEach(function (c) { if (c[1] === "CompTIA" && c[2] === "A+") { c[5] = "comptia.html#a"; c[7] = function () { var r = []; APLUS_COURSE.domains.forEach(function (d) { r = r.concat(d.lessons); }); return r; }; } });
  /* certifications from the tool pages (courses.js): each one links to its level on the tool page */
  if (typeof ITIL_COURSE !== "undefined") {
    var IM = ITIL_COURSE.modules;
    ["transformation", "msf", "pic", "cai", "product", "service", "experience", "strategy", "aigov"].forEach(function (id) {
      var t = IM[id]; C.push([t.title + (id === "aigov" ? " (optional)" : ""), "PeopleCert", t.code, [id === "transformation" ? "i" : "a"], ["IT Support Engineering"], "course.html?c=itil&m=" + id, id, function () { return t.lessons.concat(t.examLessons || []); }]);
    });
    ITIL_COURSE.designations.forEach(function (d) { C.push(["ITIL " + d.name + " (designation)", "PeopleCert", d.id.toUpperCase(), ["a"], ["IT Support Engineering"], "course.html?c=itil&m=" + d.modules[0], d.id, function () { var r = []; d.modules.forEach(function (m) { r = r.concat(IM[m].lessons, IM[m].examLessons || []); }); return r; }]); });
    C.push(["ITIL Master", "PeopleCert", "Master", ["a"], ["IT Support Engineering"], "course.html?c=itil&m=master", "master", function () { return IM.master.lessons.concat(IM.master.examLessons || []); }]);
  }

  if (typeof AGILE_PATH !== "undefined") AGILE_PATH.tracks.forEach(function (t) {
    t.certs.forEach(function (c, k) { C.push([c.title + " (" + c.code + ")", c.vendor, c.code, [k === 0 ? "i" : "a"], ["Software Development", "IT Support Engineering"], "path.html?p=agile&c=" + c.id, null, function () { return c.lessons.concat(c.examLessons || []); }]); });
  });
  if (typeof TOOLS !== "undefined") TOOLS.forEach(function (t) {
    var withCert = t.levels.map(function (l, i) { return [l, i]; }).filter(function (x) { return x[0].cert; });
    withCert.forEach(function (x, k) {
      var l = x[0], stage = k === 0 ? "b" : (k === withCert.length - 1 && withCert.length > 2 ? "a" : "i");
      var specs = ["IT Support Engineering"]; if (l.cert[0] === "AZ-140") specs.push("Cloud Computing"); if (t.id === "microsoft365") specs.push("Systems Engineering");
      (l.certs2 || [[l.cert[0], l.cert[1]]]).forEach(function (cc) {   // a level can hold two exams (e.g. Jira ACA-900 and ACA-925)
        C.push([cc[1] + " (" + t.name + ")", l.cert[2], cc[0], [stage], specs, "tool.html?t=" + t.id + "&l=" + x[1], null, function () { return l.lessons.concat(l.exam || []); }, typeof toolBadgeSrc === "function" ? toolBadgeSrc(t.id, x[1]) : null]);
      });
    });
  });
  C.forEach(function (c) { var o = []; c[3].forEach(function (l) { var t = STAGE[l]; if (o.indexOf(t) < 0) o.push(t); }); c[3] = o; });
  var $ = function (i) { return document.getElementById(i); };
  var selL = "", selS = "", q = "";
  var lname = {}; LEVELS_F.forEach(function (l) { lname[l[0]] = l[1]; });
  function chip(box, label, val, onPick, isAll) {
    var b = document.createElement("button"); b.type = "button"; b.className = "cx-chip" + (isAll ? " on" : ""); b.textContent = label; b.setAttribute("data-v", val);
    b.addEventListener("click", function () { box.querySelectorAll(".cx-chip").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); onPick(val); render(); });
    box.appendChild(b);
  }
  chip($("cx-levels"), "All", "", function (v) { selL = v; }, true);
  LEVELS_F.forEach(function (l) { chip($("cx-levels"), l[1], l[0], function (v) { selL = v; }); });
  chip($("cx-specs"), "All", "", function (v) { selS = v; }, true);
  SPECS_F.forEach(function (s) { chip($("cx-specs"), s, s, function (v) { selS = v; }); });
  $("cx-q").addEventListener("input", function () { q = this.value.trim().toLowerCase(); render(); });
  var q0 = new URLSearchParams(location.search).get("q"); if (q0) { $("cx-q").value = q0; q = q0.toLowerCase(); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function render() {
    var grid = $("cx-grid"); grid.innerHTML = ""; var n = 0;
    C.forEach(function (c) {
      if (selL && c[3].indexOf(selL) < 0) return;
      if (selS && c[4].indexOf(selS) < 0) return;
      if (q && (c[0] + " " + c[1] + " " + c[2]).toLowerCase().indexOf(q) < 0) return;
      n++;
      var col = V[c[1]] || "#a78bfa", card = el(c[5] ? "a" : "div", "cx-card" + (c[5] ? " cx-link" : "")); if (c[5]) card.href = c[5]; card.style.setProperty("--vc", col);
      var certDone = c[7] && typeof rowsDone === "function" && rowsDone(c[7]()); if (certDone) card.classList.add("is-done");
      var certSoon = typeof rowsReady === "function" && (c[7] ? !rowsReady(c[7]()) : !certLinkReady(c[5])); if (certSoon) { if (c[5]) markSoonOpen(card); else card.classList.add("is-soon"); }
      var badge = el("div", "cx-badge"); badge.appendChild(el("small", "", c[1])); badge.appendChild(el("b", "", c[2]));
      if (c[8]) { var bi = el("img", "cx-img cx-img-tool"); bi.src = c[8]; bi.alt = c[2]; card.appendChild(bi); } else
      if (c[6] && typeof itilBadgeImg === "function") { var w = document.createElement("div"); w.innerHTML = itilBadgeImg(c[6], 106, "cx-img"); card.appendChild(w.firstChild); } else card.appendChild(badge);
      card.appendChild(el("h3", "", c[0]));
      var tags = el("div", "cx-tags");
      c[3].forEach(function (l) { tags.appendChild(el("span", "cx-tag", lname[l])); });
      c[4].forEach(function (s) { tags.appendChild(el("span", "cx-tag cx-tag-s", s)); });
      card.appendChild(tags);
      var vd = (typeof certValidityEl === "function") ? certValidityEl(c[0]) : null; if (vd) card.appendChild(vd);
      if (typeof certLifeEl === "function") { var lf = certLifeEl(c[0]); card.appendChild(lf); if (/st-retired/.test(lf.className)) card.classList.add("is-retired"); }   // exam version, retirement date   // how long it stays valid + official links
      if (c[5] || certSoon) card.appendChild(el("span", "cx-go", certSoon ? "\uD83D\uDEA7 Coming soon" : certDone ? "✓ Completed" : c[5].indexOf("course") === 0 ? "Start the course →" : c[5].indexOf("comptia") === 0 ? "See the CompTIA roadmap →" : c[5].indexOf("cisco") === 0 ? "See the Cisco roadmap →" : c[5].indexOf("isc2") === 0 ? "See the ISC2 roadmap →" : c[5].indexOf("microsoft.html") === 0 ? "See the Microsoft roadmap →" : c[5].indexOf("aws.html") === 0 ? "See the AWS roadmap →" : c[5].indexOf("gcloud.html") === 0 ? "See the Google Cloud roadmap →" : "See the lessons →")); grid.appendChild(card);
    });
    $("cx-count").textContent = n ? n + " certification" + (n === 1 ? "" : "s") : "No certification found. Try another name or clear a filter.";
  }
  render();
})();
