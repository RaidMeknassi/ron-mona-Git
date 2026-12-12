/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Practice labs: small simulations that run in the browser. Nothing is installed and nothing real is touched. */
(function () {
  var KEY = "itroadmap-labs";
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function record(lab, score, max) {
    var d = load(), o = d[lab.id] || {};
    if (o.best === undefined || score > o.best) o.best = score;
    o.max = max; if (score >= (lab.pass || max)) o.done = 1;
    d[lab.id] = o; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }
  function $(id) { return document.getElementById(id); }

  /* ================= terminal engine ================= */
  function tokens(s) { return (s.match(/"[^"]*"|'[^']*'|\S+/g) || []).map(function (t) { return /^(".*"|'.*')$/.test(t) ? t.slice(1, -1) : t; }); }
  function runTerminal(lab, root) {
    var st = lab.init(), done = lab.tasks.map(function () { return false; }), hist = [], hi = 0, finished = false;
    function win(id, title, body, cls) { return '<div class="dk-win ' + (cls || "") + '" data-w="' + id + '"><div class="dk-title"><span class="dk-dots"><i data-x="close" title="Close"></i><i data-x="max" title="Maximise"></i></span><b' + (id === "term" ? ' id="dk-tt"' : "") + '>' + title + '</b></div>' + body + '</div>'; }
    var ICON = {"term": "<svg viewBox=\"0 0 24 24\"><rect x=\"2.5\" y=\"4\" width=\"19\" height=\"16\" rx=\"2.5\"/><path d=\"m7 10 3 2.5L7 15M12.5 15H17\"/></svg>", "tasks": "<svg viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"3.5\" width=\"16\" height=\"17\" rx=\"2\"/><path d=\"m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14.5 9.5H17M14.5 15.5H17\"/></svg>", "files": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></svg>", "note": "<svg viewBox=\"0 0 24 24\"><path d=\"M6 3.5h9l4 4V20a.5.5 0 0 1-.5.5h-12A.5.5 0 0 1 6 20z\"/><path d=\"M9 12h7M9 15.5h7\"/></svg>"}, side = lab.files ? "files" : "note";
    root.innerHTML = '<div class="dk dk-' + lab.theme + '"><div class="dk-topbar"><span>Activities</span><b id="dk-clock"></b><span>' + esc(lab.host) + '</span></div><div class="dk-area">' +
      '<div class="dk-dock">' + ["term", "tasks", side].map(function (k) { return '<button type="button" class="on" data-win="' + k + '" title="' + ({ term: "Terminal", tasks: "Lab tasks", files: "Files", note: "Notes" })[k] + '">' + ICON[k] + '</button>'; }).join("") + '<span class="dk-dclock" id="dk-clock2"></span></div>' +
      '<div class="dk-desk" id="dk-desk">' + win("term", "Terminal", '<div class="lx-term" id="lx-term"><div class="lx-out" id="lx-out"></div><div class="lx-line"><span class="lx-ps" id="lx-ps"></span><input id="lx-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Terminal input"></div></div>', "dk-term") +
      '<div class="dk-col">' + win("tasks", "Lab tasks", '<div class="dk-pad"><ol class="lx-tasks" id="lx-tasks"></ol><p class="lx-tip">Type <b>help</b> to see the commands. Stuck? Click <b>Hint</b>.</p></div>') +
      (lab.files ? win("files", "Files", '<div class="dk-path" id="dk-path"></div><div class="dk-files" id="dk-files"></div>') : win("note", esc(lab.note[0]), '<pre class="dk-note">' + esc(lab.note[1]) + '</pre>')) + '</div></div></div></div><div id="lx-end"></div>';
    var desk = $("dk-desk");
    function tick() { var d = new Date(); $("dk-clock").textContent = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) + "  " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); $("dk-clock2").textContent = $("dk-clock").textContent; }
    tick(); setInterval(tick, 20000);
    function shown(k, on) { var w = desk.querySelector('[data-w="' + k + '"]'); w.hidden = !on; root.querySelector('[data-win="' + k + '"]').classList.toggle("on", on); if (!on && k === "term") desk.classList.remove("max"); var col = desk.querySelector(".dk-col"); col.hidden = [].every.call(col.children, function (c) { return c.hidden; }); }
    root.querySelector(".dk").addEventListener("click", function (e) {
      var d = e.target.closest("[data-win]"), x = e.target.closest("[data-x]");
      if (d) { var k = d.dataset.win; shown(k, desk.querySelector('[data-w="' + k + '"]').hidden); if (k === "term") inp.focus(); }
      else if (x) { var w = x.closest(".dk-win").dataset.w; if (x.dataset.x === "close") shown(w, false); else if (w === "term") { desk.classList.toggle("max"); inp.focus(); } }
      var f = e.target.closest("[data-name]"); if (f) { inp.value += (inp.value && !/\s$/.test(inp.value) ? " " : "") + f.dataset.name; inp.focus(); }
    });
    function files() {
      $("dk-tt").textContent = lab.wtitle || lab.prompt(st).replace(/\$$/, "").replace(":", ": ");
      if (!lab.files) return; var v = lab.files(st);
      $("dk-path").textContent = v.path;
      $("dk-files").innerHTML = v.items.length ? v.items.map(function (it) { return '<button type="button" class="' + (it.dir ? "d" : "f") + '" data-name="' + esc(it.name) + '" title="Click to put the name in the terminal"><i></i>' + esc(it.name) + '</button>'; }).join("") : '<p>This folder is empty.</p>';
    }
    var out = $("lx-out"), inp = $("lx-in"), term = $("lx-term");
    function tasks() {
      $("lx-tasks").innerHTML = lab.tasks.map(function (t, i) {
        return '<li class="' + (done[i] ? "ok" : "") + '"><span>' + esc(t.t) + '</span>' + (done[i] ? "" : ' <button type="button" class="lx-hint" data-i="' + i + '">Hint</button><code class="lx-hint-text" hidden>' + esc(t.hint) + '</code>') + '</li>';
      }).join("");
    }
    $("lx-tasks").addEventListener("click", function (e) { var b = e.target.closest(".lx-hint"); if (b) { b.nextElementSibling.hidden = false; b.remove(); } });
    function print(text, cls) { if (text === "" || text === undefined) return; var d = document.createElement("div"); if (cls) d.className = cls; d.textContent = text; out.appendChild(d); }
    function ps() { $("lx-ps").textContent = lab.prompt(st); }
    function run(raw) {
      print(lab.prompt(st) + " " + raw, "lx-cmd");
      var t = tokens(raw); if (!t.length) return;
      hist.push(raw); hi = hist.length;
      var c = { name: t[0], args: t.slice(1), raw: raw, ok: true };
      if (/^(clear|cls|clear-host)$/i.test(c.name)) { out.innerHTML = ""; return; }
      var r = lab.exec(st, c); c.ok = r.ok !== false; print(r.out, c.ok ? "" : "lx-err");
      var changed = false;
      lab.tasks.forEach(function (tk, i) { if (!done[i] && tk.check(st, c)) { done[i] = true; changed = true; } });
      if (changed) { tasks(); print("✓ Task done", "lx-good"); }
      var n = done.filter(Boolean).length; record(lab, n, lab.tasks.length);
      if (n === lab.tasks.length && !finished) { finished = true; $("lx-end").innerHTML = endBox(lab, n, n, "You finished every task in this lab."); }
    }
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var v = inp.value; inp.value = ""; run(v.trim()); ps(); files(); term.scrollTop = term.scrollHeight; }
      else if (e.key === "ArrowUp") { if (hi > 0) { hi--; inp.value = hist[hi]; } e.preventDefault(); }
      else if (e.key === "ArrowDown") { if (hi < hist.length) { hi++; inp.value = hist[hi] || ""; } e.preventDefault(); }
    });
    term.addEventListener("click", function () { if (!String(window.getSelection())) inp.focus(); });
    print(lab.banner, "lx-dim"); tasks(); ps(); files(); inp.focus();
  }

  /* ---- Linux file system simulator ---- */
  var HOME = ["home", "student"];
  function linuxInit() {
    return { cwd: HOME.slice(), fs: { home: { student: {
      documents: { "notes.txt": "Meeting at 10:00\nBuy a new network cable\nReset the printer on floor 2\n", "report.txt": "Monthly IT report\nTickets closed: 42\nTickets open: 7\n" },
      logs: { "app.log": "10:01 info service started\n10:02 error disk is almost full\n10:05 info user ali logged in\n10:09 error cannot reach database\n10:12 info backup finished\n" },
      "temp.txt": "old temporary file\n" } }, etc: { hostname: "lab-pc\n" }, tmp: {} } };
  }
  function lxPath(st, p) {
    var parts = p.charAt(0) === "/" ? [] : st.cwd.slice();
    if (p === "~" || p.indexOf("~/") === 0) { parts = (st.home || HOME).slice(); p = p.slice(1); }
    p.split("/").forEach(function (s) { if (!s || s === ".") return; if (s === "..") parts.pop(); else parts.push(s); });
    return parts;
  }
  function lxNode(st, parts) { var n = st.fs; for (var i = 0; i < parts.length; i++) { if (typeof n !== "object" || !(parts[i] in n)) return undefined; n = n[parts[i]]; } return n; }
  function isDir(n) { return n !== null && typeof n === "object"; }
  function lxShow(parts) { var s = "/" + parts.join("/"); return s.indexOf("/home/student") === 0 ? "~" + s.slice(13) : s; }
  function linuxExec(st, c) {
    var a = c.args, flags = a.filter(function (x) { return /^-\w/.test(x); }).join(""), rest = a.filter(function (x) { return !/^-\w/.test(x); });
    function err(m) { return { out: m, ok: false }; }
    function ok(m) { return { out: m || "" }; }
    function dest(src, dst) {   // where a copy or move lands: [parent node, name]
      var dp = lxPath(st, dst), dn = lxNode(st, dp);
      if (isDir(dn)) return [dn, src[src.length - 1]];
      var par = lxNode(st, dp.slice(0, -1)); return isDir(par) && dp.length ? [par, dp[dp.length - 1]] : null;
    }
    switch (c.name) {
      case "help": return ok("Commands in this lab:\n  pwd            show the folder you are in\n  ls [-l] [-a]   list files and folders\n  cd <folder>    change folder  (cd ..  goes up, cd  goes home)\n  cat <file>     show a file\n  mkdir <name>   make a folder\n  touch <name>   make an empty file\n  cp <a> <b>     copy a file   (cp -r for a folder)\n  mv <a> <b>     move or rename\n  rm <file>      delete a file (rm -r for a folder)\n  grep <word> <file>   show the lines that contain a word\n  echo <text>    print text    (echo hi > file.txt writes a file)\n  whoami, hostname, date, history, clear");
      case "pwd": return ok("/" + st.cwd.join("/"));
      case "whoami": return ok(st.user || "student");
      case "hostname": return ok("lab-pc");
      case "date": return ok(new Date().toString());
      case "history": return ok("Use the Up arrow key to bring back earlier commands.");
      case "ls": {
        var p = lxPath(st, rest[0] || "."), n = lxNode(st, p);
        if (n === undefined) return err("ls: cannot access '" + rest[0] + "': No such file or directory");
        if (!isDir(n)) return ok(rest[0]);
        var names = Object.keys(n).sort(); if (/a/.test(flags)) names = [".", ".."].concat(names);
        if (/l/.test(flags)) return ok(names.map(function (k) { var d = k === "." || k === ".." || isDir(n[k]); return (d ? "drwxr-xr-x" : "-rw-r--r--") + "  student  " + String(d ? 4096 : n[k].length).padStart(5) + "  " + k + (d ? "/" : ""); }).join("\n"));
        return ok(names.map(function (k) { return k + (k === "." || k === ".." || isDir(n[k]) ? "/" : ""); }).join("   "));
      }
      case "cd": {
        var cp = rest.length ? lxPath(st, rest[0]) : (st.home || HOME).slice(), cn = lxNode(st, cp);
        if (cn === undefined) return err("cd: " + rest[0] + ": No such file or directory");
        if (!isDir(cn)) return err("cd: " + rest[0] + ": Not a directory");
        st.cwd = cp; return ok();
      }
      case "cat": {
        if (!rest.length) return err("cat: missing file name");
        var o = [], bad = false;
        rest.forEach(function (f) { var x = lxNode(st, lxPath(st, f)); if (x === undefined) { o.push("cat: " + f + ": No such file or directory"); bad = true; } else if (isDir(x)) { o.push("cat: " + f + ": Is a directory"); bad = true; } else o.push(x.replace(/\n$/, "")); });
        return { out: o.join("\n"), ok: !bad };
      }
      case "mkdir": case "touch": {
        if (!rest.length) return err(c.name + ": missing name");
        var mp = lxPath(st, rest[0]), par = lxNode(st, mp.slice(0, -1)), nm = mp[mp.length - 1];
        if (!isDir(par) || !nm) return err(c.name + ": cannot create '" + rest[0] + "': No such file or directory");
        if (c.name === "mkdir") { if (nm in par) return err("mkdir: cannot create directory '" + rest[0] + "': File exists"); par[nm] = {}; }
        else if (!(nm in par)) par[nm] = "";
        return ok();
      }
      case "cp": case "mv": {
        if (rest.length < 2) return err(c.name + ": needs a source and a destination");
        var sp = lxPath(st, rest[0]), sn = lxNode(st, sp);
        if (sn === undefined || !sp.length) return err(c.name + ": cannot stat '" + rest[0] + "': No such file or directory");
        if (c.name === "cp" && isDir(sn) && !/r/i.test(flags)) return err("cp: -r not specified; omitting directory '" + rest[0] + "'");
        var d = dest(sp, rest[1]); if (!d) return err(c.name + ": cannot create '" + rest[1] + "': No such file or directory");
        d[0][d[1]] = isDir(sn) ? JSON.parse(JSON.stringify(sn)) : sn;
        if (c.name === "mv") { var sparent = lxNode(st, sp.slice(0, -1)); if (!(sparent === d[0] && sp[sp.length - 1] === d[1])) delete sparent[sp[sp.length - 1]]; }
        return ok();
      }
      case "rm": {
        if (!rest.length) return err("rm: missing file name");
        var rp = lxPath(st, rest[0]), rn = lxNode(st, rp);
        if (rn === undefined || !rp.length) return err("rm: cannot remove '" + rest[0] + "': No such file or directory");
        if (isDir(rn) && !/r/i.test(flags)) return err("rm: cannot remove '" + rest[0] + "': Is a directory (use rm -r)");
        if (("/" + st.cwd.join("/") + "/").indexOf("/" + rp.join("/") + "/") === 0) return err("rm: cannot remove the folder you are in");
        delete lxNode(st, rp.slice(0, -1))[rp[rp.length - 1]]; return ok();
      }
      case "grep": {
        if (rest.length < 2) return err("grep: use  grep <word> <file>");
        var g = lxNode(st, lxPath(st, rest[1]));
        if (g === undefined) return err("grep: " + rest[1] + ": No such file or directory");
        if (isDir(g)) return err("grep: " + rest[1] + ": Is a directory");
        var w = /i/.test(flags) ? rest[0].toLowerCase() : rest[0];
        return ok(g.split("\n").filter(function (l) { return (/i/.test(flags) ? l.toLowerCase() : l).indexOf(w) >= 0; }).join("\n"));
      }
      case "echo": {
        var gi = a.indexOf(">") >= 0 ? a.indexOf(">") : a.indexOf(">>");
        if (gi < 0) return ok(a.join(" "));
        var f = a[gi + 1]; if (!f) return err("echo: missing file name after " + a[gi]);
        var ep = lxPath(st, f), epar = lxNode(st, ep.slice(0, -1)), en = ep[ep.length - 1];
        if (!isDir(epar) || !en || isDir(epar[en])) return err("echo: cannot write '" + f + "'");
        epar[en] = (a[gi] === ">>" && typeof epar[en] === "string" ? epar[en] : "") + a.slice(0, gi).join(" ") + "\n"; return ok();
      }
      case "sudo": return err("student is not in the sudoers file. You do not need sudo in this lab.");
      default: return err(c.name + ": command not found. Type help to see the commands.");
    }
  }
  function at(st, path) { return lxNode(st, path.split("/")); }

  /* ---- Nmap simulator: a small pretend network ---- */
  var NET = "192.168.56.", HOSTS = {
    "192.168.56.1": { name: "gateway", os: "Linux 4.x (embedded router firmware)", ports: { 53: ["domain", "dnsmasq 2.85"], 80: ["http", "lighttpd 1.4.59"] } },
    "192.168.56.10": { name: "web01", os: "Linux 5.x (Ubuntu 22.04)", ports: { 22: ["ssh", "OpenSSH 8.9p1 Ubuntu"], 80: ["http", "Apache httpd 2.4.52"], 443: ["ssl/http", "Apache httpd 2.4.52"] } },
    "192.168.56.20": { name: "fs01", os: "Microsoft Windows Server 2019", ports: { 135: ["msrpc", "Microsoft Windows RPC"], 139: ["netbios-ssn", "Microsoft Windows netbios-ssn"], 445: ["microsoft-ds", "Windows Server 2019 microsoft-ds"], 3389: ["ms-wbt-server", "Microsoft Terminal Services"] } },
    "192.168.56.30": { name: "db01", os: "Linux 5.x (Debian 12)", ports: { 22: ["ssh", "OpenSSH 9.2p1 Debian"], 3306: ["mysql", "MySQL 8.0.36"] } }
  };
  function nmapExec(st, c) {
    function err(m) { return { out: m, ok: false }; }
    if (c.name === "help") return { out: "Commands in this lab:\n  nmap -sn <network>       find live hosts (ping scan, no ports)\n  nmap <ip>                scan the common ports of a host\n  nmap -sV <ip>            also show service versions\n  nmap -p 80,443 <ip>      scan only the ports you name (also 1-1000 or -p-)\n  nmap -O <ip>             guess the operating system\n  nmap -A <ip>             versions and operating system together\n  ping <ip>                test if a host answers\n  clear\nThe lab network is 192.168.56.0/24." };
    if (c.name === "ping") {
      var ip = c.args.filter(function (x) { return !/^-/.test(x); })[0]; if (!ip) return err("ping: missing address");
      if (HOSTS[ip]) return { out: "PING " + ip + ": 4 packets sent\n" + [1, 2, 3, 4].map(function (i) { return "64 bytes from " + ip + ": icmp_seq=" + i + " ttl=64 time=0.4 ms"; }).join("\n") + "\n4 packets transmitted, 4 received, 0% packet loss" };
      return err("PING " + ip + ": 4 packets sent\n4 packets transmitted, 0 received, 100% packet loss");
    }
    if (c.name !== "nmap") return err(c.name + ": command not found. Type help to see the commands.");
    var f = { sn: false, sV: false, O: false }, specs = null, targets = [], a = c.args;
    for (var i = 0; i < a.length; i++) {
      var x = a[i];
      if (x === "-sn" || x === "-sP") f.sn = true; else if (x === "-sV") f.sV = true; else if (x === "-O") f.O = true; else if (x === "-A") { f.sV = true; f.O = true; }
      else if (x === "-p-") specs = [[1, 65535]];
      else if (/^-p/.test(x)) { var v = x.length > 2 ? x.slice(2) : a[++i]; if (!v || !/^[\d,\-]+$/.test(v)) return err("nmap: the port list is not valid. Example: -p 80,443 or -p 1-1000"); specs = v.split(",").filter(Boolean).map(function (r) { var m = r.split("-"); return [+m[0], +(m[1] || m[0])]; }); }
      else if (/^-/.test(x)) { /* other options such as -Pn, -T4, -sS, -F, -v are accepted and ignored */ }
      else targets.push(x);
    }
    if (!targets.length) return err("nmap: no target given. Example: nmap 192.168.56.10");
    var ips = [], whole = false, t = targets[0];
    if (/^192\.168\.56\.(0\/24|\*|1-25[45]|0-255)$/.test(t)) { ips = Object.keys(HOSTS); whole = true; }
    else if (HOSTS[t]) ips = [t];
    else if (t.indexOf(NET) === 0 && /^\d+$/.test(t.slice(NET.length))) ips = [];
    else return err("nmap: this lab only has the network 192.168.56.0/24. Try: nmap -sn 192.168.56.0/24");
    var cnt = specs ? specs.reduce(function (s, r) { return s + r[1] - r[0] + 1; }, 0) : 1000;
    function inSpec(p) { return !specs || specs.some(function (r) { return p >= r[0] && p <= r[1]; }); }
    var o = ["Starting Nmap 7.94 ( https://nmap.org )"];
    ips.forEach(function (ip) {
      var h = HOSTS[ip]; o.push("Nmap scan report for " + h.name + " (" + ip + ")", "Host is up (0.0004s latency).");
      if (f.sn) return;
      var open = Object.keys(h.ports).map(Number).filter(inSpec), rows = [];
      if (specs && cnt <= 12) specs.forEach(function (r) { for (var p = r[0]; p <= r[1]; p++) rows.push(p); }); else rows = open;
      if (cnt - open.length > 0 && !(specs && cnt <= 12)) o.push("Not shown: " + (cnt - open.length) + " closed tcp ports (reset)");
      if (rows.length) {
        o.push("PORT      STATE   SERVICE" + (f.sV ? "         VERSION" : ""));
        rows.forEach(function (p) { var s = h.ports[p]; o.push((p + "/tcp").padEnd(10) + (s ? "open    " : "closed  ") + (s ? s[0] : "unknown").padEnd(16) + (f.sV && s ? s[1] : "")); });
      }
      if (f.O) o.push("OS details: " + h.os);
      o.push("");
    });
    if (!ips.length) o.push("Note: Host seems down.");
    o.push("Nmap done: " + (whole ? 256 : 1) + " IP address" + (whole ? "es" : "") + " (" + ips.length + " host" + (ips.length === 1 ? "" : "s") + " up) scanned in " + (whole ? "2.41" : "0.31") + " seconds");
    st.last = { f: f, specs: specs, cnt: cnt, whole: whole, ip: ips.length === 1 ? ips[0] : "", has: function (p) { return !!specs && inSpec(p); } };
    return { out: o.join("\n") };
  }
  function nm(c, st, fn) { return c.name === "nmap" && c.ok && st.last && fn(st.last); }

  /* ================= SOC: a pretend SIEM incidents page ("Guardian SIEM") ================= */
  function runSiem(lab, root) {
    var CLS = ["True Positive - Suspicious activity", "Benign Positive - Suspicious but expected", "False Positive - Incorrect alert logic", "False Positive - Inaccurate data", "Undetermined"];
    var S = lab.incidents.map(function (c, i) { return { c: c, id: 2041 + i, owner: false, seen: {}, tab: "ev", cls: -1, resp: -1, note: "", fin: null }; });
    var cur = -1, msg = "", ended = false, max = S.length * 6;
    function total() { return S.reduce(function (a, s) { return a + (s.fin ? s.fin.score : 0); }, 0); }
    function status(s) { return s.fin ? (s.cls === 0 ? "Escalated" : "Closed") : s.owner ? "Active" : "New"; }
    function sel(name, opts, val, dis) { return '<select data-f="' + name + '"' + (dis ? " disabled" : "") + '><option value="-1">Select...</option>' + opts.map(function (o, i) { return '<option value="' + i + '"' + (i === val ? " selected" : "") + '>' + esc(o) + '</option>'; }).join("") + '</select>'; }
    function count(fn) { return S.filter(fn).length; }
    function list() {
      return '<div class="sv-head"><h3>Incidents</h3><span>Workspace: soc-lab-ws · Last 24 hours</span></div>' +
        '<div class="sv-tiles"><div><b>' + count(function (s) { return !s.fin; }) + '</b>Open incidents</div><div><b>' + count(function (s) { return status(s) === "New"; }) + '</b>New</div><div><b>' + count(function (s) { return status(s) === "Active"; }) + '</b>Active</div><div><b>' + count(function (s) { return !!s.fin; }) + '</b>Closed or escalated</div><div class="sv-score"><b>' + total() + ' / ' + max + '</b>My score · pass ' + lab.pass + '</div></div>' +
        '<table class="sv-table"><thead><tr><th>Severity</th><th>ID</th><th>Title</th><th>Alerts</th><th>Created</th><th>Owner</th><th>Status</th></tr></thead><tbody>' +
        S.map(function (s, i) { var c = s.c; return '<tr data-open="' + i + '" class="' + (i === cur ? "cur" : "") + '"><td><span class="sv-sev s' + c.sev.charAt(0) + '">' + c.sev + '</span></td><td>' + s.id + '</td><td>' + esc(c.title) + '</td><td>' + c.alerts + '</td><td>' + c.time + '</td><td>' + (s.owner ? "You" : "Unassigned") + '</td><td><span class="sv-st st' + status(s).charAt(0) + '">' + status(s) + '</span></td></tr>'; }).join("") + '</tbody></table>' +
        (cur < 0 ? '<p class="sv-help">Select an incident to open it. Take ownership, read the evidence, look up the entities, then classify it and choose the response.</p>' : "");
    }
    function pane() {
      var s = S[cur], c = s.c, d = !!s.fin;
      function li(ok, text) { return '<li class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓ " : "✗ ") + esc(text) + '</li>'; }
      return '<aside class="sv-pane"><button type="button" class="sv-x" data-act="close" aria-label="Close">×</button><div class="sv-ptitle s' + c.sev.charAt(0) + '"><h4>' + esc(c.title) + '</h4><span>Incident ID ' + s.id + '</span></div>' +
        (d ? '<div class="sv-review"><h5>Review · ' + s.fin.score + ' / 6 points</h5><ul>' + li(s.fin.own, s.fin.own ? "You took ownership of the incident." : "Click Assign to me first, so the team knows who is working on it.") + li(s.fin.ev, (s.fin.ev ? "You looked up the key entity. " : "You did not look up the key entity. ") + c.evWhy) + li(s.fin.cls, (s.fin.cls ? "Right classification (2 points). " : "Wrong classification (0 of 2 points). ") + c.clsWhy + " Best choice: " + CLS[c.best] + ".") + li(s.fin.resp, (s.fin.resp ? "Right response (2 points). " : "Wrong response (0 of 2 points). ") + c.respWhy) + '</ul></div>' : "") +
        '<div class="sv-kv"><div><span>Owner</span>' + (s.owner ? "<b>You</b>" : d ? "Unassigned" : '<button type="button" data-act="own">Assign to me</button>') + '</div><div><span>Status</span><b>' + status(s) + '</b></div><div><span>Severity</span><b>' + c.sev + '</b></div></div>' +
        '<p class="sv-desc">' + esc(c.desc) + '</p><div class="sv-tags"><span>Rule: ' + esc(c.rule) + '</span>' + c.tactics.map(function (t) { return '<span class="t">' + esc(t) + '</span>'; }).join("") + '</div>' +
        '<div class="sv-tabs"><button type="button" data-tab="ev" class="' + (s.tab === "ev" ? "on" : "") + '">Evidence</button><button type="button" data-tab="en" class="' + (s.tab === "en" ? "on" : "") + '">Entities (' + c.ents.length + ')</button></div>' +
        (s.tab === "ev" ? '<pre class="sv-log">' + esc(c.logs.join("\n")) + '</pre>' :
          '<div class="sv-ents">' + c.ents.map(function (e, i) { return '<button type="button" data-ent="' + i + '" class="' + (s.seen[i] ? "open" : "") + '"><i>' + esc(e.t) + '</i><b>' + esc(e.n) + '</b>' + (s.seen[i] ? '<p>' + esc(e.d) + '</p>' : '<small>Click to look up</small>') + '</button>'; }).join("") + '</div>') +
        '<div class="sv-dec"><h5>Triage decision</h5>' + (msg ? '<p class="sv-msg">' + esc(msg) + '</p>' : "") + '<label>Classification' + sel("cls", CLS, s.cls, d) + '</label><label>Response' + sel("resp", c.resps, s.resp, d) + '</label><label>Comment<textarea data-f="note" rows="2"' + (d ? " readonly" : "") + ' placeholder="Why you decided this (optional in this lab)">' + esc(s.note) + '</textarea></label>' + (d ? "" : '<button type="button" class="pri" data-act="submit">Apply decision</button>') + '</div></aside>';
    }
    function draw() {
      var top = root.querySelector(".sv-pane"), sc = top ? top.scrollTop : 0;
      root.innerHTML = '<div class="sv"><div class="sv-top"><b><i>◈</i> Guardian SIEM</b><span class="sv-env">Training workspace</span><input placeholder="Search resources and logs" disabled aria-label="Search"><span class="sv-user"><i>YU</i> You · SOC Analyst L1</span></div>' +
        '<div class="sv-body"><nav class="sv-nav"><h5>General</h5><button type="button" class="on">Incidents</button><h5>How to work</h5><ol><li>Open an incident</li><li>Assign it to you</li><li>Read the evidence</li><li>Look up the entities</li><li>Classify and respond</li></ol></nav>' +
        '<div class="sv-main' + (cur >= 0 ? " split" : "") + '"><div class="sv-list">' + list() + '</div>' + (cur >= 0 ? pane() : "") + '</div></div></div>' +
        (ended ? endBox(lab, total(), max, total() >= lab.pass ? "You triaged the whole queue and passed." : "You need " + lab.pass + " or more to pass. Open the incidents, read the reviews and try again.") : "");
      var p = root.querySelector(".sv-pane"); if (p) p.scrollTop = sc;
    }
    root.addEventListener("click", function (e) {
      var el = e.target.closest("[data-open],[data-act],[data-tab],[data-ent]"); if (!el) return;
      var s = S[cur], keep = true;
      if (el.dataset.open) { cur = +el.dataset.open; msg = ""; keep = false; }
      else if (el.dataset.tab) s.tab = el.dataset.tab;
      else if (el.dataset.ent) s.seen[+el.dataset.ent] = true;
      else if (el.dataset.act === "close") { cur = -1; msg = ""; }
      else if (el.dataset.act === "own") s.owner = true;
      else if (el.dataset.act === "submit") {
        if (s.cls < 0 || s.resp < 0) msg = "Choose a classification and a response first.";
        else { var c = s.c, f = { own: s.owner, ev: !!s.seen[c.key], cls: c.mal ? s.cls === 0 : s.cls >= 1 && s.cls <= 3, resp: s.resp === c.right }; f.score = f.own + f.ev + (f.cls ? 2 : 0) + (f.resp ? 2 : 0); s.fin = f; msg = ""; keep = false;
          if (S.every(function (x) { return x.fin; })) { ended = true; record(lab, total(), max); } }
      }
      draw(); if (!keep) { var p = root.querySelector(".sv-pane"); if (p) p.scrollTop = 0; }
    });
    function field(e) { var f = e.target.dataset && e.target.dataset.f, s = S[cur]; if (!f || !s) return; s[f] = f === "note" ? e.target.value : +e.target.value; }
    root.addEventListener("change", field); root.addEventListener("input", field);
    draw();
  }

  /* ================= drag and drop engine ================= */
  function runDnd(lab, root) {
    var place = {}, sel = null, checked = false;   // place[chip index] = bucket index
    var order = lab.chips.map(function (_, i) { return i; }); for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
    function chip(ci) { var st = checked && place[ci] !== undefined ? (lab.chips[ci][1] === place[ci] ? " ok" : " no") : ""; return '<button type="button" draggable="true" class="lx-chip' + (sel === ci ? " sel" : "") + st + '" data-c="' + ci + '">' + esc(lab.chips[ci][0]) + '</button>'; }
    function draw() {
      var pool = order.filter(function (ci) { return place[ci] === undefined; });
      root.innerHTML = '<p class="lx-tip lx-tip-top">' + esc(lab.how) + ' Drag an item into a box, or click the item and then click the box. Click an item in a box to take it out.</p>' +
        '<div class="lx-pool" data-b="-1">' + (pool.length ? pool.map(chip).join("") : '<span class="lx-empty">All items are placed. Click Check.</span>') + '</div>' +
        '<div class="lx-buckets" style="--cols:' + (lab.cols || 4) + '">' + lab.buckets.map(function (b, bi) { return '<div class="lx-bucket" data-b="' + bi + '"><h4>' + esc(b) + '</h4><div class="lx-drop">' + order.filter(function (ci) { return place[ci] === bi; }).map(chip).join("") + '</div></div>'; }).join("") + '</div>' +
        '<div class="lx-actions"><button type="button" class="btn" id="lx-check">Check</button> <button type="button" class="btn lx-ghost" id="lx-reset">Start again</button> <span id="lx-res"></span></div><div id="lx-end"></div>';
      $("lx-check").onclick = check;
      $("lx-reset").onclick = function () { place = {}; sel = null; checked = false; draw(); };
    }
    function put(ci, bi) { checked = false; if (bi < 0) delete place[ci]; else place[ci] = bi; sel = null; draw(); }
    function check() {
      var left = lab.chips.length - Object.keys(place).length;
      if (left) { $("lx-res").textContent = "Place every item first. " + left + " left."; return; }
      checked = true; var good = lab.chips.filter(function (c, ci) { return c[1] === place[ci]; }).length; draw();
      record(lab, good, lab.chips.length);
      $("lx-res").textContent = good + " / " + lab.chips.length + " correct";
      if (good === lab.chips.length) $("lx-end").innerHTML = endBox(lab, good, good, "Everything is in the right place.");
      else $("lx-res").textContent += ". Red items are in the wrong box. Move them and check again.";
    }
    root.addEventListener("click", function (e) {
      var c = e.target.closest(".lx-chip"), b = e.target.closest("[data-b]");
      if (c) { var ci = +c.dataset.c; if (sel !== null && sel !== ci && place[ci] !== undefined) put(sel, place[ci]); else if (place[ci] !== undefined) put(ci, -1); else { sel = sel === ci ? null : ci; draw(); } return; }
      if (b && sel !== null) put(sel, +b.dataset.b);
    });
    root.addEventListener("dragstart", function (e) { var c = e.target.closest && e.target.closest(".lx-chip"); if (c) { e.dataTransfer.setData("text/plain", c.dataset.c); e.dataTransfer.effectAllowed = "move"; } });
    root.addEventListener("dragover", function (e) { var b = e.target.closest && e.target.closest("[data-b]"); if (b) { e.preventDefault(); b.classList.add("over"); } });
    root.addEventListener("dragleave", function (e) { var b = e.target.closest && e.target.closest("[data-b]"); if (b) b.classList.remove("over"); });
    root.addEventListener("drop", function (e) { var b = e.target.closest && e.target.closest("[data-b]"); if (!b) return; e.preventDefault(); var ci = e.dataTransfer.getData("text/plain"); if (ci !== "") put(+ci, +b.dataset.b); });
    draw();
  }

  /* ================= help desk: a pretend ticketing tool ("ServiceDesk") ================= */
  function runDesk(lab, root) {
    var DG = ["Service Desk", "Desktop Support", "Network Team", "Server Team", "Security Operations"];
    var CATS = ["Account and password", "Computer performance", "Email and security", "Files and permissions", "Network and internet", "Phone and mobile", "Printing", "Software installation"];
    var CODES = ["Solved (Permanently)", "Solved (Work Around)", "Solved Remotely", "Not Solved (Not Reproducible)"];
    var S = lab.tickets.map(function (t) { return { t: t, me: false, cat: "", group: "Service Desk", log: [{ who: t.caller, kind: "Opened", text: "Incident opened by the caller through the self-service portal." }], did: {}, bad: 0, code: "", sol: -1, notes: "", draft: "", fin: null }; });
    var view = "open", cur = -1, msg = "", max = S.length * 6, ended = false;
    function total() { return S.reduce(function (a, s) { return a + (s.fin ? s.fin.score : 0); }, 0); }
    function stateOf(s) { return s.fin ? (s.fin.how === "escalate" ? "Assigned: " + s.group : "Resolved") : s.me ? "In Progress" : "New"; }
    function rows() { return S.filter(function (s) { return view === "all" || (view === "open" && !s.fin) || (view === "mine" && s.me && !s.fin) || (view === "done" && s.fin); }); }
    function sel(name, opts, val, dis, blank) { return '<select data-f="' + name + '"' + (dis ? " disabled" : "") + '>' + (blank ? '<option value="">-- None --</option>' : "") + opts.map(function (o, i) { var v = name === "sol" ? i : o; return '<option value="' + esc(v) + '"' + (String(v) === String(val) ? " selected" : "") + '>' + esc(o) + '</option>'; }).join("") + '</select>'; }
    function clock(s, i) { var m = s.t.hm + i * 3; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
    function list() {
      var r = rows(), names = { open: "Open", mine: "Assigned to me", done: "Resolved or handed over", all: "All" };
      return '<div class="sd-bar"><b>Incidents</b><span class="sd-crumb">' + names[view] + ' · ' + r.length + ' record' + (r.length === 1 ? "" : "s") + '</span></div>' +
        '<table class="sd-table"><thead><tr><th>Number</th><th>Opened</th><th>Caller</th><th>Short description</th><th>Priority</th><th>State</th><th>Assignment group</th><th>Assigned to</th></tr></thead><tbody>' +
        (r.length ? r.map(function (s) { var t = s.t; return '<tr data-open="' + S.indexOf(s) + '"><td><a>' + t.num + '</a></td><td>Today ' + clock(s, 0) + '</td><td>' + esc(t.caller) + '</td><td>' + esc(t.short) + '</td><td><span class="sd-pri p' + t.pri.charAt(0) + '">' + t.pri + '</span></td><td>' + esc(stateOf(s)) + '</td><td>' + esc(s.group) + '</td><td>' + (s.me && !(s.fin && s.fin.how === "escalate") ? "You" : '<i>(empty)</i>') + '</td></tr>'; }).join("") : '<tr><td colspan="8" class="sd-none">No records to display</td></tr>') +
        '</tbody></table><p class="sd-help">Click a ticket number to open it. Take the ticket, investigate, then resolve it or hand it over to the right team.</p>';
    }
    function form() {
      var s = S[cur], t = s.t, d = !!s.fin;
      return '<div class="sd-bar"><button type="button" class="sd-back" data-act="back">‹ Incidents</button><b>Incident ' + t.num + '</b><span class="sd-crumb">' + esc(stateOf(s)) + '</span><span class="sd-btns">' +
        (d ? "" : '<button type="button" data-act="me"' + (s.me ? " disabled" : "") + '>Assign to me</button><button type="button" data-act="update">Update</button><button type="button" class="pri" data-act="resolve">Resolve</button>') + '</span></div>' +
        (msg ? '<div class="sd-msg">' + esc(msg) + '</div>' : "") + (d ? review(s) : "") +
        '<div class="sd-form"><div><label>Number<input value="' + t.num + '" readonly></label><label>Caller<input value="' + esc(t.caller + " · " + t.dept) + '" readonly></label><label>Category' + sel("cat", CATS, s.cat, d, true) + '</label><label>Configuration item<input value="' + esc(t.ci) + '" readonly></label></div>' +
        '<div><label>State<input value="' + esc(stateOf(s)) + '" readonly></label><label>Priority<input value="' + t.pri + '" readonly></label><label>Assignment group' + sel("group", DG, s.group, d) + '</label><label>Assigned to<input value="' + (s.me && !(s.fin && s.fin.how === "escalate") ? "You (Service Desk L1)" : "") + '" readonly placeholder="(empty)"></label></div>' +
        '<label class="wide">Short description<input value="' + esc(t.short) + '" readonly></label><label class="wide">Description<textarea readonly rows="3">' + esc(t.desc) + '</textarea></label></div>' +
        '<div class="sd-cols"><section class="sd-sec"><h4>Activity</h4>' + (d ? "" : '<textarea data-f="draft" rows="2" placeholder="Work notes (only IT can see them)">' + esc(s.draft) + '</textarea><button type="button" data-act="post">Post</button>') +
        '<ul class="sd-stream">' + s.log.map(function (l, i) { return '<li class="' + (l.bad ? "bad" : "") + '"><b>' + esc(l.who) + '</b><span>' + esc(l.kind) + ' · Today ' + clock(s, i) + '</span><p>' + esc(l.text) + '</p></li>'; }).reverse().join("") + '</ul></section>' +
        '<section class="sd-sec"><h4>Investigate</h4><p class="sd-help">Choose what to check or do. The result is written to the activity as a work note.</p>' + t.acts.map(function (a, i) { return '<button type="button" class="sd-act" data-do="' + i + '"' + (d || s.did[i] ? " disabled" : "") + '>' + esc(a.l) + '</button>'; }).join("") + '</section></div>' +
        '<section class="sd-sec"><h4>Resolution information</h4><div class="sd-form"><div><label>Resolution code' + sel("code", CODES, s.code, d, true) + '</label></div><div><label>Resolved by<input value="' + (s.fin && s.fin.how === "resolve" ? "You" : "") + '" readonly></label></div><label class="wide">Solution applied' + sel("sol", t.sols, s.sol, d, true) + '</label><label class="wide">Resolution notes<textarea data-f="notes" rows="2"' + (d ? " readonly" : "") + ' placeholder="What you did, in your own words (optional in this lab)">' + esc(s.notes) + '</textarea></label></div></section>';
    }
    function review(s) {
      var f = s.fin, t = s.t;
      function li(ok, text) { return '<li class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓ " : "✗ ") + esc(text) + '</li>'; }
      return '<div class="sd-review"><h4>Review · ' + f.score + ' / 6 points</h4><ul>' +
        li(f.own, f.own ? "You took the ticket before working on it." : "Click Assign to me first, so the team can see who works on the ticket.") +
        li(f.cat, f.cat ? "Right category: " + t.cat + "." : "The right category is " + t.cat + ".") +
        li(f.need, (f.need ? "You did the key checks. " : "You missed a key check. ") + t.needWhy) +
        li(f.clean, f.clean ? "No harmful actions." : "You took an action that made things worse or broke a rule. Read the red work notes.") +
        li(f.out, (f.out ? "Right outcome (2 points). " : "Wrong outcome (0 of 2 points). ") + t.why) + '</ul></div>';
    }
    function finish(how) {
      var s = S[cur], t = s.t, f = { how: how, own: s.me, cat: s.cat === t.cat, need: t.need.every(function (k) { return s.did[k]; }), clean: s.bad === 0 };
      f.out = t.out === "resolve" ? how === "resolve" && s.sol === t.right : how === "escalate" && s.group === t.group;
      f.score = f.own + f.cat + f.need + f.clean + (f.out ? 2 : 0);
      s.log.push({ who: "You", kind: how === "resolve" ? "Resolved" : "Reassigned", text: how === "resolve" ? "Incident resolved. " + t.sols[s.sol] : "Incident handed over to " + s.group + "." });
      s.me = s.me || how === "resolve"; s.fin = f; msg = "";
      if (S.every(function (x) { return x.fin; })) { ended = true; record(lab, total(), max); }
    }
    function draw() {
      var n = function (v) { var o = view; view = v; var c = rows().length; view = o; return c; };
      root.innerHTML = '<div class="sd"><div class="sd-top"><b><i>◆</i> ServiceDesk</b><span class="sd-env">Training instance</span><input class="sd-search" placeholder="Search" disabled aria-label="Search"><span class="sd-user"><i>YU</i> You · Service Desk L1</span></div>' +
        '<div class="sd-body"><nav class="sd-nav"><h5>Incidents</h5>' + [["open", "Open"], ["mine", "Assigned to me"], ["done", "Resolved"], ["all", "All"]].map(function (v) { return '<button type="button" data-view="' + v[0] + '" class="' + (view === v[0] && cur < 0 ? "on" : "") + '">' + v[1] + '<span>' + n(v[0]) + '</span></button>'; }).join("") +
        '<h5>My score</h5><p class="sd-score">' + total() + ' / ' + max + '<small>Pass: ' + lab.pass + '</small></p></nav><div class="sd-main">' + (cur < 0 ? list() : form()) + '</div></div></div>' +
        (ended ? endBox(lab, total(), max, total() >= lab.pass ? "You handled the whole queue and passed." : "You need " + lab.pass + " or more to pass. Open the tickets, read the reviews and try again.") : "");
    }
    root.addEventListener("click", function (e) {
      var el = e.target.closest("[data-view],[data-open],[data-act],[data-do]"); if (!el || el.disabled) return;
      var s = S[cur];
      if (el.dataset.view) { view = el.dataset.view; cur = -1; msg = ""; }
      else if (el.dataset.open) { cur = +el.dataset.open; msg = ""; }
      else if (el.dataset.do) { var a = s.t.acts[+el.dataset.do]; s.did[+el.dataset.do] = true; if (a.bad) s.bad++; s.log.push({ who: "You", kind: "Work notes", text: a.l + " → " + a.r, bad: a.bad }); msg = ""; }
      else if (el.dataset.act === "back") { cur = -1; msg = ""; }
      else if (el.dataset.act === "me") { s.me = true; s.log.push({ who: "You", kind: "Field changes", text: "Assigned to: You. State: In Progress." }); msg = ""; }
      else if (el.dataset.act === "post") { if (s.draft.trim()) { s.log.push({ who: "You", kind: "Work notes", text: s.draft.trim() }); s.draft = ""; } }
      else if (el.dataset.act === "update") { if (s.group !== "Service Desk") finish("escalate"); else msg = "Record saved. To hand the ticket to another team, change the Assignment group and click Update. To close it yourself, fill in the resolution and click Resolve."; }
      else if (el.dataset.act === "resolve") { if (!s.code || s.sol < 0) msg = "The following mandatory fields are not filled in: " + [!s.code ? "Resolution code" : "", s.sol < 0 ? "Solution applied" : ""].filter(Boolean).join(", "); else finish("resolve"); }
      draw(); if (el.dataset.act === "resolve" || el.dataset.act === "update") window.scrollTo(0, root.getBoundingClientRect().top + window.scrollY - 90);
    });
    function field(e) { var f = e.target.dataset && e.target.dataset.f, s = S[cur]; if (!f || !s) return; s[f] = f === "sol" ? (e.target.value === "" ? -1 : +e.target.value) : e.target.value; }
    root.addEventListener("change", field); root.addEventListener("input", field);
    draw();
  }

  function endBox(lab, score, max, msg) {
    var pass = score >= (lab.pass || max);
    return '<div class="lx-endbox ' + (pass ? "ok" : "no") + '"><h3>' + (pass ? "Lab complete" : "Not passed yet") + ' · ' + score + ' / ' + max + '</h3><p>' + esc(msg) + '</p><p><a class="btn" href="labs.html?lab=' + lab.id + '">Try again</a> <a class="btn lx-ghost" href="labs.html">All labs</a></p></div>';
  }

  /* ---- Windows simulator: Command Prompt and PowerShell on a pretend PC ---- */
  function winInit(broken) {
    return { cwd: ["Users", "student"], fs: { Users: { student: {
      Desktop: { "todo.txt": "1. Reply to Anna\r\n2. Order a new keyboard\r\n" },
      Documents: { "notes.txt": "Printer on floor 2 needs toner\r\nNew starter on Monday: Lili Farkas\r\nBackup check every Friday\r\n", "report.docx": "[Word document]" },
      Downloads: { "setup.exe": "[program]", "old-archive.zip": "[zip archive]" } } }, Windows: { System32: {} } },
      procs: [["System", 4, 0.1, ""], ["explorer.exe", 2104, 82, ""], ["chrome.exe", 5320, 410, ""], ["notepad.exe", 6612, 1890, "Not Responding"], ["outlook.exe", 7120, 230, ""], ["teams.exe", 7744, 350, ""]],
      svcs: [["Dhcp", "DHCP Client", 1], ["Dnscache", "DNS Client", 1], ["Spooler", "Print Spooler", 0], ["W32Time", "Windows Time", 1], ["WinDefend", "Antivirus Service", 1], ["wuauserv", "Windows Update", 0]],
      net: broken ? { ip: "169.254.18.7", dns: "10.9.9.9" } : { ip: "192.168.1.57", dns: "192.168.1.1" } };
  }
  function wRes(st, p) {
    p = String(p).replace(/\//g, "\\"); var parts = /^[a-z]:/i.test(p) || p.charAt(0) === "\\" ? [] : st.cwd.slice(); p = p.replace(/^[a-z]:/i, "");
    p.split("\\").forEach(function (s) { if (!s || s === ".") return; if (s === "..") { parts.pop(); return; } var n = lxNode(st, parts), k = isDir(n) ? Object.keys(n).filter(function (x) { return x.toLowerCase() === s.toLowerCase(); })[0] : null; parts.push(k || s); });
    return parts;
  }
  function wShow(parts) { return "C:\\" + parts.join("\\"); }
  function wFiles(st) { var n = lxNode(st, st.cwd), ks = Object.keys(n).sort(function (a, b) { return (isDir(n[b]) - isDir(n[a])) || a.localeCompare(b); }); return { path: wShow(st.cwd), items: (st.cwd.length ? [{ name: "..", dir: true }] : []).concat(ks.map(function (k) { return { name: k, dir: isDir(n[k]) }; })) }; }
  function netUp(st) { return /^192\.168\.1\./.test(st.net.ip); }
  function dnsOk(st) { return netUp(st) && ["192.168.1.1", "8.8.8.8", "1.1.1.1"].indexOf(st.net.dns) >= 0; }
  var NAMES = { "example.com": "93.184.216.34", "google.com": "142.250.180.14", "intranet.lab.local": "192.168.1.10" };
  function ipcfg(st, all) {
    var n = st.net, apipa = /^169\.254/.test(n.ip), o = ["Windows IP Configuration", ""];
    if (all) o.push("   Host Name . . . . . . . . . . . . : SALES-LT-031", "");
    o.push("Ethernet adapter Ethernet:", "");
    if (!n.ip) o.push("   Media State . . . . . . . . . . . : No IP address (released)");
    else {
      if (all) o.push("   Physical Address. . . . . . . . . : 08-00-27-4C-1A-9E", "   DHCP Enabled. . . . . . . . . . . : Yes");
      o.push((apipa ? "   Autoconfiguration IPv4 Address. . : " : "   IPv4 Address. . . . . . . . . . . : ") + n.ip, "   Subnet Mask . . . . . . . . . . . : " + (apipa ? "255.255.0.0" : "255.255.255.0"), "   Default Gateway . . . . . . . . . : " + (apipa ? "" : "192.168.1.1"));
    }
    if (all) o.push("   DNS Servers . . . . . . . . . . . : " + n.dns + (n.dns === "192.168.1.1" ? "" : "  (set by hand)"));
    return o.join("\n");
  }
  function netCmd(st, name, a, raw) {   // commands that work the same in Command Prompt and PowerShell
    function err(m) { return { out: m, ok: false }; }
    var up = netUp(st), t = a.filter(function (x) { return !/^[-\/]/.test(x); })[0] || "", isIp = /^\d+\.\d+\.\d+\.\d+$/.test(t);
    if (name === "hostname") return { out: "SALES-LT-031" };
    if (name === "whoami") return { out: "lab\\student" };
    if (name === "ipconfig") {
      var f = (a[0] || "").toLowerCase();
      if (f === "/release") { st.net.ip = ""; return { out: ipcfg(st) }; }
      if (f === "/renew") { st.net.ip = "192.168.1.57"; return { out: ipcfg(st) }; }
      if (f === "/flushdns") return { out: "Windows IP Configuration\n\nSuccessfully flushed the DNS Resolver Cache." };
      if (f && f !== "/all") return err("Error: unrecognized or incomplete command line. Try ipconfig, ipconfig /all, /release, /renew or /flushdns.");
      return { out: ipcfg(st, f === "/all") };
    }
    if (name === "ping") {
      if (!t) return err("Usage: ping <address or name>");
      var ip = isIp ? t : NAMES[t.toLowerCase()], good;
      st.lastPing = { t: t, name: !isIp, ok: false };
      if (!isIp && !(dnsOk(st) && ip) && t.toLowerCase() !== "localhost") return err("Ping request could not find host " + t + ". Please check the name and try again.");
      if (t.toLowerCase() === "localhost") ip = "127.0.0.1";
      good = ip === "127.0.0.1" || (up && (!/^192\.168\.1\./.test(ip) || ["192.168.1.1", "192.168.1.10", st.net.ip].indexOf(ip) >= 0));
      var head = "\nPinging " + (isIp ? ip : t + " [" + ip + "]") + " with 32 bytes of data:\n", line = good ? "Reply from " + ip + ": bytes=32 time=" + (/^192|^127/.test(ip) ? "1" : "14") + "ms TTL=" + (/^192|^127/.test(ip) ? "64" : "117") : up ? "Reply from " + st.net.ip + ": Destination host unreachable." : "PING: transmit failed. General failure.";
      st.lastPing.ok = good;
      return { out: head + [line, line, line, line].join("\n") + "\n\nPing statistics for " + ip + ":\n    Packets: Sent = 4, Received = " + (good ? 4 : 0) + ", Lost = " + (good ? "0 (0% loss)" : "4 (100% loss)"), ok: good };
    }
    if (name === "nslookup") {
      if (!t) return err("Usage: nslookup <name>");
      st.lastNs = dnsOk(st);
      if (!dnsOk(st)) return err("DNS request timed out.\n    timeout was 2 seconds.\nServer:  UnKnown\nAddress:  " + st.net.dns + "\n\n*** Request to UnKnown timed-out");
      return NAMES[t.toLowerCase()] ? { out: "Server:  router.lab.local\nAddress:  " + st.net.dns + "\n\nNon-authoritative answer:\nName:    " + t + "\nAddress:  " + NAMES[t.toLowerCase()] } : err("Server:  router.lab.local\nAddress:  " + st.net.dns + "\n\n*** router.lab.local can't find " + t + ": Non-existent domain");
    }
    if (name === "tracert") {
      if (!t) return err("Usage: tracert <address or name>");
      var tip = isIp ? t : NAMES[t.toLowerCase()];
      if (!isIp && !(dnsOk(st) && tip)) return err("Unable to resolve target system name " + t + ".");
      if (!up) return err("Tracing route to " + tip + "\n\n  1  Transmit error: code 1231.\n\nTrace complete.");
      return { out: "\nTracing route to " + tip + " over a maximum of 30 hops\n\n  1     1 ms     1 ms     1 ms  192.168.1.1\n  2     8 ms     7 ms     9 ms  10.20.0.1\n  3    14 ms    13 ms    14 ms  " + tip + "\n\nTrace complete." };
    }
    if (name === "netsh") {
      var r = raw.toLowerCase();
      if (/show\s+config/.test(r)) return { out: ipcfg(st, true) };
      if (!/interface\s+ip(v4)?\s+set\s+dns/.test(r)) return err("The following command was not found. In this lab use:\n  netsh interface ip set dns \"Ethernet\" dhcp\n  netsh interface ip show config");
      var m = r.match(/(\d+\.\d+\.\d+\.\d+)/);
      if (/dhcp/.test(r)) st.net.dns = "192.168.1.1"; else if (m) st.net.dns = m[1]; else return err("Usage: netsh interface ip set dns \"Ethernet\" dhcp   or   ... static <address>");
      return { out: "" };
    }
    return null;
  }
  function cmdExec(st, c) {
    var name = c.name.toLowerCase(), a = c.args.slice();
    function err(m) { return { out: m, ok: false }; }
    function ok(m) { return { out: m || "" }; }
    var cdm = name.match(/^cd(\.\.|\\.*)$/); if (cdm) { a = [cdm[1]]; name = "cd"; }
    var rest = a.filter(function (x) { return !/^\/\w/.test(x); }), flags = a.filter(function (x) { return /^\/\w/.test(x); }).join(" ").toLowerCase();
    var n = netCmd(st, name, a, c.raw); if (n) return n;
    function node(p) { return lxNode(st, wRes(st, p)); }
    switch (name) {
      case "help": return ok("Commands in this lab:\n  dir              list files and folders\n  cd <folder>      change folder  (cd ..  goes up)\n  type <file>      show a text file\n  mkdir <name>     make a folder\n  copy <a> <b>     copy a file\n  move <a> <b>     move a file\n  ren <a> <b>      rename a file\n  del <file>       delete a file\n  ipconfig         show the network settings  (/all, /release, /renew, /flushdns)\n  ping <target>    test if a computer answers\n  nslookup <name>  ask DNS for an address\n  tracert <target> show the route\n  tasklist         list running programs\n  taskkill /IM <name> /F   end a program\n  hostname, whoami, ver, cls");
      case "ver": return ok("\nMicrosoft Windows [Version 10.0.22631]");
      case "cls": return ok();
      case "dir": {
        var p = wRes(st, rest[0] || "."), d = lxNode(st, p);
        if (d === undefined) return err("File Not Found");
        if (!isDir(d)) return ok(" Directory of " + wShow(p.slice(0, -1)) + "\n\n" + String(d.length).padStart(14) + "  " + p[p.length - 1]);
        var ks = Object.keys(d).sort();
        return ok(" Directory of " + wShow(p) + "\n\n" + ks.map(function (k) { return (isDir(d[k]) ? "<DIR>".padEnd(14) : String(d[k].length).padStart(14)) + "  " + k; }).join("\n") + "\n" + String(ks.filter(function (k) { return !isDir(d[k]); }).length).padStart(8) + " File(s)\n" + String(ks.filter(function (k) { return isDir(d[k]); }).length).padStart(8) + " Dir(s)");
      }
      case "cd": case "chdir": {
        if (!rest.length) return ok(wShow(st.cwd));
        var cp = wRes(st, rest.join(" ")); if (!isDir(lxNode(st, cp))) return err("The system cannot find the path specified.");
        st.cwd = cp; return ok();
      }
      case "type": { if (!rest.length) return err("The syntax of the command is incorrect."); var f = node(rest[0]); if (f === undefined) return err("The system cannot find the file specified."); if (isDir(f)) return err("Access is denied."); return ok(f.replace(/\r/g, "").replace(/\n$/, "")); }
      case "mkdir": case "md": { if (!rest.length) return err("The syntax of the command is incorrect."); var mp = wRes(st, rest[0]), par = lxNode(st, mp.slice(0, -1)), nm = mp[mp.length - 1]; if (!isDir(par) || !nm) return err("The system cannot find the path specified."); if (nm in par) return err("A subdirectory or file " + rest[0] + " already exists."); par[nm] = {}; return ok(); }
      case "copy": case "move": case "ren": case "rename": {
        if (rest.length < 2) return err("The syntax of the command is incorrect.");
        var sp = wRes(st, rest[0]), s = lxNode(st, sp); if (s === undefined || isDir(s) && name === "copy") return err("The system cannot find the file specified.");
        var dp = wRes(st, rest[1]), dn = lxNode(st, dp), dpar = isDir(dn) ? dn : lxNode(st, dp.slice(0, -1)), dname = isDir(dn) ? sp[sp.length - 1] : dp[dp.length - 1];
        if (!isDir(dpar)) return err("The system cannot find the path specified.");
        dpar[dname] = s; if (name !== "copy") { var spar = lxNode(st, sp.slice(0, -1)); if (!(spar === dpar && sp[sp.length - 1] === dname)) delete spar[sp[sp.length - 1]]; }
        return ok(name === "copy" ? "        1 file(s) copied." : name === "move" ? "        1 file(s) moved." : "");
      }
      case "del": case "erase": { if (!rest.length) return err("The syntax of the command is incorrect."); var xp = wRes(st, rest[0]), x = lxNode(st, xp); if (x === undefined || isDir(x)) return err("Could Not Find " + wShow(xp)); delete lxNode(st, xp.slice(0, -1))[xp[xp.length - 1]]; return ok(); }
      case "echo": return ok(a.join(" "));
      case "tasklist": return ok("\nImage Name                     PID      Mem Usage  Status\n========================= ======== ============== ===============\n" + st.procs.map(function (p) { return p[0].padEnd(25) + " " + String(p[1]).padStart(8) + " " + (Math.round(p[2] * 1024).toLocaleString("en-US") + " K").padStart(14) + "  " + p[3]; }).join("\n"));
      case "taskkill": {
        var im = (c.raw.match(/\/im\s+(\S+)/i) || [])[1], pid = (c.raw.match(/\/pid\s+(\d+)/i) || [])[1];
        if (!im && !pid) return err("ERROR: Invalid syntax. Use: taskkill /IM notepad.exe /F");
        var hit = st.procs.filter(function (p) { return im ? p[0].toLowerCase() === im.toLowerCase() : String(p[1]) === pid; })[0];
        if (!hit) return err("ERROR: The process \"" + (im || pid) + "\" not found.");
        if (hit[0] === "System") return err("ERROR: The process with PID 4 could not be terminated.\nReason: This is a critical system process.");
        if (hit[3] && !/\/f/.test(flags)) return err("ERROR: The process \"" + hit[0] + "\" with PID " + hit[1] + " could not be terminated.\nReason: This process can only be terminated forcefully (with /F option).");
        st.procs.splice(st.procs.indexOf(hit), 1); return ok("SUCCESS: The process \"" + hit[0] + "\" with PID " + hit[1] + " has been terminated.");
      }
      default: return err("'" + c.name + "' is not recognized as an internal or external command,\noperable program or batch file. Type help to see the commands.");
    }
  }
  var PSALIAS = { pwd: "get-location", gl: "get-location", ls: "get-childitem", dir: "get-childitem", gci: "get-childitem", cd: "set-location", sl: "set-location", chdir: "set-location", cat: "get-content", type: "get-content", gc: "get-content", ps: "get-process", gps: "get-process", kill: "stop-process", spps: "stop-process", gsv: "get-service", sasv: "start-service", cls: "clear-host", clear: "clear-host", help: "get-help", man: "get-help", mkdir: "mkdir", md: "mkdir", cp: "copy-item", copy: "copy-item", rm: "remove-item", del: "remove-item", echo: "write-output" };
  function psExec(st, c) {
    function err(m) { return { out: m, ok: false }; }
    function ok(m) { return { out: m || "" }; }
    var segs = c.raw.split("|"), t = tokens(segs[0]), name = (t[0] || "").toLowerCase(), a = t.slice(1), P = {}, pos = [];
    name = PSALIAS[name] || name;
    for (var i = 0; i < a.length; i++) { if (/^-\w/.test(a[i])) { var k = a[i].slice(1).toLowerCase(); if (a[i + 1] !== undefined && !/^-\w/.test(a[i + 1])) P[k] = a[++i]; else P[k] = true; } else pos.push(a[i]); }
    var target = P.name || P.path || P.literalpath || pos[0], where = (segs[1] || "").toLowerCase();
    var n = netCmd(st, name, a, c.raw); if (n) return n;
    st.lastPs = { name: name, target: String(target || "").toLowerCase(), where: where, raw: c.raw };
    function svc(x) { return st.svcs.filter(function (s) { return s[0].toLowerCase() === String(x).toLowerCase(); })[0]; }
    function svcTable(rows) { return rows.length ? "\nStatus   Name               DisplayName\n------   ----               -----------\n" + rows.map(function (s) { return (s[2] ? "Running" : "Stopped").padEnd(9) + s[0].padEnd(19) + s[1]; }).join("\n") + "\n" : ""; }
    switch (name) {
      case "get-help": return ok("Cmdlets in this lab (names are Verb-Noun, upper or lower case both work):\n  Get-Location                     show the folder you are in   (pwd)\n  Get-ChildItem                    list files and folders       (ls, dir)\n  Set-Location <folder>            change folder                (cd)\n  Get-Content <file>               show a text file             (cat)\n  New-Item -ItemType Directory -Name <name>   make a folder     (mkdir)\n  Copy-Item <a> <b>, Remove-Item <file>\n  Get-Process                      list running programs\n  Stop-Process -Name <name> -Force end a program\n  Get-Service                      list services\n  Get-Service | Where-Object Status -eq Stopped     only the stopped ones\n  Get-Service -Name <name>         one service\n  Start-Service, Stop-Service, Restart-Service -Name <name>\n  Test-Connection <target>         like ping\n  Get-Date, hostname, whoami, ipconfig, Clear-Host");
      case "clear-host": return ok();
      case "get-date": return ok("\n" + new Date().toString() + "\n");
      case "write-output": return ok(a.join(" "));
      case "get-location": return ok("\nPath\n----\n" + wShow(st.cwd) + "\n");
      case "get-childitem": {
        var p = wRes(st, target || "."), d = lxNode(st, p); if (d === undefined) return err("Get-ChildItem : Cannot find path '" + wShow(p) + "' because it does not exist.");
        if (!isDir(d)) { var one = {}; one[p[p.length - 1]] = d; d = one; p = p.slice(0, -1); }
        return ok("\n    Directory: " + wShow(p) + "\n\nMode          Length Name\n----          ------ ----\n" + Object.keys(d).sort().map(function (k) { return (isDir(d[k]) ? "d-----" : "-a----") + String(isDir(d[k]) ? "" : d[k].length).padStart(14) + " " + k; }).join("\n") + "\n");
      }
      case "set-location": { var cp = target ? wRes(st, target) : ["Users", "student"]; if (!isDir(lxNode(st, cp))) return err("Set-Location : Cannot find path '" + wShow(cp) + "' because it does not exist."); st.cwd = cp; return ok(); }
      case "get-content": { if (!target) return err("Get-Content : Give a file name."); var f = lxNode(st, wRes(st, target)); if (f === undefined) return err("Get-Content : Cannot find path '" + wShow(wRes(st, target)) + "' because it does not exist."); if (isDir(f)) return err("Get-Content : Access to the path is denied."); return ok(f.replace(/\r/g, "").replace(/\n$/, "")); }
      case "mkdir": case "new-item": { if (!target) return err("New-Item : Give a name."); var mp = wRes(st, target), par = lxNode(st, mp.slice(0, -1)), nm = mp[mp.length - 1]; if (!isDir(par)) return err("New-Item : Could not find a part of the path."); if (nm in par) return err("New-Item : An item with the specified name " + wShow(mp) + " already exists."); par[nm] = name === "mkdir" || /dir/i.test(String(P.itemtype || "")) ? {} : ""; return ok(); }
      case "copy-item": { var src = P.path || pos[0], dst = P.destination || pos[1]; if (!src || !dst) return err("Copy-Item : Give a source and a destination."); var sp = wRes(st, src), s = lxNode(st, sp); if (s === undefined) return err("Copy-Item : Cannot find path '" + wShow(sp) + "' because it does not exist."); var dp = wRes(st, dst), dn = lxNode(st, dp), dpar = isDir(dn) ? dn : lxNode(st, dp.slice(0, -1)); if (!isDir(dpar)) return err("Copy-Item : Could not find a part of the path."); dpar[isDir(dn) ? sp[sp.length - 1] : dp[dp.length - 1]] = isDir(s) ? JSON.parse(JSON.stringify(s)) : s; return ok(); }
      case "remove-item": { if (!target) return err("Remove-Item : Give a name."); var xp = wRes(st, target); if (lxNode(st, xp) === undefined || !xp.length) return err("Remove-Item : Cannot find path '" + wShow(xp) + "' because it does not exist."); delete lxNode(st, xp.slice(0, -1))[xp[xp.length - 1]]; return ok(); }
      case "get-process": {
        var rows = st.procs.filter(function (p) { return !target || p[0].replace(/\.exe$/, "").toLowerCase() === String(target).replace(/\.exe$/i, "").toLowerCase(); });
        if (target && !rows.length) return err("Get-Process : Cannot find a process with the name \"" + target + "\".");
        return ok("\n     Id   WS(M)  Responding  ProcessName\n     --   -----  ----------  -----------\n" + rows.map(function (p) { return String(p[1]).padStart(7) + String(Math.round(p[2])).padStart(8) + "  " + (p[3] ? "False" : "True").padEnd(12) + p[0].replace(/\.exe$/, ""); }).join("\n") + "\n");
      }
      case "stop-process": {
        var hit = st.procs.filter(function (p) { return P.id ? String(p[1]) === String(P.id) : p[0].replace(/\.exe$/, "").toLowerCase() === String(target || "").replace(/\.exe$/i, "").toLowerCase(); })[0];
        if (!hit) return err("Stop-Process : Cannot find a process with the name \"" + (target || P.id || "") + "\". Try: Stop-Process -Name notepad -Force");
        if (hit[0] === "System") return err("Stop-Process : Cannot stop process \"System (4)\": Access is denied.");
        st.procs.splice(st.procs.indexOf(hit), 1); return ok();
      }
      case "get-service": {
        var sv = st.svcs.filter(function (s) { return !target || s[0].toLowerCase() === String(target).toLowerCase(); });
        if (target && !sv.length) return err("Get-Service : Cannot find any service with service name '" + target + "'.");
        if (/where|\?/.test(where)) { if (/stopped/.test(where)) sv = sv.filter(function (s) { return !s[2]; }); else if (/running/.test(where)) sv = sv.filter(function (s) { return s[2]; }); }
        return ok(svcTable(sv));
      }
      case "start-service": case "stop-service": case "restart-service": {
        var s1 = svc(target); if (!target) return err(c.name + " : Give a service name. Example: Start-Service -Name Spooler"); if (!s1) return err(c.name + " : Cannot find any service with service name '" + target + "'.");
        s1[2] = name === "stop-service" ? 0 : 1; return ok();
      }
      case "test-connection": return netCmd(st, "ping", a, c.raw);
      default: return err(c.name + " : The term '" + c.name + "' is not recognized as the name of a cmdlet, function,\nscript file, or operable program. Type help to see the cmdlets.");
    }
  }

  /* ================= admin: a pretend "Directory Users and Computers" console ================= */
  function runAd(lab, root) {
    var OUS = ["Accounting", "Finance", "HR", "IT", "Sales", "Disabled Users"];
    var G = [["Domain Users", "All users of the domain"], ["Domain Admins", "Full control of the whole domain"], ["Accounting-Team", "Accounting department"], ["Finance-Team", "Finance department"], ["FIN-Reports-Read", "Read access to the Finance-Reports folder"], ["FIN-Reports-Admin", "Change and delete Finance reports"], ["HR-Team", "HR department"], ["IT-Team", "IT department"], ["Sales-Team", "Sales department"]];
    function mk(f, l, ou, extra) { var u = { f: f, l: l, logon: (f + "." + l).toLowerCase(), ou: ou, locked: false, off: false, must: false, reset: false, groups: ["Domain Users", ou + "-Team"] }; for (var k in extra || {}) u[k] = extra[k]; return u; }
    var U = [mk("Anna", "Kiss", "Accounting", { locked: true }), mk("Gabor", "Papp", "Accounting"), mk("Feri", "Balogh", "Finance"), mk("Katalin", "Horvath", "Finance", { groups: ["Domain Users", "Finance-Team", "FIN-Reports-Read", "FIN-Reports-Admin"] }), mk("Eszter", "Toth", "HR"), mk("Mate", "Lakatos", "IT", { groups: ["Domain Users", "IT-Team", "Domain Admins"] }), mk("Bence", "Varga", "Sales"), mk("Peter", "Szabo", "Sales"), mk("Zsofia", "Nemeth", "Sales")];
    var box = "Sales", sel = null, dlg = null, msg = "", ended = false;
    function user(logon) { return U.filter(function (u) { return u.logon === logon; })[0]; }
    function has(logon, g) { var u = user(logon); return !!u && u.groups.indexOf(g) >= 0; }
    var TASKS = [
      ["New starter: create the user Lili Farkas (logon name lili.farkas) in the Sales OU.", function () { var u = user("lili.farkas"); return !!u && u.ou === "Sales"; }],
      ["Add Lili Farkas to the group Sales-Team.", function () { return has("lili.farkas", "Sales-Team"); }],
      ["Anna Kiss (Accounting) is locked out. Unlock her account.", function () { return !user("anna.kiss").locked; }],
      ["Bence Varga (Sales) forgot his password. Reset it and make him change it at next logon.", function () { var u = user("bence.varga"); return u.reset && u.must; }],
      ["Peter Szabo (Sales) left the company. Disable his account.", function () { return user("peter.szabo").off; }],
      ["Move Peter Szabo to the Disabled Users OU.", function () { return user("peter.szabo").ou === "Disabled Users"; }],
      ["Feri Balogh (Finance) needs to read the finance reports. Give him read access only.", function () { return has("feri.balogh", "FIN-Reports-Read") && !has("feri.balogh", "FIN-Reports-Admin") && !has("feri.balogh", "Domain Admins"); }]
    ];
    function warns() {
      var w = [];
      U.forEach(function (u) { if (u.groups.indexOf("Domain Admins") >= 0 && u.ou !== "IT") w.push(u.f + " " + u.l + " is in Domain Admins. That gives full control of every system. Remove it."); });
      if (has("feri.balogh", "FIN-Reports-Admin")) w.push("Feri Balogh is in FIN-Reports-Admin. He only needs to read. Remove it.");
      ["anna.kiss", "bence.varga", "feri.balogh"].forEach(function (l) { if (user(l).off) w.push(user(l).f + " " + user(l).l + " is disabled but still works here. Enable the account again."); });
      if (user("bence.varga").reset && !user("bence.varga").must) w.push("Bence's password was reset without 'must change at next logon'. Reset it again with the box ticked.");
      return w;
    }
    function draw() {
      var done = TASKS.map(function (t) { return t[1](); }), n = done.filter(Boolean).length, w = warns(), u = typeof sel === "number" ? U[sel] : null, grp = typeof sel === "string" ? sel : null;
      record(lab, n, TASKS.length); if (n === TASKS.length && !w.length) ended = true;
      var rows = box === "Groups" ? G.map(function (g) { return '<tr data-grp="' + esc(g[0]) + '" class="' + (grp === g[0] ? "cur" : "") + '"><td><i class="g"></i>' + esc(g[0]) + '</td><td>Security Group</td><td>' + esc(g[1]) + '</td></tr>'; }) :
        U.map(function (x, i) { return x.ou !== box ? "" : '<tr data-user="' + i + '" class="' + (sel === i ? "cur " : "") + (x.off ? "off" : "") + '"><td><i class="u"></i>' + esc(x.f + " " + x.l) + '</td><td>User</td><td>' + (x.off ? "Disabled" : x.locked ? "Locked out" : "Enabled") + '</td></tr>'; });
      function btn(act, label, on) { return '<button type="button" data-act="' + act + '"' + (on ? "" : " disabled") + '>' + label + '</button>'; }
      root.innerHTML = '<div class="ad"><div class="ad-title"><b>Directory Users and Computers</b><span>corp.local · training domain</span></div>' +
        '<div class="ad-tool">' + btn("new", "New user", box !== "Groups") + btn("reset", "Reset password", !!u) + btn("unlock", "Unlock account", !!u && u.locked) + btn("toggle", u && u.off ? "Enable account" : "Disable account", !!u) + btn("group", "Add to group", !!u) + btn("move", "Move", !!u) + '</div>' +
        (msg ? '<div class="ad-msg">' + esc(msg) + '</div>' : "") +
        '<div class="ad-body"><div class="ad-tree"><b>corp.local</b>' + OUS.map(function (o) { return '<button type="button" data-box="' + o + '" class="' + (box === o ? "on" : "") + '"><i class="o"></i>' + o + '</button>'; }).join("") + '<button type="button" data-box="Groups" class="' + (box === "Groups" ? "on" : "") + '"><i class="c"></i>Groups</button></div>' +
        '<div class="ad-mid"><table class="ad-list"><thead><tr><th>Name</th><th>Type</th><th>' + (box === "Groups" ? "Description" : "Status") + '</th></tr></thead><tbody>' + (rows.join("") || '<tr><td colspan="3" class="ad-none">There are no items to show in this view.</td></tr>') + '</tbody></table>' +
        '<div class="ad-prop">' + (u ? '<h5>' + esc(u.f + " " + u.l) + ' · Properties</h5><dl><dt>Logon name</dt><dd>' + esc(u.logon) + '@corp.local</dd><dt>Location</dt><dd>corp.local / ' + esc(u.ou) + '</dd><dt>Account</dt><dd>' + (u.off ? "Disabled" : "Enabled") + (u.locked ? " · Locked out" : "") + (u.must ? " · Must change password at next logon" : "") + '</dd><dt>Member of</dt><dd>' + u.groups.map(function (g) { return '<span class="ad-chip">' + esc(g) + (g === "Domain Users" ? "" : '<button type="button" data-rm="' + esc(g) + '" title="Remove from group">×</button>') + '</span>'; }).join("") + '</dd></dl>' :
          grp ? '<h5>' + esc(grp) + ' · Members</h5><p>' + (U.filter(function (x) { return x.groups.indexOf(grp) >= 0; }).map(function (x) { return esc(x.f + " " + x.l); }).join(", ") || "No members") + '</p>' : '<p class="ad-hint">Select an OU on the left, then a user. Use the buttons at the top to work on the selected user.</p>') + '</div></div>' +
        '<div class="ad-side"><h5>Work orders · ' + n + ' / ' + TASKS.length + '</h5><ol>' + TASKS.map(function (t, i) { return '<li class="' + (done[i] ? "ok" : "") + '">' + esc(t[0]) + '</li>'; }).join("") + '</ol>' + w.map(function (x) { return '<p class="ad-warn">⚠ ' + esc(x) + '</p>'; }).join("") + '</div></div>' +
        (dlg ? dialog(u) : "") + '</div>' + (ended ? endBox(lab, n, n, "All work orders are done, with no risky changes left.") : "");
      var first = root.querySelector(".ad-dlg input, .ad-dlg select"); if (first) first.focus();
    }
    function dialog(u) {
      var body = dlg === "new" ? '<h5>New user in ' + esc(box) + '</h5><label>First name<input name="f"></label><label>Last name<input name="l"></label><label>Logon name<input name="logon" placeholder="first.last"></label><label>Password<input name="pw" type="text" placeholder="8 characters or more"></label><label class="chk"><input type="checkbox" name="must" checked> User must change password at next logon</label>' :
        dlg === "reset" ? '<h5>Reset password · ' + esc(u.f + " " + u.l) + '</h5><label>New password<input name="pw" type="text" placeholder="8 characters or more"></label><label>Confirm password<input name="pw2" type="text"></label><label class="chk"><input type="checkbox" name="must"> User must change password at next logon</label><label class="chk"><input type="checkbox" name="unlock"> Unlock the user\'s account</label>' :
        dlg === "group" ? '<h5>Add ' + esc(u.f + " " + u.l) + ' to a group</h5><label>Group<select name="g">' + G.filter(function (g) { return u.groups.indexOf(g[0]) < 0; }).map(function (g) { return '<option value="' + esc(g[0]) + '">' + esc(g[0] + " · " + g[1]) + '</option>'; }).join("") + '</select></label>' :
        '<h5>Move ' + esc(u.f + " " + u.l) + '</h5><label>Move to<select name="ou">' + OUS.filter(function (o) { return o !== u.ou; }).map(function (o) { return '<option>' + o + '</option>'; }).join("") + '</select></label>';
      return '<div class="ad-over"><form class="ad-dlg">' + body + '<p class="ad-err" id="ad-err"></p><div><button type="submit">OK</button><button type="button" data-act="cancel">Cancel</button></div></form></div>';
    }
    root.addEventListener("click", function (e) {
      var el = e.target.closest("[data-box],[data-user],[data-grp],[data-act],[data-rm]"); if (!el || el.disabled) return;
      var u = typeof sel === "number" ? U[sel] : null; msg = "";
      if (el.dataset.box) { box = el.dataset.box; sel = null; }
      else if (el.dataset.user) sel = +el.dataset.user;
      else if (el.dataset.grp) sel = el.dataset.grp;
      else if (el.dataset.rm) { u.groups.splice(u.groups.indexOf(el.dataset.rm), 1); msg = u.f + " " + u.l + " was removed from " + el.dataset.rm + "."; }
      else if (el.dataset.act === "cancel") dlg = null;
      else if (el.dataset.act === "unlock") { u.locked = false; msg = "The account of " + u.f + " " + u.l + " has been unlocked."; }
      else if (el.dataset.act === "toggle") { u.off = !u.off; msg = "The account of " + u.f + " " + u.l + " has been " + (u.off ? "disabled." : "enabled."); }
      else dlg = el.dataset.act;
      draw();
    });
    root.addEventListener("submit", function (e) {
      e.preventDefault(); var f = e.target, u = typeof sel === "number" ? U[sel] : null, v = function (k) { return f.elements[k] ? String(f.elements[k].value).trim() : ""; }, bad = "";
      if (dlg === "new") {
        var lg = v("logon").toLowerCase();
        if (!v("f") || !v("l") || !lg) bad = "Fill in the first name, the last name and the logon name."; else if (user(lg)) bad = "The logon name " + lg + " is already in use."; else if (v("pw").length < 8) bad = "The password does not meet the length requirement (8 characters).";
        else { U.push({ f: v("f"), l: v("l"), logon: lg, ou: box, locked: false, off: false, must: f.elements.must.checked, reset: false, groups: ["Domain Users"] }); sel = U.length - 1; msg = "User " + v("f") + " " + v("l") + " was created in " + box + "."; }
      } else if (dlg === "reset") {
        if (v("pw").length < 8) bad = "The password does not meet the length requirement (8 characters)."; else if (v("pw") !== v("pw2")) bad = "The passwords do not match.";
        else { u.reset = true; u.must = f.elements.must.checked; if (f.elements.unlock.checked) u.locked = false; msg = "The password for " + u.f + " " + u.l + " has been changed."; }
      } else if (dlg === "group") { u.groups.push(v("g")); msg = u.f + " " + u.l + " was added to " + v("g") + "."; }
      else if (dlg === "move") { u.ou = v("ou"); box = u.ou; msg = u.f + " " + u.l + " was moved to " + u.ou + "."; }
      if (bad) { $("ad-err").textContent = bad; return; }
      dlg = null; draw();
    });
    draw();
  }

  /* ================= security awareness: a pretend mailbox ================= */
  function runMail(lab, root) {
    var M = lab.mails, pick = M.map(function () { return 0; }), cur = 0, hdr = false, ended = false;   // pick: 0 none, 1 reported, 2 kept
    function score() { return M.filter(function (m, i) { return pick[i] && (pick[i] === 1) === m.phish; }).length; }
    function body(m) { return m.body.map(function (p) { return "<p>" + esc(p).replace(/\[\[(.+?)\|(.+?)\]\]/g, '<a href="#" data-url="$2">$1</a>') + "</p>"; }).join(""); }
    function draw() {
      var m = M[cur], left = pick.filter(function (p) { return !p; }).length, right = pick[cur] && (pick[cur] === 1) === m.phish;
      root.innerHTML = '<div class="ml"><div class="ml-top"><b><i>✉</i> Mailbox</b><span>student@labcompany.example</span><span class="ml-score">Score ' + score() + ' / ' + M.length + ' · pass ' + lab.pass + '</span></div>' +
        '<div class="ml-body"><nav class="ml-nav"><button type="button" class="on">Inbox<span>' + left + '</span></button><button type="button" disabled>Reported<span>' + pick.filter(function (p) { return p === 1; }).length + '</span></button><button type="button" disabled>Kept<span>' + pick.filter(function (p) { return p === 2; }).length + '</span></button><p>Read each email. Hover over a link (or click it) to see where it really goes. Then report it as phishing or keep it as safe.</p></nav>' +
        '<div class="ml-list">' + M.map(function (x, i) { return '<button type="button" data-open="' + i + '" class="' + (i === cur ? "cur " : "") + (pick[i] ? "done" : "") + '"><b>' + esc(x.from) + '</b><span>' + esc(x.time) + '</span><em>' + esc(x.subj) + '</em>' + (pick[i] ? '<i class="' + ((pick[i] === 1) === x.phish ? "ok" : "no") + '">' + (pick[i] === 1 ? "Reported" : "Kept") + '</i>' : "") + '</button>'; }).join("") + '</div>' +
        '<article class="ml-read"><h4>' + esc(m.subj) + '</h4><div class="ml-from"><i>' + esc(m.from.charAt(0)) + '</i><div><b>' + esc(m.from) + '</b> &lt;' + esc(m.addr) + '&gt;<br><span>To: student@labcompany.example · ' + esc(m.time) + '</span></div><button type="button" data-act="hdr">' + (hdr ? "Hide details" : "Show details") + '</button></div>' +
        (hdr ? '<pre class="ml-hdr">' + esc("From:        " + m.from + " <" + m.addr + ">\nReply-To:    " + (m.reply || m.addr) + "\nSender check (SPF):  " + m.spf + "\nSignature (DKIM):    " + m.dkim + "\nFirst email from this sender: " + (m.first ? "yes" : "no")) + '</pre>' : "") +
        '<div class="ml-text">' + body(m) + (m.att ? '<div class="ml-att"><i></i>' + esc(m.att) + '</div>' : "") + '</div>' +
        (pick[cur] ? '<div class="ml-fb ' + (right ? "ok" : "no") + '"><b>' + (right ? "Correct. " : "Not quite. ") + (m.phish ? "This is phishing." : "This email is safe.") + '</b><ul>' + m.why.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + '</ul></div>' :
          '<div class="ml-acts"><button type="button" class="rep" data-act="rep">Report phishing</button><button type="button" data-act="keep">Keep, it is safe</button></div>') + '</article></div>' +
        '<div class="ml-status" id="ml-status">&nbsp;</div></div>' + (ended ? endBox(lab, score(), M.length, score() >= lab.pass ? "You sorted the whole inbox and passed." : "You need " + lab.pass + " or more to pass. Read the explanations and try again.") : "");
    }
    root.addEventListener("click", function (e) {
      var l = e.target.closest("a[data-url]"); if (l) { e.preventDefault(); $("ml-status").textContent = "Link goes to: " + l.dataset.url + "   (links do not open in this lab)"; return; }
      var el = e.target.closest("[data-open],[data-act]"); if (!el) return;
      if (el.dataset.open) { cur = +el.dataset.open; hdr = false; }
      else if (el.dataset.act === "hdr") hdr = !hdr;
      else { pick[cur] = el.dataset.act === "rep" ? 1 : 2; if (pick.every(Boolean)) { ended = true; record(lab, score(), M.length); } }
      draw();
    });
    root.addEventListener("mouseover", function (e) { var l = e.target.closest && e.target.closest("a[data-url]"); if (l) $("ml-status").textContent = "Link goes to: " + l.dataset.url; });
    root.addEventListener("mouseout", function (e) { var l = e.target.closest && e.target.closest("a[data-url]"); if (l && $("ml-status")) $("ml-status").innerHTML = "&nbsp;"; });
    draw();
  }

  function psDid(st, c, name) { return c.ok && !!st.lastPs && st.lastPs.raw === c.raw && st.lastPs.name === name; }

  /* ---- Bash with pipes: text tools for log work (uses the Linux file system simulator) ---- */
  function txtFilter(name, a, text) {
    var flags = a.filter(function (x) { return /^-[a-zA-Z]/.test(x); }).join(""), rest = a.filter(function (x) { return !/^-[a-zA-Z]/.test(x); });
    var lines = text === "" ? [] : text.replace(/\n$/, "").split("\n"), num = (a.join(" ").match(/-n\s*(\d+)/) || a.join(" ").match(/-(\d+)/) || [])[1];
    function ok(l) { return { out: l.join("\n") }; }
    switch (name) {
      case "grep": {
        if (!rest.length) return { out: "grep: use  grep <word> <file>", ok: false };
        var ci = /i/.test(flags), w = ci ? rest[0].toLowerCase() : rest[0], hit = lines.filter(function (l) { return ((ci ? l.toLowerCase() : l).indexOf(w) >= 0) !== /v/.test(flags); });
        return /c/.test(flags) ? { out: String(hit.length) } : ok(hit);
      }
      case "wc": return { out: /l/.test(flags) ? String(lines.length) : lines.length + " " + text.split(/\s+/).filter(Boolean).length + " " + text.length };
      case "sort": { var s = lines.slice().sort(/n/.test(flags) ? function (x, y) { return parseFloat(x) - parseFloat(y); } : undefined); if (/r/.test(flags)) s.reverse(); return ok(s); }
      case "uniq": { var o = [], c = []; lines.forEach(function (l) { if (o.length && o[o.length - 1] === l) c[c.length - 1]++; else { o.push(l); c.push(1); } }); return ok(/c/.test(flags) ? o.map(function (l, i) { return String(c[i]).padStart(7) + " " + l; }) : o); }
      case "head": return ok(lines.slice(0, +(num || 10)));
      case "tail": return ok(lines.slice(-(+(num || 10))));
      case "awk": {
        var prog = rest.filter(function (x) { return /print/.test(x); })[0], sep = (a.join(" ").match(/-F\s*(\S)/) || [])[1];
        if (!prog) return { out: "awk: in this lab use  awk '{print $1}'  (the number is the column)", ok: false };
        var cols = (prog.match(/\$\d+/g) || ["$0"]).map(function (x) { return +x.slice(1); });
        return ok(lines.map(function (l) { var f = sep ? l.split(sep) : l.trim().split(/\s+/); return cols.map(function (n) { return n === 0 ? l : f[n - 1] || ""; }).join(" "); }));
      }
      case "cut": {
        var del = "\t", fn = 1; a.forEach(function (x, i) { if (x === "-d") del = a[i + 1] || " "; else if (/^-d./.test(x)) del = x.slice(2); else if (x === "-f") fn = +a[i + 1] || 1; else if (/^-f\d/.test(x)) fn = +x.slice(2); });
        return ok(lines.map(function (l) { return l.split(del)[fn - 1] || ""; }));
      }
    }
    return null;
  }
  var TXT = { grep: 1, wc: 1, sort: 1, uniq: 1, head: 1, tail: 1, awk: 1, cut: 1 };
  function bashExec(st, c) {
    var segs = [], cur = "", q = "", raw = c.raw, redir = null;
    for (var i = 0; i < raw.length; i++) { var ch = raw.charAt(i); if (q) { if (ch === q) q = ""; cur += ch; } else if (ch === '"' || ch === "'") { q = ch; cur += ch; } else if (ch === "|") { segs.push(cur); cur = ""; } else cur += ch; }
    segs.push(cur);
    var m = segs[segs.length - 1].match(/^(.*?)\s*(>>?)\s*(\S+)\s*$/); if (m && tokens(m[1])[0] !== "echo") { segs[segs.length - 1] = m[1]; redir = [m[2], m[3]]; }
    var out = "", names = [];
    for (var k = 0; k < segs.length; k++) {
      var t = tokens(segs[k]); if (!t.length) return { out: "bash: syntax error near unexpected token `|'", ok: false };
      var name = t[0], a = t.slice(1), r; names.push(name);
      if (k === 0) {
        if (TXT[name]) {   // first command reads a file
          var nf = a.filter(function (x) { return !/^-[a-zA-Z]/.test(x); }), f = name === "grep" || name === "awk" ? nf[1] : nf[nf.length - 1];
          if (name === "awk" && !/print/.test(nf[0] || "")) f = undefined;
          if (!f) return { out: name + ": give a file name, or put it after a pipe", ok: false };
          var node = lxNode(st, lxPath(st, f));
          if (node === undefined) return { out: name + ": " + f + ": No such file or directory", ok: false };
          if (isDir(node)) return { out: name + ": " + f + ": Is a directory", ok: false };
          a.splice(a.lastIndexOf(f), 1); r = txtFilter(name, a, node);
        } else r = linuxExec(st, { name: name, args: a, raw: segs[k] });
      } else { r = TXT[name] ? txtFilter(name, a, out) : { out: name + ": this command cannot be used after a pipe in this lab", ok: false }; }
      if (!r || r.ok === false) return r || { out: name + ": command not found", ok: false };
      out = r.out || "";
    }
    st.last = { names: names, out: out, raw: raw };
    if (redir) {
      var rp = lxPath(st, redir[1]), par = lxNode(st, rp.slice(0, -1)), rn = rp[rp.length - 1];
      if (!isDir(par) || !rn || isDir(par[rn])) return { out: "bash: " + redir[1] + ": cannot write this file", ok: false };
      par[rn] = (redir[0] === ">>" && typeof par[rn] === "string" ? par[rn] : "") + out + "\n"; return { out: "" };
    }
    return { out: out };
  }
  function logInit() {
    var L = [], sec = 0, pid = 2200;
    function t() { sec += 7; var s = 3 * 3600 + 12 * 60 + sec; return "Dec 12 " + [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(function (x) { return String(x).padStart(2, "0"); }).join(":"); }
    function fail(u, ip) { L.push(t() + " web01 sshd[" + (++pid) + "]: Failed password for " + u + " from " + ip + " port " + (40000 + pid) + " ssh2"); }
    L.push("Dec 12 02:58:10 web01 sshd[2188]: Accepted password for anna from 192.168.1.50 port 50112 ssh2", "Dec 12 02:58:10 web01 sshd[2188]: pam_unix(sshd:session): session opened for user anna");
    fail("anna", "192.168.1.50"); fail("anna", "192.168.1.50");
    for (var i = 0; i < 12; i++) fail("root", "203.0.113.77");
    fail("root", "198.51.100.23");
    for (i = 0; i < 6; i++) fail("admin", "203.0.113.77");
    fail("root", "198.51.100.23"); fail("root", "198.51.100.23");
    for (i = 0; i < 5; i++) fail("deploy", "203.0.113.77");
    L.push(t() + " web01 sshd[" + (++pid) + "]: Accepted password for deploy from 203.0.113.77 port 51877 ssh2", t() + " web01 sshd[" + pid + "]: pam_unix(sshd:session): session opened for user deploy",
      t() + " web01 sudo:   deploy : TTY=pts/1 ; PWD=/home/deploy ; USER=root ; COMMAND=/usr/bin/cat /etc/shadow", t() + " web01 sudo:   deploy : TTY=pts/1 ; PWD=/home/deploy ; USER=root ; COMMAND=/usr/sbin/useradd -m -s /bin/bash support2",
      t() + " web01 sshd[" + (++pid) + "]: Accepted password for anna from 192.168.1.50 port 50314 ssh2");
    return { home: ["home", "analyst"], user: "analyst", cwd: ["home", "analyst"], fs: { home: { analyst: { "readme.txt": "Server: web01\nThe SSH log is /var/log/auth.log\n" } }, "var": { log: { "auth.log": L.join("\n") + "\n", "syslog": "Dec 12 03:00:01 web01 CRON[2190]: (root) CMD (backup.sh)\nDec 12 03:20:44 web01 systemd[1]: Started Daily apt download activities.\n" } }, etc: { hostname: "web01\n" }, tmp: {} } };
  }

  /* ---- Docker simulator: pretend images and containers ---- */
  var HUB = { "hello-world": ["d2c94e258dcb", "13.3kB"], nginx: ["a8758716bb6a", "188MB"], redis: ["7614ae9453d1", "117MB"], mysql: ["3218b38490ce", "578MB"], alpine: ["05455a08881e", "7.38MB"], ubuntu: ["ca2b0f26964c", "77.9MB"], httpd: ["dabbfbe0c57b", "148MB"] };
  function dockerExec(st, c) {
    function err(m) { return { out: m, ok: false }; }
    function ok(m) { return { out: m || "" }; }
    var a = c.args.slice(), sub = a.shift();
    function cont(n) { return st.cs.filter(function (x) { return x.name === n || x.id.indexOf(n) === 0; })[0]; }
    function img(n) { n = String(n).split(":")[0]; return st.imgs.filter(function (x) { return x === n; })[0]; }
    function pull(n) { var tag = n.split(":")[1] || "latest", base = n.split(":")[0]; if (!HUB[base]) return null; var had = img(base); if (!had) st.imgs.push(base); return had ? tag + ": Pulling from library/" + base + "\nStatus: Image is up to date for " + base + ":" + tag : tag + ": Pulling from library/" + base + "\n" + HUB[base][0].slice(0, 6) + "a1: Pull complete\nDigest: sha256:" + HUB[base][0] + "9f1c0e\nStatus: Downloaded newer image for " + base + ":" + tag; }
    function table(rows, all) { return "CONTAINER ID   IMAGE         STATUS                     PORTS                  NAMES\n" + rows.filter(function (x) { return all || x.up; }).map(function (x) { return x.id.padEnd(15) + x.image.padEnd(14) + (x.up ? "Up 2 minutes" : "Exited (0) 1 minute ago").padEnd(27) + (x.up && x.port ? "0.0.0.0:" + x.port[0] + "->" + x.port[1] + "/tcp" : "").padEnd(23) + x.name; }).join("\n"); }
    if (c.name === "help") return ok("Commands in this lab:\n  docker --version                 check that Docker is installed\n  docker pull <image>              download an image (nginx, redis, mysql, alpine, ubuntu, httpd, hello-world)\n  docker images                    list the images on this computer\n  docker run <image>               create and start a container\n      -d            run in the background\n      --name web    give it a name\n      -p 8080:80    map a port: computer port, then container port\n  docker ps        running containers     (docker ps -a  shows stopped ones too)\n  docker logs <name>               show what the container printed\n  docker stop <name>, docker start <name>, docker rm <name>, docker rmi <image>\n  curl localhost:8080              open a web address from the terminal\n  clear");
    if (c.name === "curl") {
      var port = +((a.join(" ") + " " + (sub || "")).match(/(?:localhost|127\.0\.0\.1):(\d+)/) || [])[1] || 80, srv = st.cs.filter(function (x) { return x.up && x.port && x.port[0] === port; })[0];
      st.curlOk = !!srv; if (!srv) return err("curl: (7) Failed to connect to localhost port " + port + ": Connection refused");
      srv.log.push('172.17.0.1 - - "GET / HTTP/1.1" 200 615 "-" "curl/8.5.0"');
      return ok(srv.image === "nginx" ? "<!DOCTYPE html>\n<html>\n<head><title>Welcome to nginx!</title></head>\n<body><h1>Welcome to nginx!</h1>\n<p>If you see this page, the nginx web server is working.</p></body>\n</html>" : "<html><body><h1>It works!</h1></body></html>");
    }
    if (c.name !== "docker") return err(c.name + ": command not found. Type help to see the commands.");
    st.lastSub = sub;
    switch (sub) {
      case "--version": case "version": case "-v": return ok("Docker version 27.3.1, build ce12230");
      case "pull": { if (!a[0]) return err("\"docker pull\" requires 1 argument: an image name."); var p = pull(a[0]); return p ? ok(p) : err("Error response from daemon: pull access denied for " + a[0] + ", repository does not exist"); }
      case "images": case "image": return ok("REPOSITORY    TAG       IMAGE ID       SIZE\n" + st.imgs.map(function (n) { return n.padEnd(14) + "latest".padEnd(10) + HUB[n][0].padEnd(15) + HUB[n][1]; }).join("\n"));
      case "run": {
        var o = { d: false, name: "", port: null }, image = "";
        for (var i = 0; i < a.length; i++) {
          var x = a[i];
          if (x === "-d" || x === "--detach") o.d = true; else if (x === "--name") o.name = a[++i]; else if (/^--name=/.test(x)) o.name = x.slice(7);
          else if (x === "-p" || x === "--publish") { var pm = String(a[++i] || "").match(/^(\d+):(\d+)$/); if (!pm) return err("docker: invalid port mapping. Use -p 8080:80 (computer port, then container port)."); o.port = [+pm[1], +pm[2]]; }
          else if (x === "-e" || x === "--env") i++; else if (/^-/.test(x)) { if (/^-[a-z]*d[a-z]*$/.test(x)) o.d = true; } else { image = x; break; }
        }
        if (!image) return err("\"docker run\" requires at least 1 argument: an image name.");
        var base = image.split(":")[0], pre = ""; if (!HUB[base]) return err("Unable to find image '" + image + "' locally\ndocker: Error response from daemon: pull access denied for " + base + ", repository does not exist.");
        if (!img(base)) pre = "Unable to find image '" + base + ":latest' locally\n" + pull(base) + "\n";
        if (o.name && cont(o.name)) return err("docker: Error response from daemon: Conflict. The container name \"/" + o.name + "\" is already in use. Remove it first with docker rm " + o.name + ".");
        if (o.port && st.cs.some(function (y) { return y.up && y.port && y.port[0] === o.port[0]; })) return err("docker: Error response from daemon: Bind for 0.0.0.0:" + o.port[0] + " failed: port is already allocated.");
        var id = (Math.random().toString(16) + "000000000000").slice(2, 14), server = /nginx|httpd|redis|mysql/.test(base);
        var ct = { id: id, image: base, name: o.name || ["happy_turing", "brave_curie", "calm_hopper", "eager_lovelace"][st.cs.length % 4] + (st.cs.length > 3 ? st.cs.length : ""), up: server, port: o.port, log: server ? ["/docker-entrypoint.sh: Configuration complete; ready for start up", "start worker processes"] : [] };
        st.cs.push(ct);
        if (base === "hello-world") { ct.log = ["Hello from Docker!"]; return ok(pre + "\nHello from Docker!\nThis message shows that your installation appears to be working correctly."); }
        if (!server) return ok(pre.replace(/\n$/, ""));
        if (!o.d) { ct.up = false; return ok(pre + ct.log.join("\n") + "\n^C  (the container held the terminal, so the lab stopped it. Use -d to run it in the background.)"); }
        return ok(pre + id + "a3f09c41d7e2b85c6f10");
      }
      case "ps": return ok(table(st.cs, /-a|--all/.test(a.join(" "))));
      case "logs": { var l = cont(a[a.length - 1] || ""); if (!l) return err("Error response from daemon: No such container: " + (a[0] || "")); return ok(l.log.join("\n")); }
      case "stop": case "start": case "restart": { var s = cont(a[0] || ""); if (!s) return err("Error response from daemon: No such container: " + (a[0] || "")); if (sub !== "stop" && !/nginx|httpd|redis|mysql/.test(s.image)) return ok(s.name); s.up = sub !== "stop"; return ok(s.name); }
      case "rm": {
        var force = a.indexOf("-f") >= 0, n = a.filter(function (x) { return !/^-/.test(x); })[0], r = cont(n || ""); if (!r) return err("Error response from daemon: No such container: " + (n || ""));
        if (r.up && !force) return err("Error response from daemon: cannot remove container \"/" + r.name + "\": container is running: stop the container before removing or force remove");
        st.cs.splice(st.cs.indexOf(r), 1); st.removed[r.name] = true; return ok(r.name);
      }
      case "rmi": { var im = img(a[0] || ""); if (!im) return err("Error response from daemon: No such image: " + (a[0] || "")); if (st.cs.some(function (y) { return y.image === im; })) return err("Error response from daemon: conflict: unable to remove repository reference \"" + im + "\" (must force) - a container is using its referenced image"); st.imgs.splice(st.imgs.indexOf(im), 1); return ok("Untagged: " + im + ":latest\nDeleted: sha256:" + HUB[im][0]); }
      case "exec": return ok("(Opening a shell inside a container is not part of this lab. Use docker logs to look inside.)");
      default: return err("docker: '" + (sub || "") + "' is not a docker command in this lab. Type help to see the commands.");
    }
  }

  /* ================= database: a pretend SQL client with a tiny SELECT engine ================= */
  var SQLDB = {
    departments: { cols: ["id", "name", "floor"], rows: [[1, "IT", 3], [2, "Sales", 1], [3, "Finance", 2], [4, "HR", 2]] },
    employees: { cols: ["id", "name", "dept_id", "role", "salary", "city"], rows: [[1, "Anna Kiss", 3, "Accountant", 3900, "Budapest"], [2, "Bence Varga", 2, "Sales Rep", 3400, "Budapest"], [3, "Csilla Nagy", 4, "Receptionist", 2800, "Debrecen"], [4, "Dani Molnar", 2, "Marketing Lead", 4600, "Szeged"], [5, "Eszter Toth", 4, "HR Manager", 5100, "Budapest"], [6, "Feri Balogh", 3, "Analyst", 4200, "Debrecen"], [7, "Mate Lakatos", 1, "System Admin", 4800, "Budapest"], [8, "Zsofia Nemeth", 2, "Sales Rep", 3300, "Szeged"], [9, "Gabor Papp", 1, "Help Desk", 3000, "Budapest"], [10, "Lili Farkas", 2, "Sales Rep", 3100, "Debrecen"]] },
    tickets: { cols: ["id", "employee_id", "category", "priority", "status"], rows: [[101, 1, "Account", "Medium", "Closed"], [102, 2, "Network", "High", "Open"], [103, 3, "Printer", "Medium", "Closed"], [104, 4, "Hardware", "Low", "Open"], [105, 5, "Email", "High", "Open"], [106, 6, "Access", "Medium", "Open"], [107, 2, "Network", "High", "Closed"], [108, 8, "Account", "Low", "Closed"], [109, 10, "Hardware", "High", "Open"], [110, 3, "Printer", "Low", "Open"], [111, 9, "Network", "Medium", "Closed"], [112, 1, "Email", "Low", "Open"]] }
  };
  function sqlRun(q) {
    q = q.replace(/--.*$/gm, " ").replace(/\s+/g, " ").trim().replace(/;$/, "").trim();
    if (!q) throw "Type a query first.";
    if (!/^select\b/i.test(q)) throw /^(insert|update|delete|drop|alter|create|truncate)\b/i.test(q) ? "This lab database is read-only. Only SELECT queries work here." : "Syntax error near \"" + q.split(" ")[0] + "\". A query starts with SELECT.";
    var KW = "(?!where\\b|join\\b|inner\\b|left\\b|group\\b|order\\b|limit\\b|on\\b)";
    var m = q.match(new RegExp("^select\\s+(distinct\\s+)?(.+?)\\s+from\\s+(\\w+)(?:\\s+(?:as\\s+)?" + KW + "(\\w+))?((?:\\s+(?:inner\\s+|left\\s+)?join\\s+\\w+(?:\\s+(?:as\\s+)?" + KW + "\\w+)?\\s+on\\s+[\\w.]+\\s*=\\s*[\\w.]+)*)(?:\\s+where\\s+(.+?))?(?:\\s+group\\s+by\\s+([\\w.]+))?(?:\\s+order\\s+by\\s+(.+?)(?:\\s+(asc|desc))?)?(?:\\s+limit\\s+(\\d+))?$", "i"));
    if (!m) throw "Syntax error. The order is: SELECT columns FROM table [JOIN ... ON ...] [WHERE ...] [GROUP BY ...] [ORDER BY ...] [LIMIT n]";
    function tbl(n) { var t = SQLDB[n.toLowerCase()]; if (!t) throw "no such table: " + n; return t; }
    var AL = {}, TB = [];
    function load(n, alias) { var t = tbl(n); AL[n.toLowerCase()] = n.toLowerCase(); if (alias) AL[alias.toLowerCase()] = n.toLowerCase(); TB.push(n.toLowerCase()); return t.rows.map(function (r) { var o = { __c: [] }; t.cols.forEach(function (c, i) { o[n.toLowerCase() + "." + c] = r[i]; if (alias) o[alias.toLowerCase() + "." + c] = r[i]; o.__c.push([n.toLowerCase() + "." + c, c]); }); return o; }); }
    function get(row, col) {
      col = col.toLowerCase(); if (col in row) return row[col];
      if (col.indexOf(".") < 0) { var k = row.__c.filter(function (x) { return x[1] === col; }); if (k.length === 1) return row[k[0][0]]; if (k.length > 1) throw "ambiguous column name: " + col + ". Write table.column"; }
      throw "no such column: " + col;
    }
    var rows = load(m[3], m[4]);
    (m[5] || "").replace(/join\s+(\w+)(?:\s+(?:as\s+)?(\w+))?\s+on\s+([\w.]+)\s*=\s*([\w.]+)/gi, function (_, t2, al, a, b) {
      var r2 = load(t2, al), out = [];
      rows.forEach(function (r) { r2.forEach(function (s) { var j = { __c: r.__c.concat(s.__c) }; for (var k in r) if (k !== "__c") j[k] = r[k]; for (k in s) if (k !== "__c") j[k] = s[k]; if (String(get(j, a)) === String(get(j, b))) out.push(j); }); });
      rows = out; return "";
    });
    function val(s) { s = s.trim(); if (/^'.*'$/.test(s) || /^".*"$/.test(s)) return s.slice(1, -1); if (/^-?\d+(\.\d+)?$/.test(s)) return +s; throw "Put text values in single quotes, like 'Budapest'. Problem near: " + s; }
    function cond(row, c) {
      var x;
      if ((x = c.match(/^([\w.]+)\s+is\s+(not\s+)?null$/i))) return (get(row, x[1]) == null) !== !!x[2];
      if ((x = c.match(/^([\w.]+)\s+(not\s+)?in\s*\((.+)\)$/i))) return (x[3].split(",").map(val).map(String).indexOf(String(get(row, x[1]))) >= 0) !== !!x[2];
      if ((x = c.match(/^([\w.]+)\s+(not\s+)?like\s+(.+)$/i))) return new RegExp("^" + String(val(x[3])).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".") + "$", "i").test(String(get(row, x[1]))) !== !!x[2];
      if ((x = c.match(/^([\w.]+)\s*(>=|<=|<>|!=|=|>|<)\s*(.+)$/))) { var l = get(row, x[1]), r = val(x[3]); if (typeof l === "string" || typeof r === "string") { l = String(l).toLowerCase(); r = String(r).toLowerCase(); } return x[2] === "=" ? l === r : x[2] === ">" ? l > r : x[2] === "<" ? l < r : x[2] === ">=" ? l >= r : x[2] === "<=" ? l <= r : l !== r; }
      throw "Cannot understand the condition: " + c;
    }
    if (m[6]) rows = rows.filter(function (r) { return m[6].split(/\s+or\s+/i).some(function (o) { return o.split(/\s+and\s+/i).every(function (c) { return cond(r, c.trim()); }); }); });
    var items = [], depth = 0, cur = ""; m[2].split("").forEach(function (ch) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && !depth) { items.push(cur); cur = ""; } else cur += ch; }); items.push(cur);
    items = items.map(function (it) { it = it.trim(); var as = it.match(/^(.+?)\s+as\s+(\w+)$/i), e = as ? as[1].trim() : it, ag = e.match(/^(count|sum|avg|min|max)\s*\(\s*(\*|[\w.]+)\s*\)$/i); return { e: e, label: as ? as[2] : e.replace(/^\w+\./, ""), ag: ag ? [ag[1].toLowerCase(), ag[2]] : null }; });
    var agg = items.some(function (i) { return i.ag; }) || m[7], cols = [], out = [];
    function ordKey() { var k = m[8].trim(); return k; }
    if (m[8] && !agg) { var d = /desc/i.test(m[9] || "") ? -1 : 1, ok = ordKey(), al = items.filter(function (i) { return i.label.toLowerCase() === ok.toLowerCase(); })[0]; if (al) ok = al.e; rows.sort(function (a, b) { var x = get(a, ok), y = get(b, ok); return (x > y ? 1 : x < y ? -1 : 0) * d; }); }
    if (agg) {
      var groups = {}, order = []; rows.forEach(function (r) { var k = m[7] ? String(get(r, m[7])) : "*"; if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(r); });
      if (!m[7] && !rows.length) { groups["*"] = []; order.push("*"); }
      cols = items.map(function (i) { return i.label; });
      out = order.map(function (k) { var g = groups[k]; return items.map(function (i) {
        if (!i.ag) { if (i.e === "*") throw "With GROUP BY or COUNT, name the columns instead of *"; return g.length ? get(g[0], i.e) : null; }
        var vals = i.ag[1] === "*" ? g.map(function () { return 1; }) : g.map(function (r) { return get(r, i.ag[1]); }).filter(function (v) { return v != null; });
        return i.ag[0] === "count" ? vals.length : i.ag[0] === "sum" ? vals.reduce(function (a, b) { return a + b; }, 0) : i.ag[0] === "avg" ? (vals.length ? Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length * 100) / 100 : null) : i.ag[0] === "min" ? Math.min.apply(null, vals) : Math.max.apply(null, vals); }); });
      if (m[8]) { var oi = cols.map(function (c) { return c.toLowerCase(); }).indexOf(ordKey().toLowerCase()); if (oi < 0) oi = items.map(function (i) { return i.e.toLowerCase().replace(/\s+/g, ""); }).indexOf(ordKey().toLowerCase().replace(/\s+/g, "")); if (oi < 0) throw "ORDER BY: use a column from the SELECT list: " + ordKey(); var dd = /desc/i.test(m[9] || "") ? -1 : 1; out.sort(function (a, b) { return (a[oi] > b[oi] ? 1 : a[oi] < b[oi] ? -1 : 0) * dd; }); }
    } else {
      var plan = [], allc = rows[0] ? rows[0].__c : TB.reduce(function (acc, n) { return acc.concat(SQLDB[n].cols.map(function (c) { return [n + "." + c, c]; })); }, []);
      items.forEach(function (i) {
        var st = i.e.match(/^(?:(\w+)\.)?\*$/);
        if (st) { var tn = st[1] ? AL[st[1].toLowerCase()] : null; if (st[1] && !tn) throw "no such table: " + st[1]; allc.forEach(function (c) { if (!tn || c[0].split(".")[0] === tn) { plan.push(c[0]); cols.push(c[1]); } }); }
        else { plan.push(i.e); cols.push(i.label); if (rows[0]) get(rows[0], i.e); else { var cn = i.e.toLowerCase().replace(/^\w+\./, ""); if (!allc.some(function (c) { return c[1] === cn; })) throw "no such column: " + i.e; } }
      });
      out = rows.map(function (r) { return plan.map(function (p) { return get(r, p); }); });
    }
    if (m[1]) { var seen = {}; out = out.filter(function (r) { var k = JSON.stringify(r); if (seen[k]) return false; seen[k] = 1; return true; }); }
    if (m[10]) out = out.slice(0, +m[10]);
    return { cols: cols, rows: out, where: !!m[6], order: !!m[8] };
  }
  function runSql(lab, root) {
    var done = lab.tasks.map(function () { return false; }), res = null, error = "", text = "SELECT * FROM employees;", hints = {}, ended = false;
    function draw() {
      var n = done.filter(Boolean).length;
      root.innerHTML = '<div class="sq"><div class="sq-top"><b><i>▤</i> QueryDesk</b><span>Connected: company_db (read-only training database)</span></div><div class="sq-body">' +
        '<nav class="sq-nav"><h5>Tables</h5>' + Object.keys(SQLDB).map(function (t) { return '<details open><summary>' + t + ' <small>' + SQLDB[t].rows.length + ' rows</small></summary><ul>' + SQLDB[t].cols.map(function (c) { return '<li>' + c + '</li>'; }).join("") + '</ul></details>'; }).join("") + '</nav>' +
        '<div class="sq-main"><textarea id="sq-in" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="SQL query">' + esc(text) + '</textarea><div class="sq-bar"><button type="button" class="pri" data-act="run">▶ Run</button><span>or press Ctrl + Enter</span></div>' +
        '<div class="sq-res">' + (error ? '<p class="sq-err">ERROR: ' + esc(error) + '</p>' : res ? '<p class="sq-info">' + res.rows.length + ' row' + (res.rows.length === 1 ? "" : "s") + ' returned</p><div class="sq-scroll"><table><thead><tr>' + res.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join("") + '</tr></thead><tbody>' + res.rows.map(function (r) { return '<tr>' + r.map(function (v) { return '<td' + (typeof v === "number" ? ' class="n"' : "") + '>' + esc(v == null ? "NULL" : v) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table></div>' : '<p class="sq-info">Write a query and click Run. The result appears here.</p>') + '</div></div>' +
        '<aside class="sq-side"><h5>Tasks · ' + n + ' / ' + lab.tasks.length + '</h5><ol>' + lab.tasks.map(function (t, i) { return '<li class="' + (done[i] ? "ok" : "") + '"><span>' + esc(t.t) + '</span>' + (done[i] ? "" : hints[i] ? '<code>' + esc(t.hint) + '</code>' : ' <button type="button" data-hint="' + i + '">Hint</button>') + '</li>'; }).join("") + '</ol></aside></div></div>' +
        (ended ? endBox(lab, n, n, "You wrote every query in this lab.") : "");
    }
    function run() {
      text = $("sq-in").value; error = ""; res = null;
      try { res = sqlRun(text); lab.tasks.forEach(function (t, i) { if (!done[i]) { try { if (t.check(res)) done[i] = true; } catch (e) {} } }); } catch (e) { error = typeof e === "string" ? e : "Syntax error. Check the query."; }
      var n = done.filter(Boolean).length; record(lab, n, lab.tasks.length); if (n === lab.tasks.length) ended = true;
      draw(); $("sq-in").focus();
    }
    root.addEventListener("click", function (e) { var h = e.target.closest("[data-hint]"); if (h) { text = $("sq-in").value; hints[+h.dataset.hint] = true; draw(); return; } if (e.target.closest('[data-act="run"]')) run(); });
    root.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.target.id === "sq-in") { e.preventDefault(); run(); } });
    draw();
  }
  function sqlRef(q) { return sqlRun(q).rows; }
  function sameSet(a, b) { function k(r) { return r.map(function (x) { return JSON.stringify(x.slice().sort()); }).sort().join("|"); } return k(a) === k(b); }
  function hasAll(rows, ref) { return rows.length === ref.length && ref.every(function (r) { return rows.some(function (x) { return r.every(function (v) { return x.indexOf(v) >= 0; }); }); }); }

  /* ================= Windows tools: Task Manager, Services and Event Viewer on a pretend desktop ================= */
  function runWinTools(lab, root) {
    var app = "tm", tab = "proc", sortBy = "", P = [["Windows Explorer", "Running", 1.2, 96, 1], ["System", "Running", 0.4, 12, 1], ["Antimalware Service", "Running", 2.1, 210, 1], ["Chrome", "Running", 6.3, 890, 0], ["Outlook", "Running", 1.8, 340, 0], ["Teams", "Running", 3.2, 520, 0], ["Report Builder", "Not responding", 71.5, 2940, 0], ["Excel", "Running", 0.9, 260, 0], ["Print Queue Monitor", "Running", 0.1, 18, 0]];
    var SU = [["Teams", "Enabled", "Medium"], ["OneDrive Sync", "Enabled", "Low"], ["Game Launcher", "Enabled", "High"], ["PDF Reader Updater", "Enabled", "Low"], ["Antivirus Tray", "Enabled", "Medium"]];
    var SV = [["DHCP Client", "Gets an IP address for this computer", 1, "Automatic"], ["DNS Client", "Caches DNS names", 1, "Automatic"], ["Print Spooler", "Sends print jobs to the printer", 0, "Manual"], ["Remote Desktop Services", "Lets users connect remotely", 0, "Manual"], ["Windows Time", "Keeps the clock in sync", 1, "Automatic"], ["Windows Update", "Downloads and installs updates", 1, "Manual"]];
    var EV = { System: [["Information", "08:01:12", "Kernel-General", 12, "The operating system started."], ["Information", "08:01:40", "Service Control Manager", 7036, "The DHCP Client service entered the running state."], ["Warning", "08:14:03", "Disk", 153, "The IO operation at logical block address 0x3a2f was retried."], ["Error", "08:47:19", "Service Control Manager", 7031, "The Print Spooler service terminated unexpectedly. It has done this 3 time(s). No corrective action will be taken."], ["Information", "08:50:02", "Time-Service", 35, "The time service is now synchronizing the system time."], ["Warning", "09:02:44", "DNS Client Events", 1014, "Name resolution for the name update.vendor.example timed out."]],
      Application: [["Information", "08:02:10", "Outlook", 32, "Outlook started successfully."], ["Error", "08:46:58", "Application Error", 1000, "Faulting application name: spoolsv.exe, faulting module name: PrinterDriverX.dll. The printer driver crashed."], ["Error", "09:10:21", "Application Hang", 1002, "The program ReportBuilder.exe stopped interacting with Windows and was closed."], ["Information", "09:12:00", "MsiInstaller", 1033, "Product: PDF Reader. Installation completed successfully."]],
      Security: [["Audit Success", "08:01:55", "Security-Auditing", 4624, "An account was successfully logged on. Account Name: student. Logon Type: 2 (at the keyboard)."], ["Audit Failure", "08:31:07", "Security-Auditing", 4625, "An account failed to log on. Account Name: administrator. Source Network Address: 192.168.1.88. Failure Reason: Unknown user name or bad password."], ["Audit Failure", "08:31:09", "Security-Auditing", 4625, "An account failed to log on. Account Name: administrator. Source Network Address: 192.168.1.88. Failure Reason: Unknown user name or bad password."], ["Audit Failure", "08:31:12", "Security-Auditing", 4625, "An account failed to log on. Account Name: administrator. Source Network Address: 192.168.1.88. Failure Reason: Unknown user name or bad password."], ["Audit Success", "08:40:30", "Security-Auditing", 4634, "An account was logged off. Account Name: student."], ["Audit Success", "08:52:16", "Security-Auditing", 4624, "An account was successfully logged on. Account Name: student. Logon Type: 2 (at the keyboard)."]] };
    var selP = -1, selS = -1, selSU = -1, log = "System", selE = -1, lvl = "", msg = "", F = {}, ended = false;
    var TASKS = [["Task Manager: sort the processes by CPU to find what makes the PC slow.", "Open Task Manager and click the CPU column header."], ["End the program that is not responding.", "Select Report Builder and click End task."], ["Startup apps: disable the app with High startup impact.", "Task Manager, Startup apps tab: select Game Launcher and click Disable."], ["Services: printing does not work. Start the Print Spooler service.", "Open Services, select Print Spooler and click Start."], ["Make the Print Spooler start by itself after a restart.", "With Print Spooler selected, set Startup type to Automatic."], ["Event Viewer: in the System log, find the Error that shows why printing stopped.", "Open Event Viewer, System log, and click the Error with Event ID 7031."], ["In the Security log, find a failed logon (Event ID 4625) and read which account was attacked.", "Open Event Viewer, Security log, and click an Audit Failure event."]];
    function checks() { return [!!F.sorted, !P.some(function (p) { return p[0] === "Report Builder"; }), SU[2][1] === "Disabled", SV[2][2] === 1, SV[2][3] === "Automatic", !!F.e7031, !!F.e4625]; }
    function draw() {
      var d = checks(), n = d.filter(Boolean).length, body = "";
      record(lab, n, TASKS.length); if (n === TASKS.length) ended = true;
      if (app === "tm") {
        var rows = P.map(function (p, i) { return [p, i]; }); if (sortBy) rows.sort(function (a, b) { return b[0][sortBy === "cpu" ? 2 : 3] - a[0][sortBy === "cpu" ? 2 : 3]; });
        var cpu = Math.min(100, Math.round(P.reduce(function (s, p) { return s + p[2]; }, 0))), mem = Math.round(P.reduce(function (s, p) { return s + p[3]; }, 0) / 8192 * 100 + 28);
        body = '<div class="wt-tabs"><button type="button" data-tab="proc" class="' + (tab === "proc" ? "on" : "") + '">Processes</button><button type="button" data-tab="su" class="' + (tab === "su" ? "on" : "") + '">Startup apps</button><span>CPU ' + cpu + '% · Memory ' + mem + '%</span></div>' +
          (tab === "proc" ? '<div class="wt-scroll"><table class="wt-table"><thead><tr><th>Name</th><th>Status</th><th data-sort="cpu" class="s">CPU ' + (sortBy === "cpu" ? "▼" : "") + '</th><th data-sort="mem" class="s">Memory ' + (sortBy === "mem" ? "▼" : "") + '</th></tr></thead><tbody>' + rows.map(function (r) { var p = r[0]; return '<tr data-p="' + r[1] + '" class="' + (selP === r[1] ? "cur" : "") + '"><td>' + p[0] + '</td><td class="' + (p[1] !== "Running" ? "bad" : "") + '">' + (p[1] === "Running" ? "" : p[1]) + '</td><td class="n' + (p[2] > 50 ? " hot" : "") + '">' + p[2].toFixed(1) + '%</td><td class="n' + (p[3] > 2000 ? " hot" : "") + '">' + p[3] + ' MB</td></tr>'; }).join("") + '</tbody></table></div><div class="wt-foot"><button type="button" data-act="end"' + (selP < 0 ? " disabled" : "") + '>End task</button></div>' :
            '<div class="wt-scroll"><table class="wt-table"><thead><tr><th>Name</th><th>Status</th><th>Startup impact</th></tr></thead><tbody>' + SU.map(function (s, i) { return '<tr data-su="' + i + '" class="' + (selSU === i ? "cur" : "") + '"><td>' + s[0] + '</td><td>' + s[1] + '</td><td class="' + (s[2] === "High" ? "bad" : "") + '">' + s[2] + '</td></tr>'; }).join("") + '</tbody></table></div><div class="wt-foot"><button type="button" data-act="su"' + (selSU < 0 ? " disabled" : "") + '>' + (selSU >= 0 && SU[selSU][1] === "Disabled" ? "Enable" : "Disable") + '</button></div>');
      } else if (app === "sv") {
        var s = SV[selS];
        body = '<div class="wt-scroll"><table class="wt-table"><thead><tr><th>Name</th><th>Description</th><th>Status</th><th>Startup type</th></tr></thead><tbody>' + SV.map(function (x, i) { return '<tr data-s="' + i + '" class="' + (selS === i ? "cur" : "") + '"><td>' + x[0] + '</td><td>' + x[1] + '</td><td>' + (x[2] ? "Running" : "") + '</td><td>' + x[3] + '</td></tr>'; }).join("") + '</tbody></table></div>' +
          '<div class="wt-foot">' + (s ? '<b>' + s[0] + '</b><button type="button" data-act="svstart"' + (s[2] ? " disabled" : "") + '>Start</button><button type="button" data-act="svstop"' + (s[2] ? "" : " disabled") + '>Stop</button><button type="button" data-act="svre"' + (s[2] ? "" : " disabled") + '>Restart</button><label>Startup type <select data-f="stype">' + ["Automatic", "Manual", "Disabled"].map(function (o) { return '<option' + (o === s[3] ? " selected" : "") + '>' + o + '</option>'; }).join("") + '</select></label>' : '<span>Select a service to manage it.</span>') + '</div>';
      } else {
        var evs = EV[log].map(function (e, i) { return [e, i]; }).filter(function (x) { return !lvl || x[0][0] === lvl; }), e = selE >= 0 ? EV[log][selE] : null;
        body = '<div class="wt-ev"><div class="wt-logs"><b>Windows Logs</b>' + Object.keys(EV).map(function (k) { return '<button type="button" data-log="' + k + '" class="' + (log === k ? "on" : "") + '">' + k + '</button>'; }).join("") + '</div><div class="wt-evmain"><div class="wt-tabs"><label>Filter by level <select data-f="lvl"><option value="">All levels</option>' + (log === "Security" ? ["Audit Success", "Audit Failure"] : ["Information", "Warning", "Error"]).map(function (o) { return '<option' + (o === lvl ? " selected" : "") + '>' + o + '</option>'; }).join("") + '</select></label><span>' + evs.length + ' events</span></div>' +
          '<div class="wt-scroll"><table class="wt-table"><thead><tr><th>Level</th><th>Time</th><th>Source</th><th>Event ID</th></tr></thead><tbody>' + evs.map(function (x) { var v = x[0]; return '<tr data-e="' + x[1] + '" class="' + (selE === x[1] ? "cur" : "") + '"><td class="lv' + v[0].charAt(v[0].length - 1) + '"><i></i>' + v[0] + '</td><td>Today ' + v[1] + '</td><td>' + v[2] + '</td><td class="n">' + v[3] + '</td></tr>'; }).join("") + '</tbody></table></div>' +
          '<div class="wt-detail">' + (e ? '<b>Event ' + e[3] + ', ' + e[2] + '</b><p>' + esc(e[4]) + '</p>' : '<span>Select an event to read its details.</span>') + '</div></div></div>';
      }
      var names = { tm: "Task Manager", sv: "Services", ev: "Event Viewer" };
      root.innerHTML = '<div class="dk dk-w11 wt"><div class="dk-area"><div class="dk-dock">' + Object.keys(names).map(function (k) { return '<button type="button" data-app="' + k + '" class="wt-app ' + (app === k ? "on" : "") + '">' + names[k] + '</button>'; }).join("") + '<span class="dk-dclock">SALES-LT-031</span></div>' +
        '<div class="dk-desk"><div class="dk-win wt-win"><div class="dk-title"><b>' + names[app] + '</b></div>' + (msg ? '<div class="wt-msg">' + esc(msg) + '</div>' : "") + body + '</div>' +
        '<div class="dk-col"><div class="dk-win"><div class="dk-title"><b>Lab tasks · ' + n + ' / ' + TASKS.length + '</b></div><div class="dk-pad"><p class="lx-tip" style="margin:0 0 8px">Ticket: "My PC is very slow and I cannot print."</p><ol class="lx-tasks">' + TASKS.map(function (t, i) { return '<li class="' + (d[i] ? "ok" : "") + '"><span>' + esc(t[0]) + '</span>' + (d[i] ? "" : F["h" + i] ? '<code class="lx-hint-text">' + esc(t[1]) + '</code>' : ' <button type="button" class="lx-hint" data-hint="' + i + '">Hint</button>') + '</li>'; }).join("") + '</ol></div></div></div></div></div></div>' +
        (ended ? endBox(lab, n, n, "The PC is fast again and printing works.") : "");
    }
    root.addEventListener("click", function (e) {
      var el = e.target.closest("[data-app],[data-tab],[data-sort],[data-p],[data-su],[data-s],[data-log],[data-e],[data-act],[data-hint]"); if (!el || el.disabled) return; var ds = el.dataset; msg = "";
      if (ds.app) app = ds.app; else if (ds.tab) tab = ds.tab; else if (ds.hint) F["h" + ds.hint] = true;
      else if (ds.sort) { sortBy = ds.sort; if (ds.sort === "cpu") F.sorted = true; }
      else if (ds.p) selP = +ds.p; else if (ds.su) selSU = +ds.su; else if (ds.s) selS = +ds.s;
      else if (ds.log) { log = ds.log; selE = -1; lvl = ""; }
      else if (ds.e) { selE = +ds.e; var ev = EV[log][selE]; if (log === "System" && ev[3] === 7031) F.e7031 = true; if (log === "Security" && ev[3] === 4625) F.e4625 = true; }
      else if (ds.act === "end") { var p = P[selP]; if (p[4]) msg = "\"" + p[0] + "\" is a Windows system process. Ending it can crash the PC or remove protection. Windows restarted it."; else { P.splice(selP, 1); msg = p[0] + " was ended."; } selP = -1; }
      else if (ds.act === "su") SU[selSU][1] = SU[selSU][1] === "Disabled" ? "Enabled" : "Disabled";
      else if (ds.act === "svstart" || ds.act === "svre") { if (SV[selS][3] === "Disabled") msg = "Windows could not start the " + SV[selS][0] + " service. Error 1058: the service is disabled. Change the startup type first."; else { SV[selS][2] = 1; msg = "The " + SV[selS][0] + " service is running."; } }
      else if (ds.act === "svstop") { SV[selS][2] = 0; msg = "The " + SV[selS][0] + " service was stopped."; }
      draw();
    });
    root.addEventListener("change", function (e) { var f = e.target.dataset && e.target.dataset.f; if (f === "stype") SV[selS][3] = e.target.value; else if (f === "lvl") { lvl = e.target.value; selE = -1; } else return; draw(); });
    draw();
  }

  function bashDid(st, c, name) { return c.ok && !!st.last && st.last.raw === c.raw && st.last.names.indexOf(name) >= 0; }
  function lxFiles(st) { var n = lxNode(st, st.cwd), ks = Object.keys(n).sort(function (a, b) { return (isDir(n[b]) - isDir(n[a])) || a.localeCompare(b); }); return { path: "/" + st.cwd.join("/"), items: (st.cwd.length ? [{ name: "..", dir: true }] : []).concat(ks.map(function (k) { return { name: k, dir: isDir(n[k]) }; })) }; }

  /* ================= the labs ================= */
  var GROUPS = [["terminal", "Terminal labs", "Type real commands in a terminal on a pretend desktop."], ["soc", "Security labs", "Triage incidents in a pretend SIEM and spot phishing in a pretend mailbox."], ["admin", "Admin tool labs", "Do everyday admin jobs in pretend tools: a directory console, Windows tools and a database client."], ["desk", "Help desk labs", "Work a ticket queue in a pretend ticketing tool, like a support technician."], ["dnd", "Drag-and-drop labs", "Exam-style matching tasks, like performance-based questions."]];
  var LABS = [
    { id: "linux-basics", group: "terminal", kind: "term", title: "Linux Command Line Basics", color: "#22c55e", time: "10 min", level: "Beginner",
      desc: "Move around folders, read files, copy, search and delete with real Linux commands.",
      banner: "Welcome to the Linux lab. This is a pretend computer, so you cannot break anything.\nType help and press Enter to see the commands.",
      theme: "ubu", host: "lab-pc", init: linuxInit, exec: linuxExec,
      files: function (st) { var n = lxNode(st, st.cwd), ks = Object.keys(n).sort(function (a, b) { return (isDir(n[b]) - isDir(n[a])) || a.localeCompare(b); }); return { path: "/" + st.cwd.join("/"), items: (st.cwd.length ? [{ name: "..", dir: true }] : []).concat(ks.map(function (k) { return { name: k, dir: isDir(n[k]) }; })) }; }, prompt: function (st) { return "student@lab-pc:" + lxShow(st.cwd) + "$"; },
      tasks: [
        { t: "Show which folder you are in.", hint: "pwd", check: function (st, c) { return c.name === "pwd"; } },
        { t: "List the files and folders in your home folder.", hint: "ls", check: function (st, c) { return c.name === "ls" && c.ok; } },
        { t: "Go into the documents folder.", hint: "cd documents", check: function (st) { return st.cwd.join("/") === "home/student/documents"; } },
        { t: "Read the file notes.txt.", hint: "cat notes.txt", check: function (st, c) { return c.name === "cat" && c.ok && /notes\.txt$/.test(c.args.join(" ")); } },
        { t: "Make a folder named backup inside documents.", hint: "mkdir backup", check: function (st) { return isDir(at(st, "home/student/documents/backup")); } },
        { t: "Copy notes.txt into the backup folder.", hint: "cp notes.txt backup/", check: function (st) { return typeof at(st, "home/student/documents/backup/notes.txt") === "string"; } },
        { t: "Find the lines with the word error in the file logs/app.log (the logs folder is in your home folder).", hint: "grep error ~/logs/app.log", check: function (st, c) { return c.name === "grep" && c.ok && /^error$/i.test(c.args.filter(function (x) { return !/^-/.test(x); })[0] || "") && /app\.log$/.test(c.raw); } },
        { t: "Delete the old file temp.txt from your home folder.", hint: "rm ~/temp.txt", check: function (st) { return at(st, "home/student/temp.txt") === undefined; } }
      ] },
    { id: "nmap-scan", group: "terminal", kind: "term", title: "Nmap: Scan a Small Network", color: "#38bdf8", time: "10 min", level: "Intermediate",
      desc: "Find live hosts, open ports, service versions and operating systems on a pretend network.",
      banner: "Welcome to the Nmap lab. The network 192.168.56.0/24 is a pretend network made for this lab.\nIn real life, only scan networks you own or have written permission to test.\nType help and press Enter to see the commands.",
      theme: "kali", host: "kali", note: ["scope.txt", "AUTHORISED SCOPE\n----------------\nNetwork : 192.168.56.0/24\nOwner   : Lab company (pretend)\nAllowed : host discovery, port scans,\n          version and OS detection\n\nRule: only scan what is in scope.\nIn real life you need written\npermission before any scan."], init: function () { return {}; }, exec: nmapExec, prompt: function () { return "analyst@kali:~$"; },
      tasks: [
        { t: "Find the live hosts on 192.168.56.0/24 with a ping scan (no port scan).", hint: "nmap -sn 192.168.56.0/24", check: function (st, c) { return nm(c, st, function (l) { return l.f.sn && l.whole; }); } },
        { t: "Scan the web server 192.168.56.10 for open ports.", hint: "nmap 192.168.56.10", check: function (st, c) { return nm(c, st, function (l) { return !l.f.sn && l.ip === "192.168.56.10"; }); } },
        { t: "Show the service versions on 192.168.56.10.", hint: "nmap -sV 192.168.56.10", check: function (st, c) { return nm(c, st, function (l) { return l.f.sV && !l.f.sn && l.ip === "192.168.56.10"; }); } },
        { t: "Check only port 3389 (Remote Desktop) on 192.168.56.20.", hint: "nmap -p 3389 192.168.56.20", check: function (st, c) { return nm(c, st, function (l) { return !l.f.sn && l.has(3389) && l.cnt <= 5 && l.ip === "192.168.56.20"; }); } },
        { t: "Find which host runs MySQL: scan port 3306 on the whole network.", hint: "nmap -p 3306 192.168.56.0/24", check: function (st, c) { return nm(c, st, function (l) { return !l.f.sn && l.has(3306) && l.whole; }); } },
        { t: "Detect the operating system of 192.168.56.20.", hint: "nmap -O 192.168.56.20", check: function (st, c) { return nm(c, st, function (l) { return l.f.O && !l.f.sn && l.ip === "192.168.56.20"; }); } }
      ] },
    { id: "cmd-basics", group: "terminal", kind: "term", title: "Windows Command Prompt Basics", color: "#38bdf8", time: "10 min", level: "Beginner",
      desc: "Move around folders, copy files, check the network and end a frozen program with CMD commands.",
      banner: "Microsoft Windows [Version 10.0.22631]\nThis is a pretend computer, so you cannot break anything. Type help and press Enter to see the commands.",
      theme: "w11 dk-cmd", host: "SALES-LT-031", wtitle: "Command Prompt", init: function () { return winInit(false); }, exec: cmdExec, files: wFiles, prompt: function (st) { return wShow(st.cwd) + ">"; },
      tasks: [
        { t: "List the files and folders in your user folder.", hint: "dir", check: function (st, c) { return c.name.toLowerCase() === "dir" && c.ok; } },
        { t: "Go into the Documents folder.", hint: "cd Documents", check: function (st) { return st.cwd.join("/") === "Users/student/Documents"; } },
        { t: "Read the file notes.txt.", hint: "type notes.txt", check: function (st, c) { return c.name.toLowerCase() === "type" && c.ok && /notes\.txt$/i.test(c.raw); } },
        { t: "Make a folder named Backup inside Documents.", hint: "mkdir Backup", check: function (st) { return isDir(at(st, "Users/student/Documents/Backup")); } },
        { t: "Copy notes.txt into the Backup folder.", hint: "copy notes.txt Backup", check: function (st) { return typeof at(st, "Users/student/Documents/Backup/notes.txt") === "string"; } },
        { t: "Show the IP address of this computer.", hint: "ipconfig", check: function (st, c) { return c.name.toLowerCase() === "ipconfig" && c.ok; } },
        { t: "Test the connection to the router 192.168.1.1.", hint: "ping 192.168.1.1", check: function (st, c) { return c.name.toLowerCase() === "ping" && c.ok && st.lastPing.t === "192.168.1.1"; } },
        { t: "List the running programs and find the one that is not responding.", hint: "tasklist", check: function (st, c) { return c.name.toLowerCase() === "tasklist"; } },
        { t: "End the frozen program notepad.exe.", hint: "taskkill /IM notepad.exe /F", check: function (st) { return !st.procs.some(function (p) { return p[0] === "notepad.exe"; }); } }
      ] },
    { id: "ps-basics", group: "terminal", kind: "term", title: "PowerShell Basics: Processes and Services", color: "#5b8cf5", time: "10 min", level: "Intermediate",
      desc: "Use real cmdlets to look around, end a frozen program, filter services with a pipe and start a stopped service.",
      banner: "Windows PowerShell\nThis is a pretend computer, so you cannot break anything. Type help and press Enter to see the cmdlets.",
      theme: "w11 dk-ps", host: "SALES-LT-031", wtitle: "Windows PowerShell", init: function () { return winInit(false); }, exec: psExec, files: wFiles, prompt: function (st) { return "PS " + wShow(st.cwd) + ">"; },
      tasks: [
        { t: "Show which folder you are in.", hint: "Get-Location", check: function (st, c) { return psDid(st, c, "get-location"); } },
        { t: "List the files and folders here.", hint: "Get-ChildItem", check: function (st, c) { return psDid(st, c, "get-childitem"); } },
        { t: "Read the file notes.txt in the Documents folder.", hint: "Get-Content Documents\\notes.txt", check: function (st, c) { return psDid(st, c, "get-content") && /notes\.txt$/.test(st.lastPs.target); } },
        { t: "List the running programs. One of them is not responding.", hint: "Get-Process", check: function (st, c) { return psDid(st, c, "get-process"); } },
        { t: "End the frozen program notepad.", hint: "Stop-Process -Name notepad -Force", check: function (st) { return !st.procs.some(function (p) { return p[0] === "notepad.exe"; }); } },
        { t: "List all the services.", hint: "Get-Service", check: function (st, c) { return psDid(st, c, "get-service") && !st.lastPs.target && !st.lastPs.where; } },
        { t: "Show only the services that are stopped. Use a pipe.", hint: "Get-Service | Where-Object Status -eq Stopped", check: function (st, c) { return psDid(st, c, "get-service") && /where|\?/.test(st.lastPs.where) && /stopped/.test(st.lastPs.where); } },
        { t: "Printing does not work because the Spooler service is stopped. Start it.", hint: "Start-Service -Name Spooler", check: function (st) { return st.svcs.some(function (s) { return s[0] === "Spooler" && s[2]; }); } },
        { t: "Check that the Spooler service is running now.", hint: "Get-Service -Name Spooler", check: function (st, c) { return psDid(st, c, "get-service") && st.lastPs.target === "spooler" && st.svcs.some(function (s) { return s[0] === "Spooler" && s[2]; }); } }
      ] },
    { id: "net-troubleshoot", group: "terminal", kind: "term", title: "Network Troubleshooting: No Internet", color: "#f59e0b", time: "15 min", level: "Intermediate",
      desc: "A laptop has no internet. Find the two causes step by step with ipconfig, ping and nslookup, then fix them.",
      banner: "Microsoft Windows [Version 10.0.22631]\nYou are connected to the user's laptop SALES-LT-031. Read ticket.txt, then follow the tasks.\nType help and press Enter to see the commands.",
      theme: "w11 dk-cmd", host: "SALES-LT-031", wtitle: "Command Prompt", note: ["ticket.txt", "INC0010240\nCaller : Bence Varga, Sales\nDevice : SALES-LT-031\n\n\"Nothing opens. No websites and\nno email. My colleagues are fine.\"\n\nYour job: find the cause, fix it,\nand prove that it works."],
      init: function () { return winInit(true); }, exec: cmdExec, prompt: function (st) { return wShow(st.cwd) + ">"; },
      tasks: [
        { t: "Look at the network settings of the laptop.", hint: "ipconfig", check: function (st, c) { return c.name.toLowerCase() === "ipconfig"; } },
        { t: "An address that starts with 169.254 means DHCP gave nothing. Ask for a new address.", hint: "ipconfig /renew", check: function (st) { return netUp(st); } },
        { t: "Test the router (default gateway) 192.168.1.1.", hint: "ping 192.168.1.1", check: function (st, c) { return c.name.toLowerCase() === "ping" && c.ok && st.lastPing.t === "192.168.1.1"; } },
        { t: "Test an internet address by number: 8.8.8.8.", hint: "ping 8.8.8.8", check: function (st, c) { return c.name.toLowerCase() === "ping" && c.ok && st.lastPing.t === "8.8.8.8"; } },
        { t: "Now test a website by name: example.com.", hint: "ping example.com", check: function (st, c) { return c.name.toLowerCase() === "ping" && !!st.lastPing && st.lastPing.name; } },
        { t: "Numbers work but names do not. Check the DNS server in the full settings.", hint: "ipconfig /all", check: function (st, c) { return c.name.toLowerCase() === "ipconfig" && /\/all/i.test(c.raw); } },
        { t: "Ask DNS directly for example.com.", hint: "nslookup example.com", check: function (st, c) { return c.name.toLowerCase() === "nslookup" && st.lastNs !== undefined; } },
        { t: "The DNS server 10.9.9.9 was typed by hand and is wrong. Set DNS back to automatic.", hint: "netsh interface ip set dns \"Ethernet\" dhcp", check: function (st) { return dnsOk(st); } },
        { t: "Prove the fix: ping example.com again.", hint: "ping example.com", check: function (st, c) { return c.name.toLowerCase() === "ping" && c.ok && st.lastPing.name; } }
      ] },
    { id: "bash-logs", group: "terminal", kind: "term", title: "Bash Log Hunting: Find the Attacker", color: "#f97316", time: "15 min", level: "Intermediate",
      desc: "Use grep, awk, sort and uniq with pipes to find a brute-force attack in an SSH log, and save the evidence.",
      banner: "Welcome to web01. This is a pretend server, so you cannot break anything.\nThe SSH log is /var/log/auth.log. Type help and press Enter to see the commands.",
      theme: "ubu", host: "web01", init: logInit, exec: function (st, c) { var r = bashExec(st, c); if (c.name === "help" && r.out) r.out += "\n\nText tools (join them with a pipe | ):\n  grep <word> <file>     lines that contain a word   (-i ignore case, -c count, -v the other lines)\n  tail -n 5 <file>       the last 5 lines            (head for the first)\n  wc -l                  count lines\n  awk '{print $11}'      print column 11 of each line\n  sort                   sort lines                  (-n numbers, -r reverse)\n  uniq -c                count repeated lines (sort first)\n  command > file         save the output in a file"; return r; },
      files: lxFiles, prompt: function (st) { var s = "/" + st.cwd.join("/"); return "analyst@web01:" + (s.indexOf("/home/analyst") === 0 ? "~" + s.slice(13) : s) + "$"; },
      tasks: [
        { t: "Go to the log folder /var/log.", hint: "cd /var/log", check: function (st) { return st.cwd.join("/") === "var/log"; } },
        { t: "Show the last 5 lines of auth.log.", hint: "tail -n 5 auth.log", check: function (st, c) { return bashDid(st, c, "tail"); } },
        { t: "Count the failed logins: find the lines with \"Failed password\" and count them.", hint: "grep \"Failed password\" auth.log | wc -l", check: function (st, c) { return bashDid(st, c, "grep") && st.last.out.trim() === "28"; } },
        { t: "Find which IP address failed the most. The IP is column 11.", hint: "grep \"Failed password\" auth.log | awk '{print $11}' | sort | uniq -c | sort -nr", check: function (st, c) { return bashDid(st, c, "uniq") && /23 203\.0\.113\.77/.test(st.last.out); } },
        { t: "See which user names were attacked. The user name is column 9.", hint: "grep \"Failed password\" auth.log | awk '{print $9}' | sort | uniq -c | sort -nr", check: function (st, c) { return bashDid(st, c, "uniq") && /root/.test(st.last.out) && /admin/.test(st.last.out); } },
        { t: "Did the attacker get in? Find the successful logins (\"Accepted\").", hint: "grep Accepted auth.log", check: function (st, c) { return bashDid(st, c, "grep") && /Accepted password for deploy from 203\.0\.113\.77/.test(st.last.out); } },
        { t: "See what the stolen account did with sudo.", hint: "grep sudo auth.log", check: function (st, c) { return bashDid(st, c, "grep") && /useradd/.test(st.last.out); } },
        { t: "Save every line about the attacker's IP 203.0.113.77 in the file evidence.txt in your home folder.", hint: "grep 203.0.113.77 auth.log > ~/evidence.txt", check: function (st) { var f = at(st, "home/analyst/evidence.txt"); return typeof f === "string" && /203\.0\.113\.77/.test(f); } }
      ] },
    { id: "docker-basics", group: "terminal", kind: "term", title: "Docker Basics: Run a Web Server", color: "#1d63ed", time: "10 min", level: "Intermediate",
      desc: "Pull an image, run a web server in a container, map a port, test it, read its logs, then stop and remove it.",
      banner: "Welcome to the Docker lab. The images and containers here are pretend, so nothing is downloaded.\nType help and press Enter to see the commands.",
      theme: "kali", host: "docker-host", note: ["cheatsheet.txt", "IMAGE      a template (read-only)\nCONTAINER  a running copy of an image\n\ndocker run -d --name web -p 8080:80 nginx\n   -d        in the background\n   --name    a name you choose\n   -p A:B    port A on this computer\n             goes to port B inside\n\nA container must be stopped\nbefore it can be removed."],
      init: function () { return { imgs: [], cs: [], removed: {} }; }, exec: dockerExec, prompt: function () { return "student@docker-host:~$"; },
      tasks: [
        { t: "Check that Docker is installed.", hint: "docker --version", check: function (st, c) { return c.name === "docker" && /version|-v/.test(st.lastSub || ""); } },
        { t: "Run the test container hello-world.", hint: "docker run hello-world", check: function (st) { return st.cs.some(function (x) { return x.image === "hello-world"; }) || st.removed.hello; } },
        { t: "Download the nginx web server image.", hint: "docker pull nginx", check: function (st) { return st.imgs.indexOf("nginx") >= 0; } },
        { t: "List the images on this computer.", hint: "docker images", check: function (st, c) { return c.name === "docker" && /^images?$/.test(st.lastSub || ""); } },
        { t: "Start nginx in the background, named web, with port 8080 on this computer going to port 80 in the container.", hint: "docker run -d --name web -p 8080:80 nginx", check: function (st) { return st.cs.some(function (x) { return x.name === "web" && x.up && x.image === "nginx" && x.port && x.port[0] === 8080 && x.port[1] === 80; }); } },
        { t: "List the running containers.", hint: "docker ps", check: function (st, c) { return c.name === "docker" && st.lastSub === "ps"; } },
        { t: "Test the web server from the terminal.", hint: "curl localhost:8080", check: function (st, c) { return c.name === "curl" && c.ok; } },
        { t: "Read the logs of the web container.", hint: "docker logs web", check: function (st, c) { return c.name === "docker" && st.lastSub === "logs" && c.ok; } },
        { t: "Stop the web container.", hint: "docker stop web", check: function (st) { return st.removed.web || st.cs.some(function (x) { return x.name === "web" && !x.up; }); } },
        { t: "Remove the web container.", hint: "docker rm web", check: function (st) { return !!st.removed.web; } }
      ] },
    { id: "soc-triage", group: "soc", kind: "siem", title: "SOC Alert Triage in a SIEM: Your First Shift", color: "#ef4444", time: "20 min", level: "Intermediate", pass: 27,
      desc: "A pretend SIEM with six incidents. Take each one, read the evidence, look up the entities, then classify it and choose the response.",
      incidents: [
        { title: "Multiple failed sign-ins followed by a success", sev: "High", alerts: 2, time: "Today 03:21", rule: "Brute force followed by successful sign-in", tactics: ["Credential Access", "Initial Access", "Collection"],
          desc: "Account m.kovacs had many failed sign-ins and then a successful sign-in from the same address, outside working hours. A mailbox rule was created right after.",
          logs: ["03:12:04 SigninLogs  FAILED   user=m.kovacs ip=185.220.101.47 reason=bad password", "03:12:09 SigninLogs  FAILED   user=m.kovacs ip=185.220.101.47 reason=bad password", "...         41 more failed sign-ins in 7 minutes", "03:19:31 SigninLogs  SUCCESS  user=m.kovacs ip=185.220.101.47 mfa=not required (legacy protocol)", "03:21:02 OfficeActivity New-InboxRule user=m.kovacs action=forward all mail to an external address"],
          ents: [{ t: "Account", n: "m.kovacs", d: "Finance department. Usual sign-ins: Budapest office, working hours. No travel booked." }, { t: "IP address", n: "185.220.101.47", d: "Threat intelligence: known anonymising network exit node. Never used by this company before." }, { t: "Mailbox rule", n: "Forward all mail", d: "Created at 03:21 by this session. Sends every incoming email to an address outside the company." }],
          key: 1, mal: true, best: 0, evWhy: "The IP lookup shows an anonymising network that the company never uses.", clsWhy: "Dozens of failures, then a success from an anonymising network at night, then a mail forwarding rule: an account takeover.",
          resps: ["Email the user to ask if it was them, and wait for the answer", "Disable the account or reset the password, revoke its sessions, remove the mailbox rule and escalate", "Close the incident because the password was correct in the end"], right: 1, respWhy: "Contain first: cut the attacker's access, then escalate. An email to a taken-over mailbox also reaches the attacker." },
        { title: "Port scan from an internal host", sev: "Medium", alerts: 3, time: "Today 01:15", rule: "Host scanned many ports on many servers", tactics: ["Discovery"],
          desc: "Host 10.0.5.20 sent connection attempts to more than 500 ports on servers in two subnets.",
          logs: ["01:00:03 Firewall  10.0.5.20 -> 10.0.10.0/24  SYN  ports 1-1024", "01:14:40 Firewall  10.0.5.20 -> 10.0.11.0/24  SYN  ports 1-1024", "01:29:12 Firewall  10.0.5.20 -> 10.0.12.0/24  SYN  ports 1-1024"],
          ents: [{ t: "Host", n: "10.0.5.20", d: "Asset inventory: vuln-scanner-01. Owner: Security team. Role: approved vulnerability scanner. Change calendar: weekly scan every Sunday 01:00 to 04:00." }, { t: "Subnets", n: "10.0.10.0/24, 10.0.11.0/24, 10.0.12.0/24", d: "Server networks. All three are in the scope of the weekly vulnerability scan." }],
          key: 0, mal: false, best: 1, evWhy: "The host lookup shows it is the approved vulnerability scanner, inside its planned window.", clsWhy: "The scan is real, but it is the approved scanner doing its weekly job. Expected activity.",
          resps: ["Close it with a note, and suggest a rule exception for the scanner", "Isolate the scanner from the network", "Reset the passwords of every server that was scanned"], right: 0, respWhy: "Document the reason and tune the rule, so the team does not lose time on it every week." },
        { title: "Office application started a script interpreter", sev: "High", alerts: 4, time: "Today 09:42", rule: "Office application spawned PowerShell", tactics: ["Execution", "Command and Control"],
          desc: "On HR-LT-014, Word opened a document from an email and started PowerShell with a hidden, encoded command. PowerShell then connected to the internet and wrote a file.",
          logs: ["09:41:12 DeviceProcessEvents  WINWORD.EXE  file=Invoice_2231.docm (from email)", "09:41:20 DeviceProcessEvents  powershell.exe -NoProfile -WindowStyle Hidden -EncodedCommand SQBFAFgA...", "09:41:23 DeviceNetworkEvents  powershell.exe -> 91.214.124.9:443", "09:41:30 DeviceFileEvents     created C:\\Users\\a.nagy\\AppData\\Roaming\\upd.exe"],
          ents: [{ t: "Host", n: "HR-LT-014", d: "Laptop of a.nagy, HR. Managed device, online now." }, { t: "File", n: "Invoice_2231.docm", d: "Word document with macros. Received by email at 09:38 from an outside sender. Never seen in the company before." }, { t: "IP address", n: "91.214.124.9", d: "Threat intelligence: its domain was registered 2 days ago and is linked to malware downloads." }, { t: "Account", n: "a.nagy", d: "HR department. Normal user, no admin rights." }],
          key: 2, mal: true, best: 0, evWhy: "The IP lookup links the destination to a brand new domain used for malware downloads.", clsWhy: "A macro document started hidden PowerShell that downloaded a file from a malware address: an infection.",
          resps: ["Ask the user to restart the laptop", "Delete the email and close the incident", "Isolate the laptop from the network and escalate to incident response"], right: 2, respWhy: "Isolation stops the malware from spreading or calling the attacker, and keeps the evidence." },
        { title: "Sign-ins from two countries in a short time", sev: "Medium", alerts: 1, time: "Today 14:20", rule: "Impossible travel", tactics: ["Initial Access"],
          desc: "Account p.toth signed in from Hungary and then from Germany 17 minutes later.",
          logs: ["14:02:10 SigninLogs  SUCCESS  user=p.toth ip=office network  city=Budapest  device=SALES-LT-031", "14:19:40 VPN         CONNECT  user=p.toth device=SALES-LT-031", "14:19:44 SigninLogs  SUCCESS  user=p.toth ip=203.0.113.50   city=Frankfurt device=SALES-LT-031"],
          ents: [{ t: "Account", n: "p.toth", d: "Sales department. MFA passed on both sign-ins." }, { t: "IP address", n: "203.0.113.50", d: "Network inventory: company VPN exit address in Frankfurt." }, { t: "Device", n: "SALES-LT-031", d: "Managed and compliant company laptop, assigned to p.toth. Used for both sign-ins." }],
          key: 1, mal: false, best: 3, evWhy: "The IP lookup shows the second address is the company's own VPN exit.", clsWhy: "Same managed laptop both times, and the 'German' address is the company VPN. Nobody travelled.",
          resps: ["Disable the user account at once", "Close it with a note, and suggest adding the VPN address to the trusted locations", "Wipe the laptop"], right: 1, respWhy: "A clear note helps the next analyst, and trusting the VPN address stops this alert from coming back." },
        { title: "User-reported phishing email", sev: "High", alerts: 5, time: "Today 10:06", rule: "Email reported by users as phishing", tactics: ["Initial Access", "Credential Access"],
          desc: "Five users reported the email 'Your password expires today, confirm now'. It was delivered to 38 mailboxes.",
          logs: ["09:48:00 EmailEvents  sender=it-support@c0mpany-helpdesk.com  delivered=38 mailboxes", "09:51:17 UrlClickEvents  3 users opened https://c0mpany-helpdesk.com/login", "09:52:40 ProxyLogs    POST https://c0mpany-helpdesk.com/login  user=d.szabo", "10:05:31 EmailEvents  reported as phishing by 5 users"],
          ents: [{ t: "Domain", n: "c0mpany-helpdesk.com", d: "Registered yesterday. Look-alike of the real help desk address (a zero replaces the letter o). Hosts a copy of the company sign-in page." }, { t: "Account", n: "d.szabo", d: "Sent a form to the fake page at 09:52. The password was probably typed." }, { t: "Mailboxes", n: "38 recipients", d: "33 users have not opened the email yet. It is still in their inboxes." }],
          key: 0, mal: true, best: 0, evWhy: "The domain lookup shows a look-alike address, registered yesterday, with a fake sign-in page.", clsWhy: "A look-alike domain, a fake sign-in page and urgent wording: a real phishing campaign, and one user gave a password.",
          resps: ["Thank the reporters and close the incident", "Wait and watch the accounts for strange activity", "Block the domain, remove the email from all mailboxes, and reset the password of the user who sent the form"], right: 2, respWhy: "Stop more clicks, take the email away from the other mailboxes, and treat the typed password as stolen." },
        { title: "Unusual volume of outbound data", sev: "Medium", alerts: 1, time: "Today 03:48", rule: "Large upload to an external destination", tactics: ["Exfiltration"],
          desc: "BACKUP-SRV-01 sent 212 GB to an external destination during the night.",
          logs: ["02:00:00 Scheduler  job start  nightly-offsite-backup  account=svc-backup", "02:00:05 Firewall   BACKUP-SRV-01 -> backup.vendor-cloud.example:443  TLS", "03:47:12 Scheduler  job end    transferred=212 GB  status=success"],
          ents: [{ t: "Host", n: "BACKUP-SRV-01", d: "Backup server. Runs the job nightly-offsite-backup every night at 02:00." }, { t: "Account", n: "svc-backup", d: "Service account. Used only by the backup job. No interactive sign-ins." }, { t: "Destination", n: "backup.vendor-cloud.example", d: "The company's contracted backup provider, on the approved destinations list. Last 30 nights: same job, 190 to 220 GB each night." }],
          key: 2, mal: false, best: 1, evWhy: "The destination lookup shows the contracted backup provider and the same volume every night.", clsWhy: "It is the nightly backup, to the contracted provider, with the usual size. Normal business activity.",
          resps: ["Close it with a note, and suggest tuning the rule for this job and destination", "Block the backup provider on the firewall", "Disable the svc-backup account"], right: 0, respWhy: "Blocking or disabling would break the company's backups. Document it and tune the rule." }
      ] },
    { id: "phishing-inbox", group: "soc", kind: "mail", title: "Phishing Inbox: Report or Keep?", color: "#f472b6", time: "10 min", level: "Beginner", pass: 7,
      desc: "A pretend mailbox with eight emails. Check the sender, the links and the details, then report the phishing and keep the safe ones.",
      mails: [
        { from: "IT Support", addr: "it-support@labc0mpany-helpdesk.test", time: "08:12", subj: "Your password expires today", spf: "fail", dkim: "none", first: true, phish: true,
          body: ["Dear user,", "Your password expires TODAY. To keep your account, confirm your password in the next 2 hours:", "[[https://portal.labcompany.example/login|http://labc0mpany-helpdesk.test/login]]", "If you do not confirm, your account will be closed.", "IT Support"],
          why: ["The sender address is labc0mpany-helpdesk.test: a look-alike with a zero, not the company domain.", "The link text shows the company portal, but it really goes to the look-alike site.", "Urgency and a threat (\"today\", \"account will be closed\"). IT never asks you to confirm a password by email."] },
        { from: "HR Team", addr: "hr@labcompany.example", time: "08:40", subj: "Holiday calendar 2027", spf: "pass", dkim: "pass", first: false, phish: false,
          body: ["Hello everyone,", "The holiday calendar for 2027 is now on the intranet:", "[[Holiday calendar 2027|https://intranet.labcompany.example/hr/calendar-2027]]", "Please plan your summer leave with your manager before the end of March.", "Kind regards, HR Team"],
          why: ["It comes from the real company domain, and the sender check passes.", "The link goes to the company intranet, the same place the text says.", "No urgency, no password, no payment. A normal internal message."] },
        { from: "ParcelGo Delivery", addr: "tracking@parcelgo-delivery-fee.test", time: "09:05", subj: "Your parcel is waiting: pay 1.99 EUR", spf: "pass", dkim: "none", first: true, phish: true,
          body: ["Dear customer,", "We could not deliver your parcel because a small customs fee of 1.99 EUR is not paid.", "[[Pay now and schedule delivery|http://parcelgo-delivery-fee.test/pay?id=88213]]", "The parcel will be returned in 24 hours."],
          why: ["\"Dear customer\": a real courier knows your name and gives a tracking number.", "A strange domain made for this trick, and the link asks for card details for a tiny fee.", "Pressure: \"returned in 24 hours\". Note that the sender check can pass on a criminal's own domain."] },
        { from: "Katalin Horvath", addr: "k.horvath@labcompany-ceo.example", time: "09:31", subj: "Are you at your desk?", spf: "pass", dkim: "none", first: true, reply: "katalin.h.private@mailbox-fast.example", phish: true,
          body: ["Hi,", "I am in a meeting and cannot call. I need you to buy 5 gift cards of 100 EUR for a client, right now. Send me the codes by email.", "Please keep this between us until it is done. I will pay you back today.", "Katalin"],
          why: ["A manager's name, but an outside address (labcompany-ceo.example), and the replies go to a private mailbox.", "Gift cards, urgency and secrecy are the classic signs of manager fraud.", "There is no link at all. Phishing does not always have one. Check by phone on a number you already know."] },
        { from: "Service Desk", addr: "servicedesk@labcompany.example", time: "10:02", subj: "Your ticket INC0010231 has been resolved", spf: "pass", dkim: "pass", first: false, phish: false,
          body: ["Hello,", "Your ticket INC0010231 \"Cannot log in to my computer\" has been resolved.", "Resolution: the account was unlocked.", "If the problem comes back, reply to this email or call the service desk.", "Service Desk"],
          why: ["Real company domain, sender check and signature pass, and you have had email from this sender before.", "It asks for nothing: no link, no password, no file.", "It matches a ticket that really exists."] },
        { from: "Northwind Billing", addr: "invoices@northwind-billing.example", time: "10:47", subj: "OVERDUE: invoice 2231, final notice", spf: "fail", dkim: "none", first: true, phish: true, att: "Invoice_2231.docm (184 KB)",
          body: ["Good day,", "Invoice 2231 is 30 days overdue. Legal action starts tomorrow.", "Open the attached invoice and click \"Enable content\" to see the details.", "Accounts department"],
          why: ["An invoice you did not expect, from a sender you have never had email from, and the sender check fails.", "The file is a .docm: a Word file with macros. \"Enable content\" runs the macro, which can install malware.", "A threat (\"legal action tomorrow\") to make you act fast."] },
        { from: "Bence Varga", addr: "bence.varga@labcompany.example", time: "11:15", subj: "Team lunch on Friday", spf: "pass", dkim: "pass", first: false, phish: false,
          body: ["Hi all,", "Team lunch this Friday at 12:30. Please choose your menu in the poll:", "[[Lunch poll|https://intranet.labcompany.example/polls/lunch-friday]]", "Bence"],
          why: ["A colleague's real company address, and both checks pass.", "The link goes to the company intranet.", "Nothing unusual is asked."] },
        { from: "CloudDrive", addr: "no-reply@cloudrive-share.example", time: "11:52", subj: "Anna shared \"Salaries_2027.xlsx\" with you", spf: "pass", dkim: "none", first: true, phish: true,
          body: ["Anna Kiss shared a file with you.", "Salaries_2027.xlsx", "[[Open document|https://clouddrive.example.login-verify.test/open?doc=salaries]]", "This link expires in 1 hour."],
          why: ["The sender domain is misspelt: cloudrive, not clouddrive.", "Read the link from the right: the real site is login-verify.test. \"clouddrive.example\" in front is only a decoration.", "Curiosity bait (salaries) and a short deadline to stop you from thinking."] }
      ] },
    { id: "ad-users", group: "admin", kind: "ad", title: "Active Directory: Users and Groups", color: "#818cf8", time: "15 min", level: "Intermediate",
      desc: "A pretend Directory Users and Computers console. Create a user, unlock an account, reset a password, disable a leaver and give group access." },
    { id: "sql-queries", group: "admin", kind: "sql", title: "SQL Queries: Ask the Database", color: "#22d3ee", time: "15 min", level: "Intermediate",
      desc: "A pretend database client with three tables. Write real SELECT queries: filter, sort, count, group and join.",
      tasks: [
        { t: "Show all the employees with all their columns.", hint: "SELECT * FROM employees;", check: function (r) { return r.rows.length === 10 && r.cols.indexOf("salary") >= 0 && r.cols.indexOf("role") >= 0 && r.cols.length >= 6; } },
        { t: "Show only the name and the role of every employee.", hint: "SELECT name, role FROM employees;", check: function (r) { return r.cols.length === 2 && hasAll(r.rows, sqlRef("select name, role from employees")); } },
        { t: "Show the employees who work in Budapest.", hint: "SELECT * FROM employees WHERE city = 'Budapest';", check: function (r) { return r.where && hasAll(r.rows, sqlRef("select name from employees where city = 'Budapest'")); } },
        { t: "Show the name and salary of employees who earn more than 4000, highest salary first.", hint: "SELECT name, salary FROM employees WHERE salary > 4000 ORDER BY salary DESC;", check: function (r) { var ref = sqlRef("select name from employees where salary > 4000 order by salary desc"); return r.order && r.rows.length === ref.length && ref.every(function (x, i) { return r.rows[i].indexOf(x[0]) >= 0; }); } },
        { t: "Count how many tickets are open.", hint: "SELECT COUNT(*) FROM tickets WHERE status = 'Open';", check: function (r) { return r.rows.length === 1 && r.cols.length === 1 && r.rows[0][0] === 7; } },
        { t: "Count the tickets in each category.", hint: "SELECT category, COUNT(*) FROM tickets GROUP BY category;", check: function (r) { return hasAll(r.rows, sqlRef("select category, count(*) from tickets group by category")); } },
        { t: "Show each employee's name next to the name of their department. You need a JOIN.", hint: "SELECT e.name, d.name FROM employees e JOIN departments d ON e.dept_id = d.id;", check: function (r) { return hasAll(r.rows, sqlRef("select e.name, d.name from employees e join departments d on e.dept_id = d.id")); } },
        { t: "Show the open tickets with High priority, with the name of the employee and the category.", hint: "SELECT e.name, t.category FROM tickets t JOIN employees e ON t.employee_id = e.id WHERE t.status = 'Open' AND t.priority = 'High';", check: function (r) { return hasAll(r.rows, sqlRef("select e.name, t.category from tickets t join employees e on t.employee_id = e.id where t.status = 'Open' and t.priority = 'High'")); } }
      ] },
    { id: "windows-tools", group: "admin", kind: "wt", title: "Windows Tools: Task Manager, Services and Event Viewer", color: "#60a5fa", time: "10 min", level: "Beginner",
      desc: "A slow PC that cannot print. Use pretend Task Manager, Services and Event Viewer to find the causes and fix them." },
    { id: "helpdesk-queue", group: "desk", kind: "desk", title: "Help Desk: Work the Queue in a Ticketing Tool", color: "#a78bfa", time: "20 min", level: "Beginner", pass: 27,
      desc: "A pretend ticketing tool with six incidents. Take each ticket, investigate, set the fields, then resolve it or hand it to the right team.",
      tickets: [
        { num: "INC0010231", caller: "Anna Kiss", dept: "Accounting", pri: "3 - Moderate", ci: "ACC-PC-022", hm: 485, short: "Cannot log in to my computer",
          desc: "My password is not accepted since this morning. I am sure it is right. I came back from holiday today.",
          cat: "Account and password", out: "resolve", need: [0, 1], needWhy: "Always confirm who the caller is, then check the account status before you change anything.",
          acts: [{ l: "Verify the caller's identity", r: "Identity confirmed with her employee ID and her manager's name." }, { l: "Check her account in Active Directory", r: "Account status: LOCKED OUT. 6 wrong passwords today between 08:02 and 08:05. The password has not expired." }, { l: "Ask her to keep trying her password", r: "More wrong tries. The account stays locked and she is more frustrated.", bad: true }, { l: "Give her your own password so she can work", r: "Sharing passwords breaks the security policy. This was logged.", bad: true }],
          sols: ["Created a second account for the user", "Unlocked the account. The user signed in with her own password", "Reinstalled Windows on the computer", "Turned off the account lockout policy for the company"], right: 1,
          why: "The account was only locked after wrong tries. Unlock it (and reset the password only if she forgot it). Never weaken a policy for one ticket." },
        { num: "INC0010232", caller: "Bence Varga", dept: "Sales", pri: "2 - High", ci: "SALES-LT-031", hm: 492, short: "No internet on my laptop",
          desc: "Nothing opens, no websites and no email. I have a customer call in one hour.",
          cat: "Network and internet", out: "resolve", need: [1], needWhy: "ipconfig shows the facts: 169.254.x.x means the laptop got no address from the DHCP server.",
          acts: [{ l: "Ask if his colleagues have the same problem", r: "No. The colleagues next to him work normally. Only his laptop is affected." }, { l: "Run ipconfig on his laptop", r: "IPv4 address: 169.254.18.7. Default gateway: (empty). Wi-Fi is connected to the office network." }, { l: "Restart the main office router", r: "All 40 people in the office lost their connection for 5 minutes. His laptop still has no internet.", bad: true }],
          sols: ["Ran ipconfig /release and ipconfig /renew. The laptop got 10.0.20.57 and the internet works", "Replaced the laptop with a new one", "Typed a random fixed IP address into the network settings", "Asked the internet provider to check the line"], right: 0,
          why: "Only one laptop is affected and it has an automatic 169.254 address, so ask DHCP for a new address. No need to touch the router or call the provider." },
        { num: "INC0010233", caller: "Csilla Nagy", dept: "Reception", pri: "3 - Moderate", ci: "PRN-RECEPTION-01", hm: 527, short: "The reception printer does not print",
          desc: "I sent a document three times and nothing comes out. My colleagues say they cannot print to it either.",
          cat: "Printing", out: "resolve", need: [1], needWhy: "The printer is ready but nobody can print, so the print queue is the place to look.",
          acts: [{ l: "Check the printer's own status panel", r: "Status: Ready. Paper and toner are fine. No error on the display." }, { l: "Check the print queue on the print server", r: "1 job with status Error at the top (Csilla, 08:47). 14 jobs are waiting behind it." }, { l: "Ask everyone to send their documents again", r: "The queue now has 31 waiting jobs. Nothing prints.", bad: true }],
          sols: ["Ordered a new printer", "Replaced the toner", "Deleted the stuck job and restarted the Print Spooler service. A test page printed", "Reinstalled Office on her computer"], right: 2,
          why: "One stuck job at the top blocks every job behind it. Remove it, restart the spooler if needed, and test." },
        { num: "INC0010234", caller: "Dani Molnar", dept: "Marketing", pri: "4 - Low", ci: "MKT-PC-007", hm: 551, short: "My computer is very slow",
          desc: "Everything takes forever since yesterday. Opening a file takes minutes.",
          cat: "Computer performance", out: "resolve", need: [0], needWhy: "Measure first. Task Manager shows which resource is full before you change anything.",
          acts: [{ l: "Open Task Manager on his computer (remote session)", r: "CPU 12%. Memory 61%. Disk C: 100% busy, 2 GB free of 237 GB. Uptime: 23 days." }, { l: "Check what uses the disk space", r: "Downloads: 96 GB of old video exports. Recycle Bin: 31 GB." }, { l: "Delete the Windows folder to free space", r: "The computer no longer starts. It must be reinstalled and Dani cannot work today.", bad: true }],
          sols: ["Ordered more memory for the computer", "Told the user to open fewer programs", "Reinstalled Windows without a backup", "Emptied the Recycle Bin, moved the old exports to the team share with the user's agreement, then restarted"], right: 3,
          why: "The disk is full and the PC has not restarted for 23 days. Free space safely, with the user's agreement, and restart. Memory was not the problem." },
        { num: "INC0010235", caller: "Eszter Toth", dept: "HR", pri: "2 - High", ci: "Email service", hm: 566, short: "Email asks me to confirm my password",
          desc: "I got an email from 'IT Support' with a link to confirm my password today or my account will be closed. Is it real? I have not clicked.",
          cat: "Email and security", out: "escalate", group: "Security Operations", need: [0], needWhy: "Look at the sender and the link without opening it. That is the evidence the security team needs.",
          acts: [{ l: "Look at the sender address and where the link goes (without clicking)", r: "Sender: it-support@it-supp0rt-mail.com (outside the company). The link goes to it-supp0rt-mail.com/login, not to a company address." }, { l: "Ask if she or others clicked the link", r: "She did not click. She says two colleagues in HR got the same email." }, { l: "Click the link to see if it is dangerous", r: "You opened a fake sign-in page on your work computer. Never test suspicious links yourself.", bad: true }, { l: "Reply to the sender and ask them to stop", r: "You confirmed to the attacker that the address is active.", bad: true }],
          sols: ["Told the user to delete the email", "Told the user to click the link and change her password", "Forwarded the email to all staff as a warning"], right: -1,
          why: "This is phishing and more people received it. The service desk does not close it alone: set Assignment group to Security Operations and click Update, so they can block the sender and remove the email for everyone." },
        { num: "INC0010236", caller: "Feri Balogh", dept: "Finance", pri: "3 - Moderate", ci: "FILESRV-01 \\ Finance-Reports", hm: 583, short: "Access denied on the Finance-Reports folder",
          desc: "I am new in Finance. I need the Finance-Reports folder for my work but I get 'Access denied'.",
          cat: "Files and permissions", out: "resolve", need: [0, 1], needWhy: "Find the real cause (group membership), and get the folder owner's approval before you give access.",
          acts: [{ l: "Check his group membership", r: "Member of: Finance-Users. NOT a member of FIN-Reports-Read, the group that gives read access to the folder." }, { l: "Ask the folder owner (Finance manager) for approval", r: "Approved by Katalin Horvath, Finance manager: read access only." }, { l: "Give him Full Control on the whole file server", r: "He can now change and delete every department's files. This breaks least privilege.", bad: true }, { l: "Add him to Domain Admins", r: "He now has administrator rights on every system. This is a serious security incident.", bad: true }],
          sols: ["Copied all the files to his desktop", "Added him to FIN-Reports-Read after the owner's approval. He signed in again and the folder opens", "Shared my own account with him", "Added him to the group that can change and delete the reports"], right: 1,
          why: "Access comes from a group, needs the owner's approval, and should be the minimum needed. The new membership works after he signs in again." }
      ] },
    { id: "dnd-ports", group: "dnd", kind: "dnd", title: "Match the Ports to the Services", color: "#f59e0b", time: "5 min", level: "Beginner", cols: 4,
      desc: "Put each service on its well-known port number. A classic exam task.", how: "Put each service in the box of its default port.",
      buckets: ["Port 22", "Port 25", "Port 53", "Port 80", "Port 443", "Port 445", "Port 3306", "Port 3389"],
      chips: [["SSH", 0], ["SMTP (send email)", 1], ["DNS", 2], ["HTTP", 3], ["HTTPS", 4], ["SMB (Windows file sharing)", 5], ["MySQL", 6], ["RDP (Remote Desktop)", 7]] },
    { id: "dnd-osi", group: "dnd", kind: "dnd", title: "Build the OSI Model", color: "#38bdf8", time: "5 min", level: "Beginner", cols: 4,
      desc: "Place each example on the right OSI layer, from Physical to Application.", how: "Put each example in the box of its OSI layer.",
      buckets: ["7 Application", "6 Presentation", "5 Session", "4 Transport", "3 Network", "2 Data Link", "1 Physical"],
      chips: [["HTTP, DNS and email protocols", 0], ["Encryption and data formats", 1], ["Opens, keeps and closes a conversation", 2], ["TCP and UDP, port numbers", 3], ["IP addresses and routers", 4], ["MAC addresses and switches", 5], ["Cables, signals and bits", 6]] },
    { id: "dnd-cloud", group: "dnd", kind: "dnd", title: "Sort the Cloud Service Models", color: "#a78bfa", time: "5 min", level: "Intermediate", cols: 3,
      desc: "Decide if each example is IaaS, PaaS or SaaS.", how: "Put each example in the box of its service model.",
      buckets: ["IaaS", "PaaS", "SaaS"],
      chips: [["A virtual machine you install and patch yourself", 0], ["Virtual networks and raw storage disks", 0], ["You manage the operating system", 0], ["You upload your code and the provider runs it", 1], ["A managed database service", 1], ["The provider manages the operating system and runtime, you manage the app", 1], ["Web email such as Gmail or Outlook on the web", 2], ["An online CRM you use in the browser", 2], ["You only manage your users and your data", 2]] }
  ];

  /* ================= pages ================= */
  var main = $("labs-main"); if (!main) return;
  var id = new URLSearchParams(location.search).get("lab"), lab = LABS.filter(function (l) { return l.id === id; })[0];
  if (!lab) {
    var d = load();
    main.innerHTML = '<section class="lvhero cx-hero"><span class="badge" style="--c:#a3e635">Practice</span><h1>Practice Labs</h1><p class="lv-meta">Learn by doing. Every lab runs in your browser: nothing to install, and nothing real to break.</p></section>' +
      GROUPS.map(function (g) {
        return '<section class="lx-group"><h2>' + g[1] + '</h2><p>' + g[2] + '</p><div class="lx-grid">' + LABS.filter(function (l) { return l.group === g[0]; }).map(function (l) {
          var p = d[l.id] || {};
          return '<a class="lx-card' + (p.done ? " is-done" : "") + '" style="--vc:' + l.color + '" href="labs.html?lab=' + l.id + '"><span class="lx-lvl">' + l.level + ' · ' + l.time + '</span><h3>' + esc(l.title) + '</h3><p>' + esc(l.desc) + '</p><span class="lx-go">' + (p.done ? "Done ✓ · best " + p.best + " / " + p.max : p.best !== undefined ? "Best " + p.best + " / " + p.max + " · continue" : "Start lab →") + '</span></a>';
        }).join("") + '</div></section>';
      }).join("");
    return;
  }
  document.title = lab.title + " · Practice Lab · 10-Minute IT Roadmap";
  main.innerHTML = '<section class="lvhero cx-hero" style="--c:' + lab.color + '"><a class="back" href="labs.html">← All labs</a><br><span class="badge" style="--c:' + lab.color + '">' + lab.level + ' · ' + lab.time + '</span><h1>' + esc(lab.title) + '</h1><p class="lv-meta">' + esc(lab.desc) + '</p></section><div class="lx-lab" id="lx-lab" style="--vc:' + lab.color + '"></div>';
  ({ term: runTerminal, siem: runSiem, dnd: runDnd, desk: runDesk, ad: runAd, mail: runMail, sql: runSql, wt: runWinTools })[lab.kind](lab, $("lx-lab"));
})();
