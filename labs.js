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
      '<div class="dk-dock">' + ["term", "tasks", side].map(function (k) { return '<button type="button" class="on" data-win="' + k + '" title="' + ({ term: "Terminal", tasks: "Lab tasks", files: "Files", note: "Notes" })[k] + '">' + ICON[k] + '</button>'; }).join("") + '</div>' +
      '<div class="dk-desk" id="dk-desk">' + win("term", "Terminal", '<div class="lx-term" id="lx-term"><div class="lx-out" id="lx-out"></div><div class="lx-line"><span class="lx-ps" id="lx-ps"></span><input id="lx-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Terminal input"></div></div>', "dk-term") +
      '<div class="dk-col">' + win("tasks", "Lab tasks", '<div class="dk-pad"><ol class="lx-tasks" id="lx-tasks"></ol><p class="lx-tip">Type <b>help</b> to see the commands. Stuck? Click <b>Hint</b>.</p></div>') +
      (lab.files ? win("files", "Files", '<div class="dk-path" id="dk-path"></div><div class="dk-files" id="dk-files"></div>') : win("note", esc(lab.note[0]), '<pre class="dk-note">' + esc(lab.note[1]) + '</pre>')) + '</div></div></div></div><div id="lx-end"></div>';
    var desk = $("dk-desk");
    function tick() { var d = new Date(); $("dk-clock").textContent = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) + "  " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); }
    tick(); setInterval(tick, 20000);
    function shown(k, on) { var w = desk.querySelector('[data-w="' + k + '"]'); w.hidden = !on; root.querySelector('[data-win="' + k + '"]').classList.toggle("on", on); if (!on && k === "term") desk.classList.remove("max"); var col = desk.querySelector(".dk-col"); col.hidden = [].every.call(col.children, function (c) { return c.hidden; }); }
    root.querySelector(".dk").addEventListener("click", function (e) {
      var d = e.target.closest("[data-win]"), x = e.target.closest("[data-x]");
      if (d) { var k = d.dataset.win; shown(k, desk.querySelector('[data-w="' + k + '"]').hidden); if (k === "term") inp.focus(); }
      else if (x) { var w = x.closest(".dk-win").dataset.w; if (x.dataset.x === "close") shown(w, false); else if (w === "term") { desk.classList.toggle("max"); inp.focus(); } }
      var f = e.target.closest("[data-name]"); if (f) { inp.value += (inp.value && !/\s$/.test(inp.value) ? " " : "") + f.dataset.name; inp.focus(); }
    });
    function files() {
      $("dk-tt").textContent = lab.prompt(st).replace(/\$$/, "").replace(":", ": ");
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
      if (c.name === "clear") { out.innerHTML = ""; return; }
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
    if (p === "~" || p.indexOf("~/") === 0) { parts = HOME.slice(); p = p.slice(1); }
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
      case "whoami": return ok("student");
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
        var cp = rest.length ? lxPath(st, rest[0]) : HOME.slice(), cn = lxNode(st, cp);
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

  /* ================= the labs ================= */
  var GROUPS = [["terminal", "Terminal labs", "Type real commands in a terminal on a pretend desktop."], ["soc", "SOC analyst labs", "Triage incidents in a pretend SIEM, like a SOC analyst."], ["desk", "Help desk labs", "Work a ticket queue in a pretend ticketing tool, like a support technician."], ["dnd", "Drag-and-drop labs", "Exam-style matching tasks, like performance-based questions."]];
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
  ({ term: runTerminal, siem: runSiem, dnd: runDnd, desk: runDesk })[lab.kind](lab, $("lx-lab"));
})();
