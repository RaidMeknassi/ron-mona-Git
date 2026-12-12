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
    root.innerHTML = '<div class="lx-split"><div class="lx-side"><h3>Tasks</h3><ol class="lx-tasks" id="lx-tasks"></ol><p class="lx-tip">Type <b>help</b> to see the commands you can use. Stuck? Click <b>Hint</b> on a task.</p></div>' +
      '<div class="lx-term" id="lx-term"><div class="lx-out" id="lx-out"></div><div class="lx-line"><span class="lx-ps" id="lx-ps"></span><input id="lx-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Terminal input"></div></div></div><div id="lx-end"></div>';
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
      if (e.key === "Enter") { var v = inp.value; inp.value = ""; run(v.trim()); ps(); term.scrollTop = term.scrollHeight; }
      else if (e.key === "ArrowUp") { if (hi > 0) { hi--; inp.value = hist[hi]; } e.preventDefault(); }
      else if (e.key === "ArrowDown") { if (hi < hist.length) { hi++; inp.value = hist[hi] || ""; } e.preventDefault(); }
    });
    term.addEventListener("click", function () { if (!String(window.getSelection())) inp.focus(); });
    print(lab.banner, "lx-dim"); tasks(); ps(); inp.focus();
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

  /* ================= decision engine (SOC alerts, help desk tickets) ================= */
  function runCases(lab, root) {
    var i = 0, score = 0, max = lab.cases.reduce(function (s, c) { return s + c.steps.length; }, 0), state = lab.cases.map(function () { return ""; });
    function show() {
      var c = lab.cases[i];
      root.innerHTML = '<div class="lx-split"><div class="lx-side"><h3>' + esc(lab.queue) + '</h3><ol class="lx-queue">' + lab.cases.map(function (x, j) { return '<li class="' + (j === i ? "cur " : "") + state[j] + '">' + esc(x.title) + '</li>'; }).join("") + '</ol><p class="lx-tip">Score: <b id="lx-score">' + score + ' / ' + max + '</b></p></div>' +
        '<div class="lx-case"><div class="lx-case-head"><span class="lx-sev" style="--sv:' + (c.sevColor || "#f59e0b") + '">' + esc(c.sev || "") + '</span><h3>' + esc(c.title) + '</h3></div>' +
        '<dl class="lx-meta">' + c.meta.map(function (m) { return "<dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd>"; }).join("") + '</dl>' +
        (c.body ? '<pre class="lx-log">' + esc(c.body.join("\n")) + '</pre>' : "") +
        c.steps.map(function (s, si) { return '<fieldset class="lx-step" data-s="' + si + '"><legend>' + esc(s.q) + '</legend>' + s.o.map(function (o, oi) { return '<label><input type="radio" name="s' + si + '" value="' + oi + '"><span>' + esc(o) + '</span></label>'; }).join("") + '<p class="lx-exp" hidden></p></fieldset>'; }).join("") +
        '<p class="lx-warn" id="lx-warn" hidden>Answer every question first.</p><button type="button" class="btn" id="lx-go">Submit</button></div></div>';
      $("lx-go").onclick = submit;
    }
    function submit() {
      var c = lab.cases[i], sets = [].slice.call(root.querySelectorAll(".lx-step")), picks = sets.map(function (fs) { var r = fs.querySelector("input:checked"); return r ? +r.value : -1; });
      if (picks.indexOf(-1) >= 0) { $("lx-warn").hidden = false; return; }
      $("lx-warn").hidden = true; var good = 0;
      sets.forEach(function (fs, si) {
        var s = c.steps[si], right = picks[si] === s.a; if (right) good++;
        [].forEach.call(fs.querySelectorAll("label"), function (l, oi) { l.querySelector("input").disabled = true; if (oi === s.a) l.classList.add("ok"); else if (oi === picks[si]) l.classList.add("no"); });
        var e = fs.querySelector(".lx-exp"); e.hidden = false; e.textContent = (right ? "Correct. " : "Not quite. ") + s.e;
      });
      score += good; state[i] = good === c.steps.length ? "ok" : "no";
      $("lx-score").textContent = score + " / " + max;
      var b = $("lx-go"), last = i === lab.cases.length - 1; b.textContent = last ? "See my result" : "Next";
      b.onclick = function () {
        if (!last) { i++; show(); window.scrollTo(0, root.getBoundingClientRect().top + window.scrollY - 20); return; }
        record(lab, score, max);
        root.innerHTML = endBox(lab, score, max, score >= lab.pass ? "You passed this lab." : "You need " + lab.pass + " or more to pass. Read the explanations and try again.");
      };
    }
    show();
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

  function endBox(lab, score, max, msg) {
    var pass = score >= (lab.pass || max);
    return '<div class="lx-endbox ' + (pass ? "ok" : "no") + '"><h3>' + (pass ? "Lab complete" : "Not passed yet") + ' · ' + score + ' / ' + max + '</h3><p>' + esc(msg) + '</p><p><a class="btn" href="labs.html?lab=' + lab.id + '">Try again</a> <a class="btn lx-ghost" href="labs.html">All labs</a></p></div>';
  }

  /* ================= the labs ================= */
  var GROUPS = [["terminal", "Terminal labs", "Type real commands in a safe pretend terminal."], ["soc", "SOC analyst labs", "Read alerts and logs, then decide like an analyst."], ["desk", "Help desk labs", "Work a ticket queue like a support technician."], ["dnd", "Drag-and-drop labs", "Exam-style matching tasks, like performance-based questions."]];
  var LABS = [
    { id: "linux-basics", group: "terminal", kind: "term", title: "Linux Command Line Basics", color: "#22c55e", time: "10 min", level: "Beginner",
      desc: "Move around folders, read files, copy, search and delete with real Linux commands.",
      banner: "Welcome to the Linux lab. This is a pretend computer, so you cannot break anything.\nType help and press Enter to see the commands.",
      init: linuxInit, exec: linuxExec, prompt: function (st) { return "student@lab-pc:" + lxShow(st.cwd) + "$"; },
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
      init: function () { return {}; }, exec: nmapExec, prompt: function () { return "analyst@kali:~$"; },
      tasks: [
        { t: "Find the live hosts on 192.168.56.0/24 with a ping scan (no port scan).", hint: "nmap -sn 192.168.56.0/24", check: function (st, c) { return nm(c, st, function (l) { return l.f.sn && l.whole; }); } },
        { t: "Scan the web server 192.168.56.10 for open ports.", hint: "nmap 192.168.56.10", check: function (st, c) { return nm(c, st, function (l) { return !l.f.sn && l.ip === "192.168.56.10"; }); } },
        { t: "Show the service versions on 192.168.56.10.", hint: "nmap -sV 192.168.56.10", check: function (st, c) { return nm(c, st, function (l) { return l.f.sV && !l.f.sn && l.ip === "192.168.56.10"; }); } },
        { t: "Check only port 3389 (Remote Desktop) on 192.168.56.20.", hint: "nmap -p 3389 192.168.56.20", check: function (st, c) { return nm(c, st, function (l) { return !l.f.sn && l.has(3389) && l.cnt <= 5 && l.ip === "192.168.56.20"; }); } },
        { t: "Find which host runs MySQL: scan port 3306 on the whole network.", hint: "nmap -p 3306 192.168.56.0/24", check: function (st, c) { return nm(c, st, function (l) { return !l.f.sn && l.has(3306) && l.whole; }); } },
        { t: "Detect the operating system of 192.168.56.20.", hint: "nmap -O 192.168.56.20", check: function (st, c) { return nm(c, st, function (l) { return l.f.O && !l.f.sn && l.ip === "192.168.56.20"; }); } }
      ] },
    { id: "soc-triage", group: "soc", kind: "cases", title: "SOC Alert Triage: Your First Shift", color: "#ef4444", time: "15 min", level: "Intermediate", pass: 9, queue: "Alert queue",
      desc: "Six alerts are waiting. Read the evidence, decide true or false positive, and pick the right next step.",
      cases: [
        { title: "Many failed logins, then a success", sev: "High", sevColor: "#ef4444",
          meta: [["Rule", "Brute force followed by successful sign-in"], ["User", "m.kovacs (Finance)"], ["Source IP", "185.220.101.47 (not a company address, known anonymising network)"], ["Time", "03:12 to 03:19, outside working hours"]],
          body: ["03:12:04 sign-in FAILED  user=m.kovacs  ip=185.220.101.47  reason=bad password", "03:12:09 sign-in FAILED  user=m.kovacs  ip=185.220.101.47  reason=bad password", "... 41 more failed sign-ins in 7 minutes ...", "03:19:31 sign-in SUCCESS user=m.kovacs  ip=185.220.101.47  mfa=not required (legacy protocol)", "03:21:02 mailbox rule created: forward all mail to external address"],
          steps: [
            { q: "What is your verdict?", o: ["False positive", "True positive"], a: 1, e: "Dozens of failures, then a success from an anonymising network at night, then a mail forwarding rule. This is an account takeover." },
            { q: "What is the best next step?", o: ["Send the user an email to ask if it was them and wait for a reply", "Disable the account or reset the password, revoke its sessions and escalate as an incident", "Close the alert because the password was correct in the end"], a: 1, e: "Contain first: stop the attacker's access and sessions, then escalate. An email to a taken-over mailbox goes to the attacker too." }
          ] },
        { title: "Internal port scan detected", sev: "Medium", sevColor: "#f59e0b",
          meta: [["Rule", "Host scanned more than 500 ports on many servers"], ["Source", "10.0.5.20 (asset name: vuln-scanner-01, owner: Security team)"], ["Time", "Sunday 01:00, the weekly scan window in the change calendar"]],
          body: ["01:00:03 10.0.5.20 -> 10.0.10.0/24  SYN scan  ports 1-1024", "01:14:40 10.0.5.20 -> 10.0.11.0/24  SYN scan  ports 1-1024", "Asset inventory: 10.0.5.20 = approved vulnerability scanner", "Change calendar: weekly vulnerability scan, Sunday 01:00-04:00"],
          steps: [
            { q: "What is your verdict?", o: ["True positive", "False positive"], a: 1, e: "The source is the approved vulnerability scanner, running in its planned window. The activity is expected." },
            { q: "What is the best next step?", o: ["Close it as expected activity, write why, and suggest a rule exception for the scanner", "Isolate the scanner from the network", "Reset the passwords of all servers that were scanned"], a: 0, e: "Document the reason and tune the rule so the analyst team does not lose time on it every week." }
          ] },
        { title: "Word started PowerShell with a hidden command", sev: "Critical", sevColor: "#dc2626",
          meta: [["Rule", "Office application spawned a script interpreter"], ["Host", "HR-LT-014"], ["User", "a.nagy (HR)"], ["Parent process", "WINWORD.EXE opened Invoice_2231.docm from an email"]],
          body: ["09:41:12 process start  WINWORD.EXE  file=Invoice_2231.docm", "09:41:20 process start  powershell.exe -NoProfile -WindowStyle Hidden -EncodedCommand SQBFAFgA...", "09:41:23 network  powershell.exe -> 91.214.124.9:443  (domain registered 2 days ago)", "09:41:30 file write  C:\\Users\\a.nagy\\AppData\\Roaming\\upd.exe"],
          steps: [
            { q: "What is your verdict?", o: ["True positive", "False positive"], a: 0, e: "A document with macros started hidden, encoded PowerShell that downloaded a file from a brand new domain. This is a malware infection." },
            { q: "What is the best next step?", o: ["Ask the user to restart the laptop", "Delete the email and close the alert", "Isolate the laptop from the network and escalate to incident response"], a: 2, e: "Isolation stops the malware from spreading or talking to the attacker, and keeps the evidence for the investigation." }
          ] },
        { title: "Impossible travel sign-in", sev: "Medium", sevColor: "#f59e0b",
          meta: [["Rule", "Sign-ins from two countries within 20 minutes"], ["User", "p.toth (Sales)"], ["Sign-in 1", "Budapest, Hungary, office network, MFA passed"], ["Sign-in 2", "Frankfurt, Germany, IP 203.0.113.50"]],
          body: ["14:02:10 sign-in SUCCESS user=p.toth ip=office network  city=Budapest  device=SALES-LT-031 (managed)", "14:19:44 sign-in SUCCESS user=p.toth ip=203.0.113.50   city=Frankfurt device=SALES-LT-031 (managed)", "Network inventory: 203.0.113.50 = company VPN exit address (Frankfurt)", "14:19:40 VPN connected  user=p.toth  device=SALES-LT-031"],
          steps: [
            { q: "What is your verdict?", o: ["True positive", "False positive"], a: 1, e: "Same managed laptop both times, and the second address is the company VPN exit. The user connected to the VPN; nobody travelled." },
            { q: "What is the best next step?", o: ["Disable the user account at once", "Close it with a note, and suggest adding the VPN address to the trusted locations", "Wipe the laptop"], a: 1, e: "A clear note helps the next analyst, and trusting the VPN address stops this false alert from coming back." }
          ] },
        { title: "Users report a suspicious email", sev: "High", sevColor: "#ef4444",
          meta: [["Rule", "User-reported phishing"], ["Sender", "it-support@c0mpany-helpdesk.com (look-alike domain)"], ["Subject", "Your password expires today, confirm now"], ["Delivered to", "38 mailboxes"]],
          body: ["Link in the email: https://c0mpany-helpdesk.com/login  (fake sign-in page)", "Proxy log: 3 users opened the link", "Proxy log: 1 user (d.szabo) sent a form (POST) to the fake page", "Email was reported by 5 users"],
          steps: [
            { q: "What is your verdict?", o: ["True positive", "False positive"], a: 0, e: "A look-alike domain, a fake sign-in page and urgent wording. This is a real phishing campaign, and one user probably typed a password." },
            { q: "What is the best next step?", o: ["Thank the reporters and close the alert", "Wait to see if the accounts show strange activity", "Block the domain, remove the email from all mailboxes, and reset the password of the user who sent the form"], a: 2, e: "Stop more clicks, take the email away from the other 33 mailboxes, and treat the password that was typed as stolen." }
          ] },
        { title: "Large upload to the internet at night", sev: "Medium", sevColor: "#f59e0b",
          meta: [["Rule", "Unusual volume of outbound data"], ["Source", "BACKUP-SRV-01"], ["Account", "svc-backup (service account)"], ["Destination", "backup.vendor-cloud.example (the company's contracted backup provider)"]],
          body: ["02:00:00 job start  nightly-offsite-backup  account=svc-backup", "02:00:05 BACKUP-SRV-01 -> backup.vendor-cloud.example:443  TLS", "03:47:12 job end  transferred=212 GB  status=success", "Last 30 nights: same job, same destination, 190 to 220 GB each night"],
          steps: [
            { q: "What is your verdict?", o: ["True positive", "False positive"], a: 1, e: "It is the nightly backup job, to the contracted provider, with the usual size. This is normal business activity." },
            { q: "What is the best next step?", o: ["Close it with a note, and suggest tuning the rule for this job and destination", "Block the backup provider on the firewall", "Disable the svc-backup account"], a: 0, e: "Blocking or disabling would break the company's backups. Document it and tune the rule." }
          ] }
      ] },
    { id: "helpdesk-queue", group: "desk", kind: "cases", title: "Help Desk: Clear the Ticket Queue", color: "#a78bfa", time: "15 min", level: "Beginner", pass: 9, queue: "Ticket queue",
      desc: "Six everyday tickets. Choose what to check first and how to fix each one the right way.",
      cases: [
        { title: "I cannot log in to my computer", sev: "Normal", sevColor: "#38bdf8",
          meta: [["From", "Anna, Accounting"], ["Message", "My password is not accepted since this morning. I am sure it is right."], ["Details", "She came back from holiday today. The screen says the account is locked."]],
          steps: [
            { q: "What do you do first?", o: ["Reinstall Windows on her computer", "Confirm who she is, then check her account status in Active Directory", "Tell her your own password so she can work"], a: 1, e: "Always verify identity before you touch an account, then look at the facts: locked, expired or disabled." },
            { q: "The account is locked after too many wrong tries. How do you solve it?", o: ["Unlock the account, and if she forgot the password, reset it with 'must change at next sign-in'", "Create a second account for her", "Turn off the lockout policy for the whole company"], a: 0, e: "Unlock or reset in the normal way. Never share passwords and never weaken a security policy for one ticket." }
          ] },
        { title: "No internet on my laptop", sev: "High", sevColor: "#f59e0b",
          meta: [["From", "Bence, Sales"], ["Message", "Nothing opens, no websites, no email. My colleagues next to me are fine."], ["Details", "ipconfig shows the address 169.254.18.7"]],
          steps: [
            { q: "What does the address 169.254.x.x tell you?", o: ["The laptop has a virus", "The internet provider is down for everybody", "The laptop did not get an address from the DHCP server"], a: 2, e: "169.254.x.x is an automatic (APIPA) address. Windows uses it when no DHCP server answered." },
            { q: "What do you try first?", o: ["Check the cable or Wi-Fi connection, then run ipconfig /release and ipconfig /renew", "Replace the laptop", "Restart the company's main router"], a: 0, e: "Only one laptop has the problem, so start there: the connection, then ask DHCP for a new address." }
          ] },
        { title: "The printer does not print", sev: "Normal", sevColor: "#38bdf8",
          meta: [["From", "Csilla, Reception"], ["Message", "I sent a document three times and nothing comes out."], ["Details", "The printer is on and shows Ready. Other people cannot print to it either."]],
          steps: [
            { q: "What do you check first?", o: ["The print queue on the print server", "The colour of the paper", "Csilla's screen brightness"], a: 0, e: "The printer is ready but nobody can print, so look at the queue. One stuck job at the top blocks all the others." },
            { q: "One job is stuck with an error at the top of the queue. What now?", o: ["Buy a new printer", "Delete the stuck job, and restart the Print Spooler service if the queue stays blocked", "Ask everyone to send their documents again and again"], a: 1, e: "Clearing the stuck job, and restarting the spooler when needed, lets the other jobs print." }
          ] },
        { title: "My computer is very slow", sev: "Low", sevColor: "#22c55e",
          meta: [["From", "Dani, Marketing"], ["Message", "Everything takes forever since yesterday."], ["Details", "The PC has been on for 23 days. Disk C: has 1% free space."]],
          steps: [
            { q: "Where do you look first?", o: ["Order more memory at once", "Task Manager: CPU, memory and disk use, and what is using them", "The Recycle Bin of a different computer"], a: 1, e: "Measure before you change anything. Task Manager shows which resource is full and which program uses it." },
            { q: "The disk is almost full and the PC has not restarted for weeks. What is the right fix?", o: ["Delete the Windows folder to free space", "Tell Dani to work slower", "Free disk space with Disk Cleanup, move or remove big files with Dani's agreement, then restart"], a: 2, e: "A full disk and a long uptime both slow Windows down. Clean up safely, with the user's agreement, and restart." }
          ] },
        { title: "Email asks me to confirm my password", sev: "High", sevColor: "#f59e0b",
          meta: [["From", "Eszter, HR"], ["Message", "I got an email from 'IT Support' with a link to confirm my password today or my account closes. Is it real?"], ["Details", "The sender address ends in @it-supp0rt-mail.com. She has not clicked yet."]],
          steps: [
            { q: "What do you tell her?", o: ["Click the link and see what happens", "Do not click or reply. It is a phishing email, and IT never asks for a password by email", "Forward it to all colleagues as a warning"], a: 1, e: "A strange sender address, urgency and a password request are classic phishing signs. Forwarding it spreads the danger." },
            { q: "What do you do with the email?", o: ["Report it to the security team with the original email, following the phishing process", "Delete the ticket, nothing happened", "Reply to the sender and ask them to stop"], a: 0, e: "Other people probably got the same email. The security team can block the sender and remove it for everyone." }
          ] },
        { title: "Access denied on a shared folder", sev: "Normal", sevColor: "#38bdf8",
          meta: [["From", "Feri, new in Finance"], ["Message", "I need the Finance-Reports folder for my work but I get 'Access denied'."], ["Details", "Access to the folder is given through the group FIN-Reports-Read. The folder owner is the Finance manager."]],
          steps: [
            { q: "What do you do first?", o: ["Give Feri full control on the whole file server", "Share your own access with him", "Check which group gives access, and whether Feri is a member"], a: 2, e: "Find the real cause first. Here, access comes from a group and he is not in it yet." },
            { q: "He is not in the group. How do you solve it correctly?", o: ["Get approval from the folder owner, then add him to FIN-Reports-Read and ask him to sign in again", "Add him to Domain Admins so he never has this problem again", "Copy all the files to his desktop"], a: 0, e: "Access needs the owner's approval and should be the minimum needed (least privilege). New group membership works after a new sign-in." }
          ] }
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
  ({ term: runTerminal, cases: runCases, dnd: runDnd })[lab.kind](lab, $("lx-lab"));
})();
