/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Programming, scripting and query languages.
   Each language has 3 levels (Beginner, Intermediate, Advanced) shown as a gauge.
   Lesson keys: "lang.<id>.<level 1-3>.<n>"  (shown as 1.1, 2.3 ...). */
const LANG_LEVELS = [
  { name: "Beginner", color: "#f2d43d" },
  { name: "Intermediate", color: "#f7863a" },
  { name: "Advanced", color: "#e8253f" }
];
const LANG_GROUPS = [
  { id: "scripting", name: "Scripting & Automation", emoji: "⚙️" },
  { id: "query", name: "Query & Search", emoji: "🔎" },
  { id: "web", name: "Web Development", emoji: "🌐" },
  { id: "prog", name: "Programming Languages", emoji: "💻" },
  { id: "data", name: "Data & Config Formats", emoji: "🗂️" },
  { id: "iac", name: "Infrastructure as Code", emoji: "☁️" }
];
const LANGS = [
  { id: "powershell", name: "PowerShell", abbr: "PS>", color: "#2671be", group: "scripting", desc: "Microsoft's command shell and scripting language. The main tool to automate Windows, Active Directory and Microsoft 365.",
    levels: [[["lang.powershell.1.1", "What Is PowerShell? Open It and Type Your First Commands"], ["im2.11", "PowerShell Cmdlets Basics: Verb-Noun, Parameters and Moving Around"], ["lang.powershell.1.3", "Get-Help and Get-Command: Find Any PowerShell Command"], ["lang.powershell.1.4", "The PowerShell Pipeline and Objects Explained"], ["lang.powershell.1.7", "Filter, Sort and Format Data in PowerShell"], ["lang.powershell.1.5", "PowerShell Variables and Operators for Beginners"], ["im2.12", "Your First PowerShell Script: Scripting and Automation"]],
             [["lang.powershell.2.6", "PowerShell Strings, Arrays and Hash Tables"], ["lang.powershell.2.1", "PowerShell If, Switch and Loops (foreach, for, while)"], ["lang.powershell.2.2", "PowerShell Functions and Parameters"], ["lang.powershell.2.3", "Working with Files and the Registry in PowerShell"], ["lang.powershell.2.4", "Manage Windows Services and Processes with PowerShell"], ["lang.powershell.2.5", "PowerShell Error Handling: Try, Catch and Finally"], ["lang.powershell.2.7", "Debugging and Logging in PowerShell"]],
             [["lang.powershell.3.1", "Advanced PowerShell Functions and Modules"], ["lang.powershell.3.2", "PowerShell Remoting: Enter-PSSession and Invoke-Command"], ["lang.powershell.3.3", "Active Directory Automation with PowerShell"], ["lang.powershell.3.4", "PowerShell Scheduled Tasks: Automate Scripts"], ["lang.powershell.3.5", "PowerShell Script Security and Execution Policy"]]] },
  { id: "bash", name: "Bash", abbr: "$_", color: "#3a8a2f", group: "scripting", desc: "The command shell of Linux and macOS. Used every day to manage servers and automate tasks.",
    levels: [["What Is the Shell and Bash? Your First Linux Terminal Commands", "Navigating Files and Folders: pwd, ls, cd and Paths", "Viewing and Editing Files: cat, less, nano", "Pipes and Redirection: stdout, stderr and |", "Permissions and sudo: chmod, chown, rwx", "Your First Bash Shell Script: Write, Save and Run It", "Bash Automation for Beginners: Practical Scripts"],
             ["Variables and Arguments ($name, $1, read)", "Conditions and Loops: if, for and while", "Functions in Bash: Reusable Scripts", "Finding and Filtering: find, grep, cut, sort, uniq", "Scheduling Tasks with cron: crontab Explained"],
             ["Robust Scripts: set -euo pipefail, Exit Codes and trap", "Process Management: ps, top, kill and Background Jobs", "Text Processing for Logs: grep, sed and awk", "SSH Automation: Keys, Remote Commands and scp", "Automating Server Tasks: Health Checks and Backups", "Working with APIs Using curl and jq", "Bash Script Security Best Practices: 10 Rules"]] },
  { id: "cmd", name: "CMD / Batch", abbr: "C:\\>", color: "#4b5563", group: "scripting", desc: "The classic Windows Command Prompt and batch files. Still useful for quick support tasks.",
    levels: [["What Is the Command Prompt? CMD for Absolute Beginners", "CMD Navigation: cd and dir", "Manage Files and Folders: md, copy, move, ren, del", "Environment Variables and PATH", "Network Commands: ipconfig, ping, tracert and nslookup", "System Information: hostname, systeminfo, tasklist", "Your First Batch File: Write and Run a .bat Script"],
             ["Batch File Basics: echo, rem, pause, call and start", "Variables and Parameters: set, set /p, set /a, %1", "IF, FOR and GOTO: Decisions, Loops and Menus", "Text Files: type, find, findstr, sort and for /f", "Error Levels and Exit Codes: errorlevel, && and ||", "Admin Commands: net user, net use, sc, tasklist, taskkill"],
             ["Automate IT Support Tasks with Batch Scripts", "Logging: Redirect Output, Errors and Dated Log Files", "Schedule Scripts with Task Scheduler and schtasks", "Batch vs PowerShell: When Should You Switch?", "Troubleshooting Batch Scripts: 7 Common Mistakes and Fixes"]] },
  { id: "python", name: "Python", abbr: "Py", color: "#3776ab", group: "scripting", desc: "An easy, powerful language used for automation, networking, security, data and AI.",
    levels: [[["lang.python.1.1", "What Is Programming? Beginner Introduction"], ["lang.python.1.2", "Install Python and VS Code and Write Your First Script"], ["lang.python.1.3", "Variables, Data Types and Operators"], ["lang.python.1.4", "Strings and f-strings: Slicing, Methods and Formatting"], ["lang.python.1.5", "If, Elif, Else, While and For Loops"], ["lang.python.1.6", "Functions and Modules"], ["lang.python.1.7", "Lists, Dictionaries, Tuples and Sets"], ["lang.python.1.8", "Error Handling: Try, Except, Else and Finally"], ["lang.python.1.9", "Working with Files: Read, Write and Append"], ["lang.python.1.10", "Python Automation for IT: Practical Scripts"]],
             [["lang.python.2.1", "range, enumerate and zip: Smarter For Loops"], ["lang.python.2.2", "List and Dictionary Comprehensions"], ["lang.python.2.3", "Sorting, lambda, *args and **kwargs"], ["lang.python.2.4", "Virtual Environments (venv) and requirements.txt"], ["lang.python.2.5", "Classes and Objects: OOP for Beginners"], ["lang.python.2.6", "Inheritance, super() and Method Overriding"], ["lang.python.2.7", "CSV Files: Read and Write Spreadsheets"], ["lang.python.2.8", "Dates and Times with datetime and timedelta"]],
             [["lang.python.3.1", "Regular Expressions (re) for Log Files"], ["lang.python.3.2", "requests: Call Web APIs and Read JSON"], ["lang.python.3.3", "argparse: Build Real Command-Line Tools"], ["lang.python.3.4", "logging: Stop Using print for Your Scripts"], ["lang.python.3.5", "subprocess: Run System Commands from Python"], ["lang.python.3.6", "Testing with pytest for Beginners"], ["lang.python.3.7", "Python and SQLite Databases with sqlite3"], ["lang.python.3.8", "Final Project: Build an IT Health-Check Report Tool"]]] },
  { id: "sql", name: "SQL", abbr: "SQL", color: "#d97706", group: "query", desc: "The language of databases. Read, filter and change data in almost every company system.",
    levels: [[["lang.sql.1.1", "What Is SQL and a Database?"], ["lang.sql.1.2", "SELECT and FROM: Your First Query"], ["lang.sql.1.3", "WHERE: Filtering Rows"], ["lang.sql.1.4", "ORDER BY, LIMIT, OFFSET and DISTINCT"], ["lang.sql.1.5", "Data Types and NULL Values"], ["lang.sql.1.6", "INSERT, UPDATE and DELETE"]],
             [["lang.sql.2.1", "CREATE TABLE: Primary Keys, Foreign Keys and Constraints"], ["lang.sql.2.2", "Database Normalization"], ["lang.sql.2.3", "JOINs Explained"], ["lang.sql.2.4", "GROUP BY, HAVING and Aggregate Functions"], ["lang.sql.2.5", "CASE Expressions"], ["lang.sql.2.6", "Subqueries: IN, NOT IN, EXISTS"], ["lang.sql.2.7", "Indexes: Make Queries Faster"]],
             [["lang.sql.3.1", "CTEs: WITH and Recursive Queries"], ["lang.sql.3.2", "Window Functions"], ["lang.sql.3.3", "Views: Save Your Queries"], ["lang.sql.3.4", "Stored Procedures"], ["lang.sql.3.5", "Transactions and Locking"], ["lang.sql.3.6", "Database Security: Users, GRANT, REVOKE and Roles"], ["lang.sql.3.7", "Query Tuning and Execution Plans"], ["lang.sql.3.8", "Final Project: Build and Query a Bookshop Database"]]] },
  { id: "kql", name: "KQL", abbr: "KQL", color: "#0078d4", group: "query", desc: "Kusto Query Language: used in Microsoft Sentinel, Defender and Azure to search logs and hunt threats.",
    levels: [["What Is KQL and Where It Is Used?", "Your First Query: Tables and take", "Filtering with where", "Choosing Columns with project", "Sorting and Time Filters"],
             ["summarize and count", "Charts with render", "Joining Tables", "Parsing Text with parse and extract", "Working with Dynamic and JSON Fields"],
             ["Writing Detection Rules in Microsoft Sentinel", "Threat Hunting Queries", "Functions and let Statements", "Query Performance Best Practices", "Building Workbooks and Dashboards"]] },
  { id: "spl", name: "Splunk SPL", abbr: "SPL", color: "#5d9d32", group: "query", desc: "Splunk's Search Processing Language, used by many SOC teams to search and alert on logs.",
    levels: [["What Is Splunk SPL?", "Searching Events and Time Ranges", "Fields and Filtering", "table, sort and dedup", "Basic stats"],
             ["stats, chart and timechart", "eval and Calculated Fields", "rex and Field Extraction", "Lookups", "Subsearches and Joins"],
             ["Detection Searches and Alerts", "Threat Hunting with SPL", "Data Models and tstats", "Dashboards and Reports", "Search Performance Best Practices"]] },
  { id: "html", name: "HTML", abbr: "</>", color: "#e34f26", group: "web", desc: "The structure of every web page: headings, text, links, images and forms.",
    levels: [["What Is HTML?", "Page Structure: head and body", "Headings, Text and Links", "Images and Lists", "Your First Web Page"],
             ["Forms and Inputs", "Tables", "Semantic HTML", "Audio, Video and Embeds", "Accessibility Basics"],
             ["SEO and Meta Tags", "HTML APIs (Canvas, Storage)", "Performance and Loading", "Web Components", "Security: Forms and XSS Basics"]] },
  { id: "css", name: "CSS", abbr: "{ }", color: "#1572b6", group: "web", desc: "The look of web pages: colours, fonts, layout and responsive design for phones.",
    levels: [["What Is CSS?", "Selectors and Properties", "Colors, Fonts and Text", "The Box Model", "Your First Styled Page"],
             ["Flexbox", "CSS Grid", "Responsive Design and Media Queries", "Positioning and Layers", "Transitions and Animations"],
             ["CSS Variables and Theming", "Modern Layout Patterns", "Design Systems and Utility CSS", "CSS Performance", "Dark Mode and Accessibility"]] },
  { id: "javascript", name: "JavaScript", abbr: "JS", color: "#c9a800", group: "web", desc: "The language of the browser. Makes web pages interactive and also runs on servers with Node.js.",
    levels: [["What Is JavaScript? JavaScript for Absolute Beginners", "JavaScript Setup: VS Code, Chrome and the Console", "Your First JavaScript Program: script.js, console.log and alert", "JavaScript Variables: let, const and var Explained", "JavaScript Data Types: Strings, Numbers, Booleans, null and undefined", "JavaScript Operators and Math for Beginners", "JavaScript Strings and Template Literals", "JavaScript if, else and Comparisons"],
             ["JavaScript Loops: for and while", "JavaScript Functions for Beginners", "JavaScript Arrays for Beginners", "JavaScript Objects for Beginners", "JavaScript DOM Tutorial: Find and Change Page Elements", "JavaScript Events: Clicks, Inputs and Forms", "JavaScript Array Methods: forEach, map, filter, find, reduce", "JavaScript Errors and Debugging with Chrome DevTools"],
             ["JavaScript Scope and Closures Explained", "Modern JavaScript: Arrow Functions, Destructuring, Spread and Modules", "JavaScript Classes and this Explained", "Async JavaScript: setTimeout, Callbacks and Promises", "JavaScript async await and fetch: Load Data from an API", "JavaScript JSON and Local Storage Tutorial", "Node.js and npm Basics for Beginners", "JavaScript Project for Beginners: Build a To-Do App"]] },
  { id: "typescript", name: "TypeScript", abbr: "TS", color: "#3178c6", group: "web", desc: "JavaScript with types. Catches mistakes early and is used in most big web projects.",
    levels: [["What Is TypeScript?", "Basic Types", "Functions and Type Annotations", "Interfaces and Type Aliases", "Compiling TypeScript"],
             ["Union and Literal Types", "Classes and Access Modifiers", "Generics", "Modules and tsconfig", "TypeScript with the DOM"],
             ["Advanced Types and Utility Types", "Type Narrowing and Guards", "TypeScript in React and Node", "Strict Mode and Best Practices", "Migrating JavaScript to TypeScript"]] },
  { id: "php", name: "PHP", abbr: "PHP", color: "#777bb4", group: "web", desc: "A server-side web language that powers WordPress and many websites.",
    levels: [["What Is PHP? PHP for Beginners Explained Simply", "How to Install XAMPP and VS Code for PHP (Windows, Step by Step)", "Your First PHP Page: echo, PHP Tags and Errors", "PHP Variables and Data Types for Beginners", "PHP Strings and Numbers: Joining Text and Doing Maths", "PHP if, else and Comparisons Explained", "PHP Arrays for Beginners: Lists and Associative Arrays", "PHP Loops: for, while and foreach"],
             ["PHP Functions: Parameters, Return Values and Scope", "PHP Built-in Functions and How to Use the PHP Manual", "PHP include and require: Reuse Headers and Footers", "PHP Forms with GET and POST for Beginners", "Validating and Cleaning Form Input in PHP", "PHP Sessions and Cookies Explained", "PHP Files and Uploads: Read, Write and Upload Safely", "PHP Errors and Debugging for Beginners"],
             ["Connect PHP to MySQL with PDO (phpMyAdmin Tutorial)", "PHP CRUD with Prepared Statements (PDO)", "PHP Security Basics: SQL Injection, XSS, Passwords and CSRF", "Build a Login System in PHP and MySQL (Step by Step)", "Object-Oriented PHP for Beginners: Classes and Objects", "JSON and APIs in PHP: Build Your Own Small API", "Composer and Namespaces in PHP for Beginners", "PHP Final Project: Build a Notes App with Login"]] },
  { id: "c", name: "C", abbr: "C", color: "#5c6bc0", group: "prog", desc: "The low-level language behind operating systems and drivers. Great to understand how computers really work.",
    levels: [["What Is C?", "Your First C Program", "Variables and Data Types", "Conditions and Loops", "Functions"],
             ["Arrays and Strings", "Pointers Explained", "Structs", "Memory: malloc and free", "File I/O"],
             ["How C Talks to the Operating System", "Debugging with gdb", "Memory Bugs and Buffer Overflows", "Makefiles and Building", "Writing Safe C Code"]] },
  { id: "cpp", name: "C++", abbr: "C++", color: "#00599c", group: "prog", desc: "A fast, powerful language for games, browsers, security tools and high-performance software.",
    levels: [["What Is C++?", "Your First C++ Program", "Variables, Input and Output", "Conditions and Loops", "Functions"],
             ["Classes and Objects", "Constructors and Destructors", "References and Pointers", "The Standard Library (STL)", "Inheritance and Polymorphism"],
             ["Templates", "Smart Pointers and Memory", "Move Semantics", "Multithreading", "Modern C++ Best Practices"]] },
  { id: "csharp", name: "C#", abbr: "C#", color: "#7b2fa0", group: "prog", desc: "Microsoft's main language for .NET: Windows apps, web services and tools.",
    levels: [["What Is C# and .NET?", "Your First C# Program", "Variables and Types", "Conditions and Loops", "Methods"],
             ["Classes and Objects", "Collections and LINQ", "Exceptions", "Files and JSON", "Async and Await"],
             ["Building a Desktop or Web App", "Dependency Injection", "Entity Framework and Databases", "Testing in .NET", "Automating Windows with C#"]] },
  { id: "java", name: "Java", abbr: "Jv", color: "#e76f00", group: "prog", desc: "A popular language for enterprise software, Android apps and back-end systems.",
    levels: [["What Is Java?", "Your First Java Program", "Variables and Types", "Conditions and Loops", "Methods"],
             ["Classes and Objects", "Inheritance and Interfaces", "Collections", "Exceptions", "Files and Streams"],
             ["Multithreading", "Build Tools: Maven and Gradle", "Spring Boot Basics", "Testing with JUnit", "JVM Performance Basics"]] },
  { id: "go", name: "Go", abbr: "Go", color: "#00a7cf", group: "prog", desc: "A simple, fast language from Google, widely used for cloud and DevOps tools.",
    levels: [["What Is Go?", "Your First Go Program", "Variables and Types", "Conditions and Loops", "Functions"],
             ["Slices and Maps", "Structs and Methods", "Interfaces", "Error Handling", "Packages and Modules"],
             ["Goroutines and Channels", "Building CLI Tools", "Building a Web Server", "Testing in Go", "Go for Cloud and DevOps Tools"]] },
  { id: "rust", name: "Rust", abbr: "Rs", color: "#b7410e", group: "prog", desc: "A modern, memory-safe systems language, growing fast in security and infrastructure.",
    levels: [["What Is Rust?", "Your First Rust Program", "Variables and Mutability", "Conditions and Loops", "Functions"],
             ["Ownership and Borrowing", "Structs and Enums", "Pattern Matching", "Error Handling with Result", "Collections"],
             ["Traits and Generics", "Lifetimes", "Concurrency in Rust", "Cargo and Crates", "Rust for Security Tools"]] },
  { id: "ruby", name: "Ruby", abbr: "Rb", color: "#cc342d", group: "scripting", desc: "A friendly scripting language used for automation, web apps and security tools like Metasploit.",
    levels: [["What Is Ruby?", "Your First Ruby Script", "Variables and Data Types", "Conditions and Loops", "Methods"],
             ["Arrays and Hashes", "Blocks and Iterators", "Classes and Objects", "Gems and Bundler", "Files and Error Handling"],
             ["Ruby for Automation", "Ruby in Metasploit Modules", "Building CLI Tools", "Ruby on Rails Basics", "Testing with RSpec"]] },
  { id: "regex", name: "Regex", abbr: ".*", color: "#be185d", group: "query", desc: "Regular expressions: patterns to search, filter and extract text. Essential for logs and security investigations.",
    levels: [["What Is Regex?", "Literal Characters and Wildcards", "Character Classes and Ranges", "Quantifiers: *, + and ?", "Anchors: ^ and $"],
             ["Groups and Capturing", "Alternation and Escaping", "Regex in grep, PowerShell and Python", "Extracting IPs, Emails and URLs", "Regex in KQL and Splunk"],
             ["Lookahead and Lookbehind", "Named Groups", "Regex for Log Analysis and Detection", "Performance and Catastrophic Backtracking", "Testing and Debugging Regex"]] },
  { id: "json", name: "JSON", abbr: "JSON", color: "#0f766e", group: "data", desc: "The most common data format for APIs, logs, configuration and automation.",
    levels: [["What Is JSON?", "Objects, Arrays and Values", "JSON Syntax Rules and Common Errors", "Reading JSON from APIs and Logs", "JSON vs YAML vs XML"],
             ["Validating JSON with JSON Schema", "Querying JSON with jq", "JSON in PowerShell and Python", "Nested Data and Flattening", "JSON Logs in SIEM Tools"],
             ["Designing JSON APIs", "JSON Web Tokens (JWT)", "Large JSON Files and Streaming", "Security: JSON Injection and Parsing Risks", "Automating Configs with JSON"]] },
  { id: "xml", name: "XML", abbr: "XML", color: "#a16207", group: "data", desc: "A structured data format used in Windows, enterprise applications, configuration and data exchange.",
    levels: [["What Is XML?", "Elements, Attributes and Nesting", "Well-Formed XML Rules", "XML in Windows and Enterprise Apps", "XML vs JSON"],
             ["Namespaces", "Validating with XSD and DTD", "Querying XML with XPath", "XML in PowerShell", "Windows Event Logs as XML"],
             ["Transforming XML with XSLT", "SOAP Web Services", "Group Policy and Config Files in XML", "Security: XXE and XML Attacks", "Automating XML Processing"]] },
  { id: "yaml", name: "YAML", abbr: "YML", color: "#cb171e", group: "data", desc: "A simple format for configuration files: Docker, Kubernetes, Ansible and CI/CD pipelines.",
    levels: [[["lang.yaml.1.1", "What Is YAML and Where Is It Used?"], ["lang.yaml.1.2", "Your First YAML File in VS Code"], ["lang.yaml.1.3", "YAML Syntax Rules: Indentation, Colons and Spaces"], ["lang.yaml.1.4", "YAML Data Types: Strings, Numbers, Booleans and Null"], ["lang.yaml.1.5", "Lists and Mappings: Nesting Data"], ["lang.yaml.1.6", "Comments, Quotes and Multi-line Text"], ["lang.yaml.1.7", "Finding and Fixing YAML Errors"]],
             [["lang.yaml.2.1", "YAML and JSON: Converting Between Them"], ["lang.yaml.2.2", "Reading and Writing YAML in Python"], ["lang.yaml.2.3", "Multiple Documents, Anchors and Aliases"], ["lang.yaml.2.4", "Docker Compose with YAML"], ["lang.yaml.2.5", "GitHub Actions Workflows in YAML"], ["lang.yaml.2.6", "Ansible Playbooks in YAML"]],
             [["lang.yaml.3.1", "Kubernetes Manifests in YAML"], ["lang.yaml.3.2", "yq: YAML on the Command Line"], ["lang.yaml.3.3", "YAML Traps: The Norway Problem and Other Surprises"], ["lang.yaml.3.4", "Validating YAML with yamllint and JSON Schema"], ["lang.yaml.3.5", "YAML Security and Best Practices"], ["lang.yaml.3.6", "Final Project: A Config-Driven Website Checker"]]] },
  { id: "terraform", name: "Terraform (HCL)", abbr: "TF", color: "#7b42bc", group: "iac", desc: "Infrastructure as Code: build cloud networks, servers and services from text files.",
    levels: [["What Is Infrastructure as Code?", "What Is Terraform and HCL?", "Providers and Resources", "terraform init, plan and apply", "Variables and Outputs"],
             ["State Files Explained", "Modules", "Data Sources", "Building a Network in the Cloud", "Managing Multiple Environments"],
             ["Remote State and Locking", "Terraform in CI/CD", "Policy and Security Checks", "Importing Existing Infrastructure", "Terraform Best Practices"]] }
];
/* languages suggested after each Intermediate module */
const LANG_SUGGEST = {   // each language is recommended once, under the module where it fits best
  im2: ["powershell", "cmd"], im3: ["bash"], im7: ["sql"], im8: ["html", "css", "javascript", "php", "json"],
  im9: ["python", "spl", "regex"], im10: ["yaml", "go"], im11: ["kql", "terraform"]
};

/* build lesson rows, labels and lesson-page levels */
(function () {
  LANGS.forEach(function (L) {
    L.lv = L.levels.map(function (titles, i) {
      var rows = titles.map(function (t, k) { var key = Array.isArray(t) ? t[0] : "lang." + L.id + "." + (i + 1) + "." + (k + 1); LBL[key] = (i + 1) + "." + (k + 1); return [key, Array.isArray(t) ? t[1] : t]; });
      if (typeof COURSE_LEVELS !== "undefined") COURSE_LEVELS.push({ id: "lang-" + L.id + "-" + (i + 1), name: L.name, title: LANG_LEVELS[i].name, color: LANG_LEVELS[i].color, lessons: rows,
        href: "language.html?l=" + L.id + "&v=" + (i + 1), group: "lang-" + L.id, crumbs: [["Languages", "languages.html"], [L.name, "language.html?l=" + L.id]] });
      return rows;
    });
  });
})();
function langById(id) { return LANGS.filter(function (l) { return l.id === id; })[0]; }
function langDone() { var d = {}; try { d = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) {} return d; }
/* how far a learner is: 0 = starting Beginner ... 3 = all three levels done */
function langLevelsDone(L) { var d = langDone(); return L.lv.map(function (rows) { return rows.length > 0 && rows.every(function (r) { return d[r[0]]; }); }); }
function langProgress(L) { var d = langDone(), p = 0; for (var i = 0; i < 3; i++) { if (L.lv[i].every(function (r) { return d[r[0]]; })) p = i + 1; else break; } return p; }
/* small square icon with the language's short name */
function langIcon(L, size) {
  var s = size || 44;
  return '<span class="lang-ico" style="--lc:' + L.color + ';width:' + s + 'px;height:' + s + 'px;font-size:' + Math.round(s * (L.abbr.length > 3 ? 0.28 : L.abbr.length > 2 ? 0.32 : 0.4)) + 'px">' + L.abbr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + '</span>';
}
/* gauge: 3 coloured segments (Beginner, Intermediate, Advanced) and a needle.
   pos: 0..3 (needle points to the middle of segment pos, or to the end when 3). */
function langGauge(pos, opts) {
  opts = opts || {};
  var W = 200, cx = 100, cy = 100, R = 92, r = 56, gap = 3, out = [];
  function pt(a, rad) { var t = a * Math.PI / 180; return [cx + rad * Math.cos(t), cy - rad * Math.sin(t)]; }
  LANG_LEVELS.forEach(function (lv, i) {
    var a0 = 180 - i * 60 - (i ? gap / 2 : 0), a1 = 180 - (i + 1) * 60 + (i < 2 ? gap / 2 : 0);
    var p0 = pt(a0, R), p1 = pt(a1, R), p2 = pt(a1, r), p3 = pt(a0, r);
    var d = "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + R + " " + R + " 0 0 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1) + " A" + r + " " + r + " 0 0 0 " + p3[0].toFixed(1) + " " + p3[1].toFixed(1) + " Z";
    var on = opts.sel === i, dim = opts.sel != null && opts.sel !== i;
    out.push('<path class="g-seg' + (on ? " on" : "") + '" data-i="' + i + '" d="' + d + '" fill="' + lv.color + '"' + (dim ? ' opacity="0.62"' : "") + '><title>' + lv.name + '</title></path>');
    if (opts.done) { var mc = pt(180 - i * 60 - 30, (R + r) / 2); out.push('<text x="' + mc[0].toFixed(1) + '" y="' + (mc[1] + 4).toFixed(1) + '" text-anchor="middle" class="g-num">' + (opts.done[i] ? "✓" : "L" + (i + 1)) + '</text>'); }   // ✓ on every completed level, like the tool gauges
    if (opts.labels) { var m = pt(180 - i * 60 - 30, R + 16); out.push('<text x="' + m[0].toFixed(1) + '" y="' + (m[1] + 4).toFixed(1) + '" text-anchor="middle" class="g-lbl">' + lv.name.toUpperCase() + '</text>'); }
  });
  var ang = pos >= 3 ? 8 : 180 - pos * 60 - 30, tip = pt(ang, R - 12), b1 = pt(ang + 90, 6), b2 = pt(ang - 90, 6);
  out.push('<polygon class="g-needle" points="' + tip[0].toFixed(1) + "," + tip[1].toFixed(1) + " " + b1[0].toFixed(1) + "," + b1[1].toFixed(1) + " " + b2[0].toFixed(1) + "," + b2[1].toFixed(1) + '"/>');
  out.push('<circle class="g-hub" cx="' + cx + '" cy="' + cy + '" r="10"/>');
  var vb = opts.labels ? "-44 -18 288 130" : "0 0 200 112";
  return '<svg class="lang-gauge' + (opts.cls ? " " + opts.cls : "") + '" viewBox="' + vb + '" role="img" aria-label="Level gauge">' + out.join("") + '</svg>';
}
/* languages suggested on each Advanced specialization page */
const SPEC_LANGS = {
  "Cybersecurity": ["kql", "spl", "python", "powershell", "regex", "xml"],
  "Network Engineering": ["python", "bash", "yaml"],
  "Systems Engineering": ["powershell", "bash", "xml"],
  "Cloud Computing": ["terraform", "yaml", "json", "python"],
  "DevOps and Automation": ["yaml", "bash", "python", "go", "terraform"],
  "Software Development": ["javascript", "typescript", "python", "csharp", "java"],
  "Data and Artificial Intelligence": ["sql", "python", "json"],
  "IT Support Engineering": ["powershell", "cmd"],
  "Enterprise Systems": ["sql", "xml", "json", "javascript"]
};
/* strip of suggested languages (icons only) for a level/module (or a list of language ids) */
function langSuggestBox(levelId) {
  var ids = Array.isArray(levelId) ? levelId : LANG_SUGGEST[levelId]; if (!ids) return null;
  var box = document.createElement("div"); box.className = "lang-sugg";
  box.innerHTML = '<span class="lang-sugg-t">Languages to learn</span><div class="lang-sugg-icons"></div>';
  ids.forEach(function (id) {
    var L = langById(id); if (!L) return;
    var a = document.createElement("a"); a.href = "language.html?l=" + L.id; a.title = L.name; a.setAttribute("aria-label", L.name); a.className = "lang-sugg-a";
    a.innerHTML = langIcon(L, 40) + '<span class="lang-sugg-n"></span>'; a.querySelector(".lang-sugg-n").textContent = L.name; a.addEventListener("click", function (e) { e.stopPropagation(); });
    if (typeof langReady === "function" && !langReady(L)) markSoonOpen(a);
    box.querySelector(".lang-sugg-icons").appendChild(a);
  });
  return box;
}
