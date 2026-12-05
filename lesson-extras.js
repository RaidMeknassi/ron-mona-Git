/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Lesson summaries (Summary tab) and quizzes for lessons that already have a video.
   SUMMARIES[lesson] = { s: "short summary", k: ["key point", ...] }
   Written from the lesson titles: correct them freely to match each video. */
const SUMMARIES = {
 "0.2": {
  "s": "Information Technology (IT) is the use of computers, networks and software to store, process and share information. Almost every company depends on IT, from email and websites to payments and hospitals.",
  "k": [
   "IT = computers + networks + software + data",
   "IT people build, run, fix and protect these systems",
   "Every industry needs IT support"
  ]
 },
 "0.3": {
  "s": "IT has many career paths: help desk and IT support, networking, systems administration, cloud, cybersecurity, development, data and more. Most people start in support and then specialise.",
  "k": [
   "Help desk is the most common entry point",
   "Specialisations: network, systems, cloud, security, dev, data",
   "Skills and certifications open the next step"
  ]
 },
 "6": {
  "s": "An operating system (OS) is the main software that manages the hardware and lets you run apps. It handles files, memory, the processor, devices and users. Windows, macOS, Linux, Android and iOS are operating systems.",
  "k": [
   "OS sits between hardware and apps",
   "Manages files, memory, CPU, devices and users",
   "Examples: Windows, macOS, Linux, Android, iOS"
  ]
 },
 "10": {
  "s": "Windows is the most used desktop operating system in companies. In this lesson you meet its main parts: the desktop, Start menu, File Explorer, Settings, Control Panel and Task Manager, and the tools IT support uses every day.",
  "k": [
   "Most company PCs run Windows",
   "Key tools: File Explorer, Settings, Task Manager",
   "Windows Update keeps the system patched"
  ]
 },
 "11": {
  "s": "Linux is a free, open-source operating system that runs most servers, the cloud, routers and Android phones. It comes in distributions like Ubuntu, Debian and Red Hat, and is often managed from the command line.",
  "k": [
   "Open source and free",
   "Runs most servers and the cloud",
   "Distros: Ubuntu, Debian, Red Hat, Fedora",
   "Managed mostly with the terminal"
  ]
 },
 "13": {
  "s": "Phones, tablets and many devices have their own operating systems: Android and iOS on phones, macOS on Apple computers, ChromeOS on Chromebooks, and small embedded systems in routers, TVs and smart devices.",
  "k": [
   "Android (Google) and iOS (Apple) rule phones",
   "macOS on Macs, ChromeOS on Chromebooks",
   "Embedded OS inside routers, TVs and IoT"
  ]
 },
 "15": {
  "s": "A network is two or more devices connected to share data and resources. Networks can be small (LAN at home or office) or huge (WAN and the internet). They use cables or Wi-Fi to connect.",
  "k": [
   "Network = connected devices sharing data",
   "LAN: local; WAN: wide area; the internet: global",
   "Wired (Ethernet) or wireless (Wi-Fi)"
  ]
 },
 "16": {
  "s": "Networks are built from devices that each have a job: routers connect networks, switches connect devices inside a network, access points provide Wi-Fi, modems connect to the internet provider and firewalls protect traffic.",
  "k": [
   "Router: connects different networks",
   "Switch: connects devices in one network",
   "Access point: Wi-Fi",
   "Firewall: allows or blocks traffic"
  ]
 },
 "17": {
  "s": "Every device on a network has two addresses: a MAC address (a fixed hardware ID on the network card) and an IP address (a logical address that can change, used to route data). Both are needed for devices to talk.",
  "k": [
   "MAC = physical, burned into the network card",
   "IP = logical, given by the network (often by DHCP)",
   "IPv4 looks like 192.168.1.10"
  ]
 },
 "27": {
  "s": "Cybersecurity protects systems, networks and data from attacks, damage and unauthorised access. Its goal is often described with the CIA triad: Confidentiality, Integrity and Availability.",
  "k": [
   "Protect systems, networks and data",
   "CIA: Confidentiality, Integrity, Availability",
   "Everyone plays a part, not only IT"
  ]
 },
 "28": {
  "s": "Common attacks include phishing (fake messages that steal info), malware like viruses and ransomware, password attacks, social engineering and denial-of-service. Knowing the signs is the first defence.",
  "k": [
   "Phishing: fake emails or links",
   "Ransomware: locks files and asks for money",
   "Social engineering: tricking people",
   "DoS: overloading a service"
  ]
 },
 "31": {
  "s": "Strong passwords are long, unique for every account and stored in a password manager. Multi-factor authentication (MFA) adds a second proof, like an app code or key, so a stolen password alone is not enough.",
  "k": [
   "Long and unique beats short and complex",
   "Use a password manager",
   "MFA = something you know + have + are",
   "Never share codes or passwords"
  ]
 },
 "51": {
  "s": "The OSI model splits network communication into 7 layers, from Physical (cables and signals) up to Application (the apps you use). It helps you understand and troubleshoot networks one layer at a time.",
  "k": [
   "7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application",
   "Troubleshoot bottom-up",
   "IP works at layer 3, TCP/UDP at layer 4"
  ]
 },
 "52": {
  "s": "Good security habits protect you and your company: keep systems updated, use strong unique passwords with MFA, think before clicking links, lock your screen, back up data and report anything suspicious quickly.",
  "k": [
   "Update, back up, use MFA",
   "Think before you click",
   "Lock your screen",
   "Report incidents fast"
  ]
 },
 "58": {
  "s": "Computers count in binary (base 2), using only 0 and 1. Each position is worth double the one to its right: 1, 2, 4, 8, 16… To convert, add the values of the positions that have a 1.",
  "k": [
   "Binary uses only 0 and 1",
   "Place values: 128 64 32 16 8 4 2 1",
   "1010 = 8 + 2 = 10"
  ]
 },
 "54": {
  "s": "Finding your first IT job means building a simple CV focused on skills and labs, getting a starter certification, practising interviews and applying regularly to help desk and IT support roles.",
  "k": [
   "Target help desk / IT support roles",
   "Show labs, projects and certifications",
   "Practise common interview questions",
   "Apply consistently and follow up"
  ]
 },
 "55": {
  "s": "A typical day in IT support: checking the ticket queue, helping users by phone, chat or remotely, documenting work, escalating hard issues, joining a team meeting and learning something new.",
  "k": [
   "Work comes in as tickets",
   "Talk to users, fix, document",
   "Escalate what you cannot solve",
   "Keep learning on the job"
  ]
 },
 "57": {
  "s": "IT Service Management (ITSM) is how IT delivers services to users in an organised way. ITIL is the most used ITSM framework: it describes practices like incident, problem, change and service request management.",
  "k": [
   "ITSM = managing IT as a service",
   "ITIL is the best-known framework",
   "Key practices: incident, problem, change, request"
  ]
 },
 "5.5.1": {
  "s": "An IT support technician is the first contact for users with IT problems. They log tickets, troubleshoot hardware, software and accounts, help remotely or at the desk, and escalate what they cannot fix.",
  "k": [
   "First point of contact for users",
   "Tickets, troubleshooting, communication",
   "Knows when to escalate"
  ]
 },
 "5.5.2": {
  "s": "Troubleshooting follows clear steps: identify the problem, form a theory, test it, make a plan, fix it, verify the system works, and document what you did. Working step by step saves time and avoids new problems.",
  "k": [
   "Identify → theory → test → plan → fix → verify → document",
   "Change one thing at a time",
   "Always confirm with the user"
  ]
 },
 "5.5.3": {
  "s": "Remote support tools let you see and control a user's computer from anywhere: Windows Remote Desktop (RDP), Quick Assist, TeamViewer and AnyDesk. Always ask permission and end the session when finished.",
  "k": [
   "RDP, Quick Assist, TeamViewer, AnyDesk",
   "Ask permission before connecting",
   "Close the session and never leave access open"
  ]
 },
 "5.5.4": {
  "s": "Professional support is about clear, calm communication, writing good ticket notes, keeping users updated, escalating with full details and following company rules and security policies.",
  "k": [
   "Be polite, clear and patient",
   "Write notes someone else can follow",
   "Escalate with all details",
   "Follow policies and protect data"
  ]
 },
 "servicenow.0.1": {
  "s": "ServiceNow is a cloud platform companies use to manage IT services. Users raise incidents and requests, and IT teams handle them through tickets, workflows, a knowledge base and a service catalog.",
  "k": [
   "Cloud ITSM platform",
   "Incidents, requests, knowledge, catalog",
   "Used by large companies worldwide"
  ]
 },
 "servicenow.0.2": {
  "s": "An incident means something is broken and needs fixing (restore service). A service request is a normal ask, like new software or access. In ServiceNow you create, update and resolve both, with the right category, priority and notes.",
  "k": [
   "Incident = something broke",
   "Request = asking for something standard",
   "Fill category, priority and notes",
   "Resolve and close with a clear resolution"
  ]
 },
 "servicenow.0.3": {
  "s": "The knowledge base stores solutions so problems get fixed faster. A free Personal Developer Instance (PDI) from the ServiceNow Developer site lets you practise in your own ServiceNow for free.",
  "k": [
   "Search knowledge before solving from scratch",
   "Write articles for repeat issues",
   "Get a free PDI at developer.servicenow.com"
  ]
 },
 "jira.0.1": {
  "s": "Jira Service Management (JSM) is Atlassian's service desk tool. Customers raise requests through a portal or email, and agents work them in queues with SLAs, automation and a knowledge base.",
  "k": [
   "Atlassian's service desk tool",
   "Portal and email for customers",
   "Queues, SLAs, automation for agents"
  ]
 },
 "jira.0.2": {
  "s": "A service project holds request types, queues and the customer portal. Queues sort incoming requests (for example 'Unassigned' or 'Waiting for support') so agents always know what to work on next.",
  "k": [
   "Service project = your help desk space",
   "Request types shape the portal form",
   "Queues organise the work"
  ]
 },
 "jira.0.3": {
  "s": "Atlassian offers a free Jira Cloud plan. You sign up with an email, create a site name, add Jira Service Management and get a practice help desk where you can create projects, requests and queues.",
  "k": [
   "Free plan for small teams",
   "Pick a site name: yourname.atlassian.net",
   "Add JSM and create a service project"
  ]
 },
 "jira.0.4": {
  "s": "To handle a request: pick it from the queue, assign it to yourself, read the details, reply to the customer, add internal notes for your team, move the status forward and resolve it with a clear answer.",
  "k": [
   "Assign it to yourself",
   "Public reply vs internal note",
   "Move the status and resolve"
  ]
 },
 "slack.0.1": {
  "s": "Slack is a team chat app built on channels. You use public and private channels, threads to keep replies tidy, direct messages and huddles for quick calls. IT support fixes notifications, sign-in and app issues.",
  "k": [
   "Channels, threads, DMs, huddles",
   "Threads keep conversations clean",
   "Common issues: notifications, login, apps"
  ]
 },
 "zoom.0.1": {
  "s": "Zoom is used for meetings and webinars. Support helps users join meetings, fix microphone, speaker and camera problems, share their screen and solve connection or update issues.",
  "k": [
   "Join with a link or meeting ID",
   "Check mic, speaker and camera settings",
   "Screen share needs OS permission on Mac"
  ]
 },
 "rdp.0.1": {
  "s": "Remote Desktop (RDP) lets you control a Windows PC from another computer. You enable it in Settings, allow the user, connect with the PC name or IP, and secure it with strong passwords, NLA and never exposing it directly to the internet.",
  "k": [
   "Enable Remote Desktop in Settings",
   "Connect with mstsc and the PC name or IP",
   "Default port 3389 – never expose to the internet"
  ]
 },
 "teamviewer.0.1": {
  "s": "TeamViewer gives remote control using an ID and password, can transfer files and reboot, and supports unattended access for company devices. Safety matters: only connect when the user asks, and watch for scammers using it.",
  "k": [
   "Connect with ID and password",
   "Unattended access for managed devices",
   "Scammers misuse remote tools – be careful"
  ]
 },
 "anydesk.0.1": {
  "s": "AnyDesk connects using an AnyDesk address. The user accepts the session and chooses permissions (screen, keyboard, files). Unattended access needs a password. Never accept a session from someone you do not know.",
  "k": [
   "Connect with the AnyDesk address",
   "User accepts and sets permissions",
   "Unattended access uses a password"
  ]
 },
 "microsoft365.0.1": {
  "s": "Microsoft 365 is Microsoft's cloud suite: Outlook, Teams, OneDrive, SharePoint, Word, Excel and more, managed by admins in the Microsoft 365 admin center where users, licences and settings live.",
  "k": [
   "Cloud apps: Outlook, Teams, OneDrive, SharePoint, Office",
   "Admin center manages users and licences",
   "Accounts are in Microsoft Entra ID"
  ]
 },
 "microsoft365.0.2": {
  "s": "Outlook handles email and calendar. Common support issues: missing emails (filters, Focused inbox, junk), full mailboxes, calendar sharing, profile problems and sync issues. Repairing the profile or using Outlook on the web often helps.",
  "k": [
   "Check junk, Focused/Other and rules",
   "Mailbox full? Archive or clean up",
   "Test in Outlook on the web to isolate"
  ]
 },
 "microsoft365.0.3": {
  "s": "Microsoft Teams is for chat, meetings, calls and team channels. Support fixes sign-in issues, audio/camera devices, notifications, cache problems and meeting permissions.",
  "k": [
   "Chat, channels, meetings, calls",
   "Check devices in Teams settings",
   "Clearing the Teams cache fixes many issues"
  ]
 },
 "microsoft365.0.4": {
  "s": "OneDrive stores a user's files in the cloud and syncs them to the PC. Support handles sync errors, Files On-Demand, sharing links and restoring deleted files from the recycle bin.",
  "k": [
   "Sync icons show file status",
   "Files On-Demand saves disk space",
   "Restore deleted files from the recycle bin"
  ]
 },
 "microsoft365.0.5": {
  "s": "SharePoint hosts team sites and document libraries. Access comes from site permissions (Owners, Members, Visitors). Support helps with access requests, sharing and finding files.",
  "k": [
   "Team sites with document libraries",
   "Owners, Members, Visitors",
   "Grant access with the right group"
  ]
 },
 "microsoft365.0.6": {
  "s": "The top Microsoft 365 issues: sign-in and MFA problems, Outlook not syncing, Teams audio, OneDrive sync errors, licence missing, password resets, shared mailbox access and more – and the quick fixes for each.",
  "k": [
   "Check licence and sign-in first",
   "Test on the web version",
   "Clear caches and repair profiles"
  ]
 },
 "linkedin.0.1": {
  "s": "LinkedIn helps you get found by recruiters. Use a clear photo and headline, list skills, labs and certifications, turn on Open to Work and connect with people in IT.",
  "k": [
   "Strong headline with your target role",
   "List skills, labs and certifications",
   "Use Open to Work and job alerts"
  ]
 },
 "glassdoor.0.1": {
  "s": "Glassdoor lets you research companies before applying: read employee reviews, check salaries for your role and see real interview questions.",
  "k": [
   "Read reviews (look for patterns)",
   "Compare salaries for the role",
   "Prepare with real interview questions"
  ]
 },
 "indeed.0.1": {
  "s": "Indeed is a big job board. Search for roles like 'IT support' or 'help desk', filter by location and experience, upload your CV, set alerts and track your applications.",
  "k": [
   "Search with the right keywords",
   "Filter by location, level, remote",
   "Upload a CV and track applications"
  ]
 },
 "servicenow.1.1": {
  "s": "ServiceNow is a single cloud platform with many applications (ITSM, HR, CSM…). Users reach it through the browser, navigate with the application navigator and work in lists and forms.",
  "k": [
   "One platform, many applications",
   "Navigate with All menu, favourites, history",
   "Work happens in lists and forms"
  ]
 },
 "servicenow.1.2": {
  "s": "Applications group modules for one purpose. Plugins switch on extra features. Instance configuration covers system properties, branding and basic settings.",
  "k": [
   "Applications contain modules",
   "Plugins add features",
   "System properties change platform behaviour"
  ]
 },
 "servicenow.1.3": {
  "s": "Personalization is what a user changes for themselves (list columns, theme). Customization is what admins change for everyone. ServiceNow has several UIs: Core UI, Next Experience and Service Portal.",
  "k": [
   "Personalize = for me; customize = for everyone",
   "Next Experience is the modern UI",
   "Service Portal for end users"
  ]
 },
 "servicenow.1.4": {
  "s": "Lists show many records; filters narrow them with conditions; tags label records; forms show one record with fields, sections and related lists.",
  "k": [
   "Filters use field + operator + value",
   "Tags help you find records",
   "Forms show one record"
  ]
 },
 "servicenow.1.5": {
  "s": "Admins configure forms with Form Designer and Form Layout, use templates to pre-fill fields and save time, and apply views for different audiences.",
  "k": [
   "Form Designer / Form Layout",
   "Templates pre-fill fields",
   "Views show different layouts"
  ]
 },
 "servicenow.1.6": {
  "s": "Most work items extend the Task table (incident, problem, change). Visual Task Boards show tasks as cards in lanes, like Kanban.",
  "k": [
   "Task table is the parent of many work tables",
   "Assignment group vs assigned to",
   "Visual Task Boards = Kanban view"
  ]
 },
 "servicenow.1.7": {
  "s": "Reports visualise data (bar, pie, list); dashboards collect reports in one place; Platform Analytics tracks indicators over time.",
  "k": [
   "Reports answer one question",
   "Dashboards combine reports",
   "Analytics shows trends over time"
  ]
 },
 "servicenow.1.8": {
  "s": "Notifications send emails or messages when something happens. Each has When to send, Who will receive and What it will contain.",
  "k": [
   "When: the trigger",
   "Who: recipients",
   "What: the message"
  ]
 },
 "servicenow.1.9": {
  "s": "Knowledge bases hold articles that help users and agents. Articles have a lifecycle (draft, review, published, retired) and permissions control who can read them.",
  "k": [
   "Article lifecycle: draft → published → retired",
   "User criteria control access",
   "Reduces repeat tickets"
  ]
 },
 "servicenow.1.10": {
  "s": "The Service Catalog is the shop window of IT services. Catalog items use variables to ask questions and trigger fulfilment and approvals.",
  "k": [
   "Catalog items = things users can order",
   "Variables collect information",
   "Requests create fulfilment tasks"
  ]
 },
 "servicenow.1.11": {
  "s": "Workflow Studio (Flow Designer) builds automation with triggers and actions, no code needed. Virtual Agent is a chatbot that handles common requests.",
  "k": [
   "Flow = trigger + actions",
   "Subflows and actions are reusable",
   "Virtual Agent answers users in chat"
  ]
 },
 "servicenow.1.12": {
  "s": "All data lives in tables with fields. Tables can extend other tables and inherit their fields. Reference fields link records between tables.",
  "k": [
   "Records are rows, fields are columns",
   "Extended tables inherit fields",
   "Reference fields link tables"
  ]
 },
 "servicenow.1.13": {
  "s": "Users belong to groups; roles grant permissions; Access Control Lists (ACLs) decide who can read, write, create or delete records.",
  "k": [
   "Give roles to groups, not users",
   "ACLs secure data",
   "Least privilege"
  ]
 },
 "servicenow.1.14": {
  "s": "Import sets stage data and transform maps load it into tables. The CMDB stores configuration items and their relationships, organised by the CSDM model.",
  "k": [
   "Import set → transform map → target table",
   "Coalesce avoids duplicates",
   "CMDB + CSDM model services"
  ]
 },
 "servicenow.1.15": {
  "s": "Security Center helps admins check and harden the instance. In the shared responsibility model ServiceNow secures the platform and the customer secures its configuration, users and data.",
  "k": [
   "Security Center checks hardening",
   "ServiceNow secures the platform",
   "Customer secures config, users and data"
  ]
 },
 "servicenow.1.16": {
  "s": "UI Policies change form fields in the browser (mandatory, visible, read-only). Business Rules run on the server when records are queried, inserted, updated or deleted.",
  "k": [
   "UI Policy = client side, form behaviour",
   "Business Rule = server side, record logic",
   "Prefer UI Policies over client scripts when possible"
  ]
 },
 "servicenow.1.17": {
  "s": "Update sets capture configuration changes so you can move them from development to production. Scripts (JavaScript) run on the client or server for advanced logic.",
  "k": [
   "Update sets move configuration between instances",
   "Data records are not captured",
   "ServiceNow scripting uses JavaScript"
  ]
 },
 "servicenow.1.x1": {
  "s": "The CSA exam checks platform administration skills across six domains, with Database Management and Platform Security weighted highest. Know the format, timing and objectives before you book.",
  "k": [
   "Six domains with different weights",
   "Database Management and Security is the largest",
   "Practise in a PDI"
  ]
 },
 "servicenow.1.x2": {
  "s": "A domain-by-domain checklist of everything the CSA exam expects you to know, so you can see your gaps before exam day.",
  "k": [
   "Go through every domain",
   "Mark weak areas",
   "Practise each one hands-on"
  ]
 },
 "im2.1": {
  "s": "A Windows admin keeps company PCs and servers running: creating users, setting permissions, managing services, reading logs, installing updates and automating tasks with PowerShell. Daily tools include Computer Management, Event Viewer, Task Manager and Settings.",
  "k": [
   "Users, permissions, updates, logs",
   "Tools: Computer Management, Event Viewer, Task Manager",
   "Automate repetitive work with PowerShell"
  ]
 },
 "im2.2": {
  "s": "Windows uses local users and groups to control who can sign in and what they can do. Give permissions to groups (like Administrators or Users), not to single users, and keep admin rights to a minimum.",
  "k": [
   "Local Users and Groups: lusrmgr.msc",
   "Assign rights to groups, not individuals",
   "Administrators vs standard Users",
   "Least privilege"
  ]
 },
 "im2.3": {
  "s": "NTFS permissions (Read, Write, Modify, Full Control…) protect files and folders on disk. Share permissions control access over the network. When both apply, the most restrictive one wins. Permissions inherit from parent folders.",
  "k": [
   "NTFS = local file permissions",
   "Share permissions = network access",
   "Most restrictive wins when combined",
   "Inheritance from parent folders"
  ]
 },
 "im2.4": {
  "s": "Processes are running programs; services are background programs that start with Windows. Use Task Manager to see CPU and memory use and end tasks, and services.msc to start, stop or change a service's startup type.",
  "k": [
   "Task Manager (Ctrl+Shift+Esc)",
   "services.msc: start, stop, startup type",
   "Startup types: Automatic, Manual, Disabled"
  ]
 },
 "im2.13": {
  "s": "The Windows Registry is a big database of settings for Windows and apps, organised in keys and values (like folders and files). Wrong edits can break Windows, so always back up before changing it.",
  "k": [
   "Keys = folders, values = settings",
   "Main hives: HKEY_LOCAL_MACHINE, HKEY_CURRENT_USER",
   "Back up before editing"
  ]
 },
 "im2.5": {
  "s": "Admins change system settings with tools like regedit (registry), msconfig (boot and startup options) and sysdm.cpl (computer name, domain, performance and remote settings).",
  "k": [
   "regedit: edit the registry",
   "msconfig: boot and startup",
   "sysdm.cpl: system properties"
  ]
 },
 "im2.6": {
  "s": "Event Viewer records what happens in Windows. The main logs are Application, Security and System. Each event has a level (Information, Warning, Error, Critical), a source and an Event ID that you can search online.",
  "k": [
   "Open with eventvwr.msc",
   "Logs: Application, Security, System",
   "Use Event ID + source to research",
   "Filter by level and time"
  ]
 },
 "im2.7": {
  "s": "Windows Update installs security and quality patches. When updates fail: restart, run the Windows Update troubleshooter, free disk space, check the error code, and as a last step reset the update components.",
  "k": [
   "Restart and retry first",
   "Run the troubleshooter",
   "Check disk space and error code",
   "Reset update components if needed"
  ]
 },
 "im2.14": {
  "s": "CMD is the classic command prompt that works with text. PowerShell is the modern shell that works with objects, has powerful cmdlets and is built for automation. Many old CMD commands still work in PowerShell.",
  "k": [
   "CMD = text, simple commands",
   "PowerShell = objects, cmdlets, automation",
   "Prefer PowerShell for admin work"
  ]
 },
 "im2.8": {
  "s": "CMD basics: dir lists files, cd changes folder, mkdir creates a folder, copy copies files and del deletes them. Add /? after any command to see its help.",
  "k": [
   "dir, cd, mkdir, copy, del",
   "cd .. goes up one folder",
   "command /? shows help"
  ]
 },
 "im2.10": {
  "s": "PowerShell commands are cmdlets named Verb-Noun (Get-Process, Stop-Service). They return objects you can pass through the pipeline (|) to sort, filter and format. Get-Help and Get-Command help you discover more.",
  "k": [
   "Verb-Noun cmdlets",
   "Objects through the pipeline |",
   "Get-Help, Get-Command, Get-Member"
  ]
 },
 "im4.12": {
  "s": "A deeper look at the 7 OSI layers: what each layer does, which protocols and devices work there (switches at layer 2, routers at layer 3) and how data is wrapped and unwrapped (encapsulation) on its way.",
  "k": [
   "Layer 2: MAC addresses and switches",
   "Layer 3: IP and routers",
   "Layer 4: TCP/UDP and ports",
   "Encapsulation adds headers going down"
  ]
 },
 "im4.13": {
  "s": "An IPv4 address has 4 numbers (0–255) split into a network part and a host part, decided by the subnet mask. Private ranges (10.x, 172.16–31.x, 192.168.x) are used inside companies and homes.",
  "k": [
   "4 octets, each 0–255",
   "Subnet mask splits network and host",
   "Private ranges: 10/8, 172.16/12, 192.168/16"
  ]
 },
 "im4.14": {
  "s": "A MAC address is a 48-bit hardware address written in hex (like 00:1A:2B:3C:4D:5E). Switches use MAC addresses to deliver frames inside a LAN, and ARP finds the MAC address that belongs to an IP.",
  "k": [
   "48 bits, written in hexadecimal",
   "Used inside the local network",
   "ARP maps IP → MAC",
   "Switches learn MACs on their ports"
  ]
 },
 "im1.1": {
  "s": "The kernel is the core of the operating system. It controls the CPU, memory, devices and processes, and sits between hardware and programs. Programs ask the kernel for help through system calls.",
  "k": [
   "Core of the OS",
   "Manages CPU, memory, devices, processes",
   "Programs talk to it via system calls"
  ]
 },
 "1": {
  "s": "A computer is an electronic machine that takes input, processes it, stores it and gives output. Phones, laptops, servers and even smart TVs are all computers.",
  "k": [
   "Input → Process → Output",
   "It also stores data",
   "Many devices around you are computers"
  ]
 },
 "2": {
  "s": "Hardware is every physical part of a computer you can touch: CPU, RAM, storage, motherboard, power supply and devices like keyboard, mouse and monitor.",
  "k": [
   "CPU = the brain",
   "RAM = short-term memory",
   "Storage keeps files (HDD/SSD)",
   "Peripherals: keyboard, mouse, monitor"
  ]
 },
 "3": {
  "s": "Software is the set of instructions that tells hardware what to do. System software (like Windows or Linux) runs the computer; application software (like a browser or Word) helps you do tasks.",
  "k": [
   "System software: operating systems, drivers",
   "Application software: browsers, office apps",
   "Hardware needs software to be useful"
  ]
 },
 "4": {
  "s": "A computer works in a cycle: you give input, the CPU processes it using data in RAM, results are saved to storage and shown as output on screen, speakers or printer.",
  "k": [
   "Input devices send data in",
   "CPU processes, RAM holds working data",
   "Storage saves, output shows results"
  ]
 },
 "5": {
  "s": "Computers store everything as bits, 0s and 1s. Eight bits make a byte. Text, pictures, sound and video are all turned into numbers that the computer can store and process.",
  "k": [
   "Bit = 0 or 1",
   "8 bits = 1 byte",
   "KB, MB, GB, TB",
   "Everything becomes numbers"
  ]
 },
 "im3.14": {
  "s": "Linux is a free, open-source operating system that runs most of the world's servers, cloud systems, phones (Android) and many devices. Distributions such as Ubuntu, Debian and Fedora package the Linux kernel with tools and software.",
  "k": [
   "Linux = a kernel plus tools, packaged as distributions",
   "Open source: free to use, study and change",
   "Runs servers, the cloud, Android and embedded devices",
   "Popular distributions: Ubuntu, Debian, Fedora, Red Hat"
  ]
 },
 "im3.13": {
  "s": "The terminal lets you control Linux by typing commands. Bash is the program (the shell) that reads your commands and runs them. Learning a few basic commands is the first step to working on any Linux server.",
  "k": [
   "Terminal = the window, Bash = the shell that runs commands",
   "A command is a program name plus options and arguments",
   "The prompt shows your user, computer and current folder",
   "You can do almost everything on a server from the terminal"
  ]
 },
 "im3.9": {
  "s": "Bash commands follow the pattern command, options, arguments. You can get help with man and --help, save typing with the Tab key and history, and store values in variables such as NAME=Linux that you read with $NAME.",
  "k": [
   "Pattern: command [options] [arguments]",
   "man <command> and <command> --help show help",
   "Tab completes names; press it twice to see choices",
   "Variables: NAME=value, read with $NAME"
  ]
 },
 "im3.1": {
  "s": "Linux has one single tree that starts at the root, written /. Everything, including disks and devices, hangs somewhere below it. pwd shows where you are, ls lists what is in a folder and cd moves you to another folder.",
  "k": [
   "One tree starting at / (root)",
   "pwd = print working directory",
   "ls = list files and folders",
   "cd = change directory (cd .. goes up)"
  ]
 },
 "im3.12": {
  "s": "Linux folders are organised by purpose: /home holds user files, /etc holds configuration, /var holds logs and changing data, /bin and /usr hold programs. Unlike Windows there are no drive letters such as C:, only one tree.",
  "k": [
   "/home = user files, /etc = settings, /var = logs",
   "/bin and /usr = programs",
   "No drive letters: disks are mounted into the tree",
   "Paths use / and names are case-sensitive"
  ]
 },
 "im3.2": {
  "s": "Every Linux account is a user, and users can belong to groups. useradd creates a user, passwd sets a password, and sudo lets an allowed user run a command as the administrator (root).",
  "k": [
   "useradd creates a user",
   "passwd sets or changes a password",
   "Groups give permissions to many users at once",
   "sudo runs one command with admin rights"
  ]
 },
 "im3.3": {
  "s": "Linux permissions say who can read (r), write (w) or execute (x) a file. They are set for three classes: the owner, the group and everyone else. chmod changes permissions and chown changes the owner.",
  "k": [
   "r = read (4), w = write (2), x = execute (1)",
   "Three classes: owner, group, others",
   "chmod changes permissions, chown changes owner",
   "Example: chmod 755 script.sh"
  ]
 },
 "im3.5": {
  "s": "Package managers install, update and remove software from trusted repositories. Debian and Ubuntu use apt, Fedora and Red Hat use dnf, and snap is a universal format that works across distributions.",
  "k": [
   "apt = Debian/Ubuntu, dnf = Fedora/Red Hat",
   "snap works on many distributions",
   "Typical steps: update the list, install, remove",
   "Packages come from trusted repositories"
  ]
 },
 "im3.4": {
  "s": "A process is a running program. ps lists processes and top shows them live, kill stops one by its ID, and systemctl starts, stops and checks services (background programs managed by systemd).",
  "k": [
   "ps lists processes, top shows them live",
   "kill <PID> stops a process",
   "systemctl start/stop/status manages services",
   "A service is a process that runs in the background"
  ]
 }
};
(function () { var Q = {
 "0.2": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: what is IT?",
  "items": [
   {
    "q": "IT only means building computers.",
    "a": false
   },
   {
    "q": "IT is about storing, processing and sharing information.",
    "a": true
   },
   {
    "q": "Hospitals, banks and shops all depend on IT.",
    "a": true
   },
   {
    "q": "Email and websites are examples of IT services.",
    "a": true
   },
   {
    "q": "IT jobs only exist in tech companies.",
    "a": false
   }
  ]
 },
 "0.3": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the job with what it does",
  "pairs": [
   [
    "Help desk technician",
    "Helps users fix everyday IT problems"
   ],
   [
    "Network engineer",
    "Builds and maintains networks"
   ],
   [
    "SOC analyst",
    "Watches for and responds to security alerts"
   ],
   [
    "Cloud engineer",
    "Runs services on Azure, AWS or Google Cloud"
   ],
   [
    "Developer",
    "Writes software and applications"
   ]
  ]
 },
 "6": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Operating systems",
  "items": [
   {
    "q": "What is the main job of an operating system?",
    "o": [
     "Play videos",
     "Manage hardware and run apps",
     "Browse the internet",
     "Store passwords only"
    ],
    "a": 1,
    "e": "The OS controls the hardware and gives apps a place to run."
   },
   {
    "q": "Which of these is NOT an operating system?",
    "o": [
     "Linux",
     "Windows",
     "Microsoft Word",
     "Android"
    ],
    "a": 2,
    "e": "Word is an application that runs on an OS."
   },
   {
    "q": "Which part of the OS decides which program uses the CPU?",
    "o": [
     "The scheduler",
     "The wallpaper",
     "The browser",
     "The printer"
    ],
    "a": 0
   },
   {
    "q": "Which OS is most common on company desktops?",
    "o": [
     "Windows",
     "iOS",
     "Android",
     "ChromeOS"
    ],
    "a": 0
   }
  ]
 },
 "10": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the Windows tool with its use",
  "pairs": [
   [
    "File Explorer",
    "Browse files and folders"
   ],
   [
    "Task Manager",
    "See and close running apps"
   ],
   [
    "Settings",
    "Change system options"
   ],
   [
    "Windows Update",
    "Install patches and fixes"
   ],
   [
    "Control Panel",
    "Older place for system settings"
   ]
  ]
 },
 "11": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: Linux",
  "items": [
   {
    "q": "Linux is open source.",
    "a": true
   },
   {
    "q": "Ubuntu and Red Hat are Linux distributions.",
    "a": true
   },
   {
    "q": "Most web servers run Linux.",
    "a": true
   },
   {
    "q": "Linux can only be used with a mouse.",
    "a": false
   },
   {
    "q": "Android is based on Linux.",
    "a": true
   }
  ]
 },
 "13": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the OS with its device",
  "pairs": [
   [
    "iOS",
    "iPhone"
   ],
   [
    "Android",
    "Most non-Apple phones"
   ],
   [
    "macOS",
    "MacBook"
   ],
   [
    "ChromeOS",
    "Chromebook"
   ],
   [
    "Embedded OS",
    "Smart TV or router"
   ]
  ]
 },
 "15": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "What is a network?",
  "items": [
   {
    "q": "What is a network?",
    "o": [
     "A single computer",
     "Devices connected to share data",
     "A type of cable only",
     "A password"
    ],
    "a": 1
   },
   {
    "q": "Your home or office network is a…",
    "o": [
     "LAN",
     "WAN",
     "MAN",
     "VPN"
    ],
    "a": 0,
    "e": "LAN = Local Area Network."
   },
   {
    "q": "The internet is the biggest example of a…",
    "o": [
     "LAN",
     "WAN",
     "PAN",
     "USB"
    ],
    "a": 1
   },
   {
    "q": "Wi-Fi is a…",
    "o": [
     "Wired connection",
     "Wireless connection",
     "Printer",
     "Operating system"
    ],
    "a": 1
   }
  ]
 },
 "16": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the device with its function",
  "pairs": [
   [
    "Router",
    "Connects different networks"
   ],
   [
    "Switch",
    "Connects devices inside a LAN"
   ],
   [
    "Access point",
    "Gives Wi-Fi to devices"
   ],
   [
    "Modem",
    "Connects to the internet provider"
   ],
   [
    "Firewall",
    "Allows or blocks traffic"
   ]
  ]
 },
 "17": {
  "type": "fill",
  "color": "#4ade80",
  "title": "Type the answer",
  "items": [
   {
    "q": "Which address is burned into the network card: IP or MAC?",
    "a": [
     "mac"
    ]
   },
   {
    "q": "Which address can change when you join a new network: IP or MAC?",
    "a": [
     "ip"
    ]
   },
   {
    "q": "What version of IP looks like 192.168.1.10? (IPv…)",
    "a": [
     "ipv4",
     "4"
    ]
   },
   {
    "q": "Which service usually gives devices their IP automatically?",
    "a": [
     "dhcp"
    ]
   }
  ]
 },
 "27": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match each CIA part with its meaning",
  "pairs": [
   [
    "Confidentiality",
    "Only the right people can see the data"
   ],
   [
    "Integrity",
    "Data is not changed without permission"
   ],
   [
    "Availability",
    "Systems and data are there when needed"
   ]
  ]
 },
 "28": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Spot the attack",
  "items": [
   {
    "q": "An email says your bank account is locked and asks you to log in via a link. This is…",
    "o": [
     "Phishing",
     "A firewall",
     "Encryption",
     "A backup"
    ],
    "a": 0,
    "e": "Fake messages that steal logins are phishing."
   },
   {
    "q": "Malware that encrypts your files and demands payment is…",
    "o": [
     "Spyware",
     "Ransomware",
     "Adware",
     "A worm"
    ],
    "a": 1
   },
   {
    "q": "Someone calls pretending to be IT and asks for your password. This is…",
    "o": [
     "Social engineering",
     "DDoS",
     "Patch management",
     "MFA"
    ],
    "a": 0
   },
   {
    "q": "Flooding a website with traffic so it stops working is…",
    "o": [
     "Phishing",
     "Denial of service (DoS)",
     "Hashing",
     "VPN"
    ],
    "a": 1
   }
  ]
 },
 "31": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: passwords and MFA",
  "items": [
   {
    "q": "Using the same password everywhere is safe if it is strong.",
    "a": false
   },
   {
    "q": "A long passphrase is usually stronger than a short complex password.",
    "a": true
   },
   {
    "q": "MFA means a stolen password alone is not enough to log in.",
    "a": true
   },
   {
    "q": "IT staff will ask for your MFA code by phone.",
    "a": false
   },
   {
    "q": "A password manager helps you use unique passwords.",
    "a": true
   }
  ]
 },
 "51": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Put the OSI layers in order (layer 1 first)",
  "steps": [
   "Physical",
   "Data Link",
   "Network",
   "Transport",
   "Session",
   "Presentation",
   "Application"
  ]
 },
 "52": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "Good habit or not?",
  "items": [
   {
    "q": "Locking your screen when you leave your desk.",
    "a": true
   },
   {
    "q": "Postponing security updates for months.",
    "a": false
   },
   {
    "q": "Reporting a suspicious email to IT.",
    "a": true
   },
   {
    "q": "Using public Wi-Fi without any protection for company work.",
    "a": false
   },
   {
    "q": "Keeping regular backups of important data.",
    "a": true
   }
  ]
 },
 "58": {
  "type": "fill",
  "color": "#4ade80",
  "title": "Convert the numbers",
  "items": [
   {
    "q": "Binary 1010 in decimal?",
    "a": [
     "10",
     "ten"
    ]
   },
   {
    "q": "Binary 1111 in decimal?",
    "a": [
     "15",
     "fifteen"
    ]
   },
   {
    "q": "Decimal 8 in binary?",
    "a": [
     "1000"
    ]
   },
   {
    "q": "Binary 11001000 in decimal?",
    "a": [
     "200"
    ]
   },
   {
    "q": "How many values can 8 bits represent?",
    "a": [
     "256"
    ]
   }
  ]
 },
 "54": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Put the job-search steps in order",
  "steps": [
   "Choose your target role (e.g. help desk)",
   "Learn the basics and do hands-on labs",
   "Write a skills-focused CV and LinkedIn",
   "Apply to jobs and track applications",
   "Prepare and attend interviews"
  ]
 },
 "55": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Order a typical support ticket",
  "steps": [
   "A user reports a problem",
   "A ticket is created and assigned",
   "The technician contacts the user",
   "The issue is fixed or escalated",
   "The ticket is documented and closed"
  ]
 },
 "57": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the ITIL practice",
  "pairs": [
   [
    "Incident",
    "Something broke and must be fixed fast"
   ],
   [
    "Service request",
    "A user asks for something standard"
   ],
   [
    "Problem",
    "Finding the root cause of repeat incidents"
   ],
   [
    "Change",
    "Safely changing systems"
   ]
  ]
 },
 "5.5.1": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: the IT support role",
  "items": [
   {
    "q": "Support technicians often work from a ticket queue.",
    "a": true
   },
   {
    "q": "Escalating a hard issue is a sign of failure.",
    "a": false
   },
   {
    "q": "Good communication is as important as technical skill.",
    "a": true
   },
   {
    "q": "Support only fixes hardware.",
    "a": false
   },
   {
    "q": "Documenting what you did helps the next person.",
    "a": true
   }
  ]
 },
 "5.5.2": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Put the troubleshooting steps in order",
  "steps": [
   "Identify the problem",
   "Establish a theory of the cause",
   "Test the theory",
   "Make a plan and fix it",
   "Verify everything works",
   "Document the solution"
  ]
 },
 "5.5.3": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the remote tool",
  "pairs": [
   [
    "RDP",
    "Microsoft's built-in remote desktop protocol"
   ],
   [
    "Quick Assist",
    "Windows app to help a user who shares a code"
   ],
   [
    "TeamViewer",
    "Popular third-party remote support tool"
   ],
   [
    "AnyDesk",
    "Lightweight remote tool using an address number"
   ]
  ]
 },
 "5.5.4": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Professional practices",
  "items": [
   {
    "q": "A user is upset. What should you do first?",
    "o": [
     "Argue",
     "Listen and stay calm",
     "Close the ticket",
     "Transfer the call"
    ],
    "a": 1
   },
   {
    "q": "Good ticket notes should…",
    "o": [
     "Be short and vague",
     "Let another tech continue the work",
     "Only be in your head",
     "Contain the user's password"
    ],
    "a": 1
   },
   {
    "q": "When you escalate, you should…",
    "o": [
     "Give all details and what you tried",
     "Just say 'not working'",
     "Wait a week",
     "Ask the user to call someone else"
    ],
    "a": 0
   },
   {
    "q": "A user asks you to bypass a security rule. You…",
    "o": [
     "Do it to be nice",
     "Explain the policy and offer the correct way",
     "Ignore them",
     "Share your admin password"
    ],
    "a": 1
   }
  ]
 },
 "servicenow.0.1": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: ServiceNow",
  "items": [
   {
    "q": "ServiceNow is a cloud platform.",
    "a": true
   },
   {
    "q": "It is only used for HR.",
    "a": false
   },
   {
    "q": "Users can raise incidents and requests in it.",
    "a": true
   },
   {
    "q": "ServiceNow can hold a knowledge base of articles.",
    "a": true
   }
  ]
 },
 "servicenow.0.2": {
  "type": "match",
  "color": "#fb923c",
  "title": "Incident or request?",
  "pairs": [
   [
    "Outlook will not open",
    "Incident"
   ],
   [
    "New laptop for a new hire",
    "Service request"
   ],
   [
    "Printer shows an error and prints nothing",
    "Incident"
   ],
   [
    "Access to a shared folder",
    "Service request"
   ]
  ]
 },
 "servicenow.0.3": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Knowledge and PDI",
  "items": [
   {
    "q": "Why use a knowledge base?",
    "o": [
     "To fix known issues faster",
     "To store passwords",
     "To delete tickets",
     "To slow users down"
    ],
    "a": 0
   },
   {
    "q": "What is a PDI?",
    "o": [
     "A paid course",
     "A free personal ServiceNow instance for practice",
     "A ticket type",
     "A report"
    ],
    "a": 1
   },
   {
    "q": "Where do you request a PDI?",
    "o": [
     "ServiceNow Developer site",
     "Microsoft Store",
     "Google Play",
     "Your company HR"
    ],
    "a": 0
   }
  ]
 },
 "jira.0.1": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: Jira Service Management",
  "items": [
   {
    "q": "JSM is made by Atlassian.",
    "a": true
   },
   {
    "q": "Customers can raise requests through a portal.",
    "a": true
   },
   {
    "q": "Agents work requests in queues.",
    "a": true
   },
   {
    "q": "JSM has no way to track SLAs.",
    "a": false
   }
  ]
 },
 "jira.0.2": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the JSM term",
  "pairs": [
   [
    "Service project",
    "The space for one help desk team"
   ],
   [
    "Request type",
    "A form option like 'Get IT help'"
   ],
   [
    "Queue",
    "A filtered list of requests for agents"
   ],
   [
    "Customer portal",
    "Where users raise requests"
   ]
  ]
 },
 "jira.0.3": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Order the steps to get a free Jira site",
  "steps": [
   "Go to Atlassian and choose the free plan",
   "Sign up with your email",
   "Choose your site name",
   "Add Jira Service Management",
   "Create your first service project"
  ]
 },
 "jira.0.4": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Order the steps to handle a request",
  "steps": [
   "Open the request from the queue",
   "Assign it to yourself",
   "Reply to the customer",
   "Fix the issue",
   "Resolve the request with a summary"
  ]
 },
 "slack.0.1": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the Slack feature",
  "pairs": [
   [
    "Channel",
    "A shared space for a team or topic"
   ],
   [
    "Thread",
    "Replies to one message, kept together"
   ],
   [
    "Huddle",
    "A quick audio or video call"
   ],
   [
    "Direct message",
    "Private chat with one or a few people"
   ]
  ]
 },
 "zoom.0.1": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Zoom troubleshooting",
  "items": [
   {
    "q": "Others cannot hear a user. First check…",
    "o": [
     "The selected microphone and mute button",
     "The printer",
     "The wallpaper",
     "Their email"
    ],
    "a": 0
   },
   {
    "q": "A user's camera shows black. A common cause is…",
    "o": [
     "Another app is using the camera",
     "Slow keyboard",
     "Full mailbox",
     "Wrong time zone"
    ],
    "a": 0
   },
   {
    "q": "To join a meeting you need…",
    "o": [
     "A link or meeting ID",
     "A Zoom certificate",
     "Admin rights",
     "A VPN always"
    ],
    "a": 0
   }
  ]
 },
 "rdp.0.1": {
  "type": "fill",
  "color": "#4ade80",
  "title": "Type the answer",
  "items": [
   {
    "q": "What is the default RDP port number?",
    "a": [
     "3389"
    ]
   },
   {
    "q": "Which Windows command opens the Remote Desktop client?",
    "a": [
     "mstsc",
     "mstsc.exe"
    ]
   },
   {
    "q": "RDP stands for Remote Desktop …",
    "a": [
     "protocol"
    ]
   }
  ]
 },
 "teamviewer.0.1": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: TeamViewer",
  "items": [
   {
    "q": "You connect using the partner's ID and password.",
    "a": true
   },
   {
    "q": "Unattended access lets you connect without the user present.",
    "a": true
   },
   {
    "q": "It is safe to give access to anyone who calls you.",
    "a": false
   },
   {
    "q": "TeamViewer can transfer files.",
    "a": true
   }
  ]
 },
 "anydesk.0.1": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "AnyDesk basics",
  "items": [
   {
    "q": "What do you use to connect to a user?",
    "o": [
     "Their AnyDesk address",
     "Their email password",
     "Their MAC address",
     "Their phone PIN"
    ],
    "a": 0
   },
   {
    "q": "Who accepts a normal support session?",
    "o": [
     "The user on the remote PC",
     "Nobody",
     "Microsoft",
     "Your manager"
    ],
    "a": 0
   },
   {
    "q": "Unattended access needs…",
    "o": [
     "A password set on the device",
     "No security",
     "A USB key",
     "A printer"
    ],
    "a": 0
   }
  ]
 },
 "microsoft365.0.1": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the Microsoft 365 app",
  "pairs": [
   [
    "Outlook",
    "Email and calendar"
   ],
   [
    "Teams",
    "Chat, meetings and calls"
   ],
   [
    "OneDrive",
    "Personal cloud files"
   ],
   [
    "SharePoint",
    "Team sites and shared libraries"
   ],
   [
    "Admin center",
    "Manage users and licences"
   ]
  ]
 },
 "microsoft365.0.2": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Outlook problems",
  "items": [
   {
    "q": "A user cannot find an email. First check…",
    "o": [
     "Junk and Other folders",
     "The printer",
     "Their monitor",
     "Windows Update"
    ],
    "a": 0
   },
   {
    "q": "To check if the problem is the Outlook app or the account, use…",
    "o": [
     "Outlook on the web",
     "Paint",
     "Task Scheduler",
     "BIOS"
    ],
    "a": 0
   },
   {
    "q": "A full mailbox can be fixed by…",
    "o": [
     "Archiving or deleting old mail",
     "Restarting the router",
     "Changing the wallpaper",
     "Buying a new PC"
    ],
    "a": 0
   }
  ]
 },
 "microsoft365.0.3": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: Teams",
  "items": [
   {
    "q": "Teams channels live inside a team.",
    "a": true
   },
   {
    "q": "You can pick your microphone and camera in Teams settings.",
    "a": true
   },
   {
    "q": "Clearing the cache can fix strange Teams behaviour.",
    "a": true
   },
   {
    "q": "Teams cannot make calls.",
    "a": false
   }
  ]
 },
 "microsoft365.0.4": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the OneDrive sync icon",
  "pairs": [
   [
    "Blue cloud",
    "Online only, not on this PC"
   ],
   [
    "Green tick",
    "Available on this device"
   ],
   [
    "Red cross",
    "Sync error"
   ],
   [
    "Two blue arrows",
    "Syncing now"
   ]
  ]
 },
 "microsoft365.0.5": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the SharePoint group",
  "pairs": [
   [
    "Owners",
    "Full control of the site"
   ],
   [
    "Members",
    "Can edit content"
   ],
   [
    "Visitors",
    "Can only read"
   ]
  ]
 },
 "microsoft365.0.6": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Quick fixes",
  "items": [
   {
    "q": "A user's apps say 'unlicensed'. Check…",
    "o": [
     "The licence in the admin center",
     "Their mouse",
     "The Wi-Fi password",
     "The printer queue"
    ],
    "a": 0
   },
   {
    "q": "Teams audio is not working. First check…",
    "o": [
     "The selected devices in Teams",
     "Their email signature",
     "Their Excel version",
     "The time zone"
    ],
    "a": 0
   },
   {
    "q": "OneDrive shows a red cross. It means…",
    "o": [
     "Sync error",
     "File is shared",
     "File is online only",
     "Normal"
    ],
    "a": 0
   }
  ]
 },
 "linkedin.0.1": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: LinkedIn for IT jobs",
  "items": [
   {
    "q": "A headline like 'Aspiring IT Support Technician | CompTIA A+' helps recruiters find you.",
    "a": true
   },
   {
    "q": "Adding certifications to your profile is useless.",
    "a": false
   },
   {
    "q": "You can set job alerts for help desk roles.",
    "a": true
   },
   {
    "q": "Connecting with IT people can lead to opportunities.",
    "a": true
   }
  ]
 },
 "glassdoor.0.1": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Using Glassdoor",
  "items": [
   {
    "q": "What can you check on Glassdoor?",
    "o": [
     "Company reviews and salaries",
     "Your exam results",
     "Free certifications",
     "Your IP address"
    ],
    "a": 0
   },
   {
    "q": "When reading reviews you should…",
    "o": [
     "Look for repeated patterns",
     "Trust only one review",
     "Ignore all of them",
     "Only read 5-star ones"
    ],
    "a": 0
   }
  ]
 },
 "indeed.0.1": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Order the steps to apply on Indeed",
  "steps": [
   "Create an account and upload your CV",
   "Search for 'IT support' jobs",
   "Filter by location and experience",
   "Apply to suitable jobs",
   "Track your applications"
  ]
 },
 "servicenow.1.1": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: the platform",
  "items": [
   {
    "q": "ServiceNow runs many applications on one platform.",
    "a": true
   },
   {
    "q": "You reach ServiceNow mainly through a web browser.",
    "a": true
   },
   {
    "q": "A form shows many records at once.",
    "a": false
   },
   {
    "q": "You can add modules to your favourites.",
    "a": true
   }
  ]
 },
 "servicenow.1.2": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the term",
  "pairs": [
   [
    "Application",
    "A group of related modules"
   ],
   [
    "Module",
    "A link that opens a list, form or page"
   ],
   [
    "Plugin",
    "Switches on extra platform features"
   ],
   [
    "System property",
    "A setting that changes platform behaviour"
   ]
  ]
 },
 "servicenow.1.3": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Personalize or customize?",
  "items": [
   {
    "q": "A user hides two columns in their list. This is…",
    "o": [
     "Personalization",
     "Customization",
     "Scripting",
     "An update set"
    ],
    "a": 0
   },
   {
    "q": "An admin adds a new field to the Incident form for everyone. This is…",
    "o": [
     "Personalization",
     "Customization",
     "A report",
     "A tag"
    ],
    "a": 1
   },
   {
    "q": "The modern ServiceNow interface is called…",
    "o": [
     "Next Experience",
     "Classic Mode",
     "Service Desk 1",
     "Web 1.0"
    ],
    "a": 0
   }
  ]
 },
 "servicenow.1.4": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Build a filter: put the parts in order",
  "steps": [
   "Choose the field",
   "Choose the operator",
   "Enter the value",
   "Run the filter"
  ]
 },
 "servicenow.1.5": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Forms and templates",
  "items": [
   {
    "q": "Which tool lets admins drag fields onto a form visually?",
    "o": [
     "Form Designer",
     "Update Set",
     "Report Builder",
     "ACL"
    ],
    "a": 0
   },
   {
    "q": "A template is used to…",
    "o": [
     "Pre-fill fields on a form",
     "Delete records",
     "Import data",
     "Send emails"
    ],
    "a": 0
   },
   {
    "q": "Different layouts of the same form for different users are called…",
    "o": [
     "Views",
     "Tags",
     "Plugins",
     "Roles"
    ],
    "a": 0
   }
  ]
 },
 "servicenow.1.6": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the task concept",
  "pairs": [
   [
    "Task table",
    "Parent table for incident, problem and change"
   ],
   [
    "Assignment group",
    "The team responsible"
   ],
   [
    "Assigned to",
    "The person working on it"
   ],
   [
    "Visual Task Board",
    "Kanban-style board of cards"
   ]
  ]
 },
 "servicenow.1.7": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the reporting tool",
  "pairs": [
   [
    "Report",
    "A chart or list answering one question"
   ],
   [
    "Dashboard",
    "A page combining several reports"
   ],
   [
    "Platform Analytics",
    "Tracks indicators and trends over time"
   ]
  ]
 },
 "servicenow.1.8": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the notification part",
  "pairs": [
   [
    "When to send",
    "The event or condition that triggers it"
   ],
   [
    "Who will receive",
    "The users or groups notified"
   ],
   [
    "What it will contain",
    "The subject and message"
   ]
  ]
 },
 "servicenow.1.9": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Order the knowledge article lifecycle",
  "steps": [
   "Draft",
   "Review",
   "Published",
   "Retired"
  ]
 },
 "servicenow.1.10": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: Service Catalog",
  "items": [
   {
    "q": "Catalog items let users order standard things.",
    "a": true
   },
   {
    "q": "Variables collect information from the user.",
    "a": true
   },
   {
    "q": "A catalog item can trigger an approval.",
    "a": true
   },
   {
    "q": "The catalog is only for incidents.",
    "a": false
   }
  ]
 },
 "servicenow.1.11": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Automation",
  "items": [
   {
    "q": "Every flow starts with a…",
    "o": [
     "Trigger",
     "Report",
     "Tag",
     "Theme"
    ],
    "a": 0
   },
   {
    "q": "Workflow Studio is mainly for…",
    "o": [
     "Building automation without code",
     "Writing emails",
     "Designing logos",
     "Backups"
    ],
    "a": 0
   },
   {
    "q": "Virtual Agent is…",
    "o": [
     "A chatbot for users",
     "A remote tool",
     "A table",
     "An ACL"
    ],
    "a": 0
   }
  ]
 },
 "servicenow.1.12": {
  "type": "fill",
  "color": "#4ade80",
  "title": "Type the answer",
  "items": [
   {
    "q": "A field that links to a record in another table is a … field",
    "a": [
     "reference"
    ]
   },
   {
    "q": "A child table that gets the fields of its parent is said to …",
    "a": [
     "extend",
     "extends",
     "inherit"
    ]
   },
   {
    "q": "Rows in a table are called …",
    "a": [
     "records",
     "record"
    ]
   }
  ]
 },
 "servicenow.1.13": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the access concept",
  "pairs": [
   [
    "User",
    "A person who logs in"
   ],
   [
    "Group",
    "A set of users, e.g. Service Desk"
   ],
   [
    "Role",
    "A collection of permissions"
   ],
   [
    "ACL",
    "Rule deciding read/write/create/delete access"
   ]
  ]
 },
 "servicenow.1.14": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Order the import steps",
  "steps": [
   "Load data into an import set",
   "Create a transform map",
   "Map source fields to target fields",
   "Run the transform",
   "Check the target table"
  ]
 },
 "servicenow.1.15": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: shared responsibility",
  "items": [
   {
    "q": "ServiceNow secures the underlying platform.",
    "a": true
   },
   {
    "q": "The customer is responsible for its users and configuration.",
    "a": true
   },
   {
    "q": "Security Center helps check instance hardening.",
    "a": true
   },
   {
    "q": "Customers never need to think about security.",
    "a": false
   }
  ]
 },
 "servicenow.1.16": {
  "type": "match",
  "color": "#fb923c",
  "title": "UI Policy or Business Rule?",
  "pairs": [
   [
    "Make a field mandatory on the form",
    "UI Policy"
   ],
   [
    "Update another record when an incident closes",
    "Business Rule"
   ],
   [
    "Hide a field when State is New",
    "UI Policy"
   ],
   [
    "Run logic on the server before saving",
    "Business Rule"
   ]
  ]
 },
 "servicenow.1.17": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: update sets",
  "items": [
   {
    "q": "Update sets capture configuration changes.",
    "a": true
   },
   {
    "q": "Update sets automatically move all data records.",
    "a": false
   },
   {
    "q": "You move update sets from dev to production.",
    "a": true
   },
   {
    "q": "ServiceNow scripting uses JavaScript.",
    "a": true
   }
  ]
 },
 "servicenow.1.x1": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "The CSA exam",
  "items": [
   {
    "q": "Which domain has the highest weight?",
    "o": [
     "Database Management and Platform Security",
     "Platform Overview",
     "Instance Configuration",
     "Data Migration"
    ],
    "a": 0,
    "e": "It is about 30% of the exam."
   },
   {
    "q": "Best way to prepare for practical questions?",
    "o": [
     "Practise in a PDI",
     "Only read slides",
     "Skip it",
     "Memorise answers"
    ],
    "a": 0
   }
  ]
 },
 "servicenow.1.x2": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: exam checklist",
  "items": [
   {
    "q": "A checklist helps find your weak domains.",
    "a": true
   },
   {
    "q": "You only need to study one domain.",
    "a": false
   },
   {
    "q": "Hands-on practice helps you remember.",
    "a": true
   }
  ]
 },
 "im2.1": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the admin task with the tool",
  "pairs": [
   [
    "Create a local user",
    "Computer Management"
   ],
   [
    "Find why an app crashed",
    "Event Viewer"
   ],
   [
    "Close a frozen program",
    "Task Manager"
   ],
   [
    "Automate a daily job",
    "PowerShell"
   ],
   [
    "Install patches",
    "Windows Update"
   ]
  ]
 },
 "im2.2": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Users and groups",
  "items": [
   {
    "q": "Which console manages local users and groups?",
    "o": [
     "lusrmgr.msc",
     "regedit",
     "msconfig",
     "eventvwr"
    ],
    "a": 0
   },
   {
    "q": "Best practice is to give permissions to…",
    "o": [
     "Groups",
     "Each user one by one",
     "Everyone",
     "Guests"
    ],
    "a": 0,
    "e": "Groups make access easier to manage."
   },
   {
    "q": "A normal employee account should be in…",
    "o": [
     "Users",
     "Administrators",
     "Backup Operators",
     "Domain Admins"
    ],
    "a": 0,
    "e": "Least privilege: no admin rights for daily work."
   }
  ]
 },
 "im2.3": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: NTFS and sharing",
  "items": [
   {
    "q": "When NTFS and share permissions combine, the most restrictive applies.",
    "a": true
   },
   {
    "q": "Folders can inherit permissions from their parent.",
    "a": true
   },
   {
    "q": "Full Control is less powerful than Read.",
    "a": false
   },
   {
    "q": "Share permissions only apply over the network.",
    "a": true
   },
   {
    "q": "Deny is usually stronger than Allow.",
    "a": true
   }
  ]
 },
 "im2.4": {
  "type": "fill",
  "color": "#4ade80",
  "title": "Type the answer",
  "items": [
   {
    "q": "Keyboard shortcut to open Task Manager? (Ctrl+Shift+…)",
    "a": [
     "esc",
     "escape"
    ]
   },
   {
    "q": "Console to manage Windows services? (….msc)",
    "a": [
     "services.msc",
     "services"
    ]
   },
   {
    "q": "Startup type that stops a service from ever starting?",
    "a": [
     "disabled"
    ]
   }
  ]
 },
 "im2.13": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the registry part",
  "pairs": [
   [
    "HKEY_LOCAL_MACHINE",
    "Settings for the whole computer"
   ],
   [
    "HKEY_CURRENT_USER",
    "Settings for the signed-in user"
   ],
   [
    "Key",
    "Works like a folder"
   ],
   [
    "Value",
    "Stores one setting"
   ]
  ]
 },
 "im2.5": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the command with what it opens",
  "pairs": [
   [
    "regedit",
    "Registry Editor"
   ],
   [
    "msconfig",
    "System Configuration (boot options)"
   ],
   [
    "sysdm.cpl",
    "System Properties"
   ],
   [
    "appwiz.cpl",
    "Programs and Features"
   ]
  ]
 },
 "im2.6": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Event logs",
  "items": [
   {
    "q": "Failed logins are recorded in which log?",
    "o": [
     "Security",
     "Application",
     "Setup",
     "Forwarded"
    ],
    "a": 0,
    "e": "Event ID 4625 = failed logon."
   },
   {
    "q": "An app keeps crashing. Which log first?",
    "o": [
     "Application",
     "Security",
     "Hardware",
     "DNS"
    ],
    "a": 0
   },
   {
    "q": "Command to open Event Viewer?",
    "o": [
     "eventvwr.msc",
     "taskmgr",
     "ncpa.cpl",
     "cmd"
    ],
    "a": 0
   },
   {
    "q": "What helps you research an event online?",
    "o": [
     "The Event ID and source",
     "The colour",
     "The wallpaper",
     "The user's age"
    ],
    "a": 0
   }
  ]
 },
 "im2.7": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Order the update fix steps (try simple things first)",
  "steps": [
   "Restart the PC and try again",
   "Run the Windows Update troubleshooter",
   "Free up disk space",
   "Look up the error code",
   "Reset Windows Update components"
  ]
 },
 "im2.14": {
  "type": "match",
  "color": "#fb923c",
  "title": "CMD or PowerShell?",
  "pairs": [
   [
    "Works with objects",
    "PowerShell"
   ],
   [
    "Classic prompt shown as C:\\>",
    "CMD"
   ],
   [
    "Uses cmdlets like Get-Process",
    "PowerShell"
   ],
   [
    "Runs .bat batch files",
    "CMD"
   ]
  ]
 },
 "im2.8": {
  "type": "fill",
  "color": "#4ade80",
  "title": "Type the command",
  "items": [
   {
    "q": "List files in the current folder",
    "a": [
     "dir"
    ]
   },
   {
    "q": "Create a new folder",
    "a": [
     "mkdir",
     "md"
    ]
   },
   {
    "q": "Go up one folder level",
    "a": [
     "cd ..",
     "cd.."
    ]
   },
   {
    "q": "Delete a file",
    "a": [
     "del",
     "erase"
    ]
   },
   {
    "q": "Show help for a command (add …)",
    "a": [
     "/?"
    ]
   }
  ]
 },
 "im2.10": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "PowerShell fundamentals",
  "items": [
   {
    "q": "Which cmdlet lists running processes?",
    "o": [
     "Get-Process",
     "Show-Task",
     "List-App",
     "Find-Run"
    ],
    "a": 0
   },
   {
    "q": "What does the | (pipe) do?",
    "o": [
     "Passes objects to the next command",
     "Deletes files",
     "Comments a line",
     "Opens help"
    ],
    "a": 0
   },
   {
    "q": "Which cmdlet shows help for a command?",
    "o": [
     "Get-Help",
     "Show-Me",
     "Help-Now",
     "Get-Info"
    ],
    "a": 0
   },
   {
    "q": "PowerShell cmdlets follow which naming pattern?",
    "o": [
     "Verb-Noun",
     "Noun-Verb",
     "Any word",
     "Numbers only"
    ],
    "a": 0
   }
  ]
 },
 "im4.12": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the protocol or device with its layer",
  "pairs": [
   [
    "Switch",
    "Layer 2 – Data Link"
   ],
   [
    "Router / IP",
    "Layer 3 – Network"
   ],
   [
    "TCP / UDP",
    "Layer 4 – Transport"
   ],
   [
    "HTTP / DNS",
    "Layer 7 – Application"
   ],
   [
    "Cable / signals",
    "Layer 1 – Physical"
   ]
  ]
 },
 "im4.13": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: IP addressing",
  "items": [
   {
    "q": "192.168.1.10 is a private IP address.",
    "a": true
   },
   {
    "q": "An IPv4 octet can be 300.",
    "a": false
   },
   {
    "q": "The subnet mask shows which part is the network.",
    "a": true
   },
   {
    "q": "8.8.8.8 is a private address.",
    "a": false
   }
  ]
 },
 "im4.14": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "MAC addresses",
  "items": [
   {
    "q": "How many bits is a MAC address?",
    "o": [
     "48",
     "32",
     "128",
     "8"
    ],
    "a": 0
   },
   {
    "q": "Which protocol finds the MAC for an IP address?",
    "o": [
     "ARP",
     "DNS",
     "DHCP",
     "FTP"
    ],
    "a": 0
   },
   {
    "q": "Which device forwards frames using MAC addresses?",
    "o": [
     "Switch",
     "Router",
     "Modem",
     "Firewall"
    ],
    "a": 0
   },
   {
    "q": "MAC addresses are written in…",
    "o": [
     "Hexadecimal",
     "Roman numerals",
     "Binary words",
     "Letters only"
    ],
    "a": 0
   }
  ]
 },
 "im1.1": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: the kernel",
  "items": [
   {
    "q": "The kernel is the core of the operating system.",
    "a": true
   },
   {
    "q": "Programs talk to the kernel through system calls.",
    "a": true
   },
   {
    "q": "The kernel is the same as the desktop wallpaper.",
    "a": false
   },
   {
    "q": "The kernel manages memory and the CPU.",
    "a": true
   }
  ]
 },
 "im3.14": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: Linux basics",
  "items": [
   {
    "q": "Linux is an operating system.",
    "a": true
   },
   {
    "q": "Linux is only for programmers.",
    "a": false
   },
   {
    "q": "Ubuntu and Fedora are Linux distributions.",
    "a": true
   },
   {
    "q": "Most web servers and cloud systems run Linux.",
    "a": true
   },
   {
    "q": "You must pay a licence fee to use Linux.",
    "a": false
   }
  ]
 },
 "im3.13": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Your first steps in Linux",
  "items": [
   {
    "q": "What is Bash?",
    "o": [
     "A text editor",
     "A shell that runs your commands",
     "A web browser",
     "A file system"
    ],
    "a": 1,
    "e": "Bash is the shell: it reads what you type and runs it."
   },
   {
    "q": "What is the terminal?",
    "o": [
     "The window where you type commands",
     "The Linux kernel",
     "A hard disk",
     "A package manager"
    ],
    "a": 0
   },
   {
    "q": "Why do admins use the terminal?",
    "o": [
     "It is faster and works on remote servers",
     "Linux has no other way",
     "It looks nicer",
     "Mouse is forbidden"
    ],
    "a": 0
   },
   {
    "q": "What does the prompt usually show?",
    "o": [
     "The weather",
     "Your user, computer and current folder",
     "Your password",
     "Installed packages"
    ],
    "a": 1
   }
  ]
 },
 "im3.9": {
  "type": "fill",
  "color": "#4ade80",
  "title": "Complete the Bash fundamentals",
  "items": [
   {
    "q": "The key that completes a command or file name is ___.",
    "a": [
     "tab"
    ]
   },
   {
    "q": "To read a variable called NAME you write $___.",
    "a": [
     "name"
    ]
   },
   {
    "q": "The command ___ shows the manual page of a command.",
    "a": [
     "man"
    ]
   },
   {
    "q": "Most commands print short help with the option --___.",
    "a": [
     "help"
    ]
   }
  ]
 },
 "im3.1": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the command with its job",
  "pairs": [
   [
    "pwd",
    "Shows the folder you are in"
   ],
   [
    "ls",
    "Lists files and folders"
   ],
   [
    "cd",
    "Moves to another folder"
   ],
   [
    "cd ..",
    "Goes up one folder"
   ],
   [
    "/",
    "The root of the file system"
   ]
  ]
 },
 "im3.12": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Linux folders",
  "items": [
   {
    "q": "Where do user files live?",
    "o": [
     "/home",
     "/etc",
     "/var",
     "/bin"
    ],
    "a": 0
   },
   {
    "q": "Where are most configuration files?",
    "o": [
     "/etc",
     "/home",
     "/tmp",
     "/media"
    ],
    "a": 0
   },
   {
    "q": "Where do system logs usually live?",
    "o": [
     "/var/log",
     "/home/log",
     "/etc/log",
     "/bin"
    ],
    "a": 0
   },
   {
    "q": "How is Linux different from Windows here?",
    "o": [
     "It has one tree and no drive letters",
     "It uses C: and D:",
     "It has no folders",
     "It stores everything in the registry"
    ],
    "a": 0
   }
  ]
 },
 "im3.2": {
  "type": "order",
  "color": "#60a5fa",
  "title": "Put the steps in order to add a new admin user",
  "steps": [
   "Create the user with useradd",
   "Set a password with passwd",
   "Add the user to the sudo group",
   "Log in as the new user and test sudo"
  ]
 },
 "im3.3": {
  "type": "mcq",
  "color": "#a78bfa",
  "title": "Permissions and ownership",
  "items": [
   {
    "q": "What does chmod do?",
    "o": [
     "Changes permissions",
     "Changes the owner",
     "Creates a user",
     "Deletes a file"
    ],
    "a": 0
   },
   {
    "q": "What does chown do?",
    "o": [
     "Changes the owner",
     "Changes permissions",
     "Shows files",
     "Moves a file"
    ],
    "a": 0
   },
   {
    "q": "What does x mean on a file?",
    "o": [
     "Execute",
     "Extra",
     "Exit",
     "Export"
    ],
    "a": 0
   },
   {
    "q": "rwx for the owner, r-x for the group and others is written as:",
    "o": [
     "755",
     "644",
     "777",
     "600"
    ],
    "a": 0,
    "e": "4+2+1 = 7 for the owner, 4+1 = 5 for the others."
   }
  ]
 },
 "im3.5": {
  "type": "match",
  "color": "#fb923c",
  "title": "Match the package tool with its family",
  "pairs": [
   [
    "apt",
    "Debian and Ubuntu"
   ],
   [
    "dnf",
    "Fedora and Red Hat"
   ],
   [
    "snap",
    "Works across many distributions"
   ],
   [
    "sudo apt update",
    "Refreshes the package list"
   ],
   [
    "sudo apt install",
    "Installs a package"
   ]
  ]
 },
 "im3.4": {
  "type": "tf",
  "color": "#2dd4bf",
  "title": "True or false: processes and services",
  "items": [
   {
    "q": "ps shows running processes.",
    "a": true
   },
   {
    "q": "kill is used to start a service.",
    "a": false
   },
   {
    "q": "systemctl status shows if a service is running.",
    "a": true
   },
   {
    "q": "top shows CPU and memory use live.",
    "a": true
   },
   {
    "q": "Every process has a unique ID (PID).",
    "a": true
   }
  ]
 }
}; Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();
/* ITIL Foundation full mock exam (40 questions, pass mark 26/40) */
QUIZZES["itil.e.7"] = {
"type": "mcq",
"color": "#a78bfa",
"title": "ITIL Foundation (Version 5) · Full Mock Exam · 40 questions · 60 minutes · pass mark 26/40",
"pass": 26,
"items": [
{
"q": "What is a service?",
"o": [
"A means of enabling value co-creation by facilitating outcomes that customers want, without the customer managing specific costs and risks",
"A configuration of an organization's resources designed to offer value for a consumer",
"A tangible or intangible deliverable of an activity",
"A possible event that could cause harm or loss"
],
"a": 0,
"e": "B is a product, C is an output, D is a risk.",
"t": "Key terms"
},
{
"q": "Which term means a tangible or intangible deliverable of an activity?",
"o": [
"Outcome",
"Output",
"Value",
"Utility"
],
"a": 1,
"e": "An outcome is a result for a stakeholder; an output is what an activity delivers.",
"t": "Key terms"
},
{
"q": "Which role defines the requirements for a service and is responsible for its outcomes?",
"o": [
"User",
"Sponsor",
"Customer",
"Supplier"
],
"a": 2,
"e": "The user uses the service; the sponsor authorizes the budget.",
"t": "Key terms"
},
{
"q": "Which role authorizes the budget for service consumption?",
"o": [
"Customer",
"User",
"Service provider",
"Sponsor"
],
"a": 3,
"e": "The sponsor authorizes budget; the customer defines requirements.",
"t": "Key terms"
},
{
"q": "Fill the gap: ______ is the functionality offered by a product or service to meet a particular need.",
"o": [
"Warranty",
"Utility",
"Value",
"Output"
],
"a": 1,
"e": "Utility is fit for purpose: what the service does.",
"t": "Key terms"
},
{
"q": "Which statement describes warranty?",
"o": [
"Assurance that a product or service will meet agreed requirements",
"The functionality a service offers",
"The perceived benefits of something",
"A result for a stakeholder"
],
"a": 0,
"e": "Warranty is fit for use: how well it performs.",
"t": "Key terms"
},
{
"q": "Which two are examples of warranty? 1. Availability 2. Capacity 3. The features a service offers 4. The price of a service",
"o": [
"1 and 2",
"2 and 3",
"3 and 4",
"1 and 4"
],
"a": 0,
"e": "Availability and capacity describe how well a service performs.",
"t": "Key terms"
},
{
"q": "Which of these is NOT part of a service offering?",
"o": [
"Goods",
"Access to resources",
"Service actions",
"Service consumers"
],
"a": 3,
"e": "A service offering includes goods, access to resources and service actions.",
"t": "Key terms"
},
{
"q": "What is a service relationship?",
"o": [
"A contract that removes all risks",
"A cooperation between a service provider and a service consumer",
"A list of services in a catalogue",
"A meeting between two suppliers"
],
"a": 1,
"e": "It includes service provision, service consumption and relationship management.",
"t": "Key terms"
},
{
"q": "How is value created in ITIL?",
"o": [
"By the service provider alone",
"By the consumer alone",
"Through collaboration between providers and consumers",
"By suppliers only"
],
"a": 2,
"e": "Value is co-created by providers and consumers working together.",
"t": "Key terms"
},
{
"q": "A company moves to a cloud payroll service and no longer needs its own payroll servers. What is this for the company?",
"o": [
"A cost imposed",
"A risk imposed",
"An output",
"A cost removed"
],
"a": 3,
"e": "The servers are a cost the consumer no longer has.",
"t": "Key terms"
},
{
"q": "Which of these is an example of an outcome?",
"o": [
"A report is delivered",
"Staff can work securely from home",
"A new account is created",
"A server is installed"
],
"a": 1,
"e": "The others are outputs; the outcome is the result the consumer wants.",
"t": "Key terms"
},
{
"q": "Which dimension covers contracts and relationships with other organizations?",
"o": [
"Organizations and people",
"Information and technology",
"Partners and suppliers",
"Value streams and processes"
],
"a": 2,
"e": "Partners and suppliers covers external providers and contracts.",
"t": "Four dimensions"
},
{
"q": "Which dimension includes data, applications and infrastructure?",
"o": [
"Information and technology",
"Organizations and people",
"Partners and suppliers",
"Value streams and processes"
],
"a": 0,
"e": "Information and technology covers data, applications and infrastructure.",
"t": "Four dimensions"
},
{
"q": "Which of these is NOT one of the four dimensions?",
"o": [
"Organizations and people",
"Information and technology",
"Partners and suppliers",
"Governance and compliance"
],
"a": 3,
"e": "The fourth dimension is value streams and processes.",
"t": "Four dimensions"
},
{
"q": "Which model helps to analyse the external factors that affect the four dimensions?",
"o": [
"RACI",
"PESTLE",
"The continual improvement model",
"A service level agreement"
],
"a": 1,
"e": "PESTLE: political, economic, social, technological, legal and environmental.",
"t": "Four dimensions"
},
{
"q": "Which lifecycle activity identifies opportunities, needs and requirements?",
"o": [
"Design",
"Build",
"Support",
"Discover"
],
"a": 3,
"e": "Discover finds what consumers need.",
"t": "Product and service lifecycle"
},
{
"q": "Which lifecycle activity obtains resources, such as buying components or services from suppliers?",
"o": [
"Acquire",
"Deliver",
"Transition",
"Operate"
],
"a": 0,
"e": "Acquire obtains the resources that are needed.",
"t": "Product and service lifecycle"
},
{
"q": "Which lifecycle activity helps users when they have issues or questions?",
"o": [
"Design",
"Support",
"Discover",
"Build"
],
"a": 1,
"e": "Support helps users with issues and questions.",
"t": "Product and service lifecycle"
},
{
"q": "Which lifecycle activity creates and tests the components of a product or service?",
"o": [
"Discover",
"Operate",
"Build",
"Deliver"
],
"a": 2,
"e": "Build develops and tests the components.",
"t": "Product and service lifecycle"
},
{
"q": "What is the purpose of the service value system?",
"o": [
"To list all IT services",
"To replace management practices",
"To manage supplier contracts",
"To show how all components and activities work together to create value"
],
"a": 3,
"e": "The value system turns opportunity and demand into value.",
"t": "Value system"
},
{
"q": "What are the inputs to the service value system?",
"o": [
"Opportunity and demand",
"Value and outcomes",
"Practices and governance",
"Products and services"
],
"a": 0,
"e": "Opportunity and demand go in; value comes out.",
"t": "Value system"
},
{
"q": "Which guiding principle says to use existing services, processes and tools before building something new?",
"o": [
"Focus on value",
"Optimize and automate",
"Start where you are",
"Keep it simple and practical"
],
"a": 2,
"e": "Start where you are: assess what already exists.",
"t": "Value system"
},
{
"q": "Which guiding principle recommends working in small steps and checking results after each one?",
"o": [
"Progress iteratively with feedback",
"Think and work holistically",
"Collaborate and promote visibility",
"Focus on value"
],
"a": 0,
"e": "Small steps with feedback reduce risk.",
"t": "Value system"
},
{
"q": "Which guiding principle encourages teams to share information and work together?",
"o": [
"Keep it simple and practical",
"Collaborate and promote visibility",
"Start where you are",
"Optimize and automate"
],
"a": 1,
"e": "Collaboration and visibility build trust and better decisions.",
"t": "Value system"
},
{
"q": "Which guiding principle says to understand how the whole system works, not just one part?",
"o": [
"Focus on value",
"Progress iteratively with feedback",
"Optimize and automate",
"Think and work holistically"
],
"a": 3,
"e": "No part of a service works on its own.",
"t": "Value system"
},
{
"q": "Which guiding principle says to remove steps that do not add value?",
"o": [
"Keep it simple and practical",
"Start where you are",
"Think and work holistically",
"Collaborate and promote visibility"
],
"a": 0,
"e": "If a step adds no value, remove it.",
"t": "Value system"
},
{
"q": "Which guiding principle says to improve a process before you automate it?",
"o": [
"Focus on value",
"Start where you are",
"Optimize and automate",
"Progress iteratively with feedback"
],
"a": 2,
"e": "Optimize first, then automate.",
"t": "Value system"
},
{
"q": "Which guiding principle says that everything an organization does should link back to value for stakeholders?",
"o": [
"Keep it simple and practical",
"Focus on value",
"Think and work holistically",
"Optimize and automate"
],
"a": 1,
"e": "Focus on value is the first guiding principle.",
"t": "Value system"
},
{
"q": "How many guiding principles does ITIL have?",
"o": [
"Four",
"Five",
"Eight",
"Seven"
],
"a": 3,
"e": "There are seven guiding principles.",
"t": "Value system"
},
{
"q": "Which are activities of governance? 1. Evaluate 2. Direct 3. Monitor 4. Acquire",
"o": [
"1, 2 and 3",
"1, 2 and 4",
"2, 3 and 4",
"1, 3 and 4"
],
"a": 0,
"e": "Governance evaluates, directs and monitors. Acquire is a lifecycle activity.",
"t": "Value system"
},
{
"q": "In ITIL Version 5, what makes up the value chain?",
"o": [
"The four dimensions",
"The seven guiding principles",
"The eight activities of the product and service lifecycle",
"The governance activities"
],
"a": 2,
"e": "Discover, design, acquire, build, transition, operate, deliver and support.",
"t": "Value system"
},
{
"q": "What is a practice?",
"o": [
"A set of organizational resources designed for performing work or accomplishing an objective",
"A one-time project",
"A rule set by a regulator",
"A type of service level agreement"
],
"a": 0,
"e": "Practices are toolkits the value chain activities use.",
"t": "Value system"
},
{
"q": "Which is the first step of the continual improvement model?",
"o": [
"Where are we now?",
"Take action",
"What is the vision?",
"Did we get there?"
],
"a": 2,
"e": "The model starts with the vision.",
"t": "Value system"
},
{
"q": "In the continual improvement model, which step comes right after take action?",
"o": [
"Where do we want to be?",
"Did we get there?",
"How do we get there?",
"What is the vision?"
],
"a": 1,
"e": "After acting, check the results.",
"t": "Value system"
},
{
"q": "Which statement about continual improvement is NOT correct?",
"o": [
"It happens at every level of the organization",
"It applies to the whole value system",
"It is only done once a year",
"It uses a seven-step model"
],
"a": 2,
"e": "Continual improvement happens all the time.",
"t": "Value system"
},
{
"q": "What is a value stream?",
"o": [
"A list of all IT assets",
"A series of steps an organization takes to create and deliver products and services to consumers",
"A team's reporting lines",
"A budget for a project"
],
"a": 1,
"e": "A value stream is a path through the activities for one type of demand.",
"t": "Value stream mapping"
},
{
"q": "In a value stream map, a long wait between two steps is an example of what?",
"o": [
"Value",
"Utility",
"Waste",
"Warranty"
],
"a": 2,
"e": "Delays are waste that value stream mapping helps to remove.",
"t": "Value stream mapping"
},
{
"q": "Which of these is NOT a good practice for responsible AI?",
"o": [
"Human oversight of important decisions",
"Being transparent about how AI is used",
"Protecting personal data",
"Letting AI make all decisions without review"
],
"a": 3,
"e": "People must stay accountable for important decisions.",
"t": "ITIL and AI"
},
{
"q": "How do DevOps and ITIL work together?",
"o": [
"DevOps replaces ITIL",
"DevOps speeds up delivery, while ITIL practices such as change enablement keep it controlled",
"ITIL replaces DevOps",
"They cannot be used together"
],
"a": 1,
"e": "The two frameworks complement each other.",
"t": "Other frameworks"
}
]
};
/* ServiceNow CAD exam preparation quizzes */
QUIZZES["servicenow.2.x3"] = {"type": "mcq", "color": "#62d84e", "title": "ServiceNow CAD · Practice Questions · 20 questions across the 6 exam domains", "items": [{"t": "Application user interface", "q": "Which client script type runs when a form opens?", "o": ["onLoad", "onCellEdit", "onChange", "onSubmit"], "a": 0, "e": "onLoad runs once when the form loads. onChange runs when a field value changes."}, {"t": "Application user interface", "q": "Which g_form method makes a field mandatory on the form?", "o": ["g_form.addInfoMessage('field')", "g_form.setMandatory('field', true)", "g_form.setValue('field', true)", "g_form.setDisplay('field', true)"], "a": 1, "e": "setMandatory(field, true) makes the field required. setDisplay shows or hides it."}, {"t": "Application user interface", "q": "Which g_user property gives the sys_id of the logged-in user in a client script?", "o": ["g_user.firstName", "g_user.hasRole()", "g_user.userID", "g_user.userName"], "a": 2, "e": "userID is the sys_id. userName is the login name."}, {"t": "Application user interface", "q": "An onSubmit client script returns false. What happens?", "o": ["The user is logged out", "The record is saved anyway", "The form reloads", "The form submission is cancelled"], "a": 3, "e": "Returning false from onSubmit stops the save, for example when a check fails."}, {"t": "Application automation", "q": "You want to change a field on the current record before it is saved, without an extra database update. Which business rule should you use?", "o": ["before", "async", "after", "display"], "a": 0, "e": "A before business rule changes current before it is written, so no extra update() is needed."}, {"t": "Application automation", "q": "What is a display business rule mainly used for?", "o": ["Deleting old records", "Filling g_scratchpad with server data for client scripts", "Running a scheduled job", "Sending email"], "a": 1, "e": "Display rules run when a form loads and pass server data to the client through g_scratchpad."}, {"t": "Application automation", "q": "In a GlideRecord script, which method runs the query you built with addQuery()?", "o": ["get()", "insert()", "query()", "next()"], "a": 2, "e": "query() runs it; next() then moves through the results one record at a time."}, {"t": "Designing and creating an application", "q": "Which server-side logging method can you use in a scoped application?", "o": ["console.log()", "alert()", "gs.log()", "gs.info()"], "a": 3, "e": "Scoped apps use gs.info(), gs.warn(), gs.error() and gs.debug(). gs.log() works only in the global scope."}, {"t": "Application automation", "q": "A client script must call a Script Include on the server. What does the Script Include need?", "o": ["To be client callable and extend AbstractAjaxProcessor, called with GlideAjax", "To run as a scheduled job", "To be a business rule", "Nothing special"], "a": 0, "e": "GlideAjax calls a client-callable Script Include that extends AbstractAjaxProcessor."}, {"t": "Security and restricting access", "q": "To read a field, which access controls must the user pass?", "o": ["Only the field-level ACL", "Both the table-level and the field-level ACL", "No ACL, roles are enough", "Only the table-level ACL"], "a": 1, "e": "ServiceNow checks the table ACL first, then the field ACL. The user must pass both."}, {"t": "Security and restricting access", "q": "Which ACL operation decides if a user can make new records in a table?", "o": ["write", "delete", "create", "read"], "a": 2, "e": "The create operation controls new records; write controls changes to existing ones."}, {"t": "Application user interface", "q": "What does a record producer do?", "o": ["Deletes old records", "Imports Excel files", "Sends email", "Creates a record in a chosen table from a Service Catalog form"], "a": 3, "e": "A record producer is a catalog item that creates a record, such as an incident, on a target table."}, {"t": "Application user interface", "q": "Which tool makes fields mandatory, visible or read-only on a form without writing code?", "o": ["UI Policy", "Scheduled job", "Script Include", "Business rule"], "a": 0, "e": "UI policies change field behaviour on the form with conditions and actions, no script needed."}, {"t": "Security and restricting access", "q": "A field must stay mandatory even when records arrive through imports and web services. What should you use?", "o": ["Client script", "Data policy", "UI action", "UI Policy"], "a": 1, "e": "Data policies are enforced on the server, so they also apply to imports and integrations."}, {"t": "Application automation", "q": "How do you fire a custom event from a server script?", "o": ["g_form.fire()", "gs.sendEvent()", "gs.eventQueue()", "current.event()"], "a": 2, "e": "Register the event in the Event Registry, then fire it with gs.eventQueue(name, record, parm1, parm2)."}, {"t": "Working with external data", "q": "In an import, what controls how staging data is copied into the target table?", "o": ["An ACL", "A UI policy", "An update set", "A transform map"], "a": 3, "e": "Data lands in an import set table, then a transform map maps the fields into the target table."}, {"t": "Working with external data", "q": "What does a coalesce field do in a transform map?", "o": ["Updates a matching record instead of creating a new one", "Deletes duplicates after import", "Encrypts the field", "Hides the field"], "a": 0, "e": "If an existing record matches on the coalesce field, it is updated; otherwise a new record is created."}, {"t": "Working with external data", "q": "You need to call an external REST API from a server script. What do you use?", "o": ["GlideAjax", "RESTMessageV2 (Outbound REST Message)", "g_form", "A UI policy"], "a": 1, "e": "sn_ws.RESTMessageV2 sends outbound REST calls; Scripted REST APIs are for incoming calls."}, {"t": "Security and restricting access", "q": "What protects a scoped application's tables and scripts from other applications?", "o": ["Business rules", "Client scripts", "Application scope and cross-scope access rules", "Update sets"], "a": 2, "e": "Application scope isolates the app. Other scopes need permission through cross-scope access settings."}, {"t": "Managing applications", "q": "Which feature lets you test an application automatically, step by step?", "o": ["Delegated development", "Update sets", "Import sets", "Automated Test Framework (ATF)"], "a": 3, "e": "ATF runs recorded test steps, for example open a form, set values, submit and check the result."}]};
QUIZZES["servicenow.2.x4"] = {"type": "mcq", "color": "#62d84e", "title": "ServiceNow CAD · Full Mock Exam · 40 questions · aim for 70% (the real exam has 60 questions in 90 minutes)", "pass": 28, "items": [{"t": "Designing and creating an application", "q": "What happens when you create a new table that extends the Task table?", "o": ["It inherits Task fields such as Number, State and Assigned to", "It replaces the Task table", "It starts empty with no fields", "It can only hold 100 records"], "a": 0, "e": "A child table inherits all fields of its parent table."}, {"t": "Designing and creating an application", "q": "What does a reference field store?", "o": ["A file attachment", "The sys_id of a record in another table", "A copy of the whole other record", "A list of users"], "a": 1, "e": "A reference field stores the sys_id and shows the display value of the referenced record."}, {"t": "Designing and creating an application", "q": "What is dot-walking?", "o": ["Sorting a list", "Moving records between tables", "Reaching fields of a referenced record, for example caller_id.department", "Copying an application"], "a": 2, "e": "Dot-walking follows reference fields to reach fields on related records."}, {"t": "Designing and creating an application", "q": "What is an application menu module?", "o": ["A database table", "An email template", "A server script", "A link in the application navigator that opens a list, form or page"], "a": 3, "e": "Modules are the links under an application menu in the navigator."}, {"t": "Designing and creating an application", "q": "Which statement about application scope is correct?", "o": ["Each scoped app has its own namespace prefix such as x_company_app", "All apps share the same namespace", "Scope removes the need for ACLs", "Scope only applies to client scripts"], "a": 0, "e": "Scoped apps get a unique namespace prefix for their tables and scripts."}, {"t": "Designing and creating an application", "q": "Which roles can see a module in the application menu?", "o": ["Everyone, always", "The roles set on the application menu or module", "Only admins", "Only users who created it"], "a": 1, "e": "Roles on the menu and module control who can see them."}, {"t": "Designing and creating an application", "q": "What is delegated development?", "o": ["Paying another company to build the app", "A type of business rule", "Giving non-admin developers rights to work on a specific application", "Deleting an application"], "a": 2, "e": "Delegated development lets admins grant development permissions for one app to non-admin users."}, {"t": "Application user interface", "q": "Which client script parameters are passed to an onChange script?", "o": ["request and response", "gr and table", "current and previous", "control, oldValue, newValue, isLoading, isTemplate"], "a": 3, "e": "onChange receives control, oldValue, newValue, isLoading and isTemplate."}, {"t": "Application user interface", "q": "Why do many onChange scripts start with 'if (isLoading) return;'?", "o": ["So the script does not run while the form is still loading", "To make it faster on the server", "To stop the form from loading", "To log the user out"], "a": 0, "e": "onChange also fires during form load; this line skips that first run."}, {"t": "Application user interface", "q": "What is a UI action?", "o": ["An email notification", "A button, link or context menu item on a form or list", "A database index", "A scheduled script"], "a": 1, "e": "UI actions add buttons, links and menu items that run client or server code."}, {"t": "Application user interface", "q": "A UI policy has 'Reverse if false' selected. What does it do?", "o": ["Deletes the record", "Runs only on the server", "Undoes its actions when the condition is no longer true", "Runs only once"], "a": 2, "e": "When the condition becomes false, the UI policy reverses its actions."}, {"t": "Application user interface", "q": "Which object passes data from a display business rule to a client script?", "o": ["g_list", "gs", "current", "g_scratchpad"], "a": 3, "e": "The display rule writes to g_scratchpad; client scripts read it."}, {"t": "Application user interface", "q": "How does GlideAjax return its answer to the client without freezing the page?", "o": ["With an asynchronous callback such as getXMLAnswer()", "It writes to a cookie", "It always waits synchronously", "It reloads the page"], "a": 0, "e": "Use asynchronous calls like getXMLAnswer(callback) so the browser does not freeze."}, {"t": "Application user interface", "q": "Which g_form method hides a field and removes the empty space?", "o": ["clearValue", "setDisplay", "setReadOnly", "setVisible"], "a": 1, "e": "setDisplay(field, false) hides it and removes the space; setVisible leaves a gap."}, {"t": "Security and restricting access", "q": "An ACL can check three things. Which list is correct?", "o": ["Users, groups and email", "Table, form and list", "Roles, condition and script", "Color, size and font"], "a": 2, "e": "An ACL can require roles, a condition and a script; all configured parts must pass."}, {"t": "Security and restricting access", "q": "What does an ACL rule named incident.* control?", "o": ["Nothing", "Only the table rows", "Only the Number field", "All fields of the Incident table that have no more specific field ACL"], "a": 3, "e": "table.* is the wildcard field ACL for fields without their own ACL."}, {"t": "Security and restricting access", "q": "Which server method checks if the current user has a role?", "o": ["gs.hasRole('itil')", "gs.isRole('itil')", "g_form.hasRole('itil')", "current.role('itil')"], "a": 0, "e": "gs.hasRole() returns true when the user has that role (admins pass most checks)."}, {"t": "Security and restricting access", "q": "Where do you allow another scoped app to read your app's table?", "o": ["In a client script", "In the table's Application Access settings, such as 'Can read' and 'Accessible from'", "In a UI policy", "In the email log"], "a": 1, "e": "Application Access settings on the table control access from other scopes."}, {"t": "Security and restricting access", "q": "Why is a data policy safer than a UI policy for important rules?", "o": ["It is faster on the form", "It changes colors", "It is enforced on the server for every way data arrives", "It only runs for admins"], "a": 2, "e": "UI policies run only in the browser; data policies also apply to imports and APIs."}, {"t": "Security and restricting access", "q": "A user can see a list of records but every field is empty. What is the most likely cause?", "o": ["The table is deleted", "The application is not installed", "The browser is offline", "Field-level read ACLs fail for that user"], "a": 3, "e": "Passing the table ACL but failing field ACLs shows rows without values."}, {"t": "Security and restricting access", "q": "Which ACL operation controls whether a user can change existing records?", "o": ["write", "read", "create", "report"], "a": 0, "e": "write controls updates to existing records."}, {"t": "Security and restricting access", "q": "In a business rule, which object holds the record values before the update?", "o": ["current", "previous", "g_form", "gs"], "a": 1, "e": "previous holds the old values; current holds the new ones."}, {"t": "Application automation", "q": "Which business rule type runs in the background after the record is saved?", "o": ["after", "display", "async", "before"], "a": 2, "e": "Async rules are queued and run later, so the user does not wait."}, {"t": "Application automation", "q": "Which GlideRecord method stops business rules and workflows from running on an update?", "o": ["setLimit(1)", "orderBy()", "autoSysFields(true)", "setWorkflow(false)"], "a": 3, "e": "setWorkflow(false) skips business rules and other engines for that operation."}, {"t": "Application automation", "q": "Which Flow Designer trigger starts a flow at a fixed time every day?", "o": ["Scheduled trigger", "Inbound email trigger", "Record trigger", "Service Catalog trigger"], "a": 0, "e": "Scheduled triggers run the flow daily, weekly or at a set time."}, {"t": "Application automation", "q": "What is a subflow in Flow Designer?", "o": ["A client script", "A reusable sequence of actions that other flows can call", "An ACL", "An email template"], "a": 1, "e": "Subflows package steps you can reuse from several flows."}, {"t": "Application automation", "q": "What is a spoke in Flow Designer?", "o": ["A type of ACL", "A UI policy", "A scoped set of actions for an app or integration, for example Slack or Jira", "A table"], "a": 2, "e": "Spokes (IntegrationHub) group ready-made actions for a system."}, {"t": "Application automation", "q": "Where are application properties stored and how do you read them?", "o": ["sys_user, with g_user", "sys_email, with gs.eventQueue()", "incident, with current", "sys_properties, with gs.getProperty()"], "a": 3, "e": "Properties live in sys_properties and are read with gs.getProperty('name', default)."}, {"t": "Application automation", "q": "What is a Script Include mainly used for?", "o": ["Reusable server-side code such as classes and functions", "Styling forms", "Importing CSV files", "Sending SMS only"], "a": 0, "e": "Script Includes hold reusable server code that other scripts call."}, {"t": "Application automation", "q": "Which record runs a script automatically on a schedule, for example every night?", "o": ["Client script", "Scheduled Script Execution (scheduled job)", "Record producer", "UI policy"], "a": 1, "e": "Scheduled jobs run server scripts at the chosen time and interval."}, {"t": "Application automation", "q": "A notification should be sent when a custom event fires. What do you set on the notification?", "o": ["A client script", "A UI policy", "When to send: Event is fired, with the event name", "A transform map"], "a": 2, "e": "Notifications can trigger on record changes or when a registered event fires."}, {"t": "Working with external data", "q": "Which record processes incoming emails, for example to update a ticket from a reply?", "o": ["UI action", "Outbound REST message", "ACL", "Inbound email action"], "a": 3, "e": "Inbound email actions read incoming mail and create or update records."}, {"t": "Working with external data", "q": "You want external systems to call a custom endpoint in your app. What do you build?", "o": ["Scripted REST API", "UI policy", "Outbound REST Message", "Client script"], "a": 0, "e": "Scripted REST APIs create inbound endpoints with your own logic."}, {"t": "Working with external data", "q": "Which transform map script runs before each row is transformed?", "o": ["onSubmit", "onBefore", "onLoad", "onComplete"], "a": 1, "e": "onBefore runs for each row before it is written; onComplete runs once at the end."}, {"t": "Working with external data", "q": "How can ServiceNow reach systems inside a private company network?", "o": ["Through g_scratchpad", "It cannot", "Through a MID Server", "Through a UI policy"], "a": 2, "e": "A MID Server runs inside the network and handles integrations and discovery."}, {"t": "Managing applications", "q": "Which is a way to move a scoped application to another instance?", "o": ["Copy the browser cache", "Export the CSS", "Email the tables", "Publish it to the application repository or Store, or use source control"], "a": 3, "e": "Scoped apps are delivered through the app repository, the Store, update sets or source control."}, {"t": "Managing applications", "q": "Why link an application to a Git repository?", "o": ["To track versions and work in branches with source control", "To create ACLs automatically", "To speed up the form", "To delete old records"], "a": 0, "e": "Source control integration keeps app versions and supports team development."}, {"t": "Managing applications", "q": "What are application files?", "o": ["User passwords", "The records that make up an app, such as tables, scripts and forms", "Excel imports", "Email attachments"], "a": 1, "e": "Every configuration record of the app is an application file tracked in its scope."}, {"t": "Managing applications", "q": "What should you do before you publish a new app version?", "o": ["Delete all ACLs", "Remove the scope", "Run your ATF tests and review the app", "Turn off all business rules"], "a": 2, "e": "Test with ATF and review changes before publishing a version."}, {"t": "Managing applications", "q": "In ATF, what is a test suite?", "o": ["A role", "A business rule", "A single form field", "A group of tests that run together"], "a": 3, "e": "Test suites group tests so you can run them in one go, for example after an upgrade."}]};

/* ServiceNow CAD: one 5-question quiz per lesson (from the lesson videos, timestamps point to the video) */
QUIZZES["servicenow.2.1"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.1 · Application Design, Scope & Modules", "items": [{"q": "What should you understand BEFORE opening ServiceNow Studio or App Engine Studio?", "o": ["Which theme and colours the application will use", "How many modules the application will have", "Who has the problem, what they want to achieve, what must be recorded and what happens after submission", "Which JavaScript libraries you will use"], "a": 2, "e": "Every useful application starts with a problem, not with a script. (video 0:04)"}, {"q": "Which kind of application is NOT a natural fit for ServiceNow?", "o": ["A graphics-heavy game", "A process with tasks and notifications", "A process that needs access control and integrations", "An equipment request process with approvals"], "a": 0, "e": "ServiceNow suits processes with records, tasks, approvals, notifications, access control and integrations. A graphics-heavy game is not a natural fit. (video 0:46)"}, {"q": "What does application scope control?", "o": ["What each user is allowed to read and write", "How often scheduled jobs run", "The colour of the application menu", "The boundary around application artifacts and access between applications"], "a": 3, "e": "Scope organizes development, avoids naming conflicts and controls interactions between applications. Roles and ACLs decide what users can do. (video 1:17, 1:44)"}, {"q": "What is a module?", "o": ["A navigation entry that opens a list, form or application function", "The table where records are stored", "A type of Business Rule", "A security rule for a field"], "a": 0, "e": "The module is not where the data is stored. The table stores the records, and the module gives users a way to reach them. (video 2:05)"}, {"q": "What is the recommended approach for the first version of an application?", "o": ["Add every feature users might want later", "Keep it small and build only what is needed to complete the process", "Start with the reports, then add tables", "Copy another application and change the labels"], "a": 1, "e": "Extra features increase complexity and create more things to test and maintain. (video 2:51)"}]};
QUIZZES["servicenow.2.2"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.2 · Data Models, Tables & Relationships", "items": [{"q": "In ServiceNow, what is a record?", "o": ["A list of tables", "A navigation module", "A column in a table", "One individual entry in a table"], "a": 3, "e": "A table defines the type of information, a record is one entry in that table, and fields are the properties that describe the record. (video 0:19)"}, {"q": "Which field type points to a record in another table?", "o": ["Choice", "String", "Reference", "Integer"], "a": 2, "e": "A reference field points to a record in another table. (video 0:52)"}, {"q": "Why is a reference to the User table usually better than typing the employee's name as text?", "o": ["Text fields cannot be shown on forms", "It connects the request to the user record and avoids copying data that can become outdated", "Reference fields are faster to type", "Text fields cannot be reported on"], "a": 1, "e": "If the employee changes their name, old text values become outdated, and copying email, department and manager duplicates data that already exists. (video 1:15)"}, {"q": "One employee can submit many equipment requests. What type of relationship is this?", "o": ["One-to-one", "No relationship", "One-to-many", "Many-to-many"], "a": 2, "e": "One employee to many requests is a one-to-many relationship. (video 1:44)"}, {"q": "What does table extension mean?", "o": ["A table gets more rows", "Two tables are merged into one", "A child table inherits fields and behaviour from a parent table", "A table is copied to another instance"], "a": 2, "e": "A child table inherits fields and behaviour from a parent table. Do not extend a table just because you can. (video 2:08)"}]};
QUIZZES["servicenow.2.3"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.3 · Forms, Lists, UI Actions & Record Producers", "items": [{"q": "What is the main difference between a list and a form?", "o": ["Forms cannot be configured", "Lists are only for administrators", "A list shows multiple records and a form shows one record", "A list shows one record and a form shows many"], "a": 2, "e": "A list displays multiple records from a table. A form displays one record. (video 0:18, 0:37)"}, {"q": "Why is hiding a field on a form NOT a security control?", "o": ["Forms cannot hide fields", "Hidden fields are visible to everyone in reports only", "Hidden fields are deleted from the table", "A user might still reach the data through another interface or API, so ACLs must enforce access"], "a": 3, "e": "Hiding a field is not security. Use ACLs to enforce access. (video 0:52)"}, {"q": "What does a UI Action add?", "o": ["A scheduled job", "A new table", "A button, link or context-menu option", "A new user role"], "a": 2, "e": "A UI Action adds an action such as a button, link or context-menu option. Important rules must still be enforced on the server. (video 1:24)"}, {"q": "What does a Record Producer do?", "o": ["Gives a catalog-style interface that creates a record in a target table", "Exports records to Excel", "Sends email notifications", "Deletes old records"], "a": 0, "e": "A Record Producer lets users submit information without exposing the full table form. (video 1:50)"}, {"q": "What is the most important part when building a Record Producer?", "o": ["Using technical field names in labels", "Adding as many questions as possible", "Mapping each variable to the correct target field", "Choosing a nice icon"], "a": 2, "e": "If a variable is not mapped correctly, the record may be created without the information the team needs. (video 2:17)"}]};
QUIZZES["servicenow.2.4"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.4 · Client Scripts, g_form & g_user", "items": [{"q": "When does an onChange Client Script run?", "o": ["When the value of a particular field changes", "When the form is submitted", "When the form loads", "Every night at midnight"], "a": 0, "e": "onLoad runs when the form loads, onChange when a field value changes, onSubmit when the user submits the form. (video 0:19)"}, {"q": "Which Client Script type can allow or prevent a form submission?", "o": ["onSubmit", "onLoad", "onDisplay", "onChange"], "a": 0, "e": "An onSubmit script runs when the user submits the form and can allow or prevent submission. (video 0:19)"}, {"q": "Which g_form method makes a field required?", "o": ["setVisible", "getValue", "setMandatory", "setValue"], "a": 2, "e": "getValue reads, setValue changes, setMandatory makes required, setReadOnly controls editing, setVisible controls display. (video 1:03)"}, {"q": "In a Client Script, which names should you use for fields?", "o": ["The actual internal field names from the table", "Any name, ServiceNow will find the field", "The labels shown to the user", "The module names"], "a": 0, "e": "The script should use the actual internal field names from your table, not the labels. (video 1:35)"}, {"q": "Why must important validation also happen on the server?", "o": ["Client Scripts cannot read field values", "Data can arrive through an API or another route that skips the form script", "Client Scripts are slower", "Server scripts are easier to write"], "a": 1, "e": "Client-side validation improves usability but does not replace server-side validation. (video 2:18)"}]};
QUIZZES["servicenow.2.5"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.5 · Business Rules & GlideRecord", "items": [{"q": "A new Equipment Request has no state. Which Business Rule can set it to Submitted before it is saved?", "o": ["A before insert rule", "An async rule", "A display rule", "An after insert rule"], "a": 0, "e": "A before Business Rule runs before the database operation, so it can validate or set values before saving. (video 0:38)"}, {"q": "Which Business Rule runs in the background so the user is not blocked?", "o": ["Before", "After", "Display", "Asynchronous (async)"], "a": 3, "e": "An asynchronous Business Rule runs in the background for follow-up work that does not need to block the user. (video 0:57)"}, {"q": "What is GlideRecord?", "o": ["A type of ACL", "A reporting tool", "A server-side API for querying and manipulating records", "A client-side form API"], "a": 2, "e": "You create a GlideRecord for a table, add conditions, run the query and process the returned records. (video 1:22)"}, {"q": "Why should GlideRecord queries always use clear conditions?", "o": ["Queries without conditions are not allowed", "An unfiltered query may return a very large number of records and create unnecessary load", "Conditions are needed to show the form", "Conditions make the script shorter"], "a": 1, "e": "Always use clear conditions; unfiltered queries can create unnecessary load. (video 1:38)"}, {"q": "What risk comes from an after Business Rule that updates the same record?", "o": ["The record is deleted", "Nothing, it is always safe", "It can trigger another update and run again and again", "The form stops loading"], "a": 2, "e": "Updating the same record in an after rule can cause repeated execution if the logic is not designed correctly. (video 2:01)"}]};
QUIZZES["servicenow.2.6"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.6 · Application Security & Access Control Lists (ACLs)", "items": [{"q": "What does the principle of least privilege mean?", "o": ["Give every user admin to avoid problems", "Remove all roles from users", "Give access only to managers", "Give each user only the access needed for their responsibilities"], "a": 3, "e": "Give each user only the access required for their responsibilities. (video 0:17)"}, {"q": "Which are common operations an ACL controls?", "o": ["Login and logout", "Print, copy and paste", "Import and export only", "Create, read, write and delete"], "a": 3, "e": "An ACL controls access to a table, record or field for an operation such as create, read, write or delete. (video 0:40)"}, {"q": "A field contains sensitive information. What protects it?", "o": ["Hiding it on the form", "Renaming the field", "A field-level ACL", "Moving it to the bottom of the form"], "a": 2, "e": "Hiding a field on the form is not enough. The ACL must protect the data itself. (video 1:26)"}, {"q": "Why must you test security with non-admin test accounts?", "o": ["Test accounts are faster", "ACLs only apply on weekends", "Administrators often have broad access and do not see the restrictions ordinary users face", "Admin accounts cannot open forms"], "a": 2, "e": "Do not test security only as an administrator. (video 2:24)"}, {"q": "A user cannot open a record they should see. What is the right fix?", "o": ["Give the user admin", "Hide the record from everyone", "Find the exact missing role or ACL condition", "Delete the ACL"], "a": 2, "e": "Do not fix access by granting everyone admin. Inspect active status, roles, groups, table and field ACLs, conditions and scripts. (video 2:24, 2:41)"}]};
QUIZZES["servicenow.2.7"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.7 · Scope, Cross-Scope Access & GlideSystem", "items": [{"q": "What is cross-scope access?", "o": ["An application using an artifact that belongs to another application scope", "Logging in to two instances", "Copying records between tables", "A user opening two forms at once"], "a": 0, "e": "For example, the Equipment Request app calling a Script Include owned by a separate inventory application. (video 0:21)"}, {"q": "An operation is blocked by scope. What should you do first?", "o": ["Delete the target artifact", "Enable broad access for all applications", "Identify the source application, target artifact and exact operation, then grant only what is needed", "Give all users the admin role"], "a": 2, "e": "Do not immediately enable broad access. Grant only the access that is necessary. (video 0:44)"}, {"q": "How are cross-scope access and ACLs different?", "o": ["ACLs only work in the global scope", "Cross-scope access controls user passwords", "Cross-scope access is application-to-application; ACLs control whether a user can access records or fields", "They are the same thing"], "a": 2, "e": "A user's role does not let an application cross a scope boundary, and app access does not give every user access to the data. (video 1:25)"}, {"q": "How is GlideSystem commonly referenced in server-side scripts?", "o": ["gr", "gs", "g_form", "g_user"], "a": 1, "e": "GlideSystem is commonly accessed through the gs object in server-side scripts. (video 1:56)"}, {"q": "Can a role check in a script replace an ACL?", "o": ["No, use ACLs to enforce access to records and fields", "Only in scoped applications", "Yes, always", "Only for read operations"], "a": 0, "e": "A role check in a script is not a replacement for a properly configured ACL. (video 2:24)"}]};
QUIZZES["servicenow.2.8"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.8 · Flow Designer & Workflow Automation", "items": [{"q": "What does a trigger do in Flow Designer?", "o": ["Determines when a flow starts", "Ends a flow", "Stores the flow's data", "Performs the steps of the flow"], "a": 0, "e": "A trigger determines when a flow starts, for example when a new Equipment Request is created. Actions are the steps. (video 0:19)"}, {"q": "Some requests need approval and others do not. What sends each request down the right path?", "o": ["A condition (branch)", "A UI Action", "A data pill", "A module"], "a": 0, "e": "A condition can send each request through the correct path. (video 0:42)"}, {"q": "What is a data pill?", "o": ["An error message", "A reusable flow", "A way to pass information from the trigger and earlier actions into later steps", "A type of approval"], "a": 2, "e": "A data pill may contain a field value, a reference or another type of data. (video 1:03)"}, {"q": "Why use a subflow?", "o": ["To replace triggers", "To make one flow run faster", "To reuse the same automation steps across several flows", "To hide a flow from users"], "a": 2, "e": "A reusable subflow with defined inputs and outputs makes changes easier to maintain. (video 1:29)"}, {"q": "A flow is active. Does that prove it works?", "o": ["No, flows never work the first time", "No, you must test every path: approved, rejected and no approval needed", "Yes, active means tested", "Yes, if it has a trigger"], "a": 1, "e": "A flow being active does not prove that it works correctly. Test every path. (video 2:13)"}]};
QUIZZES["servicenow.2.9"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.9 · Application Properties, Events & Scheduled Jobs", "items": [{"q": "What problem do Application Properties solve?", "o": ["They store user passwords", "They schedule jobs", "They hold configurable values so admins can change settings without editing scripts", "They replace tables"], "a": 2, "e": "A hard-coded value means editing and testing every script; a property can be changed without changing the script. (video 0:17)"}, {"q": "Where should API tokens and passwords be stored?", "o": ["In an ordinary application property", "In the record's description field", "In approved credential and secret-management mechanisms", "In a Client Script"], "a": 2, "e": "Do not store passwords, API tokens or other secrets in ordinary application properties. (video 0:40)"}, {"q": "What is an Event?", "o": ["A type of table", "A scheduled report", "A signal that something happened, which another part of the platform can respond to", "A form layout"], "a": 2, "e": "For example, when a request is approved, a script may queue an event, and a handler or notification responds. (video 0:56)"}, {"q": "How is a Scheduled Job different from a record-triggered flow?", "o": ["Record-triggered flows run every night", "There is no difference", "Scheduled jobs only run once", "A scheduled job starts at its configured time; a record-triggered flow starts when a record event occurs"], "a": 3, "e": "Choose the feature that matches the requirement. (video 1:33)"}, {"q": "Which practice keeps scheduled jobs safe?", "o": ["Never log anything", "Query the whole table every minute", "Run them as often as possible", "Use filters, limit the work, make them safe to run more than once, and log outcomes"], "a": 3, "e": "A job that runs too often or queries a huge table can affect performance. (video 1:47)"}]};
QUIZZES["servicenow.2.10"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.10 · Script Includes & Reusable Utilities", "items": [{"q": "What does a Script Include provide?", "o": ["A navigation module", "Reusable server-side JavaScript that other server-side scripts can call", "A new form layout", "A client-side validation rule"], "a": 1, "e": "A Script Include can contain functions or classes that other server-side scripts call. (video 0:24)"}, {"q": "Why use a Script Include instead of copying logic into many Business Rules?", "o": ["It avoids duplication, so a change is made in one place", "Copies run faster", "Business Rules cannot run JavaScript", "Script Includes do not need testing"], "a": 0, "e": "Copying logic means you must remember to update every copy when the requirement changes. (video 0:04, 0:46)"}, {"q": "Which is a sign of a good utility function?", "o": ["It updates records whenever it is called", "Hidden side effects such as sending emails", "It ignores missing values", "A clear purpose, meaningful names, defined inputs and predictable outputs"], "a": 3, "e": "A function that sounds like a check should not unexpectedly update records or send emails. (video 1:07)"}, {"q": "Why is client-callable access sensitive?", "o": ["It only works in global scope", "Exposing a server-side function more widely can create a security risk", "Client-callable scripts cannot return values", "It makes the script slower"], "a": 1, "e": "Validate inputs and return only information the caller is allowed to receive. (video 1:27, 1:49)"}, {"q": "A Script Include cannot be called. What should you check?", "o": ["The theme of the instance", "That it is active, the name is correct, the scope is right and the access settings allow the call", "The email server", "Only the form layout"], "a": 1, "e": "If it is client-callable, also confirm it uses the supported client-callable pattern. (video 2:06)"}]};
QUIZZES["servicenow.2.11"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.11 · Sending & Receiving Email", "items": [{"q": "What does an outbound notification define?", "o": ["When a message is sent, who receives it and what it contains", "How inbound emails are filtered", "Which users can log in", "Only the subject line"], "a": 0, "e": "A notification defines when, who and what. (video 0:19)"}, {"q": "A user needs protected details. What should the email do?", "o": ["Direct the user to sign in to ServiceNow", "Attach the full record as a file", "Include all the sensitive details in the body", "Send the details to the whole group"], "a": 0, "e": "Avoid placing sensitive information in the email body. (video 1:03)"}, {"q": "What can inbound email processing do?", "o": ["Only delete emails", "Send outbound notifications only", "Change user passwords automatically", "Use the sender, subject and body to create or update a record"], "a": 3, "e": "A message arrives and ServiceNow may use its sender, subject and body to create or update a record. (video 1:20)"}, {"q": "Why is inbound email treated as untrusted input?", "o": ["Inbound email is encrypted", "Arriving at a company mailbox does not make it safe; sender and content must be validated", "It is always spam", "ServiceNow cannot read email"], "a": 1, "e": "Do not allow an arbitrary email to approve an expensive request or change sensitive information. (video 1:37)"}, {"q": "A notification email did not arrive. What should you check FIRST?", "o": ["Whether the notification condition was met", "The user's password", "The import set", "The form layout"], "a": 0, "e": "Then check the recipient, whether the email record was generated, and whether delivery was blocked or failed. (video 1:56)"}]};
QUIZZES["servicenow.2.12"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.12 · Importing CSV & Excel Data", "items": [{"q": "What is an import set?", "o": ["A type of report", "The final application table", "A staging area where incoming rows are loaded before they reach the target table", "A user group"], "a": 2, "e": "This gives the developer a chance to inspect and transform the data. (video 0:25)"}, {"q": "What does a Transform Map do?", "o": ["Deletes duplicate users", "Creates a new instance", "Defines how staged data moves into the target table", "Sends email"], "a": 2, "e": "Field maps inside it connect source columns to target fields. (video 0:43)"}, {"q": "What does coalesce help determine?", "o": ["Whether an incoming row matches an existing record, so it can update instead of creating a duplicate", "Which users can import", "The colour of the imported records", "How many rows the file has"], "a": 0, "e": "It is only safe when the coalesce field is a reliable, unique identifier. (video 1:04)"}, {"q": "What is true about Auto Map Matching Fields?", "o": ["It only works with Excel", "It deletes unmatched fields", "It guarantees every mapping is correct", "It is a convenience; you must still review every mapping"], "a": 3, "e": "It is a convenience, not a guarantee. (video 1:24)"}, {"q": "Why start with a small sample import?", "o": ["To skip the Transform Map", "Small imports are free", "To verify the result, transform history and errors before importing a larger dataset", "Large files are not supported"], "a": 2, "e": "Import a few fictional records, verify, then consider a larger dataset. (video 1:57)"}]};
QUIZZES["servicenow.2.13"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.13 · REST APIs & External Integrations", "items": [{"q": "Which HTTP method is commonly used to retrieve information?", "o": ["DELETE", "GET", "POST", "PATCH"], "a": 1, "e": "GET retrieves information; POST creates a resource or submits data. (video 0:47)"}, {"q": "Which of these is part of a REST request?", "o": ["Table, record and field", "Endpoint, HTTP method, headers and body", "Trigger, action and data pill", "Form, list and module"], "a": 1, "e": "The endpoint identifies the resource, the method the action, headers the metadata, and the body the data. (video 0:26)"}, {"q": "What does a 4xx response generally indicate?", "o": ["A slow network only", "A server-side problem", "Success", "A problem with the request or authorization"], "a": 3, "e": "2xx is success, 4xx points to the request or authorization, 5xx to a server-side problem. (video 1:18)"}, {"q": "Where should integration passwords, client secrets and tokens be kept?", "o": ["In the request body of every call", "In approved credential storage, using least-privilege integration accounts", "Directly in scripts", "In an email to the developer"], "a": 1, "e": "Never place passwords, client secrets or tokens directly in scripts. (video 1:51)"}, {"q": "Why be careful when retrying a POST that creates records?", "o": ["POST deletes data", "Retries always fail", "If the first request succeeded but the response was lost, a retry may create a duplicate", "POST cannot be retried"], "a": 2, "e": "Use idempotency or duplicate-prevention mechanisms when the API supports them. (video 3:04)"}]};
QUIZZES["servicenow.2.14"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.14 · Testing, Debugging & Troubleshooting", "items": [{"q": "Where should test cases come from?", "o": ["Only the error log", "Random clicks in the instance", "The business requirements, turned into test cases", "The list of modules"], "a": 2, "e": "Start with the business requirements and turn each one into a test case. (video 0:23)"}, {"q": "Which is an edge case you should test?", "o": ["A required field left empty or an approval that is rejected", "Opening the home page", "Only the normal path", "Changing the instance theme"], "a": 0, "e": "Test the normal path and edge cases: empty fields, invalid values, rejection, missing approver, unavailable integration, missing permission. (video 0:48)"}, {"q": "What is regression testing?", "o": ["Testing only new features", "Checking that a change has not broken something that worked before", "Testing with real customer data", "Testing only as an administrator"], "a": 1, "e": "ServiceNow's Automated Test Framework (ATF) can automate repeatable regression tests. (video 2:09)"}, {"q": "A flow fails. What should you inspect?", "o": ["Only the module name", "The user's profile picture", "Its execution details, to find the exact action that failed", "Nothing, recreate the flow"], "a": 2, "e": "For a flow, inspect its execution details and identify the exact action that failed. (video 1:24)"}, {"q": "Which is part of a good debugging process?", "o": ["Skip retesting if the error disappears", "Reproduce the problem, compare expected vs actual, change one thing at a time, retest and document", "Test only as admin", "Change many things at once to save time"], "a": 1, "e": "A good debugging process is structured. (video 2:34)"}]};
QUIZZES["servicenow.2.15"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.15 · Managing, Reviewing & Delivering Applications", "items": [{"q": "What should you review before installing an application?", "o": ["Nothing if it comes from a colleague", "Only the number of tables", "Only its name", "Its source, version, dependencies, compatibility and permissions"], "a": 3, "e": "Do not install unknown applications into a production environment. (video 0:23)"}, {"q": "What does Delegated Development allow?", "o": ["Automatic deployment to production", "Everyone gets unrestricted admin", "Developers can skip code review", "Controlled development responsibilities without giving everyone unrestricted admin access"], "a": 3, "e": "A delegated developer should receive only the access needed for the assigned application and tasks. (video 0:43)"}, {"q": "In Git, what is a branch?", "o": ["A deleted file", "A record of one set of changes", "A conflict between two changes", "A separate line of development"], "a": 3, "e": "A commit records a set of changes, a branch is a separate line of development, a merge conflict happens when changes cannot be combined automatically. (video 1:27)"}, {"q": "What might a code reviewer check in the Equipment Request app?", "o": ["Input validation, filtered GlideRecord queries, ACLs that grant too much, and rejection handling in flows", "The number of modules", "The colour of the buttons", "Only spelling in labels"], "a": 0, "e": "A reviewer examines changes for correctness, security, performance and maintainability. (video 1:03)"}, {"q": "The app worked in development. Is it safe to skip testing after deploying to another instance?", "o": ["Only if it has no flows", "Yes, it already passed", "No, configuration can differ between instances, so verify again", "Yes, if Git was used"], "a": 2, "e": "A successful test in development does not guarantee that deployment will work everywhere. (video 2:27)"}]};
QUIZZES["servicenow.2.x1"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.E1 · Understanding the CAD Exam", "items": [{"q": "How many domains are in the CAD exam blueprint (January 2026)?", "o": ["Five", "Six", "Four", "Eight"], "a": 1, "e": "The exam is divided into six domains. (video 0:51)"}, {"q": "Which domains are each worth 20 percent?", "o": ["Working with External Data and Managing Applications", "Designing and Creating an Application, Application User Interface, Security and Restricting Access, Application Automation", "All six domains are 20 percent", "Only Security and Restricting Access"], "a": 1, "e": "The first four domains are 20 percent each (80 percent together); External Data and Managing Applications are 10 percent each. (video 0:51, 2:25)"}, {"q": "How many questions and how much time does the exam have?", "o": ["50 questions, 60 minutes", "100 questions, 90 minutes", "60 questions, 90 minutes", "75 questions, 120 minutes"], "a": 2, "e": "The January 2026 blueprint states 60 questions and 90 minutes. (video 2:39)"}, {"q": "In a multiple-select question, what happens if you choose only some of the correct answers?", "o": ["No partial credit; you must select all correct responses", "You get half the points", "You get partial credit", "The question is skipped"], "a": 0, "e": "You must select all correct responses; partial credit is not provided. (video 2:39)"}, {"q": "Does ServiceNow publish a fixed passing percentage?", "o": ["Yes, it is 80 percent", "No, your score is compared with a cut score that is not publicly shared", "Yes, it is always 70 percent", "Yes, it is 50 percent"], "a": 1, "e": "Do not assume that 70 percent is always the passing score. (video 3:03)"}]};
QUIZZES["servicenow.2.x2"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.E2 · CAD Exam Objectives Checklist", "items": [{"q": "Which domain includes Record Producers?", "o": ["Designing and Creating an Application", "Application Automation", "Managing Applications", "Application User Interface"], "a": 3, "e": "Domain two, Application User Interface, includes forms, Client Scripts, server-side scripts and Record Producers. (video 0:54)"}, {"q": "Which domain includes ACLs and GlideSystem security methods?", "o": ["Application User Interface", "Application Automation", "Security and Restricting Access", "Working with External Data"], "a": 2, "e": "Domain three, Security and Restricting Access (20 percent). (video 1:20)"}, {"q": "Which domain includes Events and Scheduled Script Executions?", "o": ["Designing and Creating an Application", "Application Automation", "Managing Applications", "Working with External Data"], "a": 1, "e": "Domain four, Application Automation, also includes Flow Designer, Application Properties, Script Includes and email. (video 1:44)"}, {"q": "Which domain includes REST integration and importing CSV/Excel data?", "o": ["Security and Restricting Access", "Working with External Data", "Managing Applications", "Application User Interface"], "a": 1, "e": "Domain five, Working with External Data (10 percent). (video 2:08)"}, {"q": "Which domain includes Delegated Development and Git integration?", "o": ["Application Automation", "Managing Applications", "Working with External Data", "Designing and Creating an Application"], "a": 1, "e": "Domain six, Managing Applications (10 percent), also covers downloading and installing applications. (video 2:30)"}]};
QUIZZES["servicenow.2.x5"] = {"type": "mcq", "color": "#62d84e", "title": "Quiz · Lesson 2.E5 · Booking the Exam & Exam Day Tips", "items": [{"q": "According to the January 2026 blueprint, how long do you have after registration to schedule and complete the exam?", "o": ["60 days", "90 days", "One year", "30 days"], "a": 1, "e": "After registration you have 90 days to schedule and complete the exam, and fees are non-refundable. (video 1:14)"}, {"q": "Which two delivery options does the blueprint describe?", "o": ["Email exam or phone exam", "Only at a ServiceNow office", "Only online, without a proctor", "A Pearson test centre or online proctoring through OnVUE"], "a": 3, "e": "Always follow the current instructions in your ServiceNow University account. (video 1:39)"}, {"q": "With 60 questions in 90 minutes, what is the average time per question?", "o": ["About three minutes", "About 30 seconds", "About five minutes", "About one and a half minutes"], "a": 3, "e": "Scenario-based questions may take longer, so manage your time. (video 2:00)"}, {"q": "A question asks how to respond immediately when a field changes on a form. Which feature should you think of?", "o": ["A scheduled job", "An onChange Client Script", "An inbound email action", "A Transform Map"], "a": 1, "e": "For enforcing access to a record, think about ACLs rather than hiding a field. (video 2:38)"}, {"q": "What do certified developers need to do each year to keep the certification?", "o": ["Pass annual maintenance exams (deltas) and pay the Certification Maintenance Program fee", "Build a new application", "Nothing, it never expires", "Retake the full CAD exam"], "a": 0, "e": "Confirm the latest requirements in ServiceNow University. (video 3:39)"}]};

/* ITIL Foundation (Version 5): one 3-question quiz per lesson */
QUIZZES["itil.0.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 0.1 · What Is IT Service Management", "items": [{"q": "What is a service?", "o": ["A device the customer buys and owns", "A software tool used by the IT department", "A contract between two companies", "A way of helping someone get the results they want without managing the costs and risks themselves"], "a": 3, "e": "A service lets the consumer get outcomes while the provider handles specific costs and risks."}, {"q": "Who receives a service?", "o": ["The service provider", "The governing body", "The service consumer", "The supplier"], "a": 2, "e": "The provider delivers the service, and the consumer receives it."}, {"q": "What does IT service management do?", "o": ["It replaces the IT department", "It designs, delivers, manages and improves services so technology creates value", "It only fixes broken computers", "It only buys new hardware"], "a": 1, "e": "ITSM covers the whole journey of a service, not just repairs."}]};
QUIZZES["itil.0.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 0.2 · What Is ITIL", "items": [{"q": "What is ITIL?", "o": ["A programming language", "A strict legal standard", "Best-practice guidance for managing products and services", "A software product"], "a": 2, "e": "ITIL is guidance, not software and not a strict standard."}, {"q": "How should an organization use ITIL?", "o": ["Use it only for hardware", "Adapt the guidance to its own needs", "Copy every page exactly", "Use it only when there is an outage"], "a": 1, "e": "ITIL is meant to be adapted, not copied word for word."}, {"q": "Which is a benefit of ITIL?", "o": ["Free software licenses", "A common language across teams", "Guaranteed zero incidents", "No need for any people"], "a": 1, "e": "Benefits include a common language, better quality, lower cost, controlled risk and continual improvement."}]};
QUIZZES["itil.0.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 0.3 · Why Companies Use ITIL", "items": [{"q": "Which is one of the four main reasons companies choose ITIL?", "o": ["To remove all processes", "To buy more servers", "Consistency, so the experience is the same every time", "To avoid talking to users"], "a": 2, "e": "The four reasons are service quality, consistency, efficiency and business value."}, {"q": "What does efficiency mean here?", "o": ["Less time and money wasted", "More approvals for every task", "Bigger IT budgets", "More meetings"], "a": 0, "e": "Efficiency means doing the work with less waste."}, {"q": "Why does business value matter?", "o": ["IT should help the business reach its goals", "Only the IT manager should benefit", "It does not matter", "IT should work alone"], "a": 0, "e": "ITIL links IT work to business goals."}]};
QUIZZES["itil.0.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 0.4 · ITIL Evolution", "items": [{"q": "When did ITIL start?", "o": ["In 2026", "In the 1960s", "In 2019", "In the 1980s, as a library of best practices"], "a": 3, "e": "ITIL began in the 1980s as a library of best-practice books."}, {"q": "What did ITIL 4 introduce?", "o": ["The service value system and agile thinking", "Only hardware guidance", "Nothing new", "The first ITIL book"], "a": 0, "e": "ITIL 4 brought the value system and modern ways of working."}, {"q": "Which is new in ITIL Version 5?", "o": ["Products, a new lifecycle, value streams and AI", "Dropping the value system", "Removing all guiding principles", "Only a new logo"], "a": 0, "e": "Version 5 adds products, the product and service lifecycle, value streams and AI."}]};
QUIZZES["itil.1.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 1.1 · Products and Services", "items": [{"q": "What is a product?", "o": ["A possible event that could cause harm", "A result for a stakeholder", "A contract", "A configuration of an organization's resources designed to offer value for a consumer"], "a": 3, "e": "This is the ITIL definition of a product."}, {"q": "What is a digital product?", "o": ["Any paper document", "A free product", "A product with no users", "A product built and delivered with digital technology"], "a": 3, "e": "Digital products are built and delivered with digital technology."}, {"q": "A service enables value co-creation by facilitating outcomes without the customer managing what?", "o": ["Their own users", "Their requirements", "Specific costs and risks", "Their budget"], "a": 2, "e": "The provider takes on specific costs and risks for the consumer."}]};
QUIZZES["itil.1.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 1.2 · Service Offerings", "items": [{"q": "What is a service offering?", "o": ["A single incident", "A team of engineers", "A description of one or more services designed for a target consumer group", "A software license only"], "a": 2, "e": "An offering packages services for a target group."}, {"q": "A new laptop given to an employee, who now owns it, is an example of:", "o": ["A service action", "Goods", "Access to resources", "A risk"], "a": 1, "e": "With goods, ownership is transferred to the consumer."}, {"q": "Using cloud storage that you do not own is an example of:", "o": ["Goods", "An output", "Access to resources", "A sponsor"], "a": 2, "e": "With access to resources, ownership is not transferred."}]};
QUIZZES["itil.1.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 1.3 · Value and Value Co-Creation", "items": [{"q": "What is value in ITIL?", "o": ["The perceived benefits, usefulness and importance of something", "The size of the IT team", "The number of servers", "Only the price of a service"], "a": 0, "e": "Value is about perceived benefit, usefulness and importance."}, {"q": "Why is value called subjective?", "o": ["Only IT decides it", "It never changes", "It is always measured in money", "Different people can see different value in the same thing"], "a": 3, "e": "Value depends on who is looking at it."}, {"q": "How is value created?", "o": ["By the consumer alone", "Through active collaboration between providers, consumers and others", "By the supplier alone", "By the provider alone"], "a": 1, "e": "Value is co-created, and both sides gain."}]};
QUIZZES["itil.1.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 1.4 · Service Consumers and Stakeholders", "items": [{"q": "Who authorizes budget for service consumption?", "o": ["The customer", "The user", "The sponsor", "The supplier"], "a": 2, "e": "The sponsor approves the money."}, {"q": "Who defines the requirements for a service and is responsible for its outcomes?", "o": ["The sponsor", "The customer", "The user", "The service desk"], "a": 1, "e": "That is the definition of a customer."}, {"q": "Which statement is correct?", "o": ["One person can never hold more than one role", "Sponsors always use the service", "One person can be customer, user and sponsor at the same time", "Users always pay for services"], "a": 2, "e": "One person can hold all three roles."}]};
QUIZZES["itil.1.5"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 1.5 · Outcomes, Outputs, Costs and Risks", "items": [{"q": "What is an output?", "o": ["A tangible or intangible deliverable of an activity", "A possible harmful event", "Money spent on a resource", "A result for a stakeholder"], "a": 0, "e": "An output is what an activity delivers."}, {"q": "What is an outcome?", "o": ["A risk", "A contract", "A result for a stakeholder, enabled by outputs", "A deliverable of an activity"], "a": 2, "e": "Outcomes are results for stakeholders."}, {"q": "Which statement about services is correct?", "o": ["They can both remove and impose costs and risks", "They never involve risk", "They only add risks", "They only remove costs"], "a": 0, "e": "Services remove some costs and risks and add others."}]};
QUIZZES["itil.1.6"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 1.6 · Utility and Warranty", "items": [{"q": "What is utility?", "o": ["How well a service works", "The service contract", "The functionality a service offers, making it fit for purpose", "The price of a service"], "a": 2, "e": "Utility is what the service does."}, {"q": "A service is available 99.9% of the time. This is part of:", "o": ["Sponsor", "Utility", "Outcome", "Warranty"], "a": 3, "e": "Availability is part of warranty, which makes a service fit for use."}, {"q": "What does a service need to create value?", "o": ["Neither", "Only utility", "Both utility and warranty", "Only warranty"], "a": 2, "e": "A service needs to be fit for purpose and fit for use."}]};
QUIZZES["itil.1.7"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 1.7 · Service Relationships", "items": [{"q": "What is a service relationship?", "o": ["A list of suppliers", "A legal dispute", "A single phone call", "A cooperation between a service provider and a service consumer"], "a": 3, "e": "This is the ITIL definition."}, {"q": "Running the platform and answering support tickets are part of:", "o": ["Sponsorship", "Service provision", "Service consumption", "Governance"], "a": 1, "e": "Provision is what the provider does to provide the service."}, {"q": "The joint activities that keep value co-creation going are called:", "o": ["Procurement", "Service consumption", "Service relationship management", "Incident management"], "a": 2, "e": "Service relationship management is the joint work of both sides."}]};
QUIZZES["itil.1.8"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 1.8 · Key ITIL Terminology Review", "items": [{"q": "In a question, the word 'assurance' usually points to:", "o": ["Warranty", "Utility", "Output", "Sponsor"], "a": 0, "e": "Assurance is a clue word for warranty."}, {"q": "The words 'result for a stakeholder' point to:", "o": ["Outcome", "Output", "Cost", "Product"], "a": 0, "e": "An outcome is a result for a stakeholder."}, {"q": "The word 'functionality' usually points to:", "o": ["Risk", "Utility", "Sponsor", "Warranty"], "a": 1, "e": "Functionality is a clue word for utility."}]};
QUIZZES["itil.2.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.1 · Introduction to the Four Dimensions", "items": [{"q": "Which is NOT one of the four dimensions?", "o": ["Partners and suppliers", "Marketing and sales", "Information and technology", "Organizations and people"], "a": 1, "e": "The fourth dimension is value streams and processes."}, {"q": "A bank buys a new telephone system. Which dimension is most directly involved?", "o": ["Organizations and people", "Partners and suppliers", "Information and technology", "Value streams and processes"], "a": 2, "e": "It is a technology change, but the other dimensions are still affected."}, {"q": "Why should all four dimensions be considered together?", "o": ["Because suppliers decide", "Because the exam says so", "Because only one matters", "Because a change in one usually affects the others"], "a": 3, "e": "The dimensions give a balanced, holistic view."}]};
QUIZZES["itil.2.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.2 · Organizations and People", "items": [{"q": "Which belongs to the organizations and people dimension?", "o": ["Culture and skills", "Supplier contracts", "Servers", "Workflow diagrams"], "a": 0, "e": "This dimension covers structure, roles, skills and culture."}, {"q": "This dimension is mainly about:", "o": ["The humans who make the service work", "The data center", "The contracts", "The technology"], "a": 0, "e": "It is about people and how they are organized."}, {"q": "What supports this dimension?", "o": ["Removing training", "Good leadership and communication", "Fewer roles", "More hardware"], "a": 1, "e": "Leadership and communication support culture and roles."}]};
QUIZZES["itil.2.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.3 · Information and Technology", "items": [{"q": "Which belongs to the information and technology dimension?", "o": ["Job roles", "Supplier contracts", "Corporate culture", "Knowledge articles and applications"], "a": 3, "e": "It covers information, knowledge and technology."}, {"q": "How should technology be chosen?", "o": ["By the cheapest price only", "Carefully, and always in support of value", "By one engineer alone", "Always the newest tool"], "a": 1, "e": "Technology should serve value."}, {"q": "Data security and privacy concerns belong mostly to:", "o": ["Organizations and people", "Value streams and processes", "Partners and suppliers", "Information and technology"], "a": 3, "e": "Managing information safely is part of this dimension."}]};
QUIZZES["itil.2.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.4 · Partners and Suppliers", "items": [{"q": "Which belongs to the partners and suppliers dimension?", "o": ["Contracts with vendors", "Knowledge articles", "Team culture", "A workflow diagram"], "a": 0, "e": "This dimension covers relationships with other organizations."}, {"q": "A bank needs extra agents only during busy holiday weeks. Which sourcing factor is the main reason to use a supplier?", "o": ["External constraints", "Strategic focus", "Corporate culture", "Demand patterns"], "a": 3, "e": "Suppliers can give flexible capacity when demand goes up and down."}, {"q": "If a question mentions vendors and contracts, which dimension is it pointing to?", "o": ["Information and technology", "Partners and suppliers", "Value streams and processes", "Organizations and people"], "a": 1, "e": "Vendors and contracts are clue words for partners and suppliers."}]};
QUIZZES["itil.2.5"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.5 · Value Streams and Processes", "items": [{"q": "A team draws every step from a customer reporting a lost card to the new card arriving. What are they mapping?", "o": ["A single process", "A contract", "A sponsor", "A value stream"], "a": 3, "e": "It is the end-to-end journey that creates value."}, {"q": "What is a process?", "o": ["A supplier", "A budget", "A job role", "A set of interrelated activities that turn inputs into outputs"], "a": 3, "e": "Processes transform inputs into outputs."}, {"q": "What does PESTLE describe?", "o": ["External factors that affect the four dimensions", "Internal team roles", "Exam question types", "Lifecycle activities"], "a": 0, "e": "Political, economic, social, technological, legal and environmental factors."}]};
QUIZZES["itil.3.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 3.1 · Understanding the Product and Service Lifecycle", "items": [{"q": "How many lifecycle activities does ITIL Version 5 describe?", "o": ["Four", "Ten", "Six", "Eight"], "a": 3, "e": "Discover, design, acquire, build, transition, operate, deliver and support."}, {"q": "A team says: we launched the service, so the lifecycle is finished. Is that right?", "o": ["Only for small services", "No, the service must still be operated, delivered, supported and improved", "Yes, it ends at launch", "Yes, unless there is an incident"], "a": 1, "e": "Most of a service's life happens after it goes live."}, {"q": "Which is the first lifecycle activity?", "o": ["Build", "Discover", "Transition", "Design"], "a": 1, "e": "Discover comes first: understand before building."}]};
QUIZZES["itil.3.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 3.2 · Discover", "items": [{"q": "What is discover mainly about?", "o": ["Understanding needs and opportunities before building", "Fixing incidents", "Writing contracts", "Installing laptops"], "a": 0, "e": "Discover is the listening part of the lifecycle."}, {"q": "A team starts buying laptops before talking to anyone. Which activity are they skipping?", "o": ["Transition", "Support", "Operate", "Discover"], "a": 3, "e": "Without discover, they do not know what people need."}, {"q": "Who should be involved in discover?", "o": ["Only the supplier", "Only the IT manager", "Nobody", "The stakeholders affected by the service"], "a": 3, "e": "Stakeholders explain their needs and how they see the problem."}]};
QUIZZES["itil.3.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 3.3 · Design", "items": [{"q": "Design covers:", "o": ["Only the contract", "Products, services and experiences", "Only the price", "Only the technology"], "a": 1, "e": "Design also covers how the experience feels."}, {"q": "Two services both deliver a laptop on day one, but in one people feel welcome and in the other confused. What is different?", "o": ["The supplier", "The laptop price", "The number of servers", "The experience"], "a": 3, "e": "Good design includes the experience, not only the output."}, {"q": "Which activity comes right after discover?", "o": ["Acquire", "Design", "Operate", "Support"], "a": 1, "e": "Needs found in discover are turned into a design."}]};
QUIZZES["itil.3.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 3.4 · Acquire and Build", "items": [{"q": "What does acquire mean?", "o": ["Writing the requirements", "Training users", "Obtaining resources from outside, like laptops and licenses", "Retiring a service"], "a": 2, "e": "Acquire gets what is needed from suppliers."}, {"q": "A cloud platform already offers the workflow you need. What is usually most sensible?", "o": ["Acquire the platform and configure it", "Use email only", "Do nothing", "Build everything from scratch"], "a": 0, "e": "Buying a standard part and configuring it is often faster and cheaper."}, {"q": "What happens in build?", "o": ["The service is retired", "The budget is approved", "The solution is created and configured", "Users are surveyed"], "a": 2, "e": "Build creates and configures the solution."}]};
QUIZZES["itil.3.5"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 3.5 · Transition", "items": [{"q": "What is the key word in transition?", "o": ["Safely", "Cheaply", "Secretly", "Quickly"], "a": 0, "e": "Transition moves new or changed services into live use safely."}, {"q": "Which helps a safe transition?", "o": ["Going live on a busy Friday with no way back", "Telling nobody", "A pilot, a rollback plan and a trained service desk", "Skipping testing"], "a": 2, "e": "Plan, test, prepare support and keep a way back."}, {"q": "What is a release?", "o": ["A complaint", "A version of a service made available for use", "An incident", "A contract"], "a": 1, "e": "Releases are planned and deployed carefully."}]};
QUIZZES["itil.3.6"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 3.6 · Operate, Deliver and Support", "items": [{"q": "An engineer patches the laptop image every month. Which activity is this?", "o": ["Discover", "Operate", "Support", "Deliver"], "a": 1, "e": "Operate keeps the technology and components running."}, {"q": "New starters receive a working laptop and access on day one. Which activity is this?", "o": ["Design", "Operate", "Support", "Deliver"], "a": 3, "e": "Deliver is users receiving the service and its value."}, {"q": "The service desk helps a user who cannot log in. Which activity is this?", "o": ["Deliver", "Acquire", "Operate", "Support"], "a": 3, "e": "Support helps users with issues and questions."}]};
QUIZZES["itil.4.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.1 · Introduction to the ITIL Value System", "items": [{"q": "What are the inputs to the ITIL value system?", "o": ["Governance", "Opportunity and demand", "Practices", "Value"], "a": 1, "e": "Opportunity and demand go in, value comes out."}, {"q": "What is the output of the value system?", "o": ["Contracts", "Value", "Risk", "Demand"], "a": 1, "e": "The system turns opportunity and demand into value."}, {"q": "Which is NOT one of the five components in the middle?", "o": ["Continual improvement", "The four dimensions", "Governance", "Guiding principles"], "a": 1, "e": "The five are guiding principles, governance, value chain, practices and continual improvement."}]};
QUIZZES["itil.4.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.2 · The Seven Guiding Principles", "items": [{"q": "What are the guiding principles?", "o": ["A software tool", "Recommendations that can guide an organization in all circumstances", "Strict rules that must always be followed", "Contract terms"], "a": 1, "e": "They are recommendations, and they work together."}, {"q": "How many guiding principles are there?", "o": ["Four", "Five", "Eight", "Seven"], "a": 3, "e": "There are seven guiding principles."}, {"q": "Which is a guiding principle?", "o": ["Start where you are", "Automate first", "Work in silos", "Build everything new"], "a": 0, "e": "Start where you are is principle 2."}]};
QUIZZES["itil.4.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.3 · Focus on Value", "items": [{"q": "Who decides whether a service creates value?", "o": ["The service provider", "The supplier", "The service consumer", "The IT manager"], "a": 2, "e": "Value is perceived by the consumer."}, {"q": "Which clue words point to focus on value?", "o": ["Reuse, observe", "Small steps, feedback", "Repetitive, manual", "Perceived, experience, who the service is for"], "a": 3, "e": "These words point to principle 1."}, {"q": "What should everything link back to?", "o": ["The biggest budget", "Value for stakeholders", "The IT org chart", "The newest tool"], "a": 1, "e": "Every activity should link back to value."}]};
QUIZZES["itil.4.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.4 · Start Where You Are", "items": [{"q": "A team wants to improve the incident process. What should they do first?", "o": ["Write a new process from scratch", "Fire the team", "Buy a new tool", "Observe how the current process works"], "a": 3, "e": "Start by seeing the current state directly."}, {"q": "Which words point to start where you are?", "o": ["Silos, shared goal", "Small steps, feedback", "Reuse, current state, observe directly", "Optimize first"], "a": 2, "e": "These are clue words for principle 2."}, {"q": "Why reuse what already works?", "o": ["Old things never work", "It is always cheaper to rebuild", "Reuse is not allowed", "It saves time and keeps what has value"], "a": 3, "e": "Do not throw away what already creates value."}]};
QUIZZES["itil.4.5"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.5 · Progress Iteratively with Feedback", "items": [{"q": "A team plans one 18-month project with no reviews until the end. Which principle does this ignore most?", "o": ["Progress iteratively with feedback", "Start where you are", "Focus on value", "Optimize and automate"], "a": 0, "e": "Work should be split into small steps with feedback."}, {"q": "What should happen after each small step?", "o": ["Collect feedback and adjust", "Stop the project", "Add more steps", "Hide the results"], "a": 0, "e": "Feedback guides the next step."}, {"q": "Which words point to this principle?", "o": ["Fewest steps", "Silos, visibility", "Reuse, observe", "Small steps, feedback loop, change direction"], "a": 3, "e": "These are clue words for principle 3."}]};
QUIZZES["itil.4.6"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.6 · Collaborate and Promote Visibility", "items": [{"q": "Which statement about collaboration is correct?", "o": ["Work should be hidden", "People work together toward a shared goal", "Everyone must agree", "One team owns all decisions"], "a": 1, "e": "Collaboration does not mean everyone agrees."}, {"q": "Why make work visible?", "o": ["To blame people", "So people can see problems and make better decisions", "It is not useful", "To create more reports nobody reads"], "a": 1, "e": "Visibility exposes hidden work and delays."}, {"q": "Which word points to this principle?", "o": ["Automate", "Simple", "Reuse", "Silos"], "a": 3, "e": "Breaking silos is about collaboration."}]};
QUIZZES["itil.4.7"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.7 · Think and Work Holistically", "items": [{"q": "A new tool is installed, but nobody trains the service desk and the supplier contract is not updated. Which principle was missed?", "o": ["Keep it simple and practical", "Start where you are", "Think and work holistically", "Focus on value"], "a": 2, "e": "The change ignored people and suppliers."}, {"q": "Which idea helps you think holistically?", "o": ["Working in silos", "The four dimensions", "Ignoring suppliers", "Changing one part only"], "a": 1, "e": "The four dimensions help you see the whole system."}, {"q": "Which words point to this principle?", "o": ["Repetitive tasks", "End to end, the whole system", "Reuse", "Small steps"], "a": 1, "e": "These are clue words for principle 5."}]};
QUIZZES["itil.4.8"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.8 · Keep It Simple and Practical", "items": [{"q": "A team simplifies a process. Which step should they keep?", "o": ["A second copy of the same form", "A report nobody reads", "A security approval required by law", "An extra signature with no purpose"], "a": 2, "e": "Simple does not mean removing controls that protect value."}, {"q": "What does this principle ask for?", "o": ["As many steps as possible", "The fewest steps needed to reach the goal", "No controls at all", "Only new tools"], "a": 1, "e": "Remove what adds no value."}, {"q": "Which words point to this principle?", "o": ["Shared goal", "Remove steps, no value, fewer steps", "Feedback loop", "Observe directly"], "a": 1, "e": "These are clue words for principle 6."}]};
QUIZZES["itil.4.9"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.9 · Optimize and Automate", "items": [{"q": "A process has many unnecessary steps. What should be done first?", "o": ["Hire more people", "Automate it now", "Optimize it, then automate", "Ignore it"], "a": 2, "e": "Automating a poor process only makes a poor result faster."}, {"q": "What should automation not replace?", "o": ["Manual data entry", "Copying data", "Repetitive tasks", "Human judgment where it is needed"], "a": 3, "e": "Use people where judgment is needed."}, {"q": "Which words point to this principle?", "o": ["Repetitive, manual, optimize first", "Whole system", "Reuse", "Perceived value"], "a": 0, "e": "These are clue words for principle 7."}]};
QUIZZES["itil.4.10"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.10 · Governance", "items": [{"q": "Which three activities does the governing body perform?", "o": ["Buy, install, support", "Plan, build, run", "Design, test, release", "Evaluate, direct, monitor"], "a": 3, "e": "Evaluate, direct and monitor is the core of governance."}, {"q": "What is governance?", "o": ["How an organization is directed and controlled", "Buying laptops", "Writing code", "Fixing incidents"], "a": 0, "e": "Governance directs and controls."}, {"q": "Where does governance sit?", "o": ["Inside the ITIL value system, as one of its components", "Only in the service desk", "Only in suppliers", "Outside ITIL"], "a": 0, "e": "Governance is one of the five SVS components."}]};
QUIZZES["itil.4.11"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.11 · The Service Value Chain", "items": [{"q": "In ITIL Version 5, what makes up the value chain?", "o": ["The governing body", "The four dimensions", "The eight activities of the product and service lifecycle", "The seven guiding principles"], "a": 2, "e": "Discover, design, acquire, build, transition, operate, deliver and support."}, {"q": "Do the value chain activities always run in one fixed order?", "o": ["Only in large companies", "Yes, always", "No, they can run in different orders and more than once", "Only during audits"], "a": 2, "e": "Different combinations form different value streams."}, {"q": "What do the activities use to do their work?", "o": ["Only contracts", "Only budgets", "Practices", "Nothing"], "a": 2, "e": "Practices, like the service desk, support many activities."}]};
QUIZZES["itil.4.12"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 4.12 · Management Practices and Continual Improvement", "items": [{"q": "What is a practice?", "o": ["A single task", "A set of organizational resources designed for performing work or accomplishing an objective", "A contract", "A job title"], "a": 1, "e": "This is the ITIL definition of a practice."}, {"q": "In the continual improvement model, which step comes right after 'where are we now?'", "o": ["What is the vision?", "Take action", "Where do we want to be?", "Did we get there?"], "a": 2, "e": "The order is vision, now, want to be, how, action, did we get there, momentum."}, {"q": "How many steps does the continual improvement model have?", "o": ["Five", "Seven", "Three", "Nine"], "a": 1, "e": "The model has seven steps, then the loop starts again."}]};
QUIZZES["itil.5.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 5.1 · What Is a Value Stream", "items": [{"q": "What is a value stream?", "o": ["A team that manages one service", "A series of steps to create and deliver products and services to users", "A list of practices", "A contract"], "a": 1, "e": "It runs from a trigger to value."}, {"q": "How does a value stream start and end?", "o": ["Starts with demand, ends with value", "Starts with value, ends with demand", "It has no start", "Starts and ends with a contract"], "a": 0, "e": "A value stream always goes from demand to value."}, {"q": "Why do value streams help?", "o": ["They hide delays", "They replace all teams", "They remove users", "They show work end to end, across teams"], "a": 3, "e": "Seeing the whole journey reveals delays between teams."}]};
QUIZZES["itil.5.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 5.2 · Value Stream Mapping", "items": [{"q": "In a value stream map, what is lead time?", "o": ["The time of one meeting", "Only waiting time", "The total time from trigger to value", "Only working time"], "a": 2, "e": "Lead time is process time plus wait time."}, {"q": "What does a value stream map show?", "o": ["Only the org chart", "Only the tools", "Only costs", "Steps, people, information and time"], "a": 3, "e": "A map shows how work really flows."}, {"q": "Where is most delay often found?", "o": ["In the trigger", "Between teams, in waiting and handoffs", "Inside the fastest step", "Nowhere"], "a": 1, "e": "Waiting between steps is a common source of delay."}]};
QUIZZES["itil.5.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 5.3 · Identifying Waste and Bottlenecks", "items": [{"q": "Work keeps piling up in front of one step. What is that step?", "o": ["A bottleneck", "An outcome", "A sponsor", "A value stream"], "a": 0, "e": "A bottleneck limits the flow of the whole stream."}, {"q": "Which is an example of waste?", "o": ["Rework and manual re-entry of data", "Meeting a user need", "A useful approval", "Delivering value"], "a": 0, "e": "Waste uses time or effort without adding value."}, {"q": "What does a bottleneck limit?", "o": ["Only one user", "Nothing", "Only the budget", "The flow of the whole stream"], "a": 3, "e": "The stream can only move as fast as its slowest step."}]};
QUIZZES["itil.5.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 5.4 · Improving Value Streams", "items": [{"q": "A team has mapped its value stream. What should it do next?", "o": ["Stop measuring", "Hire a new team", "Find the waste and bottleneck, then improve in small steps", "Automate every step at once"], "a": 2, "e": "Improve step by step and measure."}, {"q": "Which approach do value stream improvements follow?", "o": ["Continual improvement: map, find problems, improve, measure, repeat", "Only buying tools", "Only adding staff", "One big change with no checks"], "a": 0, "e": "Improvement is a loop."}, {"q": "Why measure after a change?", "o": ["To blame people", "To check whether it really worked", "It is not needed", "To create paperwork"], "a": 1, "e": "Measurement shows whether the target was reached."}]};
QUIZZES["itil.6.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 6.1 · Introduction to AI in IT Service Management", "items": [{"q": "Which type of AI creates new content, like summaries or code?", "o": ["An AI agent", "Generative AI", "A database", "Machine learning"], "a": 1, "e": "Generative AI creates content."}, {"q": "Which AI can take actions by itself, like routing a ticket?", "o": ["An AI agent", "A sponsor", "Generative AI", "A spreadsheet"], "a": 0, "e": "AI agents can act on their own."}, {"q": "What is the right role of AI in ITSM?", "o": ["Work without any rules", "Only make coffee", "Replace all human judgment", "Support people, with human oversight"], "a": 3, "e": "AI supports people, and oversight is always needed."}]};
QUIZZES["itil.6.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 6.2 · AI in the Product and Service Lifecycle", "items": [{"q": "A developer uses an AI assistant to write code. What must still happen?", "o": ["A person reviews and tests the code", "The code goes straight to production", "The code is deleted", "Nothing"], "a": 0, "e": "People review AI work."}, {"q": "In which lifecycle activities can AI help?", "o": ["None", "Only design", "In all eight activities", "Only support"], "a": 2, "e": "AI can assist across the whole lifecycle."}, {"q": "Which is a risk of AI in the lifecycle?", "o": ["Faster work", "Answers that sound right but are wrong", "Fewer repetitive tasks", "Better knowledge search"], "a": 1, "e": "AI can be confidently wrong, so checks are needed."}]};
QUIZZES["itil.6.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 6.3 · AI in the ITIL Value Chain", "items": [{"q": "A team adds AI to its value stream. Which statement is correct?", "o": ["AI should make every decision alone", "AI can only be used in the service desk", "AI replaces governance", "AI supports many activities and practices, while people stay accountable"], "a": 3, "e": "People remain accountable."}, {"q": "Where can AI support value?", "o": ["Across value chain activities and practices", "Only in hardware", "Nowhere", "Only in contracts"], "a": 0, "e": "AI can help across the whole value stream."}, {"q": "Who is accountable for outcomes when AI is used?", "o": ["People in the organization", "Nobody", "The user only", "The AI tool"], "a": 0, "e": "Accountability stays with people."}]};
QUIZZES["itil.6.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 6.4 · AI Governance", "items": [{"q": "An AI tool assigns work and triggers actions across many systems. Which capability is this?", "o": ["Curation", "Clarification", "Creation", "Coordination"], "a": 3, "e": "Coordination means running workflows."}, {"q": "With 'human in the loop', what happens?", "o": ["There is no person", "A person approves each AI action before it happens", "A person only watches", "AI acts alone"], "a": 1, "e": "Human in the loop means approval before action."}, {"q": "Which is part of responsible AI?", "o": ["Ignoring privacy", "Hiding when AI is used", "Fairness and transparency", "No accountability"], "a": 2, "e": "Responsible AI is fair, transparent, private and accountable."}]};
QUIZZES["itil.7.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 7.1 · Understanding DevOps", "items": [{"q": "What is the main purpose of DevOps?", "o": ["Replace all people with automation", "Remove testing", "Deliver value quickly, safely and often through shared ownership", "Keep development and operations separate"], "a": 2, "e": "DevOps is about culture and collaboration."}, {"q": "What does the DevOps infinity loop show?", "o": ["A one-time project", "A contract", "Continuous delivery and feedback", "An org chart"], "a": 2, "e": "The loop never stops: plan, build, release, operate, learn."}, {"q": "DevOps is mainly about:", "o": ["Only documents", "Only hardware", "Only tools", "Culture and collaboration, supported by automation"], "a": 3, "e": "Tools help, but culture comes first."}]};
QUIZZES["itil.7.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 7.2 · ITIL and DevOps Together", "items": [{"q": "How do ITIL and DevOps relate?", "o": ["ITIL forbids DevOps", "DevOps replaces ITIL", "They are competitors", "They complement each other"], "a": 3, "e": "DevOps brings speed and flow, ITIL gives a full view of value."}, {"q": "Automated, low-risk changes are often treated as:", "o": ["Projects", "Major incidents", "Emergency changes", "Standard changes"], "a": 3, "e": "Low-risk, repeatable changes can be pre-approved as standard changes."}, {"q": "What does ITIL add to DevOps?", "o": ["Slower releases on purpose", "More silos", "Nothing", "A full view of value across the lifecycle"], "a": 3, "e": "ITIL looks at value beyond the development pipeline."}]};
QUIZZES["itil.7.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 7.3 · Understanding PRINCE2", "items": [{"q": "What is PRINCE2?", "o": ["A cloud provider", "A service desk tool", "An ITIL practice", "A method for managing projects in a controlled way"], "a": 3, "e": "PRINCE2 manages projects in controlled stages."}, {"q": "Which statement describes a project?", "o": ["It has no goal", "It is temporary, with a clear start and end, to deliver something specific", "It runs forever", "It is the same as a service"], "a": 1, "e": "Projects are temporary and deliver change."}, {"q": "PRINCE2 is built on:", "o": ["Only tools", "Guiding principles of ITIL", "Only budgets", "Principles, themes and processes"], "a": 3, "e": "These are the main parts of PRINCE2."}]};
QUIZZES["itil.7.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 7.4 · ITIL and PRINCE2 Together", "items": [{"q": "How does project management support service management?", "o": ["It delivers changes in a controlled way, then hands them over to be run as services", "It only manages daily support", "It replaces service management after go-live", "It has no link"], "a": 0, "e": "Projects deliver change, then services run it."}, {"q": "What is the key moment between a project and a service?", "o": ["The audit", "The first invoice", "The handover into live use", "The kickoff meeting"], "a": 2, "e": "At handover the project result becomes a live service."}, {"q": "Which manages a service across its whole lifecycle, before and after a project?", "o": ["PRINCE2 only", "The supplier", "A single sponsor", "ITIL"], "a": 3, "e": "ITIL covers the service end to end."}]};
QUIZZES["itil.e.1"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.E1 · Understanding the ITIL Exam", "items": [{"q": "How many questions does the ITIL Foundation exam have?", "o": ["40", "20", "30", "60"], "a": 0, "e": "40 multiple-choice questions."}, {"q": "How long do you have?", "o": ["30 minutes", "90 minutes", "45 minutes", "60 minutes"], "a": 3, "e": "60 minutes."}, {"q": "You are unsure and time is almost up. What should you do?", "o": ["Pick nothing", "Leave it blank", "Stop the exam", "Choose your best answer, because there is no negative marking"], "a": 3, "e": "You need 26 correct answers, and wrong answers do not cost marks."}]};
QUIZZES["itil.e.2"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.E2 · Official Exam Objectives Checklist", "items": [{"q": "Which exam category carries the most weight?", "o": ["The ITIL value system", "Value stream mapping", "ITIL and AI", "Other frameworks"], "a": 0, "e": "The value system is about 40% of the exam."}, {"q": "About how much of the exam is key terms and definitions?", "o": ["50%", "5%", "10%", "30%"], "a": 3, "e": "Key terms are about 30%."}, {"q": "When should you tick an objective on your checklist?", "o": ["Only on exam day", "Never", "When you can explain it without notes", "When you have read it once"], "a": 2, "e": "Tick it only when you really know it."}]};
QUIZZES["itil.e.3"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.E3 · Key Terms and Definitions Revision", "items": [{"q": "Outputs are produced. Outcomes are:", "o": ["Signed", "Achieved", "Deleted", "Bought"], "a": 1, "e": "Outputs are produced, outcomes are achieved."}, {"q": "Fit for use describes:", "o": ["Output", "Warranty", "Sponsor", "Utility"], "a": 1, "e": "Utility is fit for purpose, warranty is fit for use."}, {"q": "Who uses the service?", "o": ["The user", "The supplier", "The sponsor", "The customer"], "a": 0, "e": "Customers define requirements, users use, sponsors pay."}]};
QUIZZES["itil.e.4"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.E4 · Understanding ITIL Exam Questions", "items": [{"q": "A question asks which statement is NOT correct. What type of question is this?", "o": ["Negative", "Standard", "List", "Missing word"], "a": 0, "e": "NOT asks you to find the false statement."}, {"q": "What should you read twice before looking at the options?", "o": ["The last line of the question", "The first word", "The exam rules", "The answer key"], "a": 0, "e": "The last line tells you what is really being asked."}, {"q": "A missing word question asks you to:", "o": ["Skip the question", "Choose two answers", "Write an essay", "Fill the gap with the correct term"], "a": 3, "e": "Pick the word that completes the sentence correctly."}]};
QUIZZES["itil.e.5"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.E5 · Exam Strategy and Time Management", "items": [{"q": "About how much time do you have per question?", "o": ["About 1.5 minutes", "10 minutes", "5 minutes", "30 seconds"], "a": 0, "e": "60 minutes for 40 questions."}, {"q": "You have spent two minutes on a hard question. What should you do?", "o": ["Restart the exam", "Leave it blank", "Choose your best answer, flag it and move on", "Keep going until sure"], "a": 2, "e": "Keep moving and come back if you have time."}, {"q": "After question 20, about how much time should you have left?", "o": ["10 minutes", "20 minutes", "About 30 minutes", "50 minutes"], "a": 2, "e": "Check the clock at the halfway point."}]};
QUIZZES["itil.e.6"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.E6 · Topic-Based Practice Questions", "items": [{"q": "Which topic should you practise most?", "o": ["AI", "The value system, worth about 40%", "Other frameworks", "Value stream mapping"], "a": 1, "e": "Practise where the most marks are."}, {"q": "What should you do for every wrong answer?", "o": ["Ignore it", "Memorize the letter", "Write down why it was wrong", "Skip the topic"], "a": 2, "e": "Understanding mistakes turns them into learning."}, {"q": "Which framework manages projects in controlled stages?", "o": ["Agile", "Lean", "DevOps", "PRINCE2"], "a": 3, "e": "PRINCE2 is the project method."}]};
QUIZZES["itil.e.8"] = {"type": "mcq", "color": "#a855f7", "title": "Quiz · Lesson 2.E8 · Mock Exam Review and Booking", "items": [{"q": "After your mock exam, what should you do first?", "o": ["Retake it without reading explanations", "Book the exam immediately without review", "Review your score and find your weak topics", "Stop studying"], "a": 2, "e": "Use the results to target your revision."}, {"q": "When should you run the online exam system check?", "o": ["One week after the exam", "At least 24 hours before, and again about 2 hours before", "Only on exam day", "Never"], "a": 1, "e": "Check early, then again close to the exam."}, {"q": "Where can you book the ITIL Foundation exam?", "o": ["It cannot be booked", "With any software store", "Only at a bank", "With PeopleCert or a training organization"], "a": 3, "e": "PeopleCert runs the exam, directly or through training partners."}]};

/* Summaries and quizzes written from the lesson scripts (Nov 2026). Only fills lessons that had none. */
(function () { var S = {"0.4":{"s":"IT is a huge field, so the key is a clear path: learn the fundamentals first (computers, hardware, software, operating systems, networks), then specialise. Practise every week with home labs and free tools, use good resources, and turn what you learn into real, visible skills.","k":["Fundamentals first, like the foundation of a house","Practise regularly with labs and free tools","Learn step by step instead of everything at once","Certifications and projects prove your skills"]},"googleworkspace.0.1":{"s":"Google Workspace (formerly G Suite) is Google's cloud suite for organisations: Gmail, Calendar, Drive, Meet, Chat, Docs, Sheets and Slides, all in the browser and tied to the company domain. Many tickets come from mixing a personal Gmail account with the work account, so always check which account is signed in, and check the Google Workspace Status Dashboard when many users report the same problem.","k":["Cloud service: everything runs in Google's data centers","Work account = company domain, managed by the admin","Check the profile picture to see which account is active","Status Dashboard shows Google-wide outages"]},"googleworkspace.0.2":{"s":"Gmail uses labels instead of folders, and Archive is not Delete: archived mail is still in All Mail. Search with operators (from:, subject:, has:attachment, larger:10M) finds almost anything. For missing email check Spam, then filters, then the sender address; if outside mail fails for everyone, escalate mail delivery. Full storage stops new mail, and attachments over 25 MB are sent as Drive links.","k":["Archive keeps the email; Delete moves it to Bin","Search operators: from:, to:, subject:, has:attachment, larger:","Missing email: Spam, filters, sender, then escalate","Attachments over 25 MB go through Google Drive"]},"googleworkspace.0.3":{"s":"Drive has My Drive, Shared drives, Shared with me, Recent and Bin. Search and the Shared with me view find most lost files. Deleted files stay in the Bin for 30 days and can be restored; after that an admin may help. Version history rolls back unwanted edits. Drive for desktop syncs files in streaming or mirroring mode; when sync fails, check the tray icon, the account, the connection and disk space, then restart the app.","k":["Bin keeps deleted files for 30 days","Version history restores an older copy","Shared drives belong to the team, My Drive to the owner","Sync issues: tray icon, account, internet, disk space"]},"googleworkspace.0.4":{"s":"Users join Meet from Calendar, a link or a code, and set up devices on the preview screen. If nobody can hear them, check mute, then the microphone in Audio settings. A black camera is usually browser or system permission, or another app using it. Freezing points to the network. On a Mac, screen sharing needs Screen Recording permission. Google Chat handles direct messages and spaces; notification problems come from settings, Do not disturb or muted spaces.","k":["Preview screen: test mic, speaker and camera before joining","No sound: mute button, then correct microphone","Black camera: browser and OS permissions","Mac screen share needs Screen Recording permission"]},"googleworkspace.0.5":{"s":"Each file has a Share button with roles (Viewer, Commenter, Editor) and General access (Restricted, the organisation, or anyone with the link). A \"You need access\" page means no permission or the wrong account. View only means the user is a viewer and must request edit access. Suggesting mode, comments, version history, protected ranges in Sheets and Office-file editing are common support topics, and some sharing limits come from admin policy.","k":["Roles: Viewer, Commenter, Editor","\"You need access\": check the account, then Request access","Editing, Suggesting and Viewing modes","Version history shows who changed what"]},"googleworkspace.0.6":{"s":"Account tickets are common and sensitive. Many sign-in problems are not passwords: wrong account, typo, Caps Lock or old saved password. Never ask for a password; verify identity first, then use Forgot password or an admin reset. 2-Step Verification adds a second step; new or lost phones need backup codes, another method or an admin. For a suspicious security alert, change the password, review devices and escalate. Suspended accounts go to the admin.","k":["Never ask a user for their password","Verify identity before any reset","2SV: backup codes help with a new or lost phone","Security alert not from the user: act fast and escalate"]},"googleworkspace.0.7":{"s":"Start with three questions: who is affected, what exactly happens, and since when. Most computer-side problems are browser problems: test a private window, clear cookies and cache, disable extensions and update the browser. Access errors usually mean the wrong account or a bad link. Phone sync issues need account sync and app updates. Slow apps can be the computer. Escalate when many users are affected, every device fails or a service is down.","k":["Three questions: who, what, since when","Browser fixes: Incognito, clear cache/cookies, extensions, update","Access errors: link and account","Escalate wide or service-level problems"]},"googleworkspace.0.8":{"s":"Every ticket follows the same steps: understand the problem, check the basics (account, link, scope), fix, confirm with the user, and document before closing. The scenarios cover a file access request, mail not arriving (check if many users are affected), a Meet audio problem solved in a test call, and a careful password reset with identity checks. If fixes fail, escalate with clear notes.","k":["Five steps: understand, check, fix, confirm, close","Screenshots and test calls speed things up","Security tickets: go slowly, verify identity","Always confirm with the user before closing"]},"servicenow.2.1":{"s":"Every useful application starts with a problem, not a script: who has it, what they want to achieve, what must be recorded and what happens after submission. ServiceNow suits processes with records, tasks, approvals, notifications, access control and integrations. Application scope is the boundary around an app's files and its access to other apps; it is not the same as user roles. A module is a navigation entry that opens a list, form or page. Keep the first version small.","k":["Start from the business problem","Scope = boundary around the app, not user security","Module = navigation link, the table holds the data","Build a small first version"]},"servicenow.2.2":{"s":"A table is like a structured spreadsheet: each record is one entry, and fields describe it. Choosing the right field type matters; a Reference field to the User table is better than typing a name, because it links the real user and avoids copied data going stale. Relationships can be one-to-many or many-to-many, and table extension lets a child table inherit fields from a parent such as Task. A good data model makes forms, scripts, reports and security easier.","k":["Table, record and field","Reference fields link records in other tables","One-to-many and many-to-many relationships","Extend a table only when it really fits"]},"servicenow.2.3":{"s":"A list shows many records; a form shows one. Views give different users different layouts, but hiding a field is not security: ACLs must protect data. UI Actions add buttons, links and context-menu items. A Record Producer is a catalog-style form that creates a record in a target table, and its variables must map to the right fields. Keep the interface focused and test it as a normal user, not only as admin.","k":["List = many records, form = one record","Hiding fields is not security","UI Actions add buttons and links","Record Producers map variables to target fields"]},"servicenow.2.4":{"s":"Client Scripts run in the browser to improve the form experience. onLoad runs when the form opens, onChange when a field changes, and onSubmit when the user saves and can stop the save. g_form reads and changes fields (getValue, setValue, setMandatory, setReadOnly, setVisible) and g_user gives details about the current user. Use internal field names, not labels, and remember client-side checks never replace server-side validation.","k":["onLoad, onChange, onSubmit","g_form controls fields, g_user describes the user","Use internal field names","Validate important rules on the server too"]},"servicenow.2.5":{"s":"Server-side scripts run on the ServiceNow server, whatever way the data arrives. Business Rules run when records are displayed, inserted, updated, deleted or queried. A before rule changes the record before it is saved, an after rule acts on related records after saving, and an async rule runs later in the background. GlideRecord queries and updates records from scripts. Avoid unnecessary current.update() calls that cause recursion.","k":["Before = change the record before saving","After = follow-up actions on other records","Async = background work","GlideRecord: addQuery, query, next, update"]},"servicenow.2.6":{"s":"An app can look perfect and still leak data. Roles describe what a user can do, and Access Control Lists (ACLs) enforce access to tables, records and fields for operations such as read, write, create and delete. Table-level ACLs control the whole record, field-level ACLs control single fields, and an ACL can check roles, conditions and scripts. Apply least privilege and always test as different users, not only admin.","k":["Roles describe capabilities, ACLs enforce access","Table ACLs and field ACLs solve different problems","Operations: read, write, create, delete","Test security as non-admin users"]},"servicenow.2.7":{"s":"Scope keeps applications separate. Cross-scope access happens when one app uses a table or script that belongs to another scope; it is controlled by application access settings and cross-scope privileges. When access is blocked, allow only the specific operation needed instead of opening everything. GlideSystem methods such as gs.hasRole() and gs.getUserID() help script security checks, but they never replace a proper ACL.","k":["Scope controls application boundaries","Cross-scope privileges control app-to-app access","Grant only the access that is needed","gs.hasRole() helps but ACLs still enforce"]},"servicenow.2.8":{"s":"Flow Designer automates work without heavy code. A flow starts from a trigger (record created or updated, schedule, or catalog request) and runs actions such as approvals, record updates and notifications. Conditions and branches decide the path, and data pills pass values from the trigger and earlier steps. Subflows package reusable steps. Test every path and use the execution details to troubleshoot.","k":["Trigger starts the flow","Actions do the work","Data pills pass values between steps","Subflows are reusable"]},"servicenow.2.9":{"s":"Application Properties store configurable values, such as an overdue threshold, so admins can change behaviour without editing code; read them with gs.getProperty(). An Event signals that something happened, is registered in the Event Registry and fired with gs.eventQueue(), and notifications or script actions can respond. Scheduled Jobs run scripts at set times. Name things clearly and test in a non-production instance.","k":["Properties hold configuration","Events signal that something happened","Scheduled jobs run work on a schedule","Test in a non-production instance"]},"servicenow.2.10":{"s":"As an app grows, the same logic is needed in many places. A Script Include holds reusable server-side JavaScript, usually as a class with clear functions, inputs and outputs. Other server scripts call it, and a client-callable Script Include extending AbstractAjaxProcessor can be called from the browser with GlideAjax. Expose only what is needed, and check name, active flag, scope and access settings when a call fails.","k":["Script Includes = reusable server code","Clear names, inputs and outputs","Client callable + GlideAjax for browser calls","Do not expose every function"]},"servicenow.2.11":{"s":"Outbound notifications send email from ServiceNow when a record changes or an event fires; they need a condition, recipients and a clear, short message. Inbound email actions read incoming mail and create or update records, for example from a reply. Never assume inbound mail is safe. Delivery also depends on instance and mail server settings, so check the email logs when messages do not arrive.","k":["Outbound: when to send, who receives, what it says","Inbound email actions create or update records","Treat inbound mail as untrusted","Check email logs for delivery problems"]},"servicenow.2.12":{"s":"Imported data first lands in an import set, a staging table. A Transform Map moves it into the target table through field maps, and Auto Map Matching Fields can help. Coalesce decides whether a row updates an existing record or creates a new one. Inspect the source file, start with a small sample and never upload real personal data into a personal developer instance.","k":["Import set = staging area","Transform Map + field maps","Coalesce = update instead of duplicate","Test with a small, fictional sample"]},"servicenow.2.13":{"s":"Integrations exchange data with other systems, often over REST. A request has an endpoint, a method (GET, POST, PUT, PATCH, DELETE), headers, authentication and usually a JSON body. ServiceNow offers REST Messages for outbound calls, Scripted REST APIs for inbound endpoints and the REST API Explorer to test. Troubleshoot step by step with status codes and logs, and be careful when retrying requests that create records.","k":["GET reads, POST creates, PUT/PATCH update, DELETE removes","Authentication protects the integration","REST API Explorer for testing","Retries can create duplicates"]},"servicenow.2.14":{"s":"An app is not finished when the code saves. Test against the business requirements, the normal path and edge cases, and as different users. Debug client scripts by checking type, table and field names; debug server logic with logs and by checking conditions. Watch for unfiltered queries, recursion, wrong references and missing permissions. The Automated Test Framework (ATF) automates repeatable tests and supports regression testing.","k":["Test requirements, normal path and edge cases","Test as non-admin users","Watch for recursion and unfiltered queries","ATF automates regression tests"]},"servicenow.2.15":{"s":"After testing, an application must be delivered in a controlled way: packaged, published to the app repository or Store, or installed on other instances. Delegated Development gives developers rights on one app without full admin access. Code review catches mistakes, and source control integration with Git tracks versions and branches. Review changes before publishing and verify the app again after deployment.","k":["Controlled publishing and installation","Delegated development = least privilege for developers","Code review before release","Git source control for versions"]},"servicenow.2.x1":{"s":"The ServiceNow Certified Application Developer (CAD) exam checks that you can design, build and deploy apps. The January 2026 blueprint has six domains: Designing and Creating an Application (20%), Application User Interface (20%), Security and Restricting Access (20%), Application Automation (20%), Working with External Data (10%) and Managing Applications (10%). The exam has 60 questions in 90 minutes. The first four domains are 80% of the exam.","k":["Six domains, first four = 80%","60 questions, 90 minutes","Practise in a Personal Developer Instance","Use the official blueprint"]},"servicenow.2.x2":{"s":"This lesson turns the CAD blueprint into a checklist across all six domains. Mark a topic complete only when you can explain and do it, not just name it; for example, build and test an ACL rather than only knowing the acronym. The sub-skills are not the full exam content, so the best preparation is one practice app that uses all the concepts together.","k":["Checklist for all six domains","Complete = you can explain and do it","Blueprint is not exhaustive","Build one app that uses everything"]},"servicenow.2.x5":{"s":"Book only after reviewing all six domains, practising in your PDI and scoring well on a mock exam. Register through ServiceNow University and choose a Pearson test centre or online proctoring with OnVUE. The exam has 60 questions in 90 minutes. Watch for words like NOT, FIRST, BEST and ONLY, eliminate wrong options and manage your time. If you do not pass, use the report to target weak domains.","k":["Book when ready, not when the videos end","Pearson centre or OnVUE online","Read key words: NOT, FIRST, BEST, ONLY","Use the score report to improve"]},"itil.0.1":{"s":"IT service management (ITSM) is how an organisation designs, delivers, manages and improves the IT services people use every day, such as email, Wi-Fi and laptops. Every service has a provider that delivers it and a consumer that receives it. On the consumer side ITIL names three roles: the user who uses the service, the customer who defines what it must do, and the sponsor who pays for it.","k":["A service makes outcomes possible for the consumer","Provider delivers, consumer receives","Consumer roles: user, customer, sponsor"]},"itil.0.2":{"s":"ITIL (Information Technology Infrastructure Library) is a framework of best practice guidance for service management. It is not software, not a standard you are audited against, and not only for big companies. It gives you key terms, the four dimensions, the product and service lifecycle, the value system with guiding principles and practices, and continual improvement.","k":["Framework + best practice + guidance","Not software, not an audited standard","Used by organisations of every size"]},"itil.0.3":{"s":"Organisations use ITIL for four reasons: service quality (the service does what users need when they need it), consistency (the same good experience every time), efficiency (less waste and rework), and business value (IT supports what the business is trying to achieve). Without shared ways of working, even hard-working teams fight fires and repeat mistakes.","k":["Quality, consistency, efficiency, business value","Think from the user's point of view","The problem is usually the way of working, not the people"]},"itil.0.4":{"s":"ITIL began in the late 1980s in the UK government as a library of more than thirty books. Version 2 (around 2000) focused on Service Support and Service Delivery, version 3 (2007) introduced the service lifecycle, and ITIL 4 (2019) brought the value system, guiding principles and practices for agile and digital work. ITIL Version 5 keeps those ideas but manages products and services together and adds guidance for AI.","k":["V1: UK government library of 30+ books","V3: service lifecycle; ITIL 4: value system","Version 5: products and services together, plus AI"]},"itil.1.1":{"s":"A product is a configuration of an organisation's resources designed to offer value to a consumer, and it does not have to be physical: a banking app is a product. A service makes outcomes possible for consumers, without them having to manage specific costs and risks. Products are usually not given to customers as they are; they are offered through services, and ITIL Version 5 manages both together.","k":["Product = configured resources that offer value","Service = enables outcomes, removes costs and risks","Products reach consumers through services"]},"itil.1.2":{"s":"A service offering is a formal description of one or more services designed for a target consumer group. It can include goods (things transferred to the consumer, like a bank card), access to resources (like the mobile app or an account) and service actions (like support from an advisor). Not every offering needs all three.","k":["Offering = formal description for a target group","Goods, access to resources, service actions","Ownership of goods moves to the consumer"]},"itil.1.3":{"s":"In ITIL, value is the perceived benefits, usefulness and importance of something, and it is judged by the consumer. Value is not delivered one way: it is co-created through active collaboration between provider and consumer, and the consumer brings their own resources, time and feedback. Co-creation continues across the whole relationship, not one transaction.","k":["Value = perceived benefits, usefulness, importance","Value is co-created, not simply delivered","The consumer's view of value is what counts"]},"itil.1.4":{"s":"One service can involve three consumer roles: the customer defines the requirements and owns the outcomes, the user uses the service, and the sponsor authorises the budget. One person can hold more than one role, and an organisation can be both a provider and a consumer. Stakeholders are wider: anyone with an interest in the organisation, such as employees, shareholders, suppliers and regulators.","k":["Customer defines requirements","User uses the service","Sponsor pays; stakeholders have an interest"]},"itil.1.5":{"s":"An output is a deliverable of an activity, like a report or a password reset. An outcome is the result for a stakeholder, enabled by outputs, like being able to work again. A service removes some costs and risks from the consumer and imposes others, such as fees or depending on a supplier. Consumers balance all four when deciding if a service is worth it.","k":["Output = deliverable; outcome = result","Services remove some costs and risks and impose others","Decisions balance outcomes, costs and risks"]},"itil.1.6":{"s":"Utility is the functionality a product or service offers to meet a need: what it does (fit for purpose). Warranty is the assurance that it will meet agreed requirements: how well it performs, such as availability, capacity, security and continuity (fit for use). A service with utility but no warranty fails when you need it, and one with warranty but no utility is reliable but useless.","k":["Utility = what it does, fit for purpose","Warranty = how well, fit for use","Value needs both"]},"itil.1.7":{"s":"A service relationship is a cooperation between provider and consumer with three parts. Service provision is what the provider does to deliver the service. Service consumption is what the consumer does to use it, such as providing equipment and training users. Service relationship management is the joint work that keeps value flowing, such as regular reviews of the same performance report.","k":["Provision: the provider delivers","Consumption: the consumer uses well","Relationship management keeps value flowing"]},"itil.1.8":{"s":"This review brings the key terms together: organisation, product, service, offering, value, output versus outcome, utility versus warranty, customer, user and sponsor, costs and risks, and service relationships. Key terms are a large part of the exam, and many questions test the difference between two similar terms.","k":["Output vs outcome","Utility vs warranty","Customer vs user vs sponsor"]},"itil.2.1":{"s":"Services fail when only the technology is planned. The four dimensions make you look at every side: organisations and people (who), information and technology (what with), partners and suppliers (with whom) and value streams and processes (how). They apply to the whole service management system and to each product or service, and external factors (political, economic, social, technological, legal, environmental) affect all four.","k":["Who, what with, with whom, how","Apply to the whole system and to each service","External factors (PESTLE) affect all four"]},"itil.2.2":{"s":"The organisations and people dimension covers structure and roles, clear accountability (for example a service owner), skills and competencies, culture and leadership. Two teams with the same tools can perform very differently because of culture and skills. People need clear roles and the right training to co-create value.","k":["Structure, roles and accountability","Skills and competencies","Culture and leadership shape results"]},"itil.2.3":{"s":"This dimension covers the information a service needs and creates, how it is managed and protected, and the technology that supports it, from applications to infrastructure. Organisations must consider security, privacy, compliance and how fast technology changes, such as cloud and AI. These choices also affect people, partners and processes.","k":["Information: what is needed, managed and protected","Technology: applications to infrastructure","Security, privacy and compliance"]},"itil.2.4":{"s":"Organisations depend on other organisations to deliver services. This dimension covers those relationships and the contracts between them, from a simple supplier relationship to a close partnership with shared goals and risks. Strategic focus, culture, cost and resource limits shape how much to keep in-house, and when many suppliers are used, service integration makes them work as one service.","k":["From simple supplier to strategic partner","Contracts and agreements","Service integration joins many suppliers"]},"itil.2.5":{"s":"A value stream is the series of steps an organisation takes to create and deliver products and services, from demand to value. A process is a set of activities that turns inputs into outputs, often a smaller part of a value stream, like an identity check. Improving the stream, not just one step, removes delays. External factors such as new laws affect all four dimensions.","k":["Value stream = steps from demand to value","Process = inputs to outputs","Look at the whole stream to remove delays"]},"itil.3.1":{"s":"ITIL Version 5 describes the lifecycle as activities: discover, design, acquire, build, transition, operate, deliver and support. It is not a strict straight line; activities repeat and overlap. The lifecycle gives everyone a shared view, makes sure value is considered at every stage, connects to the four dimensions and reminds us that services change over time.","k":["Discover, design, acquire, build, transition, operate, deliver, support","Not a straight line","Value at every stage"]},"itil.3.2":{"s":"Discover is about understanding before building, like a doctor diagnosing before treating. Teams talk to users, customers and other groups, observe the current way of working and collect requirements, both what the service does (functional) and how well it must work (non-functional). Ideas are prioritised, and the output is a clear, agreed picture of the need.","k":["Understand before building","Functional and non-functional requirements","Prioritise and agree the need"]},"itil.3.3":{"s":"Design decides how a product or service will work and how it will feel to the people who use it. It maps the user journey, uses the four dimensions to cover people, technology, suppliers and processes, and is done with users, not only for them. The output is a clear design everyone can follow.","k":["How it works and how it feels","Map the user journey","Design with users"]},"itil.3.4":{"s":"Acquire obtains the resources needed: technology, services, information and people, after deciding whether to build, buy or use a partner. Build creates and configures the product or service, ideally in small steps with feedback, and testing is part of building, not something added at the end.","k":["Make, buy or partner","Acquire includes people and skills","Build in small steps; test as you go"]},"itil.3.5":{"s":"Transition moves new or changed products and services into live use. People who run and support the service must be ready, the change is released, and after go-live the service gets early life support with extra attention. When it is stable, it is formally handed over to the operating and support teams.","k":["Prepare people and support","Release, then early life support","Formal handover when stable"]},"itil.3.6":{"s":"Operate keeps the technology and components running, deliver makes the service available to users day to day, and support helps users and fixes issues, looking for patterns behind repeated problems. Feedback from these activities flows back to discover, so the lifecycle keeps improving the service.","k":["Operate: keep it running","Deliver: provide it to users","Support: help users and find patterns"]},"itil.4.1":{"s":"The ITIL value system shows how all parts of an organisation work together to turn opportunity and demand into value. Its parts are the guiding principles, governance, the value chain, the practices and continual improvement. Without it, teams work in silos and value gets lost between them. This topic is about 40% of the exam.","k":["Input: opportunity and demand; output: value","Principles, governance, value chain, practices, improvement","Breaks down silos"]},"itil.4.2":{"s":"A guiding principle is a recommendation that guides an organisation in all circumstances. The seven are: focus on value, start where you are, progress iteratively with feedback, collaborate and promote visibility, think and work holistically, keep it simple and practical, and optimise and automate. They are not rules or steps, and several usually apply to one decision.","k":["Seven principles, used together","Recommendations, not rules","Apply in all circumstances"]},"itil.4.3":{"s":"Everything an organisation does should link to value for its stakeholders. Ask who the consumer is, what value means to them and how the service helps them. A fast laptop build means little if the new starter cannot log in on day one. Know the user's experience and link every activity to value.","k":["Who is the consumer?","What is value to them?","Link every activity to value"]},"itil.4.4":{"s":"Do not start from scratch without looking at what already exists. Observe the current state directly, measure carefully (measurements can change behaviour), and reuse what works, such as an existing checklist or system. Building everything new wastes good work and adds risk.","k":["Assess the current state first","Observe directly, measure with care","Reuse what already works"]},"itil.4.5":{"s":"Break big work into small, manageable pieces, each an iteration that delivers something useful. Gather feedback before, during and after each step and adjust. Progress is visible and risk is lower, like more new starters ready on day one each month.","k":["Small iterations","Feedback at every step","Adjust as you learn"]},"itil.4.6":{"s":"Work together across boundaries, involving the right people at the right time: customers, users, suppliers and other teams. Make work and progress visible so problems, bottlenecks and waiting work are clear to everyone. Visibility builds trust and better decisions.","k":["Involve the right people at the right time","Make work visible","Visibility exposes bottlenecks"]},"itil.4.7":{"s":"No service or team works alone. Look at the whole system end to end, across the four dimensions, and understand how parts depend on each other, so a fix in one place does not break another.","k":["See the end-to-end picture","Use the four dimensions","Understand dependencies"]},"itil.4.8":{"s":"Use the minimum number of steps needed to achieve the goal. Remove activities that add no value, think in outcomes, and design rules for the normal case instead of every rare exception. Simple processes are easier to follow and improve.","k":["Fewest steps that work","Remove what adds no value","Design for the normal case"]},"itil.4.9":{"s":"First optimise, then automate. Simplify and improve the work before automating it, because automating a bad process only makes it fail faster. Use automation for repetitive tasks so people can focus on work that needs human judgement.","k":["Optimise before you automate","Automate repetitive work","Keep human judgement where needed"]},"itil.4.10":{"s":"Governance is done by the governing body, such as a board of directors. It is not management: governance sets direction, management does the daily work. The governing body evaluates the organisation and its risks, directs with strategy and policies, and monitors performance and compliance, in a continuous cycle that guides the whole value system.","k":["Governance sets direction, management executes","Evaluate, direct, monitor","Applies across the value system"]},"itil.4.11":{"s":"The value chain is the heart of the value system: the activities that turn demand into value. In ITIL Version 5 it is made of the eight lifecycle activities: discover, design, acquire, build, transition, operate, deliver and support. Each turns inputs into outputs for the next, they can run in different orders, and a path through them for one type of demand is a value stream.","k":["Eight lifecycle activities","Outputs of one feed the next","A path through them = value stream"]},"itil.4.12":{"s":"A practice is a set of organisational resources for performing work, such as incident management, the service desk, change enablement and knowledge management; one practice can support many activities. Continual improvement runs at every level, using seven steps: what is the vision, where are we now, where do we want to be, how do we get there, take action, did we get there, and how do we keep the momentum going.","k":["Practices = toolkits of resources","Continual improvement at every level","Seven-step improvement model"]},"itil.5.1":{"s":"A value stream is a series of steps an organisation takes to create and deliver products and services to users, starting from demand and ending in value. For example, the new starter value stream goes from HR's request to a ready laptop, accounts and access on day one. Looking at the stream as a whole shows where time and value are lost.","k":["From demand to value","Crosses teams and practices","Shows where time is lost"]},"itil.5.2":{"s":"A value stream map shows the steps, who does them, the information that moves between them and the time each step takes, including waiting time. Mapping the current state with the people who do the work reveals the real flow, not the documented one.","k":["Steps, people, information, time","Include waiting time","Map with the people who do the work"]},"itil.5.3":{"s":"Once a value stream is mapped, look for problems: waste such as waiting, rework, unnecessary handoffs, extra approvals and duplicated data entry, and bottlenecks where work piles up. The biggest delays are often the waiting time between steps, not the work itself.","k":["Waste: waiting, rework, handoffs, extra approvals","Bottleneck = where work piles up","Waiting time is often the biggest delay"]},"itil.5.4":{"s":"To improve a value stream, map the current state, find waste and bottlenecks, design a better future state, then change in small steps and measure the result. Apply the guiding principles, such as start where you are, keep it simple and optimise before you automate.","k":["Current state, problems, future state","Change in small steps","Measure the improvement"]},"itil.6.1":{"s":"AI is technology that does tasks that normally need human thinking, like understanding language, spotting patterns and making predictions. In ITSM it powers virtual agents, ticket routing, knowledge suggestions and alert grouping. AI supports people but needs good data and human oversight.","k":["AI understands language, finds patterns, predicts","Virtual agents, routing, suggestions","Needs good data and oversight"]},"itil.6.2":{"s":"AI can help across the lifecycle: analysing feedback in discover, generating design ideas, writing and testing code in build, predicting risk in transition, monitoring and detecting anomalies in operate, and answering users and suggesting fixes in support. Humans still review important decisions.","k":["AI in every lifecycle activity","From feedback analysis to support","Humans review key decisions"]},"itil.6.3":{"s":"AI supports the whole value chain by automating handoffs, sharing information along the value stream and helping people decide. It also supports practices: virtual agents on the service desk, alert grouping and likely-cause suggestions in incident management, article drafting in knowledge management and risk scoring in change enablement.","k":["Automates handoffs and shares information","Service desk virtual agents","Risk scoring for changes"]},"itil.6.4":{"s":"AI governance sets clear rules so AI is safe, fair and creates value. ITIL Version 5 looks at decision authority and risk, ethics and responsible AI, data and performance, and compliance. Responsible AI is fair, transparent, private, secure and accountable. Human oversight can be human in the loop (approves each action), on the loop (monitors and can step in) or out of the loop.","k":["Safe, fair, transparent, accountable","Four governance perspectives","Human in, on or out of the loop"]},"itil.7.1":{"s":"DevOps is a way of working that brings development and operations teams together to deliver changes quickly and reliably. It relies on shared responsibility, automation such as continuous integration and continuous delivery, fast feedback and a culture of learning.","k":["Dev + Ops working together","CI/CD automation","Fast feedback and shared responsibility"]},"itil.7.2":{"s":"ITIL and DevOps are not competitors. DevOps speeds up building and releasing changes, while ITIL covers the whole service, from discover to support, including governance and practices such as change enablement and incident management. Together they deliver fast changes that stay stable and supported.","k":["Not competitors","DevOps = speed of delivery","ITIL = whole service and governance"]},"itil.7.3":{"s":"PRINCE2 is a popular method for managing projects. A project is temporary work with a start, an end and a defined result. PRINCE2 uses principles, themes and processes, with clear roles, stages and business justification, to keep projects controlled.","k":["Project management method","Projects are temporary","Stages, roles and business case"]},"itil.7.4":{"s":"Many changes to products and services are delivered as projects. PRINCE2 manages the project, while ITIL makes sure the result is designed, transitioned and supported as a live service. Combining them avoids projects that finish on time but leave services nobody can run.","k":["PRINCE2 runs the project","ITIL runs the live service","Plan the handover early"]},"itil.e.1":{"s":"The ITIL Foundation exam is run by PeopleCert online. There are no prerequisites. It has 40 multiple-choice questions in 60 minutes, and you need 65% (26 of 40) to pass. Each question has one correct answer, there is no negative marking and it is closed book. Questions test recall and understanding, so watch for words like NOT and BEST.","k":["40 questions, 60 minutes","Pass mark 65% (26/40)","No negative marking: answer everything"]},"itil.e.2":{"s":"The syllabus is grouped into seven exam categories: key terms, the four dimensions, the product and service lifecycle, the value system (the biggest area), value stream mapping, AI and other frameworks. For each objective, ask if you can explain it in your own words.","k":["Seven exam categories","Value system is the biggest area","Explain each topic in your own words"]},"itil.e.3":{"s":"Key terms are about 30% of the exam. This revision focuses on pairs that are easy to mix up, such as output and outcome, utility and warranty, customer, user and sponsor, product and service, and value stream and process.","k":["Key terms ≈ 30% of the exam","Learn the pairs that get confused","Use exact ITIL definitions"]},"itil.e.4":{"s":"Every question has four options and one correct answer. The four types are standard questions, negative questions (NOT or FALSE in capitals), missing-word questions and list questions where you choose the right combination. Find the key word, mark options true or false in your head and remove the ones you know are wrong.","k":["Standard, negative, missing word, list","Spot NOT and FALSE","Eliminate wrong options"]},"itil.e.5":{"s":"You have 60 minutes for 40 questions, about one and a half minutes each. Use three passes: about 40 minutes answering what you know and flagging hard ones, 15 minutes on flagged questions, and 5 minutes to make sure every question has an answer. Never spend more than two minutes on one question.","k":["Three-pass plan","Flag and move on","Answer every question"]},"itil.e.6":{"s":"This lesson works through one practice question per exam topic, explaining why the right answer is correct and why the others are wrong, so you learn the reasoning, not only the answer.","k":["One question per topic","Learn why answers are wrong","Practise the reasoning"]},"itil.e.8":{"s":"Review every mock exam question you missed, group mistakes by topic and revise the weak areas. Book the exam with PeopleCert or a training partner when you score well above the pass mark, and run the online system check early and again before the exam.","k":["Review mistakes by topic","Book when you pass mocks comfortably","Run the system check early"]},"im1.2":{"s":"A program is a file on disk; a process is that program running in memory. The OS gives each process a process ID (PID) and its own private address space with code, data, heap and stack. A process moves through states such as new, ready, running, waiting and terminated. Processes form a family tree of parents and children, and run in the foreground or background. Task Manager shows them on Windows, and ps or top on Linux.","k":["Program on disk, process in memory","Every process has a PID and its own address space","States: new, ready, running, waiting, terminated","Task Manager (Windows), ps and top (Linux)"]},"im1.3":{"s":"A thread is a single path of execution inside a process. Threads in the same process share its memory, code and open files, but each has its own stack, registers and program counter. Programs use threads to do several things at once, like a word processor that checks spelling while you type. Because threads share memory, bugs like race conditions and deadlocks can happen. Task Manager and top show thread counts.","k":["Thread = one path of execution in a process","Threads share memory; each has its own stack","Threads keep apps responsive","Race conditions and deadlocks"]},"im1.4":{"s":"RAM is fast working memory, while storage keeps data long term. Virtual memory gives each process its own address space, and the OS translates virtual addresses to physical RAM. Memory is cut into fixed-size pages so translation is fast. When RAM is full, the OS moves less-used pages to disk (the page file or swap), which is much slower, and heavy swapping makes the computer crawl. Task Manager and free -h show memory use.","k":["RAM is fast, temporary memory","Virtual memory = private address space per process","Paging splits memory into equal blocks","Page file / swap when RAM is full"]},"im1.5":{"s":"One CPU core runs one thread at a time, so the scheduler shares it, like a chef in a busy kitchen. Each thread gets a short time slice, then the OS saves its state and switches to another (a context switch). Scheduling algorithms include first come first served, round robin and priority scheduling. Higher priority work runs first. On Windows you can see and change priority in Task Manager's Details tab; on Linux with nice and top.","k":["Scheduler shares CPU time","Time slices and context switches","Round robin, priority, first come first served","Process priority can be changed"]},"im1.6":{"s":"Data is stored on HDDs with spinning platters or faster SSDs with flash memory. A disk is split into partitions, and each is formatted with a file system that organises files and folders, tracks free space and stores metadata like names, sizes, dates and permissions. Windows uses NTFS (permissions, journaling, large files), FAT32 and exFAT are for USB drives, and Linux usually uses ext4. Journaling helps recover after a crash.","k":["HDD vs SSD","Partitions and formatting","NTFS, FAT32, exFAT, ext4","Metadata and journaling"]},"im1.8":{"s":"The CPU runs code in two modes. Kernel mode has full access to hardware and memory and is used by the OS kernel and drivers. User mode is restricted, and normal apps run there, so a crashing app cannot take down the whole system. Like a bank, customers stay in the public hall and only staff go into the vault. Switching modes happens through controlled entry points such as system calls.","k":["Kernel mode = full access","User mode = restricted, for apps","Protects stability and security","Driver bugs in kernel mode can crash the system"]},"im1.7":{"s":"Programs in user mode cannot touch hardware, so they ask the kernel through system calls, like a customer asking a bank clerk. Examples: open and read a file, create a process, send data on the network, allocate memory. The CPU switches to kernel mode, the kernel does the work and returns the result. On Linux, strace shows the system calls a command makes, for example strace ls.","k":["System call = request from a program to the kernel","File, process, network and memory calls","Mode switch to kernel and back","strace shows calls on Linux"]},"im1.9":{"s":"When you press the power button, the CPU runs firmware stored on the motherboard. Legacy BIOS uses MBR disks; modern UEFI uses GPT disks, has a graphical setup and supports Secure Boot, which checks that boot software is trusted. The firmware runs POST to test hardware, finds the boot device, starts the boot loader (Windows Boot Manager or GRUB) and that loads the kernel. msinfo32 shows the BIOS mode on Windows.","k":["Firmware runs first","BIOS + MBR vs UEFI + GPT","POST tests hardware","Secure Boot and the boot loader"]},"im5.1":{"s":"In a company with hundreds of users, managing accounts on every PC is impossible. Active Directory is Microsoft's directory service; Active Directory Domain Services (AD DS) gives one central place for users, computers, groups and policies. Everything is an object with attributes, organised into organisational units (OUs) and groups. AD runs on domain controllers, companies keep at least two, and AD depends heavily on DNS.","k":["AD DS = central identity and management","Objects have attributes","OUs organise, groups give access","Domain controllers + DNS"]},"im5.2":{"s":"A domain is a group of users, computers and objects that share one directory database and one set of rules, with a DNS name like corp.contoso.com. It is also a security and policy boundary. A domain controller is a Windows Server running AD DS, added with Server Manager or PowerShell, with a recovery (DSRM) password. DCs replicate changes, sites optimise traffic between cities, some DCs hold FSMO roles or the global catalog, and a read-only DC (RODC) suits branch offices.","k":["Domain = shared database and rules","Trees and forests group domains","DCs replicate; sites control traffic","RODC for branch offices"]},"im5.3":{"s":"A user account is one person's identity, with a unique security identifier (SID), so deleting and recreating a user loses access. Accounts are created in Active Directory Users and Computers or with New-ADUser, and placed by distinguished name. Computers have accounts too. Groups are security or distribution, with domain local, global or universal scope; Microsoft's AGDLP pattern puts accounts in global groups, global groups in domain local groups, and permissions on domain local groups. OUs organise objects and allow Group Policy and delegation.","k":["Every account has a SID","Security vs distribution groups","Scopes: domain local, global, universal","AGDLP and OUs for GPO and delegation"]},"im5.4":{"s":"A Group Policy Object (GPO) is a container of settings with a Computer and a User half, each with policies and preferences. GPOs are stored on every domain controller and managed in the Group Policy Management Console (GPMC) or PowerShell. They apply in LSDOU order: local, site, domain, OU; the last applied wins, link order decides inside one OU, and settings inherit downwards. Security filtering and WMI filters target specific users or computers. gpupdate /force and gpresult help troubleshoot.","k":["GPO = container of settings","Computer and User configuration","Order: Local, Site, Domain, OU (last wins)","gpupdate /force and gpresult /r"]},"im5.5":{"s":"Authentication answers who are you; authorization answers what can you do. In a domain, the domain controller authenticates users with Kerberos (NTLM is the older fallback). Kerberos uses the Key Distribution Center on the DC: the user gets a Ticket Granting Ticket (TGT), then service tickets for each resource. It needs correct time (within 5 minutes), working DNS and correct names. klist shows tickets. Common issues are lockouts, clock skew and broken trust; protect krbtgt and service accounts.","k":["Authentication vs authorization","Kerberos: TGT then service tickets","Needs time sync, DNS and names","klist shows your tickets"]},"im5.6":{"s":"A directory is like a company phone book, built for fast reading. LDAP (Lightweight Directory Access Protocol) lets apps query it. Every object has a distinguished name (DN) such as CN=Sara Malik,OU=Sales,DC=corp,DC=com. A search has a base, a scope, a filter like (&(objectClass=user)(department=Sales)) and attributes to return. The schema defines object classes and attributes. Apps bind before searching; use LDAPS on port 636 instead of plain LDAP on 389. The global catalog on port 3268 searches the whole forest.","k":["LDAP queries the directory","Distinguished names: CN, OU, DC","Search = base, scope, filter, attributes","LDAP 389, LDAPS 636, global catalog 3268"]},"im5.7":{"s":"Admins use Active Directory Users and Computers, the Active Directory Administrative Center (ADAC) and PowerShell, ideally from a management workstation with RSAT and a separate admin account, so a phishing email only gets a normal account. Common tasks are password resets (Set-ADAccountPassword -Reset), unlocking accounts, finding stale accounts that have not signed in for 90 days, and restoring deleted objects with the AD Recycle Bin. ADAC's PowerShell History shows the command for each click.","k":["ADUC, ADAC and PowerShell","Use a separate admin account","Reset passwords and find stale accounts","Enable the AD Recycle Bin"]},"im7.1":{"s":"A database is an organised collection of data that a program can search and change quickly, even with millions of records. Paper lists and spreadsheets break down with many users and lots of data. A database management system (DBMS) such as MySQL, PostgreSQL, SQL Server, Oracle or SQLite manages storage, security and backups. Apps send requests in SQL (Structured Query Language) to Create, Read, Update and Delete data (CRUD).","k":["Database = organised collection of data","DBMS manages it (MySQL, PostgreSQL, SQL Server)","Apps talk to it with SQL","CRUD: Create, Read, Update, Delete"]},"im7.2":{"s":"Relational databases store data in tables with a fixed schema and link them with keys; you use SQL, and they suit structured data like orders and bank records. Non-relational (NoSQL) databases use flexible models: document stores (MongoDB), key-value stores (Redis), column-family databases (Cassandra) and graph databases (Neo4j). Choose by the shape of the data and the need for consistency or scale; many companies use both.","k":["Relational = tables, schema, SQL","NoSQL = flexible: document, key-value, column, graph","Choose by data shape and needs","Many companies use both"]},"im7.3":{"s":"A table stores one kind of thing, like students. Each row (record) is one item and each column (field) is one property. Where they meet is a cell. Every column has a data type such as INTEGER, TEXT or DATE; NULL means a value is missing, not zero. Constraints like NOT NULL, UNIQUE and DEFAULT keep data clean. You can create tables with a GUI tool such as DB Browser for SQLite or with CREATE TABLE in SQL.","k":["Row = record, column = field","Data types: INTEGER, TEXT, DATE…","NULL = missing value","Constraints: NOT NULL, UNIQUE, DEFAULT"]},"im7.6":{"s":"A primary key gives every row a unique identity: it must be unique, never empty and should not change, like a student ID; several columns together form a composite key. A foreign key in a child table stores the primary key of a parent row, for example customer_id in orders. Referential integrity stops you adding an order for a customer that does not exist, or deleting a customer who still has orders.","k":["Primary key: unique, not null, stable","Composite key = several columns","Foreign key points to a parent's primary key","Referential integrity blocks broken links"]},"im7.7":{"s":"Relationships describe how rows in one table connect to rows in another. One-to-one splits sensitive details into a separate table. One-to-many is the most common: one customer has many orders, and the foreign key goes on the many side. Many-to-many, like students and courses, needs a junction table with two foreign keys. Designers draw these in an entity relationship (ER) diagram, where line ends show the cardinality.","k":["One-to-one, one-to-many, many-to-many","Foreign key goes on the many side","Junction table for many-to-many","ER diagrams show cardinality"]},"im7.4":{"s":"SQL (Structured Query Language) is declarative: you say what you want, and the database decides how. Keywords are not case-sensitive and comments start with --. Commands are grouped by job (DDL, DML, DCL). The four everyday statements are INSERT to add rows, SELECT to read, UPDATE to change and DELETE to remove. Always use WHERE with UPDATE and DELETE, or you change or delete every row.","k":["SQL is declarative","INSERT, SELECT, UPDATE, DELETE","WHERE limits which rows change","Comments start with --"]},"im7.8":{"s":"Data can be lost through hardware failure, human mistakes, ransomware or disasters. Full backups copy everything, differential copies changes since the last full, and incremental copies changes since the last backup of any kind; companies combine them. Transaction logs allow point-in-time recovery. Decide frequency from how much data you can lose (RPO) and how fast you must recover (RTO), follow the 3-2-1 rule, protect backups and always test restores.","k":["Full, differential, incremental","Transaction logs for point-in-time recovery","RPO and RTO guide frequency","3-2-1 rule and test restores"]},"im8.1":{"s":"The internet is the global network; the web is one service running on top of it. Every visit is a conversation between a client (your browser) and a server. A URL has a scheme (https), a domain name, a path and sometimes a query. DNS turns the domain name into an IP address, the browser connects and sends an HTTP request, and the server responds with HTML, CSS, JavaScript and images that the browser renders.","k":["Internet = network, web = service on it","Client asks, server answers","URL: scheme, domain, path, query","DNS → connection → HTTP request → response"]},"im8.2":{"s":"HTML (HyperText Markup Language) describes the structure of a web page, like the layout of a newspaper. Tags in angle brackets mark elements, usually with an opening and closing tag. Every page has a skeleton: <!DOCTYPE html>, <html>, a <head> with the title and settings, and a <body> with visible content. Common tags are h1–h6, p, a (links with href), img (with src and alt), lists and div. Attributes add extra information.","k":["HTML = structure of the page","Skeleton: doctype, html, head, body","Tags: h1–h6, p, a, img, ul/li","Attributes like href, src, alt"]},"im8.3":{"s":"CSS (Cascading Style Sheets) controls how a page looks. A rule has a selector and declarations, like h1 { color: orange; }, usually in a separate style.css file. The three key selectors are element (p), class (.card) and id (#header). Common properties set colours (names or hex codes), fonts, sizes and spacing. The box model wraps every element in content, padding, border and margin, and you can inspect it live in the browser's developer tools.","k":["Rule = selector + declarations","Element, class (.) and id (#) selectors","Colours as names or hex","Box model: content, padding, border, margin"]},"im8.4":{"s":"JavaScript is the programming language that runs in every web browser and adds behaviour to pages. You write it in a file like app.js or test it in the browser console. Variables (let, const) hold values of types such as strings, numbers and booleans. console.log shows output, functions group steps you can reuse, and if statements make decisions. JavaScript changes the page through the DOM: find an element with document.querySelector, then change its text or react to clicks with addEventListener.","k":["JavaScript adds behaviour","Variables: let and const","Functions and if statements","DOM: querySelector and addEventListener"]},"im8.5":{"s":"HTTP (HyperText Transfer Protocol) is the language of the web: the client sends a request and the server sends a response. A request has a method, a path and headers, sometimes a body. The main methods are GET (read), POST (create), PUT (update) and DELETE (remove). Status codes show the result: 2xx success, 3xx redirect, 4xx client error such as 404, and 5xx server error. HTTPS adds TLS encryption and a certificate so data cannot be read or changed in transit. The browser's Network tab shows every request.","k":["Request and response","GET, POST, PUT, DELETE","2xx, 3xx, 4xx, 5xx","HTTPS = HTTP + TLS encryption"]},"im8.6":{"s":"\"Server\" means both the machine and the program. Web server programs like Nginx, Apache and IIS listen on ports 80 and 443 and answer requests. For a static site, the server simply returns files. Dynamic pages, like a bank account or a feed, need an application and a database to build the page for each user. When the web server stands in front of the application it acts as a reverse proxy, and load balancers spread traffic across several servers.","k":["Nginx, Apache, IIS","Ports 80 (HTTP) and 443 (HTTPS)","Static files vs dynamic pages","Reverse proxy and load balancer"]},"im8.7":{"s":"An API (Application Programming Interface) lets programs talk to each other, like a restaurant waiter and menu between you and the kitchen. Most web APIs follow REST: everything is a resource with an address (/users/42), and HTTP methods are the verbs (GET, POST, PUT, DELETE). REST APIs are stateless, so each request carries what it needs, such as an API key or token. Responses usually come in JSON, so one API can serve a website, a phone app and a smart watch.","k":["API = contract between programs","REST: resource address + HTTP method","Stateless requests","JSON responses"]},"im8.8":{"s":"Web apps have three tiers: the presentation tier (browser), the application tier (server code) and the data tier (a database such as MySQL, PostgreSQL, SQL Server or Oracle). The golden rule: the browser never talks to the database directly; the application checks requests, then queries the database. During a login, the app finds the user, compares the hashed password and returns a session. Parameterised queries prevent SQL injection.","k":["Presentation, application, data tiers","Browser never talks to the database directly","Passwords stored as hashes","Parameterised queries stop SQL injection"]},"im9.1":{"s":"Security protects three needs: Confidentiality (only the right people see data, using access control, encryption and authentication), Integrity (data is correct and unchanged, using hashing, digital signatures and permissions) and Availability (systems work when needed, using backups, redundancy and DDoS protection). AAA means authentication, authorization and accounting. Other principles are least privilege, defence in depth, separation of duties and zero trust.","k":["Confidentiality, Integrity, Availability","AAA: authentication, authorization, accounting","Least privilege","Defence in depth"]},"im9.2":{"s":"Everything starts with an identity, which you prove with factors: something you know (password), have (phone, key) or are (fingerprint). One factor is weak, so MFA combines two or more; phishing-resistant options like FIDO2 passkeys are strongest. Single sign-on (SSO) lets one login open many apps. Good passwords are long, unique passphrases in a password manager. Authorization uses models such as DAC (owner decides), MAC (labels), RBAC (roles) and ABAC (attributes).","k":["Factors: know, have, are","MFA; passkeys are phishing resistant","SSO and password managers","DAC, MAC, RBAC, ABAC"]},"im9.3":{"s":"Encryption turns readable plaintext into ciphertext with a cipher and a key; longer keys are stronger. Symmetric encryption (AES) uses one shared key and is fast; asymmetric encryption (RSA, ECC) uses a public and private key pair, and real systems combine both, as TLS does. Hashing (SHA-256) is one-way and checks integrity. Certificates from trusted certificate authorities prove a site's identity. Data must be protected at rest (BitLocker), in transit (TLS) and in use.","k":["Symmetric = one key (AES)","Asymmetric = key pair (RSA)","Hashing is one-way (SHA-256)","Data at rest, in transit, in use"]},"im9.4":{"s":"A firewall filters traffic with rules checked top to bottom, where the first match wins and a final implicit deny blocks the rest. Stateless firewalls check each packet alone; stateful firewalls track connections; next-generation firewalls also understand applications and threats. Network firewalls protect the edge and zones, and host-based firewalls like Windows Defender Firewall protect each device. Endpoint security adds antivirus, EDR, patching, encryption and device control.","k":["Rules top to bottom, first match wins","Stateless vs stateful vs NGFW","Network and host firewalls","Endpoint security: AV, EDR, patching"]},"im9.5":{"s":"A vulnerability is a weakness, a threat is something that could exploit it, and risk is the chance and impact of that happening. Common vulnerabilities include missing patches, misconfigurations, weak passwords and software bugs. Public flaws get a CVE ID and a CVSS severity score from 0 to 10. A vulnerability assessment plans the scope, scans with tools like Nessus or OpenVAS, ranks findings, fixes them and rescans to confirm.","k":["Vulnerability, threat, risk","CVE = ID, CVSS = severity 0–10","Scan with Nessus or OpenVAS","Plan, scan, prioritise, fix, rescan"]},"im9.6":{"s":"A log is a record of an event written when it happens, with a time, source, user and action. Logs come from operating systems, applications, firewalls, servers and cloud services; Windows keeps Application, System and Security logs in Event Viewer, where event 4625 is a failed logon. Good practice means syncing time, centralising logs, protecting them from tampering and keeping them long enough. Monitoring means someone or something is actually watching, which is hard with millions of events a day.","k":["Log = record of an event","Event Viewer: Application, System, Security","4625 = failed logon","Sync time, centralise, protect, retain"]},"im9.9":{"s":"An event is anything that happens on a system; an incident is an event that harms or threatens security. Clues are called indicators of compromise (IOCs), such as strange logins or unknown processes. The process has seven steps: preparation, detection, analysis, containment, eradication, recovery and lessons learned. Contain quickly (for example isolate the laptop), keep evidence safe with chain of custody, communicate clearly and practise with tabletop exercises.","k":["Event vs incident","IOCs = indicators of compromise","Prepare, detect, analyse, contain, eradicate, recover, learn","Preserve evidence and practise"]},"im10.1":{"s":"In the past each server ran one application and used only a small part of its power, wasting money, space and energy. Virtualization lets one physical computer run many virtual computers. The host is the physical machine, a virtual machine (VM) is a computer made of software, the guest is the OS inside the VM, and the hypervisor shares the hardware between them. Type 1 hypervisors run on bare metal; type 2 run on top of an OS. Benefits: fewer servers, lower cost, snapshots, fast setup and safe labs.","k":["Host, guest, VM, hypervisor","Type 1 (bare metal) and type 2 (hosted)","Consolidates servers and saves money","Snapshots and safe test labs"]},"im10.2":{"s":"A VM is made of virtual hardware: vCPUs, virtual RAM, virtual disks and a virtual network card, and the guest OS does not know it is not real. The hypervisor schedules vCPUs on real cores, gives each VM its memory, stores disks as files and connects VMs through a virtual switch. Do not give VMs more resources than the host can handle. Type 1 (bare metal) hypervisors like ESXi, Hyper-V and KVM suit servers; type 2 (hosted) ones like VirtualBox and VMware Workstation suit desktops and labs.","k":["vCPU, virtual RAM, virtual disk, virtual NIC","Disks are files on the host","Virtual switch connects VMs","Type 1 for servers, type 2 for desktops"]},"im10.3":{"s":"Oracle VirtualBox is free, open source and runs on Windows, macOS and Linux, great for learning. VMware offers Workstation and Fusion for desktops and ESXi with vSphere for data centers. Microsoft Hyper-V is built into Windows Pro and Windows Server. You create a VM by choosing the OS, CPU, RAM, disk and ISO, with the GUI or with VBoxManage; Hyper-V is enabled in Windows Features. Disk file types differ: VDI, VMDK and VHDX.","k":["VirtualBox: free, cross-platform","VMware: Workstation, ESXi and vSphere","Hyper-V: built into Windows","VDI, VMDK, VHDX disk files"]},"im10.4":{"s":"A VM gets a virtual network card with a mode: NAT shares the host's connection and hides the VM, bridged puts the VM on the real network with its own IP, host-only connects only to the host, and internal connects VMs to each other. Virtual disks can be fixed size or dynamically expanding. Snapshots save a VM's state so you can go back, but they are not backups. In companies, VM disks usually live on shared storage such as a SAN or NAS.","k":["NAT, bridged, host-only, internal","Fixed vs dynamic disks","Snapshots are not backups","Shared storage: SAN and NAS"]},"im10.5":{"s":"\"It works on my machine\" happens when environments differ. Containers solve this like shipping containers: they package an app with its libraries and settings so it runs the same everywhere. Unlike VMs, containers share the host's kernel, so they are small and start in seconds, but a Linux container needs a Linux kernel. Isolation comes from namespaces and control groups (cgroups). An image is the template, a container is a running copy, and images are stored in registries such as Docker Hub.","k":["Container = app + its dependencies","Shares the host kernel","Namespaces and cgroups isolate","Image → container; registries store images"]},"im10.6":{"s":"Docker uses a client and the Docker engine to pull images and run containers. A container's life cycle is created, running, stopped and removed. docker run -d -p 8080:80 nginx starts a web server you can open at localhost:8080; docker ps lists containers, docker logs and docker exec look inside, and docker stop and docker rm clean up. Container data is lost when it is removed unless you use volumes. A Dockerfile describes how to build your own image with docker build -t my-app .","k":["docker run, ps, logs, exec","Port mapping: -p 8080:80","Volumes keep data","Dockerfile + docker build"]},"im10.7":{"s":"A VM is like a house with its own foundations: it has a full guest OS on a hypervisor. Containers are like apartments sharing one building: they share the host kernel. So containers are smaller, start in seconds and pack more densely, while VMs give stronger isolation, can run different operating systems and suit legacy apps. Many companies run containers inside VMs, combining both.","k":["VM = full guest OS","Container = shared kernel","Containers: fast and light","VMs: strong isolation, any OS"]},"im11.1":{"s":"Cloud computing means renting IT resources like servers, storage and software over the internet, and paying for what you use. In the old way, a shop bought servers up front, waited weeks and paid even when they sat idle. In the cloud, it creates a server in minutes and deletes it when done. The five traits are on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service.","k":["Rent IT over the internet, pay as you go","No big upfront hardware cost","Five traits: on-demand, network access, pooling, elasticity, measured","Scale up and down quickly"]},"im11.2":{"s":"Cloud models answer one question: who manages which layers. On-premises you manage everything. Like cars: owning a car is on-premises, renting is IaaS, a taxi is PaaS and the bus is SaaS. IaaS gives virtual machines, storage and networks (Azure VMs, Amazon EC2, Compute Engine). PaaS gives a platform to run your code (Azure App Service, Elastic Beanstalk, App Engine). SaaS is finished software like Microsoft 365, Gmail or Salesforce.","k":["IaaS = infrastructure (VMs, storage, network)","PaaS = platform for your code","SaaS = ready-to-use software","Car analogy: own, rent, taxi, bus"]},"im11.3":{"s":"A public cloud is like a big hotel: shared infrastructure run by a provider such as Azure, AWS or Google Cloud, with no hardware to buy and pay-as-you-go pricing, but less control. A private cloud is like owning a house: cloud-style resources for one organisation, on-premises or hosted, with more control and privacy but more cost. A hybrid cloud combines both, for example keeping sensitive data on-premises while using the public cloud for extra capacity or a gradual migration.","k":["Public: shared, pay as you go","Private: one organisation, more control","Hybrid: both, connected","Choose by control, cost and compliance"]},"im11.4":{"s":"Cloud providers run data centers grouped into regions around the world; choose a region close to users and that meets data laws. An availability zone is one or more data centers in a region with separate power, cooling and network, so running copies in several zones survives one failing. Azure also pairs regions for big disasters. Inside a region you build a virtual network (VNet in Azure, VPC in AWS) with subnets, private IP ranges and security rules.","k":["Regions: location, latency, data laws","Availability zones for high availability","Region pairs for disasters","VNet / VPC with subnets"]},"im11.5":{"s":"Compute is processing power. VMs give the most control, good for lifting and shifting old apps. Containers (Azure Container Instances, Kubernetes) are light and portable. Serverless functions run code only when triggered, scale to zero and you pay per run. Storage comes as object or blob storage for files like photos and backups (Azure Blob, Amazon S3), file shares (Azure Files) and disks attached to VMs, with hot, cool and archive tiers to save money.","k":["VMs = control, containers = portable, serverless = pay per run","Serverless scales to zero","Blob/object, file and disk storage","Hot, cool and archive tiers"]},"im11.6":{"s":"You start with an Azure account (free tier with credit for new users) and work in the Azure portal at portal.azure.com, or with Cloud Shell, the Azure CLI and PowerShell. All actions go through Azure Resource Manager. Azure is organised top to bottom: management groups, subscriptions (billing and limits), resource groups (containers for related resources) and resources such as VMs and storage accounts. Core services include Virtual Machines, Blob Storage, App Service, Azure SQL and Microsoft Entra ID.","k":["Portal, Cloud Shell, CLI, PowerShell","Azure Resource Manager","Management group → subscription → resource group → resource","Core services and Entra ID"]},"im11.7":{"s":"An AWS account starts with a root user that has full power: protect it with MFA and use it rarely. You manage AWS in the Management Console, CloudShell or the AWS CLI. AWS uses regions and availability zones. Core services include EC2 (virtual servers), S3 (object storage in buckets), RDS (managed databases), Lambda (serverless) and VPC (networking). IAM controls users, groups, roles and policies with least privilege. Budgets and the free tier help control cost.","k":["Protect the root user with MFA","EC2, S3, RDS, Lambda, VPC","IAM users, groups, roles, policies","Least privilege and budgets"]},"im11.9":{"s":"Google Cloud is strong in data and AI. New users get a free trial with $300 credit for 90 days, plus always-free products within limits. You work in the Google Cloud console or Cloud Shell with gcloud. Resources are organised as organisation, folders and projects; the project is the key level for billing, APIs and permissions. IAM gives roles to members. Core services include Compute Engine, Cloud Storage, Cloud SQL, Google Kubernetes Engine, Cloud Run and BigQuery.","k":["$300 free trial credit","Organisation → folders → projects","Project = billing, APIs, permissions","Compute Engine, Cloud Storage, BigQuery, GKE"]},"im11.8":{"s":"In the cloud your resources are not behind office walls, so identity is the new perimeter. The shared responsibility model splits duties: the provider secures the physical cloud, and you secure your data, identities and settings. Use MFA, a central identity provider such as Microsoft Entra ID, and role-based access control with least privilege, for example giving Sara the Reader role on one resource group. Zero Trust means never trust, always verify. Encrypt data at rest and in transit and manage keys in a vault.","k":["Shared responsibility model","Identity is the new perimeter: MFA","RBAC with least privilege","Zero Trust and encryption"]},"n3.2":{"s":"Networks are named by the area they cover. A PAN connects devices around one person, like a phone and earbuds over Bluetooth. A LAN connects devices in one building, and a WLAN is a wireless LAN using Wi-Fi. A CAN links buildings on a campus, a MAN covers a city, and a WAN connects sites across countries; the internet is the biggest WAN. A SAN is a fast network dedicated to storage.","k":["PAN: personal, around one person","LAN / WLAN: one building, wired or Wi-Fi","CAN, MAN, WAN: campus, city, world","SAN: dedicated storage network"]},"n3.6":{"s":"A topology is the layout of how devices connect. In a bus, all devices share one cable, and one break stops everything. In a ring, data travels around a loop. A star connects every device to a central switch, the most common layout today; if one cable fails only that device is affected, but the switch is a single point of failure. A mesh links devices to many others for redundancy, and wireless networks connect devices through an access point.","k":["Bus: one shared cable","Ring: data travels in a loop","Star: central switch, most common","Mesh: many links for redundancy"]},"im4.19":{"s":"Every device needs an IP address. IPv4 uses 32 bits written as four numbers from 0 to 255, like 192.168.1.10, which gives about 4.3 billion addresses, not enough for today's devices. Private ranges (10.x, 172.16–31.x, 192.168.x) are used inside networks with NAT, and 169.254.x.x (APIPA) means DHCP failed. IPv6 uses 128 bits written in hexadecimal, like 2001:db8::1, giving a huge number of addresses. ipconfig and ip a show your addresses.","k":["IPv4: 32 bits, four numbers 0–255","Private ranges and NAT","169.254.x.x = DHCP failed (APIPA)","IPv6: 128 bits, hexadecimal"]},"im4.3":{"s":"Subnetting splits one network into smaller networks for order, security and less broadcast traffic. The subnet mask, like 255.255.255.0 or /24, marks where the network part ends and the host part starts. To make more subnets you borrow host bits: each borrowed bit doubles the number of subnets and halves the hosts. The block size (256 minus the interesting mask octet) gives where each subnet starts, and usable hosts are 2^host bits minus 2 for the network and broadcast addresses.","k":["Mask / CIDR shows network vs host bits","Borrow bits: more subnets, fewer hosts","Block size = 256 − mask octet","Usable hosts = 2^h − 2"]},"im4.4":{"s":"Computers send frames on the local network using MAC addresses, but users only know IP addresses. ARP (Address Resolution Protocol) asks \"who has this IP?\" by broadcast, and the owner replies with its MAC; the answer is kept in the ARP cache (arp -a). If the destination is on another network, the computer sends the frame to the default gateway, usually the router, and ARPs for the gateway's MAC instead. A wrong gateway means local works but the internet does not.","k":["ARP maps IP to MAC","ARP request is a broadcast","arp -a shows the cache","Remote traffic goes to the default gateway"]},"im4.6":{"s":"Every device needs four settings: an IP address, a subnet mask, a default gateway and a DNS server. DHCP gives them out automatically from a pool, for a limited lease time. It works in four steps called DORA: Discover (the client broadcasts), Offer (the server offers an address), Request (the client asks for it) and Acknowledge (the server confirms). Reservations give a device the same address. ipconfig /release and /renew request a new lease; a 169.254 address means no DHCP server answered.","k":["DHCP gives IP, mask, gateway and DNS","DORA: Discover, Offer, Request, Acknowledge","Leases and reservations","ipconfig /release and /renew"]},"im4.5":{"s":"People remember names; computers need IP addresses. DNS (Domain Name System) translates names like www.example.com into IPs. The client checks its cache, then asks a recursive resolver, which asks the root servers, then the top-level domain (.com) servers, then the authoritative server for the domain. Common records are A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail) and PTR (reverse). nslookup tests resolution and ipconfig /flushdns clears the cache.","k":["DNS turns names into IP addresses","Resolver → root → TLD → authoritative","Records: A, AAAA, CNAME, MX, PTR","nslookup and ipconfig /flushdns"]},"im4.7":{"s":"TCP and UDP carry data between programs. TCP is connection-oriented and reliable: it starts with a three-way handshake (SYN, SYN-ACK, ACK), numbers segments, resends lost ones and controls the flow, so it suits web pages, email and file transfers. UDP is connectionless and fast with no guarantees, so it suits streaming, voice, games and DNS lookups, where speed matters more than a lost packet.","k":["TCP: reliable, connection-oriented","Handshake: SYN, SYN-ACK, ACK","UDP: fast, no delivery guarantee","TCP for web/email, UDP for streaming/voice/DNS"]},"im4.8":{"s":"An IP address finds the device; a port number finds the program on it. Ports go from 0 to 65535, and well-known ports are 0–1023. Remember: 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS, 445 SMB and 3389 RDP. A socket is IP plus port. netstat -an or Test-NetConnection show and test ports, and firewalls allow or block them.","k":["Port = program on a device","Well-known ports 0–1023","22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 RDP","netstat and Test-NetConnection"]},"im4.24":{"s":"Routing is how packets find their way between networks. Routers read the destination IP and check their routing table, which lists networks, next hops and interfaces. The most specific match wins, and the default route 0.0.0.0/0 catches everything else, usually towards the internet. Each router a packet passes is a hop. Routes can be static (typed by an admin) or dynamic (learned with protocols like OSPF or BGP). route print and ip route show the table.","k":["Routers forward packets between networks","Routing table: network, next hop, interface","Default route 0.0.0.0/0","Static vs dynamic routing"]},"im4.15":{"s":"ICMP is the network's messenger: it reports errors and tests connectivity. ping sends echo requests and shows replies, time and packet loss; ping 127.0.0.1 tests your own network stack, ping the gateway tests the local network, and ping a public IP tests the internet. tracert (Windows) or traceroute (Linux) shows each hop on the path, so you can see where traffic stops. Some firewalls block ping, so no reply does not always mean the host is down.","k":["ICMP reports errors and tests reachability","ping: echo request and reply","tracert / traceroute shows hops","Firewalls may block ICMP"]},"im4.10":{"s":"NAT (Network Address Translation) lets many devices with private addresses share one public IP: the router rewrites addresses and tracks connections, which also saves IPv4 addresses. Port forwarding lets outside traffic reach an inside server. A VLAN (Virtual LAN) splits one physical switch into separate logical networks, for example staff, guests and phones, improving security and reducing broadcasts. VLANs need a router or layer 3 switch to talk to each other.","k":["NAT: many private IPs share one public IP","Port forwarding reaches inside servers","VLAN: separate networks on one switch","VLANs need routing to talk"]},"av.im4.natvlan":{"s":"NAT and VLANs at a deeper level. Static NAT maps one private IP to one public IP; dynamic NAT uses a pool; PAT (NAT overload) lets many devices share one public IP by tracking port numbers, which is what home routers do. Port forwarding publishes an inside service. VLANs are numbered, access ports carry one VLAN to an end device, and trunk ports carry many VLANs between switches using 802.1Q tags. Inter-VLAN routing uses a router-on-a-stick or a layer 3 switch.","k":["Static NAT, dynamic NAT, PAT","PAT tracks connections by port","Access ports vs trunk ports","802.1Q tags and inter-VLAN routing"]},"im2.15":{"s":"CMD and PowerShell look similar but work differently. CMD (cmd.exe) comes from MS-DOS and every command returns plain text, so you have to read or cut text. PowerShell returns objects with properties, so you can sort, filter and select data reliably, for example Get-Process | Sort-Object CPU. The pipeline passes objects like a conveyor belt. CMD scripts are batch files (.bat, .cmd); PowerShell scripts are .ps1 files.","k":["CMD returns text","PowerShell returns objects with properties","Pipeline passes objects",".bat/.cmd vs .ps1 scripts"]}}, Q = {"0.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · How to Learn IT and Practise","items":[{"q":"What is one of the biggest mistakes beginners make?","o":["Using free resources","Practising too often","Jumping straight into advanced topics like hacking or cloud","Learning the basics first"],"a":2,"e":"Advanced topics are much easier once you understand computers, operating systems and networks."},{"q":"Why does the lesson compare learning IT to building a house?","o":["Because it takes exactly one year","Because IT jobs are in construction","Because you need a solid foundation before the upper floors","Because houses use networks"],"a":2,"e":"Fundamentals support everything you learn later."},{"q":"What turns knowledge into a practical skill?","o":["Watching videos without trying","Hands-on practice, for example in a home lab","Reading only","Memorising acronyms"],"a":1,"e":"Doing the task yourself is what makes it stick."},{"q":"Which approach helps when IT feels overwhelming?","o":["Follow a clear path and build knowledge step by step","Skip the basics","Only study the night before an exam","Learn everything at once"],"a":0,"e":"A clear, step-by-step path keeps learning manageable."}]},"googleworkspace.0.1":{"type":"mcq","color":"#38bdf8","title":"Quiz · Introduction to Google Workspace","items":[{"q":"What was the old name of Google Workspace?","o":["Gmail Pro","G Suite","Google Cloud","Google Office"],"a":1,"e":"Google Workspace used to be called G Suite."},{"q":"What is the difference between a personal Google account and a Workspace account?","o":["Workspace accounts only work on phones","Personal accounts cannot use Gmail","There is no difference","A Workspace account belongs to an organisation and uses its domain"],"a":3,"e":"Work and school accounts are created and managed by the organisation."},{"q":"A user cannot open a company file. What is one of your first checks?","o":["Which account is signed in, using the profile picture at the top right","Buy more storage","Change the user's password","Reinstall Windows"],"a":0,"e":"Many problems come from being signed in with the personal account."},{"q":"Many users report Gmail is down at the same time. Where do you look first?","o":["The printer queue","The user's spam folder","The Google Workspace Status Dashboard","The BIOS settings"],"a":2,"e":"The Status Dashboard shows whether Google has a service incident."}]},"googleworkspace.0.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · Gmail Support","items":[{"q":"A user archived an email and thinks it is gone. Where is it?","o":["On the printer","In the Spam folder","In All Mail, and search can find it","Deleted forever"],"a":2,"e":"Archive removes the email from the inbox but keeps it."},{"q":"Which search finds large emails to free storage?","o":["storage:full","larger:10M","size:big","find:large"],"a":1,"e":"The larger: operator finds emails above a size."},{"q":"What is the right order of checks for a missing email?","o":["Call Google","Reset the password first","Reinstall Chrome","Spam folder, then filters, then the sender address"],"a":3,"e":"Most missing emails are in Spam or moved by a filter."},{"q":"What happens when a user's storage is full?","o":["Gmail becomes faster","They cannot send or receive new email","Nothing changes","Their account is deleted"],"a":1,"e":"Full storage blocks new mail, and senders get a bounce message."}]},"googleworkspace.0.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · Google Drive Support","items":[{"q":"How long do deleted Drive files usually stay in the Bin?","o":["Forever","1 day","30 days","1 year"],"a":2,"e":"After 30 days, or if the Bin is emptied, only an admin can maybe recover them."},{"q":"Someone changed a document by mistake. What do you use?","o":["Drive for desktop","Version history","Delete the file","Gmail search"],"a":1,"e":"Version history lets you restore an older version."},{"q":"A colleague shared a file with the user. Where should the user look?","o":["Spam","Recent only","Bin","Shared with me"],"a":3,"e":"Files from other people appear in Shared with me."},{"q":"Drive for desktop is not syncing. What is a good first check?","o":["Delete all files","Click the Drive icon in the system tray to see its status","Change the Wi-Fi password","Reinstall Windows"],"a":1,"e":"The tray icon shows the account, errors and sync status."}]},"googleworkspace.0.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · Google Meet & Chat","items":[{"q":"Nobody can hear the user in Meet. What do you check first?","o":["The mute button, then the selected microphone","The Gmail filters","The Drive storage","The Wi-Fi password"],"a":0,"e":"Most audio tickets are mute or the wrong device."},{"q":"The camera shows a black screen. What is a common cause?","o":["A large attachment","Full Gmail storage","Camera permission blocked, or another app is using the camera","Wrong time zone"],"a":2,"e":"Check browser permission, OS privacy settings and other apps."},{"q":"Screen sharing fails the first time on a Mac. What is usually missing?","o":["A Google licence","Screen Recording permission for the browser","A Chat space","A new monitor"],"a":1,"e":"macOS asks for Screen Recording permission before sharing works."},{"q":"Video freezes and sound is choppy. What is the likely cause?","o":["A Sheets formula","The user's password","The Bin","The internet connection"],"a":3,"e":"Freezing and choppy audio usually mean a weak or busy connection."}]},"googleworkspace.0.5":{"type":"mcq","color":"#38bdf8","title":"Quiz · Docs, Sheets & Slides","items":[{"q":"A sheet opens as View only. Why?","o":["The user has the Viewer role and must request edit access","The file is broken","Chrome is outdated","Storage is full"],"a":0,"e":"Only editors can change the file."},{"q":"What should you check before escalating a \"You need access\" error?","o":["The printer","The Bin","Whether the user is signed in with the right account","The BIOS"],"a":2,"e":"Often the user is on their personal account."},{"q":"A user wants to propose changes without changing the text directly. Which mode do they use?","o":["Viewing","Suggesting","Presenting","Offline"],"a":1,"e":"Suggesting mode shows changes as suggestions the owner can accept or reject."},{"q":"Someone changed a presentation by mistake. How do you see who did it?","o":["Gmail search","Meet settings","Drive for desktop","Version history"],"a":3,"e":"Version history shows changes by person and time."}]},"googleworkspace.0.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · Account & Password Support","items":[{"q":"What must you never do on an account ticket?","o":["Use Forgot password","Verify identity","Check the account name","Ask the user for their password"],"a":3,"e":"No support person should ever ask for a password."},{"q":"What comes before resetting a password?","o":["Emptying the Bin","Disabling 2SV","Verifying the user's identity","Deleting the account"],"a":2,"e":"Resetting for the wrong person gives an attacker access."},{"q":"A user has a new phone and 2SV codes do not arrive. What can help?","o":["Clearing the Bin","Reinstalling Docs","Backup codes or another verification method","Changing the time zone"],"a":2,"e":"Backup codes or other methods let them in; otherwise escalate."},{"q":"A user gets a security alert for a sign-in that was not them. What do you do?","o":["Act fast: change the password, review devices and escalate","Ignore it","Delete the email","Tell them to wait a week"],"a":0,"e":"It may be a compromised account."}]},"googleworkspace.0.7":{"type":"mcq","color":"#38bdf8","title":"Quiz · Common Problems & Fixes","items":[{"q":"What is the first test for a blank Gmail page or sign-in loop?","o":["Open a private (Incognito) window","Reinstall Windows","Buy a new laptop","Reset the router"],"a":0,"e":"If it works in Incognito, it is cookies, cache or extensions."},{"q":"Which question helps you decide where to look?","o":["Which colour theme do you use?","Who is affected, what happens, since when?","What is your favourite app?","How old is your monitor?"],"a":1,"e":"These three questions point to the cause quickly."},{"q":"When should you escalate?","o":["Only on Fridays","Always immediately","When many users have the same problem or every device and browser fails","Never"],"a":2,"e":"These signs point beyond the user's computer."},{"q":"The calendar does not update on a phone. What do you check?","o":["The Bin","Account sync on the phone and app updates","The BIOS","The printer driver"],"a":1,"e":"Sync settings and app versions cause most phone issues."}]},"googleworkspace.0.8":{"type":"mcq","color":"#38bdf8","title":"Quiz · Real Support Scenarios","items":[{"q":"What should you do before closing a ticket?","o":["Close it right away","Delete the user's files","Reset their password","Confirm with the user that the problem is really fixed"],"a":3,"e":"A confirmed fix avoids reopened tickets."},{"q":"Emails are not arriving. What do you check early?","o":["The user's favourite app","The monitor cable","The keyboard layout","Whether many users have the same problem"],"a":3,"e":"Many affected users points to a wider mail problem."},{"q":"Why go slowly on a password reset ticket?","o":["It is about security, so identity must be verified","Google requires it","It is boring","Resets take hours"],"a":0,"e":"Security tickets need careful identity checks."},{"q":"What helps you see a file access problem quickly?","o":["Asking the user to open the link and share a screenshot","Asking for the user's password","Restarting the server","Ignoring the ticket"],"a":0,"e":"A screenshot shows the exact error and account."}]},"im1.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · Understanding Processes","items":[{"q":"What is the difference between a program and a process?","o":["There is none","A process is a file; a program is in RAM","A program is a file on disk; a process is the program running in memory","Processes only exist on Linux"],"a":2,"e":"When you start a program, the OS creates a process for it."},{"q":"What does the OS use to keep track of each process?","o":["Its file name only","Its colour","A process ID (PID)","The keyboard"],"a":2,"e":"Every running process gets a unique PID."},{"q":"A process is waiting for a file to be read from disk. Which state is it in?","o":["New","Terminated","Running","Waiting (blocked)"],"a":3,"e":"It waits until the input/output finishes, then becomes ready again."},{"q":"Which Linux command lists running processes?","o":["mkdir","cd","ls","ps"],"a":3,"e":"ps shows processes; top shows them live."}]},"im1.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · Understanding Threads","items":[{"q":"What is a thread?","o":["A network cable","A single path of execution inside a process","A type of file system","A hard disk part"],"a":1,"e":"One process can have many threads."},{"q":"What do threads in the same process share?","o":["Their own separate stacks","Their program counter","The process memory and open files","Nothing"],"a":2,"e":"Each thread has its own stack and registers, but memory is shared."},{"q":"Why does a word processor use several threads?","o":["To delete files","To do things at the same time, like spell check while you type","To use more disk space","To stop the program"],"a":1,"e":"Threads keep the app responsive."},{"q":"Two threads change the same data at the same time and the result is wrong. What is this called?","o":["Paging","A race condition","A boot loader","A firewall"],"a":1,"e":"Shared memory needs locks to avoid race conditions."}]},"im1.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · Memory Management","items":[{"q":"What does virtual memory give each process?","o":["A bigger screen","A faster CPU","Its own private address space","A network address"],"a":2,"e":"The OS maps each process's virtual addresses to physical RAM."},{"q":"What is paging?","o":["Deleting files","Printing documents","Splitting memory into small equal blocks called pages","Starting the computer"],"a":2,"e":"Fixed-size pages make address translation fast."},{"q":"What happens when RAM is full?","o":["The OS moves less-used pages to disk (page file or swap)","The computer turns off","The CPU stops","Programs run faster"],"a":0,"e":"Disk is much slower than RAM, so heavy swapping slows everything."},{"q":"Which Linux command shows memory use in a readable way?","o":["ping","chmod","free -h","cd /"],"a":2,"e":"free -h shows total, used and available memory."}]},"im1.5":{"type":"mcq","color":"#38bdf8","title":"Quiz · CPU Scheduling","items":[{"q":"Why does the OS need a scheduler?","o":["Because a CPU core can run only one thread at a time","To format disks","To manage passwords","To send email"],"a":0,"e":"Switching quickly makes many programs seem to run at once."},{"q":"What is a context switch?","o":["Saving one thread's state and loading another's","Restarting Windows","Changing the IP address","Changing the keyboard layout"],"a":0,"e":"The OS switches between threads many times per second."},{"q":"In round robin scheduling, each process gets…","o":["Nothing","Only disk access","A short, equal time slice in turn","The CPU forever"],"a":2,"e":"Each one takes a turn for a fixed time slice."},{"q":"Where can you see process priority on Windows?","o":["Notepad","Task Manager, Details tab","Control Panel fonts","Recycle Bin"],"a":1,"e":"Right-click a process in Details to see or set priority."}]},"im1.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · File Systems and Storage Management","items":[{"q":"What does a file system do?","o":["Cools the CPU","Controls the monitor","Connects to Wi-Fi","Organises files and folders and tracks free space on a disk"],"a":3,"e":"It decides how data is stored and found."},{"q":"Which file system does Windows mainly use?","o":["FAT12","ext4","APFS","NTFS"],"a":3,"e":"NTFS supports permissions, journaling and large files."},{"q":"Which file system is common on Linux?","o":["NTFS","exFAT only","ext4","HFS"],"a":2,"e":"ext4 is the usual Linux file system."},{"q":"Why is FAT32 limited for large videos?","o":["It cannot store files larger than 4 GB","It is encrypted","It only works on Linux","It has no folders"],"a":0,"e":"FAT32 has a 4 GB file size limit; exFAT removes it."}]},"im1.8":{"type":"mcq","color":"#38bdf8","title":"Quiz · User Mode vs Kernel Mode","items":[{"q":"Where do normal applications run?","o":["User mode","BIOS","The page file","Kernel mode"],"a":0,"e":"User mode limits what apps can touch."},{"q":"Why separate user mode and kernel mode?","o":["To make apps prettier","To speed up Wi-Fi","To save disk space","So a faulty app cannot crash or damage the whole system"],"a":3,"e":"Isolation protects stability and security."},{"q":"Which code runs in kernel mode?","o":["A web browser","The OS kernel and device drivers","A game","A spreadsheet"],"a":1,"e":"That is why a bad driver can cause a blue screen."},{"q":"In the bank analogy, what is kernel mode?","o":["The car park","The vault only staff can enter","The ATM screen","The public hall"],"a":1,"e":"Only trusted code can enter kernel mode."}]},"im1.7":{"type":"mcq","color":"#38bdf8","title":"Quiz · System Calls","items":[{"q":"Why do programs need system calls?","o":["To charge the battery","Because in user mode they cannot access hardware directly","To format text","To draw icons"],"a":1,"e":"The kernel does the privileged work for them."},{"q":"Which of these is a system call task?","o":["Adding two numbers in a variable","Opening a file","Choosing a wallpaper colour in the app's own code","Drawing a button the app already has in memory"],"a":1,"e":"Opening or reading files needs the kernel."},{"q":"Which Linux tool shows the system calls a command makes?","o":["whoami","strace","ping","nano"],"a":1,"e":"strace ls lists every call ls makes."},{"q":"What happens during a system call?","o":["Nothing","The computer restarts","The app is deleted","The CPU switches to kernel mode, the kernel does the work and returns"],"a":3,"e":"Then control goes back to the program in user mode."}]},"im1.9":{"type":"mcq","color":"#38bdf8","title":"Quiz · BIOS, UEFI and Firmware Settings","items":[{"q":"What runs first when you press the power button?","o":["The web browser","The desktop","The firmware (BIOS or UEFI)","The antivirus"],"a":2,"e":"Firmware starts before the operating system."},{"q":"What does POST do?","o":["Sends email","Creates users","Installs updates","Tests the hardware at startup"],"a":3,"e":"Power-On Self-Test checks memory, CPU and devices."},{"q":"Which statement about UEFI is correct?","o":["It is older than BIOS","It supports GPT disks and Secure Boot","It only supports MBR","It runs inside Windows"],"a":1,"e":"UEFI replaces legacy BIOS on modern PCs."},{"q":"Which Windows tool shows the BIOS mode?","o":["calc","msinfo32","notepad","mspaint"],"a":1,"e":"System Information shows BIOS Mode: UEFI or Legacy."}]},"im5.1":{"type":"mcq","color":"#38bdf8","title":"Quiz · Understanding Active Directory","items":[{"q":"What is Active Directory?","o":["An antivirus","Microsoft's directory service for central management of users and computers","A file format","A web browser"],"a":1,"e":"AD DS stores and manages identities in one place."},{"q":"Where does Active Directory run?","o":["On domain controllers","On the printer","On every laptop","In the browser"],"a":0,"e":"Domain controllers hold the directory database."},{"q":"Why do companies have at least two domain controllers?","o":["To double the licences","Because Windows requires exactly two","So sign-ins keep working if one fails","For decoration"],"a":2,"e":"Redundancy keeps authentication available."},{"q":"Which service does Active Directory depend on to find domain controllers?","o":["DNS","FTP","SMTP","Bluetooth"],"a":0,"e":"Clients find DCs through DNS records."}]},"im5.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · Domains, Forests and Domain Controllers","items":[{"q":"What is a domain?","o":["A printer","A website only","A group of objects sharing one directory database and one set of rules","A type of cable"],"a":2,"e":"A domain is also a security boundary."},{"q":"What is the top-level container of Active Directory?","o":["OU","Group","Forest","Site"],"a":2,"e":"A forest contains one or more domain trees."},{"q":"Where would you use a read-only domain controller (RODC)?","o":["In a small branch office with poor physical security","On a laptop","In the cloud only","In the main data center only"],"a":0,"e":"An RODC keeps a read-only copy and limits what can be stolen."},{"q":"How does a Windows Server become a domain controller?","o":["By installing Office","By renaming it","By joining Wi-Fi","By adding the AD DS role and promoting it"],"a":3,"e":"Server Manager or PowerShell installs and promotes AD DS."}]},"im5.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · Users, Groups and Organizational Units","items":[{"q":"Why is deleting and recreating a user a problem?","o":["It is not a problem","The new account gets a new SID, so old permissions are lost","It deletes the server","It changes the domain name"],"a":1,"e":"Permissions are tied to the SID, not the name."},{"q":"Which PowerShell cmdlet creates a user?","o":["Set-Location","Test-Connection","Get-Process","New-ADUser"],"a":3,"e":"New-ADUser creates accounts in AD."},{"q":"In AGDLP, where do you assign permissions?","o":["To the forest","To domain local groups","To the computer","To each user"],"a":1,"e":"Accounts → Global groups → Domain Local groups → Permissions."},{"q":"What can you do with an OU that you cannot with a group?","o":["Link Group Policy and delegate admin rights","Nothing","Give file permissions","Send email"],"a":0,"e":"OUs are containers for GPOs and delegation; groups grant access."}]},"im5.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · Group Policy Objects (GPO)","items":[{"q":"What is a GPO?","o":["A backup file","A user account","A network switch","A container of settings applied to users and computers"],"a":3,"e":"GPOs push settings centrally."},{"q":"In which order are GPOs applied?","o":["Local, Site, Domain, OU","OU, Domain, Site, Local","Random","Domain only"],"a":0,"e":"LSDOU: the OU GPO applies last and wins conflicts."},{"q":"Which tool is used to manage GPOs?","o":["Task Scheduler only","Paint","Group Policy Management Console (GPMC)","Disk Cleanup"],"a":2,"e":"GPMC creates, links and reports on GPOs."},{"q":"Which command shows which GPOs were applied?","o":["gpresult /r","dir","ping","ipconfig"],"a":0,"e":"gpresult shows the resultant set of policy."}]},"im5.5":{"type":"mcq","color":"#38bdf8","title":"Quiz · Authentication and Kerberos","items":[{"q":"What does authentication answer?","o":["How fast is the network?","Who are you?","What can you do?","Where is the file?"],"a":1,"e":"Authorization comes after and decides access."},{"q":"What does a user get first from the KDC in Kerberos?","o":["A service ticket","A Ticket Granting Ticket (TGT)","An IP address","A password reset"],"a":1,"e":"The TGT is used to request service tickets."},{"q":"Kerberos fails because a laptop clock is 10 minutes off. Why?","o":["The disk is full","Kerberos does not use time","DNS is down","Kerberos needs clocks within about 5 minutes"],"a":3,"e":"Timestamps protect against replay attacks."},{"q":"Which command lists Kerberos tickets on Windows?","o":["klist","tracert","chkdsk","netstat"],"a":0,"e":"klist shows cached tickets."}]},"im5.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · LDAP and Directory Services","items":[{"q":"What does LDAP stand for?","o":["Lightweight Directory Access Protocol","Local Data Access Program","Large Disk Access Process","Linux Domain Admin Protocol"],"a":0,"e":"LDAP is the protocol apps use to query directories."},{"q":"Which is a valid distinguished name part for an organisational unit?","o":["IP=Sales","OU=Sales","URL=Sales","PORT=Sales"],"a":1,"e":"DNs use CN, OU and DC components."},{"q":"Which port does secure LDAP (LDAPS) use?","o":["636","80","22","389"],"a":0,"e":"LDAPS encrypts directory traffic on port 636."},{"q":"What defines the object classes and attributes in AD?","o":["The firewall","The schema","The recycle bin","The page file"],"a":1,"e":"The schema is the blueprint of the directory."}]},"im5.7":{"type":"mcq","color":"#38bdf8","title":"Quiz · Active Directory Administration","items":[{"q":"Why use a separate admin account?","o":["So a phishing attack on your normal account does not give domain admin rights","Windows requires it","To save licences","To have two desktops"],"a":0,"e":"Admin rights should only be used when needed."},{"q":"Which cmdlet resets a user's password?","o":["Get-ADComputer","Set-ADAccountPassword","Restart-Computer","New-Item"],"a":1,"e":"Use it with the -Reset switch."},{"q":"What does the AD Recycle Bin let you do?","o":["Empty the C: drive","Speed up logons","Restore deleted AD objects with their attributes","Delete old emails"],"a":2,"e":"It must be enabled before the deletion happens."},{"q":"Which ADAC feature helps you learn PowerShell?","o":["Dark mode","Fonts","Screensaver","PowerShell History"],"a":3,"e":"It shows the command behind each action."}]},"im7.1":{"type":"mcq","color":"#38bdf8","title":"Quiz · Understanding Databases","items":[{"q":"What is a DBMS?","o":["A web browser","A type of cable","A spreadsheet cell","Software that manages a database, like MySQL or PostgreSQL"],"a":3,"e":"The DBMS stores, protects and serves the data."},{"q":"What does SQL stand for?","o":["Structured Query Language","Simple Question Language","Secure Query Link","System Quality Level"],"a":0,"e":"SQL is the language used to ask relational databases for data."},{"q":"What does the R in CRUD mean?","o":["Route","Restart","Read","Remove"],"a":2,"e":"Create, Read, Update, Delete."},{"q":"Why do companies move from spreadsheets to databases?","o":["Spreadsheets cannot store numbers","Databases handle many users and large amounts of data safely","Databases are always free","Spreadsheets are too colourful"],"a":1,"e":"Databases control access, avoid duplicates and scale."}]},"im7.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · Relational vs Non-Relational Databases","items":[{"q":"How do relational databases store data?","o":["Only as images","In one big text file","In the browser","In tables linked by keys"],"a":3,"e":"Tables with rows and columns, linked with keys."},{"q":"Which is a document database?","o":["Nginx","Notepad","MongoDB","Excel"],"a":2,"e":"MongoDB stores JSON-like documents."},{"q":"Which NoSQL type is best for social networks of friends and connections?","o":["Spreadsheet","Key-value","Column family","Graph database"],"a":3,"e":"Graph databases store nodes and relationships."},{"q":"What is a schema in a relational database?","o":["A password","A network port","The fixed structure of tables, columns and types","A backup"],"a":2,"e":"Relational data must fit the schema."}]},"im7.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · Tables, Rows and Columns","items":[{"q":"In a students table, what is one row?","o":["One property like name","One student","The whole database","A data type"],"a":1,"e":"Each row is one record."},{"q":"What does NULL mean?","o":["Zero","The value is missing or unknown","An empty string","An error"],"a":1,"e":"NULL is different from 0 or blank text."},{"q":"Which constraint stops a column from being empty?","o":["LIMIT","ORDER BY","NOT NULL","DEFAULT"],"a":2,"e":"NOT NULL requires a value."},{"q":"Which SQL command makes a new table?","o":["DROP DATABASE","CREATE TABLE","UPDATE","SELECT"],"a":1,"e":"CREATE TABLE defines the columns and types."}]},"im7.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · Primary Keys and Foreign Keys","items":[{"q":"Which is a rule for a primary key?","o":["It must be unique and never empty","It must be text","It can repeat","It must change often"],"a":0,"e":"Each row needs a unique, stable ID."},{"q":"What does a foreign key do?","o":["Links a row to a row in another table","Encrypts data","Sorts results","Deletes duplicates"],"a":0,"e":"It stores the parent table's primary key value."},{"q":"You try to add an order for customer 99, who does not exist. What happens with referential integrity?","o":["The order is saved","Customer 99 is created automatically","The database rejects it","The table is deleted"],"a":2,"e":"The foreign key must match an existing parent row."},{"q":"What is a composite key?","o":["A backup","A password","A key made of two or more columns","A NULL value"],"a":2,"e":"Used when one column alone is not unique."}]},"im7.7":{"type":"mcq","color":"#38bdf8","title":"Quiz · Database Relationships","items":[{"q":"One customer can place many orders. Which relationship is this?","o":["One-to-many","Many-to-many","One-to-one","None"],"a":0,"e":"Each order belongs to one customer."},{"q":"Where does the foreign key go in a one-to-many relationship?","o":["Nowhere","In both tables","On the one side","On the many side"],"a":3,"e":"orders.customer_id points to customers.id."},{"q":"Students take many courses and courses have many students. What do you need?","o":["A spreadsheet","One big table","A junction (link) table","No keys"],"a":2,"e":"The junction table holds pairs of student and course IDs."},{"q":"What is an ER diagram?","o":["A backup file","An error report","A network map","A picture of tables and their relationships"],"a":3,"e":"Entity relationship diagrams show the design."}]},"im7.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · SQL Fundamentals","items":[{"q":"Which statement reads data?","o":["SELECT","DELETE","DROP","INSERT"],"a":0,"e":"SELECT returns rows."},{"q":"What happens if you run UPDATE without WHERE?","o":["Every row in the table is changed","Only the first row changes","The table is deleted","Nothing"],"a":0,"e":"Always check the WHERE clause first."},{"q":"Which statement adds a new row?","o":["ORDER BY","SELECT","INSERT INTO","GRANT"],"a":2,"e":"INSERT INTO table (columns) VALUES (...)."},{"q":"How do you write a comment in SQL?","o":["-- comment","// comment","<!-- comment -->","# only"],"a":0,"e":"Two dashes start a comment line."}]},"im7.8":{"type":"mcq","color":"#38bdf8","title":"Quiz · Database Backup and Recovery","items":[{"q":"Which backup copies only changes since the last FULL backup?","o":["Differential","Incremental","Snapshot of RAM","Mirror"],"a":0,"e":"Differential grows until the next full backup."},{"q":"What does RPO describe?","o":["How much data you can afford to lose","The database size","How fast you recover","The backup file name"],"a":0,"e":"Recovery Point Objective = acceptable data loss."},{"q":"What is the 3-2-1 rule?","o":["3 copies, 2 media types, 1 off-site","3 tables, 2 keys, 1 index","3 servers, 2 users, 1 password","3 days, 2 weeks, 1 month"],"a":0,"e":"Keep three copies on two media, one off-site."},{"q":"What is the most important step after making backups?","o":["Share them publicly","Test that you can restore them","Delete the originals","Rename them"],"a":1,"e":"An untested backup may not work when you need it."}]},"im8.1":{"type":"mcq","color":"#38bdf8","title":"Quiz · How the Web Works","items":[{"q":"What is the difference between the internet and the web?","o":["They are the same","The web is older","The internet only works on phones","The internet is the network; the web is a service that runs on it"],"a":3,"e":"Email and games also use the internet, not only the web."},{"q":"What does DNS do when you type a web address?","o":["Turns the domain name into an IP address","Stores passwords","Draws the page","Encrypts the disk"],"a":0,"e":"Computers connect using IP addresses."},{"q":"In https://shop.com/cart, what is /cart?","o":["The port","The path","The scheme","The domain"],"a":1,"e":"The path says which page or resource you want."},{"q":"Which program is the client when you visit a website?","o":["The database","The web browser","The DNS server","The router"],"a":1,"e":"The browser requests and shows the page."}]},"im8.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · HTML Fundamentals","items":[{"q":"What does HTML describe?","o":["The colours only","The database","The structure and content of a page","The server hardware"],"a":2,"e":"CSS styles it and JavaScript adds behaviour."},{"q":"Where does visible page content go?","o":["<meta>","<body>","<title>","<head>"],"a":1,"e":"The head holds settings; the body holds what users see."},{"q":"Which tag makes a link?","o":["<h1>","<img>","<a href=\"...\">","<p>"],"a":2,"e":"The href attribute holds the destination."},{"q":"Why add an alt attribute to images?","o":["To add a link","To describe the image for screen readers and when it fails to load","To make them bigger","To change the font"],"a":1,"e":"alt text improves accessibility."}]},"im8.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · CSS Fundamentals","items":[{"q":"What does CSS control?","o":["Database tables","Server speed","How the page looks","Page structure"],"a":2,"e":"HTML is structure, CSS is style."},{"q":"Which selector targets a class named card?","o":["<card>","#card",".card","card()"],"a":2,"e":"Classes use a dot; ids use a hash."},{"q":"What is the order of the box model from inside out?","o":["Border, content, margin, padding","Margin, border, padding, content","Padding, margin, content, border","Content, padding, border, margin"],"a":3,"e":"Content is in the middle; margin is outside the border."},{"q":"How can you write the colour of a heading in CSS?","o":["h1 { color: orange; }","color.h1(orange)","<h1 color>","h1 = orange"],"a":0,"e":"Selector, then property and value in curly brackets."}]},"im8.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · JavaScript Fundamentals","items":[{"q":"Where does JavaScript run on a website?","o":["Only on the database","In the network cable","In the monitor","In the web browser"],"a":3,"e":"It is the only language every browser runs natively."},{"q":"Which keyword declares a value that should not be reassigned?","o":["fixed","var only","const","let"],"a":2,"e":"const is for values that do not change."},{"q":"What does console.log do?","o":["Saves a file","Prints a message in the developer console","Deletes the page","Sends an email"],"a":1,"e":"It is used to test and debug."},{"q":"How do you react to a button click?","o":["console.click()","addEventListener('click', ...)","<click>","css:onclick"],"a":1,"e":"Event listeners run code when something happens."}]},"im8.5":{"type":"mcq","color":"#38bdf8","title":"Quiz · HTTP and HTTPS","items":[{"q":"Which method asks the server for a page?","o":["POST","PUT","DELETE","GET"],"a":3,"e":"GET reads data without changing it."},{"q":"What does a 404 status code mean?","o":["Success","Not found (client error)","Server crashed","Redirect"],"a":1,"e":"4xx codes are client-side errors."},{"q":"Which codes mean a server-side problem?","o":["3xx","4xx","5xx","2xx"],"a":2,"e":"For example 500 Internal Server Error."},{"q":"What does HTTPS add to HTTP?","o":["Faster images","Encryption and server identity with TLS certificates","More colours","Bigger files"],"a":1,"e":"It protects data in transit."}]},"im8.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · Understanding Web Servers","items":[{"q":"Which is a web server program?","o":["Nginx","Excel","Paint","Outlook"],"a":0,"e":"Nginx, Apache and IIS are common web servers."},{"q":"What is a static website?","o":["A broken site","A site with a database for each user","A site without HTML","A site that returns the same files to everyone"],"a":3,"e":"Static sites just serve files."},{"q":"What is a reverse proxy?","o":["A browser plugin","A type of cable","A VPN client","A server in front of the application that forwards requests to it"],"a":3,"e":"It handles TLS, caching and routing."},{"q":"Which port does HTTPS use by default?","o":["80","3389","21","443"],"a":3,"e":"HTTP uses 80 and HTTPS uses 443."}]},"im8.7":{"type":"mcq","color":"#38bdf8","title":"Quiz · APIs and REST Fundamentals","items":[{"q":"What is an API?","o":["A way for programs to talk to each other","A computer virus","A type of monitor","A database backup"],"a":0,"e":"It defines how to ask for data or actions."},{"q":"In REST, what does the URL describe?","o":["The user's password","The colour","The resource","The server's CPU"],"a":2,"e":"The method says what to do with that resource."},{"q":"What does stateless mean for a REST API?","o":["Each request contains all the information needed","The server remembers everything about you","It has no data","It never changes"],"a":0,"e":"The server does not rely on stored session state."},{"q":"Which format do most REST APIs return?","o":["EXE","JSON","MP3","DOCX"],"a":1,"e":"JSON is light and easy to read."}]},"im8.8":{"type":"mcq","color":"#38bdf8","title":"Quiz · How Web Applications Communicate with Databases","items":[{"q":"What are the three tiers of a web app?","o":["Browser, application, database","LAN, WAN, MAN","Keyboard, mouse, screen","HTML, CSS, JS"],"a":0,"e":"Presentation, application and data tiers."},{"q":"Why should the browser never talk to the database directly?","o":["Browsers cannot read text","It would expose the data and credentials to anyone","Databases have no IP","It is slower"],"a":1,"e":"The application tier checks and controls access."},{"q":"How should passwords be stored in the database?","o":["In a cookie","In plain text","In the URL","As salted hashes"],"a":3,"e":"Hashes cannot be read back as the password."},{"q":"What prevents SQL injection?","o":["Parameterised (prepared) queries","Bigger servers","Using GET only","More colours"],"a":0,"e":"User input is treated as data, not code."}]},"im9.1":{"type":"mcq","color":"#38bdf8","title":"Quiz · Security Principles and CIA Triad","items":[{"q":"Which part of the CIA triad does encryption mainly protect?","o":["Availability","Confidentiality","Speed","Accounting"],"a":1,"e":"Encryption keeps data secret."},{"q":"Which tool mainly protects integrity?","o":["Hashing","Bigger disks","Faster Wi-Fi","Screen savers"],"a":0,"e":"A changed file gives a different hash."},{"q":"A DDoS attack takes a website offline. Which part of CIA is hit?","o":["Confidentiality","Availability","Integrity","Authentication"],"a":1,"e":"Users cannot reach the service."},{"q":"What does least privilege mean?","o":["Turn off logging","Everyone is admin","Never use passwords","Give users only the access they need"],"a":3,"e":"Less access means less damage if an account is abused."}]},"im9.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · Authentication and Access Control","items":[{"q":"Which is a 'something you have' factor?","o":["Password","Phone authenticator app or security key","Fingerprint","Your birthday"],"a":1,"e":"Possession factors are devices or keys."},{"q":"Why is MFA stronger than a password alone?","o":["It is faster","It works offline only","It removes passwords from the internet","An attacker needs more than one factor to log in"],"a":3,"e":"A stolen password is not enough."},{"q":"In RBAC, access is based on…","o":["The user's role","The file owner's mood","Random choice","Security labels only"],"a":0,"e":"Permissions are attached to roles, and users get roles."},{"q":"Which option is phishing resistant?","o":["Email codes","SMS codes","FIDO2 passkeys / security keys","Security questions"],"a":2,"e":"Passkeys are bound to the real website."}]},"im9.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · Encryption and Hashing","items":[{"q":"What does symmetric encryption use?","o":["One shared key","A hash only","A public and private key pair","No key"],"a":0,"e":"Both sides use the same secret key."},{"q":"What is the main difference between hashing and encryption?","o":["Hashing is slower","Encryption is one-way","There is none","Hashing is one-way; encryption can be reversed with a key"],"a":3,"e":"You cannot get the original data back from a hash."},{"q":"What proves to your browser that it is talking to the real bank?","o":["The page colour","The loading speed","A cookie","A TLS certificate signed by a trusted certificate authority"],"a":3,"e":"Certificates bind a public key to an identity."},{"q":"Which Windows feature encrypts data at rest on the whole disk?","o":["BitLocker","Defender Firewall","Event Viewer","Task Manager"],"a":0,"e":"BitLocker is full disk encryption."}]},"im9.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · Firewalls and Endpoint Security","items":[{"q":"How are firewall rules usually processed?","o":["From top to bottom; the first match wins","From bottom to top","All at once and averaged","Randomly"],"a":0,"e":"Order matters, so put specific rules first."},{"q":"What does a stateful firewall track?","o":["The state of connections","Screen brightness","Disk space","User passwords"],"a":0,"e":"Return traffic for allowed connections is let in automatically."},{"q":"Which is a host-based firewall?","o":["Windows Defender Firewall","A switch","The ISP router only","DNS"],"a":0,"e":"It runs on each computer."},{"q":"What does EDR add beyond classic antivirus?","o":["Faster boot","Email signatures","Behaviour monitoring, detection and response on endpoints","Bigger icons"],"a":2,"e":"EDR watches for suspicious activity and can isolate devices."}]},"im9.5":{"type":"mcq","color":"#38bdf8","title":"Quiz · Vulnerabilities and Vulnerability Assessment","items":[{"q":"What is a vulnerability?","o":["A backup","An attacker","A weakness that could be exploited","A firewall rule"],"a":2,"e":"Threats exploit vulnerabilities."},{"q":"What is CVSS?","o":["An operating system","A scoring system for vulnerability severity","A type of malware","A firewall"],"a":1,"e":"Scores go from 0 to 10."},{"q":"Which tool is a vulnerability scanner?","o":["Nessus","Word","Calculator","Paint"],"a":0,"e":"Nessus and OpenVAS test systems for known issues."},{"q":"What should you do after fixing a vulnerability?","o":["Rescan to confirm it is fixed","Turn off the firewall","Nothing","Delete the logs"],"a":0,"e":"Verification closes the loop."}]},"im9.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · Security Monitoring and Logging","items":[{"q":"Which Windows log holds logon events?","o":["Application","Setup","Security","System"],"a":2,"e":"The Security log records logons and audit events."},{"q":"What does Windows event ID 4625 mean?","o":["Printer error","Successful logon","Shutdown","Failed logon"],"a":3,"e":"4624 is success, 4625 is a failed logon."},{"q":"Why must clocks be synchronised for logging?","o":["To speed up Wi-Fi","It does not matter","So events from different systems line up in the right order","To save energy"],"a":2,"e":"Correct timestamps make investigations possible."},{"q":"What is the main problem with only reading logs by hand?","o":["Companies produce millions of events, too many to read one by one","Logs are always empty","Logs cannot be opened","Logs are encrypted"],"a":0,"e":"That is why SIEM tools exist."}]},"im9.9":{"type":"mcq","color":"#38bdf8","title":"Quiz · Incident Response Basics","items":[{"q":"What is an incident?","o":["A software update","A backup","Any login","An event that harms or threatens security"],"a":3,"e":"Not every event is an incident."},{"q":"What is the goal of containment?","o":["Find who to blame","Delete all logs","Stop the incident from spreading","Buy new hardware"],"a":2,"e":"For example, isolate the infected computer."},{"q":"Which step comes last?","o":["Eradication","Containment","Lessons learned","Detection"],"a":2,"e":"Learn and improve so it does not happen again."},{"q":"What is a tabletop exercise?","o":["A furniture test","A type of malware","A team discussion that walks through a fake incident","A firewall rule"],"a":2,"e":"It tests the plan before a real incident."}]},"im10.1":{"type":"mcq","color":"#38bdf8","title":"Quiz · Understanding Virtualization","items":[{"q":"What is a virtual machine?","o":["A physical server","A computer made of software that runs on a host","A type of monitor","A network cable"],"a":1,"e":"VMs behave like real computers."},{"q":"What does the hypervisor do?","o":["Runs the BIOS","Shares the physical hardware between virtual machines","Encrypts emails","Prints documents"],"a":1,"e":"It creates and runs VMs."},{"q":"What is the guest?","o":["The keyboard","The network switch","The operating system running inside a VM","The physical computer"],"a":2,"e":"The host is physical; the guest runs in the VM."},{"q":"Which is a type 1 hypervisor?","o":["VirtualBox on Windows","Chrome","VMware ESXi or Hyper-V","Notepad"],"a":2,"e":"Type 1 runs directly on the hardware."}]},"im10.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · Virtual Machines and Hypervisors","items":[{"q":"How is a virtual disk stored?","o":["In the BIOS","As a file on the host's storage","In the CPU","On a floppy disk"],"a":1,"e":"For example .vdi, .vmdk or .vhdx files."},{"q":"What connects VMs to each other and the network?","o":["A USB hub","The monitor","A printer","A virtual switch"],"a":3,"e":"The hypervisor provides virtual switches."},{"q":"Which hypervisor type is also called hosted?","o":["Type 0","Type 5","Type 1","Type 2"],"a":3,"e":"It runs as an app on a normal OS."},{"q":"Why not give VMs more RAM in total than the host has?","o":["VMs cannot use RAM","The host runs out of memory and everything slows down","It is illegal","It deletes the VMs"],"a":1,"e":"Plan resources so the host is not overloaded."}]},"im10.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · VirtualBox, VMware and Hyper-V","items":[{"q":"Which hypervisor is free and runs on Windows, macOS and Linux?","o":["Hyper-V","Azure","ESXi","VirtualBox"],"a":3,"e":"VirtualBox is ideal for home labs."},{"q":"Where is Hyper-V available?","o":["In every phone","In Windows Pro/Enterprise and Windows Server","Only on macOS","Only in Linux"],"a":1,"e":"Enable it under Windows Features."},{"q":"What is VBoxManage?","o":["A web browser","VirtualBox's command line tool","A Linux distribution","An antivirus"],"a":1,"e":"It automates VM creation and settings."},{"q":"Which disk format does Hyper-V use?","o":["DOCX","VHDX","ZIP","MP4"],"a":1,"e":"VirtualBox uses VDI, VMware uses VMDK."}]},"im10.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · Virtual Networks and Virtual Storage","items":[{"q":"Which mode gives a VM its own IP on the real network?","o":["Bridged","Host-only","NAT","Internal"],"a":0,"e":"Bridged connects the VM directly to the physical network."},{"q":"Which mode lets VMs talk only to each other?","o":["Wi-Fi","NAT","Internal network","Bridged"],"a":2,"e":"Useful for isolated security labs."},{"q":"What is a dynamically expanding disk?","o":["A disk that grows as data is added","A RAM disk","A USB drive","A disk that is always full size"],"a":0,"e":"It saves space at the start."},{"q":"Is a snapshot a backup?","o":["Only on Linux","No, it depends on the original disk and should not replace backups","Yes, always","Only on Hyper-V"],"a":1,"e":"Snapshots are for short-term rollback."}]},"im10.5":{"type":"mcq","color":"#38bdf8","title":"Quiz · Understanding Containers","items":[{"q":"What problem do containers solve?","o":["Lost passwords","Apps that work on one machine but not another","Slow Wi-Fi","Broken monitors"],"a":1,"e":"The app carries its environment with it."},{"q":"What do containers share with the host?","o":["The operating system kernel","Nothing","The monitor","The user's password"],"a":0,"e":"That makes them light and fast."},{"q":"What is the difference between an image and a container?","o":["None","An image is the template; a container is a running instance of it","Images only exist on Windows","A container is a file; an image runs"],"a":1,"e":"You can run many containers from one image."},{"q":"Where are container images stored and shared?","o":["In the recycle bin","In email","In the BIOS","In a registry such as Docker Hub"],"a":3,"e":"Registries can be public or private."}]},"im10.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · Docker Fundamentals","items":[{"q":"Which command lists running containers?","o":["docker list-all-files","docker ps","ipconfig","ls"],"a":1,"e":"docker ps -a also shows stopped ones."},{"q":"What does -p 8080:80 do?","o":["Maps port 8080 on the host to port 80 in the container","Starts 80 containers","Sets the password","Uses 8080 MB of RAM"],"a":0,"e":"You then open localhost:8080."},{"q":"How do you keep data after a container is removed?","o":["Use a volume","You cannot","Restart Docker","Rename the container"],"a":0,"e":"Volumes store data outside the container."},{"q":"What file describes how to build your own image?","o":["Dockerfile","hosts","README","config.ini"],"a":0,"e":"docker build reads the Dockerfile."}]},"im10.7":{"type":"mcq","color":"#38bdf8","title":"Quiz · Containers vs Virtual Machines","items":[{"q":"Which starts faster?","o":["A virtual machine","They are always equal","Neither can start","A container"],"a":3,"e":"Containers do not boot a full OS."},{"q":"You need to run Windows and Linux apps on the same host with strong isolation. What fits best?","o":["Virtual machines","Containers only","A spreadsheet","A browser tab"],"a":0,"e":"VMs each have their own OS."},{"q":"What makes containers lighter than VMs?","o":["They have no files","They run only in the cloud","They use no RAM","They share the host kernel"],"a":3,"e":"No separate OS per container."},{"q":"In the real world, how are VMs and containers often used?","o":["Only VMs are used now","Only containers are used now","Containers often run inside VMs","Never together"],"a":2,"e":"They complement each other."}]},"im11.1":{"type":"mcq","color":"#38bdf8","title":"Quiz · Understanding Cloud Computing","items":[{"q":"What is cloud computing?","o":["Using IT resources over the internet and paying for what you use","Weather forecasting","Buying servers for your office","A type of cable"],"a":0,"e":"You rent instead of buy."},{"q":"What does rapid elasticity mean?","o":["Resources can scale up and down quickly","Prices never change","Cables are flexible","Passwords change often"],"a":0,"e":"Add servers for busy times, remove them later."},{"q":"What does measured service mean?","o":["You pay based on what you use","Servers are weighed","Only one user can log in","The network is slow"],"a":0,"e":"Usage is tracked and billed."},{"q":"Which is a cloud advantage over buying servers?","o":["No big upfront cost and fast setup","Long waiting times","Fixed capacity","You must own a data center"],"a":0,"e":"You can start small and grow."}]},"im11.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · IaaS, PaaS and SaaS","items":[{"q":"Which model gives you virtual machines you manage yourself?","o":["On-premises only","IaaS","SaaS","PaaS"],"a":1,"e":"IaaS gives raw infrastructure."},{"q":"Microsoft 365 and Gmail are examples of…","o":["PaaS","IaaS","Hardware","SaaS"],"a":3,"e":"You just use the software."},{"q":"In the car analogy, which is PaaS?","o":["Taking the bus","Owning a car","Renting a car","Taking a taxi"],"a":3,"e":"You choose the destination; someone else drives and maintains."},{"q":"Which is a PaaS service?","o":["A laptop","Azure App Service","Outlook","Amazon EC2"],"a":1,"e":"You deploy code; the platform is managed."}]},"im11.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · Public, Private and Hybrid Cloud","items":[{"q":"Azure, AWS and Google Cloud are examples of…","o":["Hybrid cloud only","On-premises","Public cloud","Private cloud"],"a":2,"e":"They serve many customers on shared infrastructure."},{"q":"Why might a bank choose a private cloud?","o":["It has no servers","For more control and to meet strict privacy rules","It is faster to buy","It is always cheaper"],"a":1,"e":"Private clouds give dedicated control."},{"q":"What is a hybrid cloud?","o":["A cloud with no internet","A backup tape","Two monitors","A mix of on-premises/private and public cloud working together"],"a":3,"e":"Workloads can move between them."},{"q":"What is a downside of the public cloud?","o":["You must buy hardware","It cannot scale","Less control over the infrastructure","It has no security"],"a":2,"e":"The provider owns and runs the hardware."}]},"im11.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · Cloud Infrastructure and Virtual Networks","items":[{"q":"Why does the region choice matter?","o":["It affects speed for users and data residency laws","It does not matter","It changes the logo","It decides the password"],"a":0,"e":"Closer regions mean lower latency."},{"q":"What is an availability zone?","o":["A user group","One or more data centers in a region with independent power, cooling and network","A Wi-Fi hotspot","A price plan"],"a":1,"e":"Spreading across zones survives a data center failure."},{"q":"What is a VNet or VPC?","o":["A video format","A virtual private network in the cloud with subnets and rules","A database","A VPN app on a phone"],"a":1,"e":"It is your private network in the cloud."},{"q":"How do you protect an app from one data center losing power?","o":["Use a bigger disk","Use one big server","Run copies in several availability zones","Turn off backups"],"a":2,"e":"Redundancy across zones keeps it running."}]},"im11.5":{"type":"mcq","color":"#38bdf8","title":"Quiz · Cloud Storage and Compute","items":[{"q":"Which compute option scales to zero and charges only when code runs?","o":["Serverless functions","Physical servers","Containers always","Virtual machines"],"a":0,"e":"Azure Functions or AWS Lambda are examples."},{"q":"When is a VM the best choice?","o":["For static images only","When you need full control, for example moving an old app unchanged","Never","For a tiny event trigger"],"a":1,"e":"VMs are the most flexible."},{"q":"Which storage fits photos, videos and backups?","o":["RAM","CPU cache","Object / blob storage","A VM's boot disk only"],"a":2,"e":"Object storage is cheap and scalable."},{"q":"What is the archive storage tier for?","o":["Data used every second","Running apps","DNS records","Rarely used data, at the lowest cost but slower access"],"a":3,"e":"Archive is cheapest to store, slowest to read."}]},"im11.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · Microsoft Azure Fundamentals","items":[{"q":"What is the correct Azure hierarchy from top to bottom?","o":["Resource, resource group, subscription, management group","Management group, subscription, resource group, resource","Subscription, management group, resource, resource group","Region, VM, disk, file"],"a":1,"e":"Rules and billing flow down the levels."},{"q":"What is a resource group?","o":["A user group in Teams","A billing invoice","A physical server","A container that holds related Azure resources"],"a":3,"e":"Delete the group and its resources go too."},{"q":"Which service handles every create, update and delete in Azure?","o":["Azure Resource Manager","DNS only","Windows Update","Outlook"],"a":0,"e":"The portal, CLI and APIs all go through it."},{"q":"What is Microsoft Entra ID?","o":["Azure's identity service","A database engine","A storage tier","A VM size"],"a":0,"e":"It manages users and sign-in."}]},"im11.7":{"type":"mcq","color":"#38bdf8","title":"Quiz · AWS Fundamentals","items":[{"q":"Why should you rarely use the AWS root user?","o":["It is slow","It costs extra","It cannot log in","It has full power over the account, so its misuse is dangerous"],"a":3,"e":"Create IAM users or roles for daily work."},{"q":"Which AWS service stores files in buckets?","o":["S3","IAM","RDS","EC2"],"a":0,"e":"S3 is object storage."},{"q":"Which service provides virtual servers?","o":["Route 53","S3","CloudWatch","EC2"],"a":3,"e":"EC2 = Elastic Compute Cloud."},{"q":"What does IAM control?","o":["Website colours","Email layout","Disk speed","Who can do what in the AWS account"],"a":3,"e":"Identity and Access Management uses policies."}]},"im11.9":{"type":"mcq","color":"#38bdf8","title":"Quiz · Google Cloud Platform (GCP) Fundamentals","items":[{"q":"What is the most important level in Google Cloud's hierarchy?","o":["The region name","The project","The browser","The folder colour"],"a":1,"e":"Resources, billing and APIs live in projects."},{"q":"Which service is Google Cloud's object storage?","o":["BigQuery","Cloud Storage","Cloud DNS","Compute Engine"],"a":1,"e":"Files are stored in buckets."},{"q":"What is BigQuery?","o":["A firewall","An email client","A VM type","A data warehouse for analysing large datasets with SQL"],"a":3,"e":"Google Cloud is strong in data analytics."},{"q":"Which command-line tool manages Google Cloud?","o":["kubectl only","aws","az","gcloud"],"a":3,"e":"az is Azure, aws is AWS."}]},"im11.8":{"type":"mcq","color":"#38bdf8","title":"Quiz · Cloud Security and Identity Basics","items":[{"q":"In the shared responsibility model, who secures your data and user accounts?","o":["Nobody","The internet provider","Only the cloud provider","You, the customer"],"a":3,"e":"The provider secures the physical cloud; you secure what you put in it."},{"q":"What does Zero Trust mean?","o":["Use no passwords","Never trust, always verify every request","Turn off security","Trust everyone inside the network"],"a":1,"e":"Location alone gives no trust."},{"q":"What does the Reader role allow?","o":["Delete everything","Change billing","View resources but not change them","Create users"],"a":2,"e":"Reader is read-only."},{"q":"Why is MFA important in the cloud?","o":["It saves money","It makes logins faster","Passwords alone are weak and often stolen","It is required for storage"],"a":2,"e":"MFA blocks most account takeover attacks."}]},"n3.2":{"type":"mcq","color":"#38bdf8","title":"Quiz · Types of Networks","items":[{"q":"Your phone connects to wireless earbuds. Which network type is this?","o":["PAN","LAN","WAN","SAN"],"a":0,"e":"A personal area network covers a few metres."},{"q":"Which network covers a whole city?","o":["LAN","MAN","PAN","CAN"],"a":1,"e":"Metropolitan area network."},{"q":"What is the biggest WAN in the world?","o":["A school LAN","The internet","A Bluetooth headset","A SAN"],"a":1,"e":"The internet connects networks across the globe."},{"q":"What is a SAN used for?","o":["Email only","Printing","Bluetooth audio","Fast access to shared storage"],"a":3,"e":"Storage area networks connect servers to storage."}]},"n3.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · Network Topologies","items":[{"q":"Which topology is most common in offices today?","o":["Bus","Daisy chain","Star","Ring"],"a":2,"e":"Every device connects to a central switch."},{"q":"In a bus topology, what happens if the main cable breaks?","o":["Nothing","Only one device stops","The whole network stops","It becomes a ring"],"a":2,"e":"All devices share that one cable."},{"q":"Why use a mesh topology?","o":["It is the cheapest","It uses the fewest cables","It needs no devices","Many paths give redundancy if a link fails"],"a":3,"e":"Data can take another path."},{"q":"In a star topology, what is the single point of failure?","o":["The printer","Each laptop","The monitor","The central switch"],"a":3,"e":"If the switch fails, everyone loses connection."}]},"im4.19":{"type":"mcq","color":"#38bdf8","title":"Quiz · IPv4 vs IPv6","items":[{"q":"How many bits are in an IPv4 address?","o":["32","16","64","128"],"a":0,"e":"Four 8-bit numbers."},{"q":"Which is a private IPv4 address?","o":["8.8.8.8","192.168.1.10","142.250.0.1","1.1.1.1"],"a":1,"e":"192.168.x.x is reserved for private networks."},{"q":"A PC shows 169.254.12.7. What does that usually mean?","o":["It is a server","It could not get an address from DHCP","Perfect connection","It is using IPv6"],"a":1,"e":"APIPA is a self-assigned fallback address."},{"q":"Why was IPv6 created?","o":["For printers only","To replace Wi-Fi","IPv4 is too fast","IPv4 is running out of addresses"],"a":3,"e":"IPv6 has 128-bit addresses."}]},"im4.3":{"type":"mcq","color":"#38bdf8","title":"Quiz · Subnetting Fundamentals","items":[{"q":"What does a subnet mask do?","o":["Assigns IPs automatically","Encrypts traffic","Shows which part of the IP is network and which is host","Blocks websites"],"a":2,"e":"It separates network bits from host bits."},{"q":"What is /24 in dotted decimal?","o":["255.255.255.0","255.0.0.0","255.255.0.0","255.255.255.255"],"a":0,"e":"24 one-bits = three full octets."},{"q":"How many usable hosts are in a /26 subnet?","o":["62","30","64","126"],"a":0,"e":"6 host bits: 2^6 − 2 = 62."},{"q":"With mask 255.255.255.192, what is the block size?","o":["64","192","128","32"],"a":0,"e":"256 − 192 = 64, so subnets start at 0, 64, 128, 192."}]},"im4.4":{"type":"mcq","color":"#38bdf8","title":"Quiz · What Is ARP and the Default Gateway?","items":[{"q":"What does ARP find?","o":["The IP for a website name","The fastest route","A free IP address","The MAC address for a known IP address"],"a":3,"e":"DNS finds IPs; ARP finds MACs on the local network."},{"q":"How is an ARP request sent?","o":["By email","Only to the router","As a broadcast to everyone on the local network","Over Bluetooth"],"a":2,"e":"Only the device with that IP replies."},{"q":"Where does a PC send packets for a destination on another network?","o":["Directly to the destination","To the printer","To the DNS server","To its default gateway"],"a":3,"e":"The router forwards it onward."},{"q":"A user can reach local printers but not the internet. What should you check?","o":["Screen resolution","The default gateway setting","The monitor","The keyboard"],"a":1,"e":"A wrong or missing gateway blocks remote networks."}]},"im4.6":{"type":"mcq","color":"#38bdf8","title":"Quiz · DHCP — How Devices Get IP Addresses","items":[{"q":"What does DORA stand for?","o":["Download, Open, Run, Apply","Discover, Offer, Request, Acknowledge","Domain, Owner, Route, Address","Data, Order, Reply, Accept"],"a":1,"e":"The four DHCP messages."},{"q":"Which step is a broadcast from the client looking for a server?","o":["Acknowledge","Discover","Lease","Offer"],"a":1,"e":"The client does not know the server yet."},{"q":"What is a DHCP reservation?","o":["A DNS record","A blocked device","A fixed address always given to one device","A firewall rule"],"a":2,"e":"Useful for printers and servers."},{"q":"Which command asks for a new DHCP lease on Windows?","o":["ipconfig /renew","netstat","tracert","ping"],"a":0,"e":"Often after ipconfig /release."}]},"im4.5":{"type":"mcq","color":"#38bdf8","title":"Quiz · DNS — How Domain Names Are Resolved","items":[{"q":"What does DNS do?","o":["Encrypts email","Blocks viruses","Gives out IP addresses","Translates domain names into IP addresses"],"a":3,"e":"It is like the internet's phone book."},{"q":"Which record maps a name to an IPv4 address?","o":["MX","CNAME","A","PTR"],"a":2,"e":"AAAA is for IPv6."},{"q":"Which record tells where to deliver email for a domain?","o":["TXT only","MX","A","SOA only"],"a":1,"e":"MX = mail exchanger."},{"q":"Which command tests DNS resolution?","o":["dir","nslookup","chkdsk","format"],"a":1,"e":"nslookup asks a DNS server for a record."}]},"im4.7":{"type":"mcq","color":"#38bdf8","title":"Quiz · TCP and UDP","items":[{"q":"What are the three steps of the TCP handshake?","o":["Discover, Offer, Request","GET, POST, PUT","Ping, Pong, Done","SYN, SYN-ACK, ACK"],"a":3,"e":"This sets up the connection."},{"q":"Which protocol resends lost data?","o":["UDP","ARP","TCP","ICMP"],"a":2,"e":"TCP uses acknowledgements and retransmission."},{"q":"Which protocol is better for a live video call?","o":["FTP","TCP always","SMTP","UDP"],"a":3,"e":"A late packet is useless in real time, so speed wins."},{"q":"Which statement about UDP is true?","o":["It is connectionless and has less overhead","It guarantees delivery","It uses a three-way handshake","It is only for email"],"a":0,"e":"UDP just sends."}]},"im4.8":{"type":"mcq","color":"#38bdf8","title":"Quiz · Network Ports","items":[{"q":"Which port does HTTPS use?","o":["22","25","443","80"],"a":2,"e":"HTTP uses 80."},{"q":"Which port is used by Remote Desktop (RDP)?","o":["53","110","21","3389"],"a":3,"e":"RDP listens on TCP 3389."},{"q":"Which service uses port 22?","o":["SMTP","SSH","HTTP","DNS"],"a":1,"e":"Secure Shell for remote command line."},{"q":"What does an IP address plus a port number form?","o":["A socket","A VLAN","A MAC address","A subnet"],"a":0,"e":"For example 192.168.1.10:443."}]},"im4.24":{"type":"mcq","color":"#38bdf8","title":"Quiz · Routing","items":[{"q":"What device connects different networks and forwards packets between them?","o":["Switch","Hub","Router","Access point only"],"a":2,"e":"Switches work inside one network."},{"q":"What is the default route?","o":["The first cable","0.0.0.0/0, used when no more specific route matches","A DNS record","127.0.0.1"],"a":1,"e":"It usually points to the internet."},{"q":"What is a hop?","o":["A type of cable","A failed packet","A Wi-Fi channel","Each router a packet passes through"],"a":3,"e":"tracert lists the hops."},{"q":"Which is a dynamic routing protocol?","o":["HTTP","FTP","OSPF","DHCP"],"a":2,"e":"Routers learn routes from each other."}]},"im4.15":{"type":"mcq","color":"#38bdf8","title":"Quiz · ICMP — How Devices Test Connectivity","items":[{"q":"Which tool tests if a host is reachable?","o":["chkdsk","notepad","ipconfig /all","ping"],"a":3,"e":"ping uses ICMP echo request and reply."},{"q":"Which command shows each router on the path to a server?","o":["tracert","arp -a","hostname","ping -t"],"a":0,"e":"On Linux it is traceroute."},{"q":"What does ping 127.0.0.1 test?","o":["The DNS server","Your own network stack (loopback)","The internet","The printer"],"a":1,"e":"127.0.0.1 is localhost."},{"q":"A server does not answer ping, but its website works. Why?","o":["The cable is cut","DNS is broken","A firewall may be blocking ICMP","The server is off"],"a":2,"e":"No ping reply does not always mean down."}]},"im4.10":{"type":"mcq","color":"#38bdf8","title":"Quiz · NAT and VLANs","items":[{"q":"What does NAT do?","o":["Encrypts Wi-Fi","Assigns MAC addresses","Translates private IP addresses to a public IP","Names websites"],"a":2,"e":"Your home router uses NAT."},{"q":"What is a VLAN?","o":["A long cable","A VPN app","A type of virus","A virtual logical network on a switch"],"a":3,"e":"It separates traffic without new hardware."},{"q":"Why put guests on their own VLAN?","o":["To save electricity","To keep them away from company devices","Because Wi-Fi needs it","To give them faster internet"],"a":1,"e":"Segmentation improves security."},{"q":"What is needed for two VLANs to communicate?","o":["Nothing","A longer cable","A new monitor","A router or layer 3 switch"],"a":3,"e":"Inter-VLAN routing."}]},"av.im4.natvlan":{"type":"mcq","color":"#38bdf8","title":"Quiz · NAT and VLAN Fundamentals","items":[{"q":"Which NAT type lets many devices share one public IP using port numbers?","o":["Dynamic NAT only","PAT (NAT overload)","Static NAT","APIPA"],"a":1,"e":"Home routers use PAT."},{"q":"What does a trunk port carry?","o":["Only voice","Only power","One VLAN only","Traffic for many VLANs, tagged with 802.1Q"],"a":3,"e":"Trunks link switches and routers."},{"q":"What connects an end device like a PC to one VLAN?","o":["A firewall rule","A trunk port","An access port","A DNS server"],"a":2,"e":"Access ports carry a single untagged VLAN."},{"q":"What is router-on-a-stick?","o":["One router interface with subinterfaces routing between VLANs over a trunk","A wireless antenna","A cable tester","A cheap router"],"a":0,"e":"It provides inter-VLAN routing."}]},"im2.15":{"type":"mcq","color":"#38bdf8","title":"Quiz · CMD vs PowerShell Practice","items":[{"q":"What does PowerShell pass through the pipeline?","o":["Nothing","Objects with properties","Images","Plain text only"],"a":1,"e":"That makes filtering and sorting reliable."},{"q":"Which file extension is a PowerShell script?","o":[".exe",".txt",".ps1",".bat"],"a":2,"e":"Batch files are .bat or .cmd."},{"q":"Where does CMD come from?","o":["macOS","Linux","MS-DOS","Android"],"a":2,"e":"CMD keeps compatibility with old DOS commands."},{"q":"Which command sorts processes by CPU in PowerShell?","o":["Get-Process | Sort-Object CPU","ipconfig","dir /s","tasklist /cpu"],"a":0,"e":"The pipeline sends process objects to Sort-Object."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

/* Networking deep-dive lessons (Nov 2026). */
(function () { var S = {"im4.34":{"s":"An IPv4 address has 32 bits in four octets and two parts: the network part and the host part. The subnet mask, such as 255.255.255.0, marks which bits belong to the network: 1s for network, 0s for host. Converting address and mask to binary with the octet chart (128, 64, 32, 16, 8, 4, 2, 1) shows the split. CIDR writes the mask the short way as the number of 1 bits, so 255.255.255.0 is /24. Networks are split to reduce broadcasts, improve security and keep order.","k":["IP = network part + host part","Mask: 1s = network, 0s = host","Octet chart: 128 64 32 16 8 4 2 1","CIDR /24 = 255.255.255.0"]},"im4.21":{"s":"Subnetting cuts one network into smaller ones for less broadcast traffic, better security and clear organisation, for example separate subnets for Sales, Finance, Guests and Servers. It does not create addresses: you borrow bits from the host part. Each borrowed bit doubles the subnets and halves the hosts. The block size (256 minus the mask's interesting octet) gives where each subnet starts; the first address is the network ID, the last is the broadcast, and the ones between are usable hosts.","k":["Why subnet: broadcasts, security, organisation","Borrow host bits: 2^n subnets","Block size = 256 − mask octet","Network ID, first/last host, broadcast"]},"im4.22":{"s":"To send a frame, a computer needs the MAC address of the next device. The IP address is the logical address on the envelope; the MAC address is the door you hand it to at each step. ARP asks by broadcast \"who has this IP?\" and the owner answers with its MAC, which is saved in the ARP cache (arp -a). If the destination is on another network, the computer ARPs for the default gateway instead, the router that is the door out of every network. Wrong gateway settings break internet access while local traffic still works.","k":["IP = logical, MAC = physical","ARP request is a broadcast, the reply is unicast","arp -a shows the ARP cache","Remote traffic goes to the default gateway"]},"av.im4.dhcp":{"s":"Every device needs an IP address, mask, gateway and DNS server. Typing them by hand (static) causes mistakes and IP conflicts, so DHCP gives them out automatically (dynamic) from a pool called a scope. It takes four messages, DORA: Discover (broadcast from the client), Offer, Request and Acknowledge. The address is a lease for a set time and is renewed halfway through. Home routers run DHCP; companies use Windows servers or core switches. ipconfig /all, /release and /renew check and refresh the lease.","k":["Static vs dynamic addresses","Scope = pool of addresses","DORA: Discover, Offer, Request, Acknowledge","Leases and ipconfig /renew"]},"av.im4.dns":{"s":"DNS is the phone book of the internet, spread across millions of servers. A name is read from right to left: the hidden root (.), the top-level domain (.com), the domain (example) and the host (www). To resolve a name, your computer asks a recursive resolver, which asks a root server, then the .com servers, then the domain's authoritative server, and returns the IP. Caching at every step, controlled by TTL, makes it fast. Common records are A, AAAA, CNAME, MX, NS, PTR and TXT. nslookup and ipconfig /flushdns help troubleshoot.","k":["Names read right to left: root, TLD, domain, host","Resolver → root → TLD → authoritative","Caching and TTL","A, AAAA, CNAME, MX, NS, PTR, TXT"]},"im4.9":{"s":"A router connects networks; each interface sits in a different one. When a packet arrives, it reads only the destination IP, looks it up in its routing table and sends it to the next hop, then forgets it. Each line has a destination network, mask, next hop and interface. Directly connected networks need no next hop. When several lines match, the longest prefix (most specific mask) wins, and the default route 0.0.0.0/0 catches the rest. Routes are static or dynamic (RIP, OSPF, BGP). route print and tracert show routes and hops.","k":["Router reads the destination IP only","Routing table: network, mask, next hop, interface","Longest prefix match wins","Default route 0.0.0.0/0; static vs dynamic"]},"im4.11":{"s":"\"The internet is down\" needs a method, not guessing. The CompTIA method has seven steps: identify the problem (ask questions, check what changed, reproduce it), establish a theory, test it, plan the fix and its impact, implement or escalate, verify full functionality and prevent repeats, and document everything. For network problems, work up the layers: cable and link lights, IP settings (ipconfig), the gateway (ping), DNS (nslookup), then the application.","k":["Seven-step troubleshooting method","One user or many? One site or all?","Work up the layers from the cable","Verify and document"]},"nw.tr.tcp":{"s":"IP delivers packets to the right computer; the transport layer (layer 4) delivers data to the right program using ports. TCP (Transmission Control Protocol) is connection-oriented like a phone call: the three-way handshake SYN, SYN-ACK, ACK opens a session, sequence numbers keep order, acknowledgements confirm delivery, lost segments are resent and FIN closes the session. UDP (User Datagram Protocol) just sends, with no handshake or guarantees, so it is fast for streaming, voice, games and DNS. netstat -an shows live connections.","k":["Layer 4 delivers to the right program","Handshake: SYN, SYN-ACK, ACK","TCP: ordered, acknowledged, retransmitted","UDP: fast, no guarantees; netstat -an"]},"im4.23":{"s":"A port is a logical number from 0 to 65535 that identifies a program on a device: if the IP is the building, the port is the apartment. IP plus port is a socket, like 192.168.1.10:443. Ranges: well-known 0–1023, registered 1024–49151 and dynamic 49152–65535 (used by clients). Know 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS, 445 SMB and 3389 RDP. netstat -ano shows listening ports and their process IDs.","k":["Port = program on a device","Socket = IP + port","Ranges: 0–1023, 1024–49151, 49152–65535","Common ports and netstat -ano"]}}, Q = {"im4.34":{"type":"mcq","color":"#38bdf8","title":"Quiz · Subnet Masks and CIDR","items":[{"q":"What does a subnet mask show?","o":["Which part of the IP address is the network and which is the host","The DNS server","The internet speed","The MAC address"],"a":0,"e":"1 bits mark the network, 0 bits mark the host."},{"q":"What is 255.255.255.0 in CIDR?","o":["/24","/8","/32","/16"],"a":0,"e":"Three full octets of 1s = 24 bits."},{"q":"What is 255.255.0.0 in CIDR?","o":["/12","/24","/30","/16"],"a":3,"e":"Two octets of 1s = 16 bits."},{"q":"What are the values of the octet chart from left to right?","o":["100 50 25 10 5 2 1 0","1 2 4 8 16 32 64 128","128 64 32 16 8 4 2 1","8 7 6 5 4 3 2 1"],"a":2,"e":"Each box is double the one to its right."}]},"im4.21":{"type":"mcq","color":"#38bdf8","title":"Quiz · Subnetting Practice","items":[{"q":"Borrowing 2 bits from a /24 gives how many subnets?","o":["2","4","8","16"],"a":1,"e":"2^2 = 4 subnets, each a /26."},{"q":"What is the block size for a /26 (255.255.255.192)?","o":["128","64","32","16"],"a":1,"e":"256 − 192 = 64."},{"q":"In 192.168.1.64/26, what is the broadcast address?","o":["192.168.1.128","192.168.1.255","192.168.1.127","192.168.1.64"],"a":2,"e":"The next subnet starts at .128, so the broadcast is .127."},{"q":"Which is a reason to subnet?","o":["To remove the need for routers","To keep broadcasts smaller and separate departments","To get more public IPs for free","To speed up the CPU"],"a":1,"e":"Smaller subnets are quieter and easier to secure."}]},"im4.22":{"type":"mcq","color":"#38bdf8","title":"Quiz · ARP and Default Gateway","items":[{"q":"Which address does a switch use to forward frames?","o":["Domain name","IP address","MAC address","Port number"],"a":2,"e":"Switches forward by MAC address."},{"q":"The destination is on the internet. Whose MAC does the laptop ARP for?","o":["The default gateway's","Its own","The web server's","The DNS server's"],"a":0,"e":"Frames leave the network through the gateway."},{"q":"How is the ARP reply sent?","o":["It is never sent","By email","Directly (unicast) to the device that asked","As a broadcast to everyone"],"a":2,"e":"Only the request is a broadcast."},{"q":"What changes at each hop: the IP or the MAC addresses?","o":["Both always","Neither","The MAC addresses","The IP addresses"],"a":2,"e":"The envelope stays; the door changes at every step."}]},"av.im4.dhcp":{"type":"mcq","color":"#38bdf8","title":"Quiz · DHCP and the DORA Process","items":[{"q":"What is a DHCP scope?","o":["The pool of addresses the server can give out","A cable type","A DNS record","A firewall rule"],"a":0,"e":"Plus options like gateway and DNS."},{"q":"Why is the Discover message a broadcast?","o":["Because it is encrypted","The client has no IP yet and does not know the server's address","To save power","It is not a broadcast"],"a":1,"e":"It shouts to the whole local network."},{"q":"What can happen when addresses are typed by hand?","o":["Two devices get the same address: an IP conflict","Nothing","Automatic DNS","Faster internet"],"a":0,"e":"Both devices then stop working properly."},{"q":"Which command shows lease details on Windows?","o":["ping","hostname","netstat -r","ipconfig /all"],"a":3,"e":"It shows the DHCP server and lease times."}]},"av.im4.dns":{"type":"mcq","color":"#38bdf8","title":"Quiz · DNS Resolution","items":[{"q":"In www.example.com, what is the top-level domain?","o":["The root","www","example",".com"],"a":3,"e":".com sits just below the root."},{"q":"Which server finally knows the IP for www.example.com?","o":["The authoritative server for example.com","The DHCP server","The root server","Your switch"],"a":0,"e":"Root and TLD servers only point the way."},{"q":"What does TTL control in DNS?","o":["The encryption level","The port number","The number of users","How long an answer can be cached"],"a":3,"e":"Short TTLs mean changes spread faster."},{"q":"Which record is used for reverse lookups (IP to name)?","o":["PTR","A","MX","CNAME"],"a":0,"e":"PTR records live in reverse zones."}]},"im4.9":{"type":"mcq","color":"#38bdf8","title":"Quiz · Routing Fundamentals","items":[{"q":"What does a router look at to forward a packet?","o":["The source MAC","The DNS name","The destination IP address","The packet colour"],"a":2,"e":"It checks the destination IP in its routing table."},{"q":"Two routes match: 10.0.0.0/8 and 10.1.2.0/24. Which is used for 10.1.2.5?","o":["10.0.0.0/8","Both","10.1.2.0/24","Neither"],"a":2,"e":"The longest prefix (most specific) wins."},{"q":"What is a next hop?","o":["A cable","The next router the packet is sent to","The last switch","The DNS server"],"a":1,"e":"Routers pass packets hop by hop."},{"q":"Which command shows the routing table on Windows?","o":["arp -d","route print","nslookup","ipconfig /flushdns"],"a":1,"e":"netstat -r shows it too."}]},"im4.11":{"type":"mcq","color":"#38bdf8","title":"Quiz · Network Troubleshooting Methodology","items":[{"q":"What is the first step of the troubleshooting method?","o":["Escalate","Document","Identify the problem","Implement a fix"],"a":2,"e":"Ask questions and find out what changed."},{"q":"Your theory is proven wrong by the test. What next?","o":["Form a new theory and test again","Give up","Close the ticket","Restart every device"],"a":0,"e":"The method loops back to step two."},{"q":"What is the last step?","o":["Document findings, actions and outcomes","Identify the problem","Test the theory","Plan of action"],"a":0,"e":"Documentation helps the next technician."},{"q":"A user cannot open websites but can ping 8.8.8.8. What is the likely cause?","o":["The monitor","The cable","DNS","The keyboard"],"a":2,"e":"IP connectivity works, so name resolution is failing."}]},"nw.tr.tcp":{"type":"mcq","color":"#38bdf8","title":"Quiz · TCP and UDP in Action","items":[{"q":"Which flag starts a TCP connection?","o":["RST only","ACK only","SYN","FIN"],"a":2,"e":"SYN, then SYN-ACK, then ACK."},{"q":"What does TCP use to put data back in order?","o":["VLAN tags","MAC addresses","DNS records","Sequence numbers"],"a":3,"e":"Each segment is numbered."},{"q":"Which protocol is better for a live voice call?","o":["FTP","TCP","UDP","SMTP"],"a":2,"e":"Speed matters more than resending late packets."},{"q":"Which command shows live TCP connections on Windows?","o":["arp -a","ipconfig","netstat -an","route print"],"a":2,"e":"It lists local and remote addresses and states."}]},"im4.23":{"type":"mcq","color":"#38bdf8","title":"Quiz · Ports and Network Services","items":[{"q":"What is a socket?","o":["A wall plug","A cable type","A MAC address","An IP address plus a port number"],"a":3,"e":"It points to one program on one computer."},{"q":"Which range are well-known ports?","o":["1024–49151","65536+","0–1023","49152–65535"],"a":2,"e":"Used by standard services."},{"q":"Which port does SMB file sharing use?","o":["110","445","25","53"],"a":1,"e":"SMB runs on TCP 445."},{"q":"Which command shows listening ports with their process IDs?","o":["ipconfig /release","tracert","netstat -ano","ping -t"],"a":2,"e":"The PID links the port to a program."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im11.lab": {"s": "A hands-on lab to create your first cloud resources. You open a free account with a cloud provider (Azure, AWS or Google Cloud), find your way around the portal or console, create a small virtual machine and a storage bucket or container, control who can access them, and check the cost. At the end you delete everything you made so the free credit is not used up and you get no surprise bill.", "k": ["Free cloud account and the portal / console", "Create a small virtual machine", "Create storage and set access", "Watch costs, then delete what you made"]}}; var Q = {"im11.lab": {"type": "mcq", "color": "#22d3ee", "title": "Cloud lab check", "items": [{"q": "What should you do with lab resources when you finish?", "o": ["Leave them running", "Delete them so they do not cost money", "Share them publicly", "Rename them"], "a": 1, "e": "Running resources keep using credit or money."}, {"q": "Where do you create cloud resources by clicking?", "o": ["The portal or console", "The BIOS", "The router page", "Task Manager"], "a": 0, "e": "Azure Portal, AWS Console or Google Cloud Console."}, {"q": "What kind of service is a cloud virtual machine?", "o": ["SaaS", "PaaS", "IaaS", "DaaS"], "a": 2, "e": "You get the infrastructure and manage the operating system yourself."}, {"q": "Why limit who can access a new storage bucket?", "o": ["To make it faster", "To keep the data from being public", "To save disk space", "It is not needed"], "a": 1, "e": "Open buckets are a common cause of data leaks."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im3.lab": {"s": "A hands-on lab where you build your own Linux server. You create a virtual machine in VirtualBox, install Ubuntu Server from the ISO, then manage it two ways: with a desktop (GUI) and from the terminal. You log in, update the system with apt, create users, check services with systemctl, look at disk and network settings, and connect remotely with SSH.", "k": ["Create a VirtualBox VM and install Ubuntu Server", "Update packages with sudo apt update / upgrade", "Manage users, services and files from the terminal", "GUI vs terminal, and remote access with SSH"]}}; var Q = {"im3.lab": {"type": "mcq", "color": "#34d399", "title": "Linux server lab check", "items": [{"q": "Which program runs the Ubuntu Server virtual machine in this lab?", "o": ["VirtualBox", "Wireshark", "Excel", "Packet Tracer"], "a": 0, "e": "VirtualBox is a free hypervisor for your own computer."}, {"q": "Which command refreshes the package list on Ubuntu?", "o": ["sudo apt update", "ipconfig /renew", "dir", "winget list"], "a": 0, "e": "apt update downloads the latest package lists; apt upgrade installs the updates."}, {"q": "Which command shows whether a service is running?", "o": ["systemctl status", "ls -l", "pwd", "chmod"], "a": 0, "e": "systemctl status <service> shows its state and recent logs."}, {"q": "How do admins usually manage a Linux server from another computer?", "o": ["SSH", "Bluetooth", "USB stick", "Email"], "a": 0, "e": "SSH gives an encrypted remote terminal, usually on port 22."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im2.lab": {"s": "A hands-on lab where you install Windows in a VirtualBox virtual machine and set it up the way an IT admin would. You create the VM, install Windows from the ISO, then configure it: rename the computer, create a local admin and a standard user, install updates, check drivers in Device Manager, set network and firewall settings, and use tools like Computer Management, Services and Event Viewer.", "k": ["Create a VM in VirtualBox and install Windows", "Rename the PC, create admin and standard users", "Windows Update, drivers and Device Manager", "Admin tools: Computer Management, Services, Event Viewer"]}}; var Q = {"im2.lab": {"type": "mcq", "color": "#38bdf8", "title": "Windows lab check", "items": [{"q": "Why install Windows in a virtual machine for this lab?", "o": ["To practise safely without touching your real computer", "Because Windows cannot run on real hardware", "To make the internet faster", "To get a free licence"], "a": 0, "e": "A VM is a safe sandbox you can reset any time."}, {"q": "Why should daily work use a standard user, not the admin account?", "o": ["It is faster", "It limits damage from mistakes and malware", "Admins cannot browse the web", "It saves disk space"], "a": 1, "e": "Least privilege: use admin rights only when needed."}, {"q": "Where do you check if a device driver is missing?", "o": ["Device Manager", "Notepad", "Paint", "Calculator"], "a": 0, "e": "Devices with problems show a yellow warning icon."}, {"q": "Which tool shows system and application logs?", "o": ["Event Viewer", "File Explorer", "Task Scheduler only", "Control Panel → Sound"], "a": 0, "e": "Event Viewer holds Windows logs for troubleshooting."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im8.lab": {"s": "A hands-on lab where you build your own website and put it online for free with GitHub Pages. You write a simple page with HTML and CSS, create a GitHub repository, upload your files, switch on GitHub Pages and get a public web address. You then edit the page and see the change go live.", "k": ["HTML and CSS for a simple page", "Create a GitHub repository", "Turn on GitHub Pages for a free public URL", "Edit, commit and see the site update"]}, "im5.lab": {"s": "A hands-on lab to build your first Active Directory domain. In Hyper-V you create a Windows Server virtual machine, give it a static IP, install the Active Directory Domain Services role and promote it to a domain controller. You then create organizational units, users and groups, join a client computer to the domain and sign in with a domain account.", "k": ["Windows Server VM in Hyper-V with a static IP", "Install AD DS and promote the domain controller", "Create OUs, users and groups", "Join a client to the domain and sign in"]}, "im7.lab": {"s": "A hands-on lab to create your first database and run SQL queries. You install a database tool, create a database and a table, insert rows, and use SELECT with WHERE, ORDER BY and LIMIT to read the data. You also update and delete rows, and see how a primary key keeps each row unique.", "k": ["Create a database and a table", "INSERT rows of data", "SELECT with WHERE, ORDER BY and LIMIT", "UPDATE, DELETE and primary keys"]}, "im10.lab": {"s": "A hands-on lab where you create your first virtual machine and your first container. You build a VM in a hypervisor and compare it with a Docker container: you pull an image, run a container, list running containers and stop them. The lab shows why containers start in seconds and use fewer resources than full virtual machines.", "k": ["Create a virtual machine in a hypervisor", "Install Docker, pull an image, run a container", "docker ps, stop and remove", "VM vs container: size, speed, isolation"]}}; var Q = {"im8.lab": {"type": "mcq", "color": "#f472b6", "title": "Website lab check", "items": [{"q": "Which free service hosts a static website from a GitHub repository?", "o": ["GitHub Pages", "Task Manager", "Windows Update", "BIOS"], "a": 0, "e": "GitHub Pages publishes HTML, CSS and JS files for free."}, {"q": "Which file is the home page of a simple website?", "o": ["index.html", "readme.exe", "home.docx", "start.bat"], "a": 0, "e": "Web servers open index.html by default."}, {"q": "What does CSS do?", "o": ["Styles how the page looks", "Stores the database", "Encrypts traffic", "Runs the server"], "a": 0, "e": "Colours, fonts and layout."}, {"q": "After you commit a change to the repository, what happens to the site?", "o": ["It updates after GitHub Pages rebuilds", "Nothing, ever", "It is deleted", "It becomes private forever"], "a": 0, "e": "Changes go live after a short rebuild."}]}, "im5.lab": {"type": "mcq", "color": "#818cf8", "title": "Active Directory lab check", "items": [{"q": "Which server role makes a Windows Server a domain controller?", "o": ["Active Directory Domain Services", "Print Server", "Hyper-V only", "File Explorer"], "a": 0, "e": "AD DS, then promote the server."}, {"q": "Why give the domain controller a static IP address?", "o": ["Clients and DNS must always find it", "To make it faster", "Windows requires a laptop", "It is not needed"], "a": 0, "e": "A changing IP would break the domain."}, {"q": "What is an organizational unit (OU)?", "o": ["A container to organise users, groups and computers", "A type of cable", "A cloud service", "A password rule"], "a": 0, "e": "OUs let you delegate and apply policies."}, {"q": "What do you do to make a client computer part of the domain?", "o": ["Join it to the domain", "Reinstall BIOS", "Rename the keyboard", "Disable DNS"], "a": 0, "e": "System settings → join domain, then restart."}]}, "im7.lab": {"type": "mcq", "color": "#fb923c", "title": "Database lab check", "items": [{"q": "Which SQL command reads data from a table?", "o": ["SELECT", "DROP", "COMMIT", "ALTER"], "a": 0, "e": "SELECT … FROM table."}, {"q": "Which clause filters rows?", "o": ["WHERE", "ORDER BY", "GROUP", "LIMIT"], "a": 0, "e": "WHERE keeps only matching rows."}, {"q": "What does a primary key guarantee?", "o": ["Each row is unique", "Faster internet", "Data is encrypted", "Rows are sorted"], "a": 0, "e": "No two rows share the same key."}, {"q": "Which command adds a new row?", "o": ["INSERT INTO", "SELECT", "DELETE", "USE"], "a": 0, "e": "INSERT INTO table VALUES (…)."}]}, "im10.lab": {"type": "mcq", "color": "#4ade80", "title": "Virtualization lab check", "items": [{"q": "Which is lighter and starts faster?", "o": ["A container", "A full virtual machine", "A physical server", "A mainframe"], "a": 0, "e": "Containers share the host kernel."}, {"q": "Which command lists running Docker containers?", "o": ["docker ps", "docker build", "ls -l", "ipconfig"], "a": 0, "e": "docker ps -a also shows stopped ones."}, {"q": "What is a Docker image?", "o": ["A read-only template used to start containers", "A photo of the desktop", "A virtual disk backup only", "A network cable"], "a": 0, "e": "Containers are running instances of images."}, {"q": "What does a hypervisor do?", "o": ["Runs virtual machines on one physical host", "Cleans the registry", "Blocks websites", "Prints documents"], "a": 0, "e": "Examples: Hyper-V, VirtualBox, VMware."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im9.lab": {"s": "A hands-on lab where you secure a Windows 11 computer and then investigate a security alert. You turn on the basics: Windows Update, Microsoft Defender, the firewall, a standard user account and BitLocker. Then you look at an alert like an analyst: read what triggered it, check the event logs and running processes, decide if it is a real threat or a false alarm, and write down what you found and what you did.", "k": ["Harden Windows 11: updates, Defender, firewall, standard user", "Encrypt the disk with BitLocker", "Read an alert and check Event Viewer and processes", "True or false positive? Document what you found"]}}; var Q = {"im9.lab": {"type": "mcq", "color": "#f87171", "title": "Security lab check", "items": [{"q": "Which built-in Windows tool protects against malware?", "o": ["Microsoft Defender", "Notepad", "Paint", "Calculator"], "a": 0, "e": "Defender Antivirus is on by default in Windows 11."}, {"q": "Why use a standard account for daily work?", "o": ["It limits the damage if malware runs", "It is faster", "Admins cannot use the internet", "It uses less memory"], "a": 0, "e": "Least privilege: fewer rights mean less damage."}, {"q": "What is a false positive?", "o": ["An alert about something that is actually harmless", "A real attack that was missed", "A fast scan", "A strong password"], "a": 0, "e": "Analysts check evidence before deciding."}, {"q": "What should you do at the end of investigating an alert?", "o": ["Document what you found and what you did", "Delete the logs", "Ignore it", "Restart the router"], "a": 0, "e": "Notes help the next analyst and prove what happened."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im4.30": {"s": "The TCP/IP model is the four-layer model the internet really uses: Network Access (Link), Internet, Transport and Application. It maps onto the seven OSI layers. When data is sent it is encapsulated: the application data gets a TCP or UDP header (segment), then an IP header (packet), then an Ethernet header and trailer (frame), and finally travels as bits. The receiver removes each header in reverse order, called de-encapsulation.", "k": ["Four layers: Link, Internet, Transport, Application", "How TCP/IP maps to OSI", "Data → segment → packet → frame → bits", "De-encapsulation at the receiver"]}, "im4.31": {"s": "Each network device has a job. A switch connects devices inside one network using MAC addresses. A router connects different networks using IP addresses. An access point adds Wi-Fi to a wired network. A firewall filters traffic by rules, a load balancer spreads traffic across servers, and a proxy makes requests on behalf of clients. IDS and IPS watch for attacks, and a modem connects you to the ISP. Many home devices combine several of these jobs in one box.", "k": ["Switch: same network, MAC addresses", "Router: between networks, IP addresses", "Access point, firewall, load balancer, proxy", "IDS/IPS and the modem"]}, "im4.32": {"s": "A switch learns where devices are. When a frame arrives, it saves the source MAC address and the port in its MAC address table. To forward, it looks up the destination MAC: if it is known, it sends the frame only out of that port; if it is unknown, or the frame is a broadcast, it floods it out of all other ports. Entries age out after a few minutes. This makes switches far more efficient than old hubs.", "k": ["Learn: source MAC + port", "Forward: known destination → one port", "Flood: unknown or broadcast → all ports", "Entries age out; switch vs hub"]}, "im4.36": {"s": "Networks run on copper or fiber. Copper twisted-pair cable (Cat 5e, 6, 6a and higher) with RJ45 connectors carries Ethernet up to 100 metres; straight-through and crossover wiring follow the T568A and T568B standards. Fiber carries light: single-mode for long distances, multimode for shorter ones, with connectors like LC, SC and ST. Transceivers such as SFP and QSFP plug into switches to choose copper or fiber and the speed. Coaxial cable is still used for cable internet.", "k": ["Twisted pair: Cat 5e/6/6a, RJ45, 100 m", "T568A / T568B wiring", "Fiber: single-mode vs multimode; LC, SC, ST", "Transceivers: SFP, QSFP; coax"]}, "im4.37": {"s": "Network architecture is how a network is laid out. The classic three-tier design has core (fast backbone), distribution (rules and routing) and access (where users plug in). Data centres use spine-leaf: every leaf switch connects to every spine, so traffic between servers always takes two hops and the network is easy to grow. A SOHO (small office / home office) network is simple: one router, switch and Wi-Fi often in one box. Traffic is called north-south (in and out) or east-west (between servers).", "k": ["Three-tier: core, distribution, access", "Spine-leaf for data centres", "SOHO: one all-in-one box", "North-south vs east-west traffic"]}, "im4.38": {"s": "Wi-Fi follows the IEEE 802.11 standards: 802.11n (Wi-Fi 4), ac (Wi-Fi 5), ax (Wi-Fi 6/6E) and be (Wi-Fi 7). It uses the 2.4 GHz band (long range, few non-overlapping channels: 1, 6 and 11), 5 GHz (faster, more channels) and 6 GHz. Omnidirectional antennas cover all around; directional antennas focus in one direction. A site survey measures signal strength and interference to decide where access points go and which channels to use. Security should be WPA3 or at least WPA2.", "k": ["802.11n/ac/ax/be = Wi-Fi 4/5/6/7", "Bands: 2.4, 5 and 6 GHz; channels 1, 6, 11", "Omni vs directional antennas", "Site surveys and WPA3"]}, "im4.39": {"s": "Network equipment lives in wiring closets and server rooms. Racks are measured in rack units (1U = 1.75 inches); patch panels organise cables. Power comes through a PDU, and a UPS keeps devices running during short outages while a generator covers long ones. PoE (Power over Ethernet) powers phones, cameras and access points through the network cable. Cooling uses hot and cold aisles, and rooms are watched for temperature, humidity and fire.", "k": ["Racks, rack units and patch panels", "PDU, UPS and generator", "PoE powers devices over Ethernet", "Hot/cold aisles and environmental monitoring"]}, "im4.40": {"s": "Good documentation keeps a network manageable. Physical and logical network diagrams show devices and how they connect; rack diagrams and cable labels show where things are. IPAM (IP address management) tracks which addresses, subnets and DHCP scopes are in use. Baselines record normal performance. Change management means every change is requested, reviewed, approved, scheduled, tested and documented, with a rollback plan, so changes do not cause outages.", "k": ["Physical and logical diagrams, labels", "IPAM: addresses, subnets, scopes", "Baselines and asset inventory", "Change management with a rollback plan"]}, "im4.41": {"s": "Common network problems have common causes. No connection: check cables, link lights and the switch port. APIPA address (169.254.x.x): DHCP failed. Can ping IPs but not names: DNS. Slow network: duplex mismatch, interference or congestion. IP conflicts, wrong gateway, VLAN mistakes and loops also appear often. Tools help: ping, tracert/traceroute, ipconfig/ip, nslookup/dig, arp, netstat, a cable tester, a toner probe and Wireshark.", "k": ["Physical first: cable, link lights, port", "169.254.x.x means DHCP failed", "IP works but names fail → DNS", "Tools: ping, tracert, nslookup, cable tester, Wireshark"]}, "im4.lab": {"s": "A hands-on lab where you build a small network and test it. You connect PCs to a switch and a router (in Cisco Packet Tracer or with virtual machines), give each device an IP address, mask and gateway, and check the settings with ipconfig. Then you test with ping and tracert, look at the ARP table, and see DHCP and DNS at work. Finally you break something on purpose and fix it.", "k": ["Connect PCs, a switch and a router", "Set IP, mask and default gateway", "Test with ping, tracert and arp -a", "Watch DHCP and DNS, then troubleshoot"]}}; var Q = {"im4.30": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "How many layers does the TCP/IP model have?", "o": ["5", "7", "3", "4"], "a": 3, "e": "It has four layers; OSI has seven."}, {"q": "At which layer is data called a packet?", "o": ["Link", "Application", "Internet", "Transport"], "a": 2, "e": "IP adds its header at the Internet layer."}, {"q": "What is a frame?", "o": ["Only the application data", "A TCP port", "An IP address", "Data with an Ethernet header and trailer"], "a": 3, "e": "Frames are the Link layer unit."}, {"q": "What is encapsulation?", "o": ["Encrypting data", "Deleting packets", "Adding a header at each layer as data goes down", "Compressing files"], "a": 2, "e": "Each layer wraps the data from the layer above."}]}, "im4.31": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "Which device connects different networks?", "o": ["Switch", "Access point", "Hub", "Router"], "a": 3, "e": "Routers forward by IP address between networks."}, {"q": "Which device spreads traffic across several servers?", "o": ["Modem", "Switch", "Repeater", "Load balancer"], "a": 3, "e": "It keeps one server from being overloaded."}, {"q": "What does an IPS do that an IDS does not?", "o": ["Assigns IP addresses", "Only logs it", "Blocks the attack", "Gives Wi-Fi"], "a": 2, "e": "IDS detects and alerts; IPS can block."}, {"q": "What does an access point do?", "o": ["Routes to the internet", "Translates domain names", "Connects wireless devices to the wired network", "Stores files"], "a": 2, "e": "It is the Wi-Fi bridge to the LAN."}]}, "im4.32": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "What does a switch save in its MAC table?", "o": ["The source MAC and the port it came in on", "The website name", "The destination IP", "The user password"], "a": 0, "e": "It learns from the source address."}, {"q": "What does a switch do with a frame for an unknown MAC address?", "o": ["Sends it to the router", "Sends it back", "Floods it to all other ports", "Drops it always"], "a": 2, "e": "Flooding finds the device; the reply teaches the switch."}, {"q": "How does a switch handle a broadcast frame?", "o": ["Deletes it", "Sends it to one port", "Encrypts it", "Sends it out of all ports except the one it came in"], "a": 3, "e": "Broadcasts go to everyone in the network."}, {"q": "Why is a switch better than a hub?", "o": ["It gives Wi-Fi", "It routes between networks", "It is cheaper", "It sends frames only where they need to go"], "a": 3, "e": "Hubs repeat everything to every port."}]}, "im4.36": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "What is the maximum length of a standard copper Ethernet run?", "o": ["500 metres", "10 metres", "100 metres", "1 km"], "a": 2, "e": "Beyond 100 m the signal weakens."}, {"q": "Which fiber type is best for long distances?", "o": ["Coaxial", "Cat 6", "Multimode", "Single-mode"], "a": 3, "e": "Single-mode has a thin core and travels far."}, {"q": "What is an SFP?", "o": ["A small pluggable transceiver module", "A cable tester", "A firewall rule", "A Wi-Fi standard"], "a": 0, "e": "It lets a switch port use fiber or copper."}, {"q": "Which connector is used on twisted-pair Ethernet?", "o": ["USB-C", "RJ45", "BNC", "LC"], "a": 1, "e": "LC is a fiber connector."}]}, "im4.37": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "Which layer of the three-tier design connects end users?", "o": ["Core", "Spine", "Distribution", "Access"], "a": 3, "e": "Users plug into access switches."}, {"q": "In spine-leaf, each leaf connects to…", "o": ["Only one spine", "The internet only", "Every spine", "Other leaves"], "a": 2, "e": "That keeps every path two hops long."}, {"q": "What does SOHO mean?", "o": ["Single operator, high output", "Secure online hosting", "Server only, host only", "Small office / home office"], "a": 3, "e": "A small, simple network."}, {"q": "Traffic between servers inside a data centre is called…", "o": ["East-west", "North-south", "Up-down", "Inbound"], "a": 0, "e": "North-south goes in and out of the data centre."}]}, "im4.38": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "Which 2.4 GHz channels do not overlap?", "o": ["1, 6 and 11", "5, 10 and 15", "All channels", "1, 2 and 3"], "a": 0, "e": "Using them avoids interference."}, {"q": "What is Wi-Fi 6?", "o": ["802.11ax", "802.11b", "802.11ac", "802.11n"], "a": 0, "e": "Wi-Fi 6E adds the 6 GHz band."}, {"q": "Which antenna covers all directions?", "o": ["Directional", "Parabolic", "Yagi", "Omnidirectional"], "a": 3, "e": "Directional antennas focus the signal."}, {"q": "Why do a site survey?", "o": ["To test passwords", "To count users", "To plan access point placement and channels", "To install Windows"], "a": 2, "e": "It measures signal and interference."}]}, "im4.39": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "What does a UPS do?", "o": ["Routes traffic", "Keeps devices powered during short outages", "Cools the room", "Assigns IPs"], "a": 1, "e": "A generator handles long outages."}, {"q": "What is PoE used for?", "o": ["Encrypting traffic", "Backing up data", "Powering devices like phones, cameras and APs over the network cable", "Speeding up Wi-Fi"], "a": 2, "e": "One cable carries data and power."}, {"q": "What is 1U in a rack?", "o": ["One UPS", "One uplink", "One user", "One rack unit of height"], "a": 3, "e": "1U is 1.75 inches."}, {"q": "Why use hot and cold aisles?", "o": ["To sort cables by colour", "To block Wi-Fi", "To keep equipment cool efficiently", "To save electricity on lights"], "a": 2, "e": "Cold air in front, hot air out the back."}]}, "im4.40": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "What does IPAM track?", "o": ["Emails", "Passwords", "IP addresses, subnets and DHCP scopes", "Printer ink"], "a": 2, "e": "It prevents conflicts and wasted space."}, {"q": "What does a logical diagram show?", "o": ["IP subnets, VLANs and how traffic flows", "Where cables run in the walls", "Room temperature", "Staff names"], "a": 0, "e": "A physical diagram shows real locations."}, {"q": "Why keep a performance baseline?", "o": ["To speed up the CPU", "To know what normal looks like", "To hide changes", "To delete old logs"], "a": 1, "e": "Then problems stand out."}, {"q": "What must every planned change include?", "o": ["Approval and a rollback plan", "Nothing", "A password reset", "A new router"], "a": 0, "e": "Rollback brings the network back if it fails."}]}, "im4.41": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "A PC has a 169.254.x.x address. What failed?", "o": ["DHCP", "DNS", "The monitor", "The browser"], "a": 0, "e": "Windows gives itself an APIPA address when DHCP does not answer."}, {"q": "Ping 8.8.8.8 works but websites do not open. Likely cause?", "o": ["Bad cable", "Broken screen", "DNS", "No power"], "a": 2, "e": "The connection works, name resolution does not."}, {"q": "Which tool shows each hop to a destination?", "o": ["ipconfig", "arp", "tracert / traceroute", "hostname"], "a": 2, "e": "It finds where the path breaks."}, {"q": "Which tool helps find which wall port a cable goes to?", "o": ["Ping", "nslookup", "Task Manager", "Toner probe"], "a": 3, "e": "It traces a cable by sound."}]}, "im4.lab": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "Which command shows a PC's IP settings on Windows?", "o": ["ping", "ipconfig", "tracert", "arp"], "a": 1, "e": "ipconfig /all shows full details."}, {"q": "Two PCs on the same switch cannot ping each other. What do you check first?", "o": ["IP addresses and subnet masks", "The keyboard", "The monitor", "The printer"], "a": 0, "e": "They must be in the same subnet."}, {"q": "A PC can reach local devices but not other networks. What is wrong?", "o": ["The cable colour", "The default gateway", "The user name", "The screen resolution"], "a": 1, "e": "Traffic to other networks goes through the gateway."}, {"q": "What does arp -a show?", "o": ["DNS records", "Open ports", "Routes", "IP to MAC address mappings"], "a": 3, "e": "The ARP cache of the computer."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im4.35": {"s": "IPv6 uses 128-bit addresses written as eight groups of four hexadecimal digits, such as 2001:0db8:0000:0000:0000:ff00:0042:8329. You can shorten them: drop leading zeros in each group and replace one run of all-zero groups with ::. The first 64 bits are usually the network prefix and the last 64 bits the interface ID. Main types are global unicast (2000::/3, public), link-local (fe80::/10, on every interface), unique local (fc00::/7, private), multicast (ff00::/8) and loopback (::1). IPv6 has no broadcast and devices can configure themselves with SLAAC.", "k": ["128-bit hex addresses in 8 groups", "Shortening: leading zeros and ::", "/64 prefix + interface ID", "Global, link-local fe80::, unique local, multicast, ::1"]}}; var Q = {"im4.35": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "How many bits is an IPv6 address?", "o": ["48", "32", "128", "64"], "a": 2, "e": "IPv4 is 32 bits."}, {"q": "Which prefix is link-local?", "o": ["2000::/3", "ff00::/8", "::1/128", "fe80::/10"], "a": 3, "e": "Every IPv6 interface has a link-local address."}, {"q": "How many times can :: be used in one address?", "o": ["Twice", "Once", "Never", "Any number"], "a": 1, "e": "Using it twice would make the address ambiguous."}, {"q": "What is the IPv6 loopback address?", "o": ["ff02::1", "fe80::1", "::1", "127.0.0.1"], "a": 2, "e": "It is the IPv6 version of 127.0.0.1."}, {"q": "What does IPv6 use instead of broadcast?", "o": ["Anycast only", "Multicast", "Unicast only", "Nothing"], "a": 1, "e": "Multicast addresses start with ff."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im4.33": {"s": "Not every IPv4 address can be used on the internet. Public addresses are unique worldwide and given out by ISPs. Private addresses (RFC 1918) are free to use inside any network but are not routed on the internet: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. NAT on the router lets private devices share one public address. Special addresses include loopback 127.0.0.1, APIPA 169.254.x.x (when DHCP fails), the network and broadcast addresses of each subnet, and 0.0.0.0.", "k": ["Public = unique on the internet", "Private: 10/8, 172.16/12, 192.168/16", "NAT shares one public address", "Special: 127.0.0.1, 169.254.x.x, 0.0.0.0"]}}; var Q = {"im4.33": {"type": "mcq", "color": "#a78bfa", "title": "Check what you learned", "items": [{"q": "Which address is private?", "o": ["192.168.1.20", "8.8.8.8", "1.1.1.1", "142.250.1.1"], "a": 0, "e": "192.168.0.0/16 is an RFC 1918 private range."}, {"q": "What is 127.0.0.1?", "o": ["A public DNS server", "The default gateway", "The loopback address", "A broadcast address"], "a": 2, "e": "It always points to the computer itself."}, {"q": "A PC gets 169.254.10.5. What does it mean?", "o": ["It is a server", "It is a public address", "It has internet", "It could not reach a DHCP server"], "a": 3, "e": "That is an APIPA address."}, {"q": "What lets many private devices share one public address?", "o": ["ARP", "VLAN", "DNS", "NAT"], "a": 3, "e": "The router translates addresses."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"n3.10": {"s": "Four commands help you check any network connection. ipconfig shows your IP address, subnet mask, default gateway and DNS servers (ipconfig /all shows more). ping sends a small test message to see if a device answers and how long it takes. tracert shows every router (hop) on the way to a destination, so you can see where the path stops. nslookup asks DNS for the IP address of a name, to check that name resolution works.", "k": ["ipconfig: your IP, mask, gateway and DNS", "ping: does the device answer?", "tracert: every hop on the way", "nslookup: does DNS find the name?"]}}; var Q = {"n3.10": {"type": "mcq", "color": "#60a5fa", "title": "Check what you learned", "items": [{"q": "Which command shows your IP address and default gateway?", "o": ["ipconfig", "ping", "tracert", "nslookup"], "a": 0, "e": "ipconfig /all shows even more details."}, {"q": "Which command checks if another device answers?", "o": ["ipconfig", "ping", "nslookup", "hostname"], "a": 1, "e": "It sends small test packets and waits for replies."}, {"q": "Which command shows each router on the path?", "o": ["tracert", "nslookup", "ipconfig", "ping"], "a": 0, "e": "Each line is one hop."}, {"q": "Which command checks if DNS can find a website's IP?", "o": ["ipconfig", "ping", "nslookup", "tracert"], "a": 2, "e": "It asks the DNS server directly."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"n3.11": {"s": "When there is no internet, check step by step instead of guessing. First the physical layer: is the cable plugged in, are the lights on, is Wi-Fi switched on? Restart the modem and router. Then run ipconfig: a 169.254.x.x address means DHCP failed. Ping the default gateway to test the local network, ping 8.8.8.8 to test the internet, and use nslookup to test DNS. If only one device has the problem, the fault is on that device; if everyone does, it is the router or the provider.", "k": ["Start with cables, lights and Wi-Fi", "Restart modem and router", "ipconfig: 169.254.x.x = no DHCP", "Ping gateway → ping 8.8.8.8 → nslookup"]}}; var Q = {"n3.11": {"type": "mcq", "color": "#60a5fa", "title": "Check what you learned", "items": [{"q": "What should you check first when there is no internet?", "o": ["Change your password", "Cables, lights and Wi-Fi", "Reinstall Windows", "Buy a new router"], "a": 1, "e": "Most problems are physical and simple."}, {"q": "Your PC has a 169.254.x.x address. What does it mean?", "o": ["DNS works", "It did not get an address from DHCP", "It is a public address", "It has fast internet"], "a": 1, "e": "Windows gives itself this address when DHCP fails."}, {"q": "You can ping 8.8.8.8 but websites do not open. What is the likely problem?", "o": ["The monitor", "DNS", "The power", "The cable"], "a": 1, "e": "The connection works, but names are not resolved."}, {"q": "Every device in the house has no internet. Where is the problem likely?", "o": ["The browser", "The keyboard", "The router or the internet provider", "One laptop"], "a": 2, "e": "If everyone is affected, look at the shared part."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

/* CompTIA Network+ (N10-009) course: summaries and quizzes */
(function () { var S = {"np.1.1": {"s": "A computer network is two or more devices (nodes) joined by links so they can share data and resources, usually as clients and servers. Because devices come from many vendors, they follow shared rules, mapped by the seven-layer OSI model: Physical, Data Link, Network, Transport, Session, Presentation and Application. Each layer has its own job, data name (bits, frames, packets, segments, data) and typical devices.", "k": ["Nodes, links, clients and servers", "Seven OSI layers, bottom to top", "Data names: bits, frames, packets, segments", "Typical device at each layer"]}, "np.1.2": {"s": "The lower OSI layers move data across the wire. Layer 1 (Physical) carries bits as electricity, light or radio over cables, connectors and hubs. Layer 2 (Data Link) builds frames, uses MAC addresses and is where switches and bridges work. Layer 3 (Network) uses IP addresses to route packets between networks with routers.", "k": ["Layer 1: bits, cables, signals, hubs", "Layer 2: frames, MAC addresses, switches", "Layer 3: packets, IP addresses, routers", "Each layer serves the one above"]}, "np.1.3": {"s": "The upper OSI layers deal with delivery to programs and with the data itself. Layer 4 (Transport) uses TCP or UDP and port numbers to reach the right application. Layer 5 (Session) sets up, keeps and ends conversations. Layer 6 (Presentation) handles formatting, encryption and compression. Layer 7 (Application) is where network services like HTTP, DNS and SMTP meet the user's software.", "k": ["Layer 4: segments, TCP/UDP, ports", "Layer 5: sessions", "Layer 6: format, encryption, compression", "Layer 7: HTTP, DNS, SMTP and other services"]}, "np.1.4": {"s": "The TCP/IP model is the four-layer model the internet actually uses: Network Access, Internet, Transport and Application. It lines up with the OSI layers (Network Access = OSI 1–2, Internet = 3, Transport = 4, Application = 5–7). Sending data is encapsulation: each layer adds its own header (segment, packet, frame, then bits); the receiver removes them in reverse, called de-encapsulation.", "k": ["Four TCP/IP layers", "Mapping to the seven OSI layers", "Encapsulation: segment → packet → frame → bits", "De-encapsulation at the receiver"]}, "np.1.5": {"s": "Routers and switches are the core of every network. A switch connects devices inside one network, learns MAC addresses and forwards frames only to the right port. A router connects different networks, reads destination IP addresses and forwards packets using its routing table; it also separates broadcast domains. A Layer 3 switch combines both jobs for fast routing inside a building.", "k": ["Switch: one network, MAC addresses, frames", "Router: between networks, IP addresses, packets", "Routers split broadcast domains", "Layer 3 switch: switching plus routing"]}, "np.1.6": {"s": "A firewall filters traffic between networks using rules. Types include packet-filtering, stateful firewalls (track connections) and next-generation firewalls (NGFW) that inspect applications and content. An IDS (intrusion detection system) watches traffic and alerts on attacks; an IPS (intrusion prevention system) sits inline and can block them. Both can use signatures or anomaly detection.", "k": ["Firewalls filter traffic by rules", "Stateless vs stateful vs NGFW", "IDS detects and alerts (out of band)", "IPS is inline and blocks"]}, "np.1.7": {"s": "Some devices and services shape how networks deliver data and storage. A load balancer spreads traffic across several servers for speed and availability. A proxy server makes requests on behalf of clients, for caching, filtering and hiding the client (a reverse proxy does the same for servers). NAS is file storage shared over the network; a SAN is a dedicated high-speed network for block storage.", "k": ["Load balancer spreads requests", "Forward proxy vs reverse proxy", "NAS: file-level storage on the LAN", "SAN: block-level storage network"]}, "np.1.8": {"s": "More network functions on the exam: a wireless access point (AP) connects Wi-Fi clients to the wired LAN; a wireless LAN controller manages many APs. A CDN (content delivery network) stores copies of content close to users. A VPN builds an encrypted tunnel over an untrusted network. QoS (quality of service) gives priority to important traffic such as voice. TTL limits how long a packet or cached record lives.", "k": ["Access points and WLAN controllers", "CDN: content close to users", "VPN: encrypted tunnel", "QoS priority and TTL limits"]}, "np.1.9": {"s": "Cloud computing means renting computing resources over the internet on demand. Deployment models: public (shared provider), private (one organisation) and hybrid (both together). Service models: IaaS (you manage the OS and apps on rented infrastructure), PaaS (you deploy code on a managed platform) and SaaS (you just use the finished software). The provider and the customer share responsibility.", "k": ["Public, private and hybrid cloud", "IaaS, PaaS and SaaS", "Who manages what", "Shared responsibility"]}, "np.1.10": {"s": "A VPC (virtual private cloud) is your own isolated network inside a public cloud, split into subnets. NFV (network functions virtualization) runs network devices like routers and firewalls as software VMs. An internet gateway gives public subnets two-way internet access, while a NAT gateway lets private subnets reach out to the internet without being reachable from it.", "k": ["VPC: private network in the cloud", "Public and private subnets", "NFV: virtual routers and firewalls", "Internet gateway vs NAT gateway"]}, "np.1.11": {"s": "Cloud traffic is controlled by network security groups (stateful, applied to instances or interfaces) and network ACLs (stateless, applied to whole subnets). Companies connect to the cloud over a VPN across the internet or a private direct connection for steady speed. Scalability means adding capacity, elasticity means adding and removing it automatically, and multitenancy means many customers share the same hardware.", "k": ["Security groups: stateful, per instance", "Network ACLs: stateless, per subnet", "VPN vs direct connection", "Scalability, elasticity, multitenancy"]}, "np.1.12": {"s": "Ports identify programs on a device (0–65535; well-known 0–1023). TCP is connection-oriented: the three-way handshake (SYN, SYN-ACK, ACK) opens a session, sequence numbers and acknowledgements make delivery reliable, and FIN (or RST) closes it. UDP is connectionless and has no handshake or guarantees, so it is faster for voice, video, DNS queries and streaming.", "k": ["Ports 0–65535; well-known 0–1023", "TCP: reliable, connection-oriented", "Handshake SYN → SYN-ACK → ACK; FIN closes", "UDP: fast, connectionless"]}, "np.1.13": {"s": "Common ports, part 1: FTP 20/21 (TCP), SFTP over SSH 22, SSH 22, Telnet 23 (insecure), SMTP 25 (and 587 for submission), DNS 53 (UDP and TCP), DHCP 67/68 (UDP), TFTP 69 (UDP), HTTP 80, POP3 110, IMAP 143, HTTPS 443, SMTPS 465, IMAPS 993 and POP3S 995. Know each number and whether it uses TCP or UDP.", "k": ["File transfer: FTP 20/21, TFTP 69", "Remote login: SSH 22, Telnet 23", "Email: SMTP 25/587, POP3 110, IMAP 143", "Web and names: HTTP 80, HTTPS 443, DNS 53, DHCP 67/68"]}, "np.1.14": {"s": "Common ports, part 2: NTP 123 (UDP), SNMP 161 and traps on 162 (UDP), LDAP 389 and LDAPS 636, SMB 445 (TCP), Syslog 514 (UDP), Microsoft SQL Server 1433 (TCP), RDP 3389 (TCP) and SIP 5060/5061 for voice calls. Matching services to ports is a frequent Network+ question.", "k": ["NTP 123, SNMP 161/162", "LDAP 389, LDAPS 636", "SMB 445, Syslog 514", "SQL Server 1433, RDP 3389, SIP 5060/5061"]}, "np.1.15": {"s": "Besides TCP and UDP, other IP protocols matter. ICMP carries error and test messages (ping, traceroute). GRE builds simple tunnels that can carry many protocols. IPsec secures IP traffic with AH (integrity and authentication) and ESP (encryption), and IKE to set up keys. Traffic types: unicast (one to one), multicast (one to a group), broadcast (one to all on the LAN; not in IPv6) and anycast (to the nearest of many).", "k": ["ICMP for ping and errors", "GRE tunnels", "IPsec: AH, ESP and IKE", "Unicast, multicast, broadcast, anycast"]}, "np.1.16": {"s": "Twisted-pair copper is the most common LAN cable: UTP (unshielded) or STP (shielded against interference). Categories run from Cat 5 to Cat 8, with higher categories supporting faster speeds (Cat 6a 10 Gbps to 100 m; Cat 8 25–40 Gbps over short runs). Coaxial cable is used for cable internet, twinaxial for short high-speed data-centre links, and plenum-rated cable for air-handling spaces because it gives off less toxic smoke.", "k": ["UTP vs STP", "Cat 5 to Cat 8 speeds", "Coax and twinax", "Plenum-rated cable"]}, "np.1.17": {"s": "Fiber sends light through glass, so it carries data far and is immune to electrical interference. Single-mode fiber has a thin core and laser light for long distances; multimode has a wider core and LED or VCSEL light for shorter runs. Connectors to know: LC (small), SC (square), ST (round, twist-lock), MPO (many fibers), plus copper RJ45 (Ethernet), RJ11 (phone) and F-type (coax).", "k": ["Fiber: light, long distance, no EMI", "Single-mode vs multimode", "LC, SC, ST, MPO fiber connectors", "RJ45, RJ11 and F-type"]}, "np.1.18": {"s": "Transceivers like SFP, SFP+, QSFP and QSFP28 plug into switch ports to choose the speed and the medium (copper or fiber); both ends must match. Ethernet standards are named by speed, signalling and media, for example 1000BASE-T (1 Gbps over copper) or 10GBASE-SR (10 Gbps short-range fiber). Wireless media include Wi-Fi, cellular (4G/5G) and satellite, which has high latency for geostationary links.", "k": ["SFP, SFP+, QSFP transceivers", "Reading names like 10GBASE-SR", "Wi-Fi, cellular and satellite media", "Both ends must match"]}, "np.1.19": {"s": "A topology is the shape of a network. Star (all to a central switch) is the most common LAN design. Mesh connects devices to many others for redundancy (full or partial). Hub-and-spoke links branch sites to a central site. Point-to-point joins exactly two sites, and hybrid mixes types. The physical topology is how cables run; the logical topology is how data actually flows.", "k": ["Star, mesh, hub-and-spoke", "Point-to-point and hybrid", "Full vs partial mesh", "Physical vs logical topology"]}, "np.1.20": {"s": "Network architecture is the layout of a network. The three-tier model has core, distribution and access layers; a collapsed core merges core and distribution for smaller sites. Data centres use spine and leaf: every leaf connects to every spine, giving predictable low latency. North-south traffic enters or leaves the data centre; east-west traffic moves between servers inside it.", "k": ["Three-tier: core, distribution, access", "Collapsed core for smaller networks", "Spine and leaf in data centres", "North-south vs east-west traffic"]}, "np.1.21": {"s": "An IPv4 address is 32 bits written as four decimal octets (0–255), such as 192.168.1.10. Each octet is eight bits with the values 128, 64, 32, 16, 8, 4, 2, 1. To convert binary to decimal, add the values where there is a 1; to convert decimal to binary, subtract the largest values that fit, left to right.", "k": ["32 bits, four octets", "Each octet 0–255", "Bit values 128 64 32 16 8 4 2 1", "Converting binary ↔ decimal"]}, "np.1.22": {"s": "A subnet mask shows which part of an IPv4 address is the network ID and which is the host ID: 1 bits for network, 0 bits for host. 255.255.255.0 has 24 network bits, written in CIDR as /24. ANDing the address with the mask gives the network ID. Common masks: /8 = 255.0.0.0, /16 = 255.255.0.0, /24 = 255.255.255.0.", "k": ["Mask: network bits vs host bits", "CIDR notation counts the 1 bits", "Network ID = address AND mask", "Common masks /8, /16, /24"]}, "np.1.23": {"s": "Private IPv4 ranges (RFC 1918) are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16; they are not routed on the internet and need NAT. Public addresses are unique worldwide. Special addresses: APIPA 169.254.0.0/16 (no DHCP answer), loopback 127.0.0.0/8, and others. Old classes: A (1–126), B (128–191), C (192–223), D multicast (224–239) and E experimental (240–255).", "k": ["RFC 1918 private ranges", "APIPA 169.254.x.x", "Loopback 127.0.0.1", "Classes A to E"]}, "np.1.24": {"s": "Subnetting splits a network into smaller ones by borrowing host bits. Borrowing n bits makes 2^n subnets; with h host bits left, each subnet has 2^h − 2 usable hosts (minus network and broadcast). The magic number (block size) is 256 minus the mask value in the interesting octet; subnets start at multiples of it. Example: /26 → block size 64 → subnets .0, .64, .128, .192 with 62 hosts each.", "k": ["Why subnet", "Subnets = 2^borrowed bits", "Usable hosts = 2^host bits − 2", "Magic number = 256 − mask octet"]}, "np.1.25": {"s": "VLSM (variable length subnet masking) gives each subnet a mask that fits its size, instead of one size for all, so fewer addresses are wasted. Plan from the largest subnet to the smallest: pick the smallest block that fits each need (hosts + 2), assign it, then continue from the next free address. Point-to-point router links can use /30 or /31.", "k": ["Different masks for different sizes", "Largest subnet first", "Hosts + 2 → smallest fitting block", "/30 or /31 for point-to-point links"]}, "np.1.26": {"s": "Software-defined networking (SDN) separates the control plane (decisions) from the data plane (forwarding) and manages the network from a central controller through APIs. SD-WAN applies the idea to WAN links, choosing the best path (internet, MPLS, 5G) per application and simplifying branch connectivity. VXLAN stretches Layer 2 networks over Layer 3 using a 24-bit ID, allowing about 16 million segments in data centres.", "k": ["SDN: control plane vs data plane", "Central controller and APIs", "SD-WAN: smart path selection", "VXLAN: Layer 2 over Layer 3, 16M segments"]}, "np.1.27": {"s": "Zero trust means never trust, always verify: every user and device is checked on every request, with least privilege and micro-segmentation, wherever it connects from. SASE combines networking (SD-WAN) and security services delivered from the cloud; SSE is the security part alone. Infrastructure as code (IaC) defines networks and servers in files, kept in source control (like Git) for versioning, review and repeatable deployments.", "k": ["Zero trust: verify every request", "SASE = SD-WAN + cloud security; SSE = security only", "Infrastructure as code", "Source control and versioning"]}, "np.1.28": {"s": "IPv6 exists because IPv4 ran out of addresses. Addresses are 128 bits in eight hexadecimal groups; drop leading zeros and replace one run of zero groups with ::. Main types: global unicast (2000::/3), link-local (fe80::/10), unique local (fc00::/7), multicast (ff00::/8) and loopback ::1. IPv6 has no broadcast, a simpler header and built-in auto-configuration.", "k": ["128-bit hex addresses", "Shortening with leading zeros and ::", "Global, link-local, unique local, multicast", "No broadcast; ::1 loopback"]}, "np.1.29": {"s": "Networks move to IPv6 step by step. Dual stack runs IPv4 and IPv6 at the same time on each device and is the most common method. Tunnelling carries IPv6 packets inside IPv4 (for example 6to4 or Teredo) across IPv4-only parts of the network. NAT64 (with DNS64) translates between IPv6-only clients and IPv4-only servers.", "k": ["Dual stack: both at once", "Tunnelling IPv6 over IPv4", "NAT64 and DNS64 translation", "Choosing a transition method"]}, "np.2.1": {"s": "Routing moves packets between networks. A router reads the destination IP of each packet, looks it up in its routing table and forwards it to the next hop; no single router knows the whole path. Each route has a destination network, mask, next hop, interface and a metric. Directly connected networks are added automatically. With no matching route and no default route, the packet is dropped and an ICMP unreachable is sent back.", "k": ["Hop-by-hop forwarding", "Routing table: network, mask, next hop, interface, metric", "Connected routes appear automatically", "No match → drop and ICMP unreachable"]}, "np.2.2": {"s": "Static routes are typed in by an administrator: simple and secure, but they do not adapt to failures. A default route (0.0.0.0/0, the gateway of last resort) catches all traffic with no better match, often pointing to the internet. Dynamic routes are learned from routing protocols, which share networks between routers and adapt automatically when links change, at the cost of more CPU and bandwidth.", "k": ["Static: manual, predictable", "Default route 0.0.0.0/0", "Dynamic: learned by protocols", "Trade-offs: control vs adaptation"]}, "np.2.3": {"s": "Routing protocols come in two families. Distance-vector protocols share their tables with neighbours and count hops or a metric (RIP; EIGRP is an advanced Cisco distance-vector protocol using bandwidth and delay). Link-state protocols like OSPF give every router a full map and run shortest path first, using cost based on bandwidth and areas (area 0 is the backbone). BGP is the path-vector protocol that routes between autonomous systems on the internet.", "k": ["Distance-vector vs link-state", "OSPF: link-state, cost, areas", "EIGRP: advanced distance-vector (Cisco)", "BGP: path-vector between autonomous systems"]}, "np.2.4": {"s": "When several routes reach the same destination, a router chooses with three rules in order. First, longest prefix match: the most specific route wins. Second, administrative distance: if prefixes are equal, the most trusted source wins (connected 0, static 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120). Third, metric: within the same protocol, the lowest metric wins.", "k": ["1. Longest prefix match", "2. Administrative distance", "3. Metric within a protocol", "Typical AD values"]}, "np.2.5": {"s": "NAT translates private addresses to public ones at the network edge; PAT (NAT overload) lets many devices share one public IP by tracking port numbers. First hop redundancy protocols (HSRP, VRRP, GLBP) let two routers share a virtual IP and MAC as the default gateway, so if one fails the other takes over. Sub-interfaces split one physical router port into logical interfaces, one per VLAN, as in router on a stick.", "k": ["NAT: private ↔ public", "PAT: many hosts, one IP, different ports", "FHRP: HSRP, VRRP, GLBP and a virtual IP", "Sub-interfaces per VLAN"]}, "np.2.6": {"s": "An Ethernet frame carries destination and source MAC addresses, a type field, the payload and an FCS checksum. A switch learns by recording each frame's source MAC and port in its MAC address table. It forwards to a known port, floods unknown unicast and broadcast frames out all other ports, and filters (drops) frames whose destination is on the same port. Flooding the table with fake MACs (MAC flooding) is an attack that port security prevents.", "k": ["Frame: MACs, type, payload, FCS", "Learn source MAC + port", "Forward, flood or filter", "MAC flooding and port security"]}, "np.2.7": {"s": "A VLAN splits one physical switch into separate logical networks (broadcast domains) for security and organisation. An access port belongs to one VLAN and connects end devices. A trunk port carries many VLANs between switches, tagging frames with IEEE 802.1Q (a 4-byte tag with a 12-bit VLAN ID). The native VLAN's frames cross the trunk untagged, so both ends must agree on it.", "k": ["VLAN = separate broadcast domain", "Access ports: one VLAN", "Trunk ports: many VLANs", "802.1Q tags and the native VLAN"]}, "np.2.8": {"s": "Devices in different VLANs cannot talk without routing. Router on a stick uses one router port with a sub-interface per VLAN over a trunk; it works but can be a bottleneck. A Layer 3 switch uses switch virtual interfaces (SVIs), one virtual interface per VLAN with an IP that acts as the gateway, routing between VLANs in hardware at wire speed.", "k": ["VLANs need routing to talk", "Router on a stick: sub-interfaces + trunk", "SVI: virtual interface per VLAN", "Layer 3 switch routes at wire speed"]}, "np.2.9": {"s": "Redundant links between switches can create switching loops: broadcasts circle forever (broadcast storms) and MAC tables become unstable. Spanning Tree Protocol (802.1D) prevents this: switches elect a root bridge (lowest bridge ID), choose root and designated ports and block the rest, unblocking them only if a link fails. Ports move through blocking, listening, learning and forwarding; Rapid STP (802.1w) converges much faster.", "k": ["Loops cause broadcast storms", "Root bridge election (lowest bridge ID)", "Root, designated and blocked ports", "STP 802.1D vs RSTP 802.1w"]}, "np.2.10": {"s": "Link aggregation (port channel, 802.3ad/LACP) bundles several physical links into one logical link for more bandwidth and redundancy; both ends must match. Speed and duplex must match on each side: a duplex mismatch causes collisions, errors and slow links. MTU is the largest frame payload (1500 bytes on Ethernet); jumbo frames (about 9000 bytes) help storage traffic but must be enabled along the whole path.", "k": ["LACP bundles links", "Matching speed and duplex", "MTU 1500 bytes", "Jumbo frames end to end"]}, "np.2.11": {"s": "Wi-Fi follows IEEE 802.11 standards: 802.11a (5 GHz), b and g (2.4 GHz), n (Wi-Fi 4, 2.4/5 GHz), ac (Wi-Fi 5, 5 GHz), ax (Wi-Fi 6/6E, 2.4/5/6 GHz) and be (Wi-Fi 7). 2.4 GHz reaches further and passes walls better but is crowded and slower; 5 GHz and 6 GHz are faster with more channels but shorter range.", "k": ["802.11a/b/g/n/ac/ax/be", "Wi-Fi 4, 5, 6, 6E, 7 names", "2.4 GHz: range; 5/6 GHz: speed", "Which bands each standard uses"]}, "np.2.12": {"s": "In 2.4 GHz only channels 1, 6 and 11 do not overlap; 5 GHz has many more channels. Wider channels (40, 80, 160 MHz) give more speed but fewer non-overlapping choices. The SSID is the network name; a BSSID is an AP's MAC; an ESSID is one name spread across many APs for roaming. Network types: infrastructure (through APs), ad hoc (device to device), mesh and point-to-point bridges.", "k": ["Non-overlapping 1, 6 and 11", "Channel width vs channel count", "SSID, BSSID and ESSID", "Infrastructure, ad hoc, mesh, point-to-point"]}, "np.2.13": {"s": "Use WPA3 where possible, otherwise WPA2 with AES; WEP and WPA are broken. Personal mode uses a pre-shared key (one passphrase for all, SAE in WPA3). Enterprise mode authenticates each user with 802.1X and a RADIUS server. Guest networks are isolated from the internal LAN, and captive portals show a login or terms page before granting access.", "k": ["WPA3 > WPA2 (AES); avoid WEP/WPA", "Personal: pre-shared key / SAE", "Enterprise: 802.1X and RADIUS", "Guest isolation and captive portals"]}, "np.2.14": {"s": "Omnidirectional antennas spread signal in all directions; directional antennas (Yagi, parabolic, patch) focus it for long point-to-point links. Autonomous (fat) APs are configured one by one; lightweight (thin) APs are managed centrally by a wireless LAN controller. A site survey (predictive or on-site) measures coverage and interference to place APs, and a heat map shows signal strength across the building.", "k": ["Omni vs directional antennas", "Autonomous vs controller-based APs", "Site surveys", "Heat maps"]}, "np.2.15": {"s": "Network equipment lives in main and intermediate distribution frames (MDF/IDF). Racks are measured in rack units (1U = 1.75 inches) and should be planned with a rack diagram. Patch panels terminate building cables so short patch cables connect them to switches. Good cable management, labelling and port documentation make troubleshooting faster and keep airflow clear.", "k": ["MDF and IDF", "Racks and rack units (1U = 1.75 in)", "Patch panels and patch cables", "Labels and cable management"]}, "np.2.16": {"s": "Power over Ethernet sends power on the data cable: 802.3af (PoE, about 15.4 W), 802.3at (PoE+, 30 W) and 802.3bt (PoE++, 60–100 W). A switch's PoE budget must cover all powered devices. A UPS gives battery power during outages and cleans power; a generator covers long outages. PDUs distribute power in racks, and you should calculate the total load and keep redundant power supplies on separate circuits.", "k": ["PoE 802.3af/at/bt wattages", "PoE power budget", "UPS vs generator", "PDUs and load calculation"]}, "np.2.17": {"s": "Network rooms need controlled conditions. Hot and cold aisles keep cool air entering the front of racks and hot air leaving the back. Keep temperature and humidity in range (too dry causes static, too humid causes condensation) and monitor them with sensors. Fire suppression should protect equipment: clean-agent gas systems (like FM-200) or pre-action sprinklers instead of water-filled pipes over the servers.", "k": ["Hot aisle / cold aisle", "Temperature and humidity ranges", "Environmental monitoring", "Clean-agent and pre-action fire suppression"]}, "np.3.1": {"s": "Good documentation makes networks manageable. Physical diagrams show where devices and cables really are; logical diagrams show IP subnets, VLANs and traffic flow. Rack diagrams show what sits in each rack unit, and cable maps or wiring diagrams show where every cable runs. Teams also keep standard operating procedures, port lists and up-to-date configs.", "k": ["Physical vs logical diagrams", "Rack diagrams", "Cable maps and labelling", "Keep documents current"]}, "np.3.2": {"s": "An asset inventory lists every device with model, serial number, location, owner, warranty and support dates. IP address management (IPAM) tracks subnets, assigned addresses and DHCP scopes to prevent conflicts and plan growth. Service level agreements (SLAs) define the service a provider promises, such as uptime and response times, and what happens if it is missed.", "k": ["Asset inventory details", "IPAM tracks addresses and scopes", "Prevent conflicts, plan growth", "SLAs: uptime and response promises"]}, "np.3.3": {"s": "Network equipment has a life cycle: plan, buy, deploy, operate, then retire at end of life (EOL) or end of support (EOS), when updates stop. Change management makes every change go through a request, risk review, approval, scheduled window, testing and a rollback plan. Configuration management keeps a known-good baseline (golden config), backs up configs and tracks versions so drift can be spotted.", "k": ["Life cycle, EOL and EOS", "Change requests and approval", "Rollback plans and maintenance windows", "Baselines, backups and versions"]}, "np.3.4": {"s": "SNMP lets a management station monitor and configure devices. Agents on devices answer polls on UDP 161 and send traps (alerts) to UDP 162. Data is organised in the MIB, with each value identified by an OID. SNMPv1 and v2c use plain-text community strings; SNMPv3 adds authentication and encryption, so use it.", "k": ["Manager, agents, polls and traps", "UDP 161 and 162", "MIB and OIDs", "v1/v2c community strings vs v3 security"]}, "np.3.5": {"s": "Flow data (NetFlow, sFlow, IPFIX) records who talked to whom, when, on which ports and how much, without the content. Packet captures record full packets for deep analysis (for example with Wireshark). Port mirroring (SPAN) copies a switch port's traffic to a monitoring port; a network tap is a hardware device that copies traffic on a link without dropping any.", "k": ["NetFlow/IPFIX: metadata only", "Packet capture: full content", "SPAN port mirroring", "Network taps"]}, "np.3.6": {"s": "Syslog sends log messages over UDP 514 to a central server, with severity levels from 0 (emergency) to 7 (debug). A baseline records normal performance so anomalies stand out. Log aggregation collects logs from many sources in one place, and a SIEM correlates them, raises alerts and supports investigations and compliance reporting.", "k": ["Syslog on UDP 514", "Severity 0 emergency to 7 debug", "Baselines show what is normal", "Log aggregation and SIEM"]}, "np.3.7": {"s": "Recovery metrics guide planning. RTO (recovery time objective) is the maximum acceptable downtime; RPO (recovery point objective) is the maximum acceptable data loss, measured in time. MTTR is the mean time to repair; MTBF is the mean time between failures. Availability is often expressed in nines: 99.999% (five nines) allows about 5 minutes of downtime a year.", "k": ["RTO: how long you can be down", "RPO: how much data you can lose", "MTTR and MTBF", "Availability and the nines"]}, "np.3.8": {"s": "Disaster recovery sites range from cold (space and power only, slowest), to warm (some equipment and data, ready in hours or days), to hot (fully running copy, fastest and most expensive); cloud sites offer flexible options. High availability can be active-active (all nodes serve traffic) or active-passive (a standby takes over). Plans are tested with tabletop exercises, validation tests and failover tests.", "k": ["Cold, warm and hot sites", "Cloud recovery sites", "Active-active vs active-passive", "Tabletop and failover tests"]}, "np.3.9": {"s": "DHCP assigns IP settings automatically using DORA: Discover (client broadcast), Offer, Request and Acknowledge. A scope is the pool of addresses for a subnet; exclusions keep addresses out of it, and reservations always give the same IP to a device by MAC address. Options send the gateway, DNS servers and more. Addresses are leased for a set time and renewed at half the lease.", "k": ["DORA steps", "Scopes and exclusions", "Reservations by MAC", "Options and leases"]}, "np.3.10": {"s": "DHCP Discover messages are broadcasts that routers do not forward. A DHCP relay agent (configured on Cisco as an ip helper-address) forwards them as unicast to a DHCP server on another subnet. IPv6 hosts can configure themselves with SLAAC: they learn the prefix from router advertisements and build their own interface ID, while stateless DHCPv6 can add DNS settings.", "k": ["Broadcasts do not cross routers", "DHCP relay / ip helper-address", "SLAAC with router advertisements", "Stateless vs stateful DHCPv6"]}, "np.3.11": {"s": "DNS turns names into IP addresses. A client asks a recursive resolver, which queries root, TLD and authoritative servers and caches the answer for its TTL. Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server), NS (name servers), PTR (reverse lookup), TXT (text, e.g. SPF) and SOA (zone information).", "k": ["Resolver → root → TLD → authoritative", "Caching and TTL", "A, AAAA, CNAME, MX", "NS, PTR, TXT, SOA"]}, "np.3.12": {"s": "A forward lookup zone maps names to IPs; a reverse zone maps IPs to names (PTR records). Authoritative servers hold the real records for a zone; recursive servers look answers up for clients. The primary server holds the editable copy and secondary servers keep read-only copies through zone transfers (AXFR full, IXFR incremental). The local hosts file is checked before DNS.", "k": ["Forward vs reverse zones", "Authoritative vs recursive servers", "Primary, secondary and zone transfers", "The hosts file"]}, "np.3.13": {"s": "DNSSEC signs DNS records so resolvers can check they are genuine, stopping spoofed answers. DNS over HTTPS (DoH, port 443) and DNS over TLS (DoT, port 853) encrypt queries for privacy. Time sync matters for logs and authentication: NTP (UDP 123) is the standard, PTP gives much more precise timing for special networks, and NTS adds security to NTP.", "k": ["DNSSEC: signed, authentic answers", "DoH (443) and DoT (853): encrypted queries", "NTP on UDP 123", "PTP precision and NTS security"]}, "np.3.14": {"s": "A site-to-site VPN connects whole networks (for example a branch to headquarters) through gateways, usually with IPsec. A remote access VPN connects one user's device with a client app, often SSL/TLS or IPsec. A clientless VPN runs in a web browser over HTTPS. Split tunnel sends only company traffic through the VPN; full tunnel sends everything, which is more secure but uses more bandwidth.", "k": ["Site-to-site VPN", "Remote access VPN", "Clientless (browser) VPN", "Split vs full tunnel"]}, "np.3.15": {"s": "Network devices are managed through SSH (secure command line; never Telnet), graphical web interfaces over HTTPS, and APIs for automation. The console port gives direct local access even when the network is down. Jump boxes are hardened hosts that admins pass through to reach devices. In-band management uses the production network; out-of-band uses a separate path (console servers, a separate network or cellular) for emergencies.", "k": ["SSH, HTTPS GUIs and APIs", "Console port access", "Jump boxes", "In-band vs out-of-band management"]}, "np.4.1": {"s": "Security starts with the CIA triad: confidentiality (only the right people see data), integrity (data is not changed without permission) and availability (systems work when needed). A vulnerability is a weakness, a threat is something that could exploit it, an exploit is the actual method or code used, and risk is the likelihood and impact of that happening.", "k": ["Confidentiality, integrity, availability", "Vulnerability = weakness", "Threat and exploit", "Risk = likelihood × impact"]}, "np.4.2": {"s": "Data must be protected in transit (TLS, IPsec, SSH) and at rest (disk and database encryption). Symmetric encryption uses one shared key and is fast (AES); asymmetric uses a public and private key pair (RSA, ECC) and solves key exchange. Hashing (SHA-256) creates a fixed fingerprint to check integrity. PKI uses certificate authorities to issue digital certificates that prove who owns a public key.", "k": ["In transit vs at rest", "Symmetric (AES) vs asymmetric (RSA/ECC)", "Hashing for integrity", "PKI, CAs and certificates"]}, "np.4.3": {"s": "AAA means authentication (who you are), authorization (what you may do) and accounting (logging what you did). MFA combines factors such as something you know, have and are. Single sign-on lets one login open many systems, often via SAML. RADIUS (UDP) and TACACS+ (TCP, encrypts the whole payload, used for device admin) centralise AAA; LDAP queries directories. Role-based access and least privilege limit rights to what each job needs.", "k": ["AAA: authentication, authorization, accounting", "MFA and SSO (SAML)", "RADIUS vs TACACS+", "LDAP, RBAC and least privilege"]}, "np.4.4": {"s": "Physical security protects equipment with locks, badges, cameras, access control vestibules (mantraps) and secure server rooms. Deception technology like honeypots (a fake system) and honeynets (a fake network) lure attackers and reveal their methods. Segmentation puts IoT devices, industrial systems (ICS/SCADA/OT), personal devices (BYOD) and guests on separate networks so one compromise cannot spread.", "k": ["Locks, badges, cameras, mantraps", "Honeypots and honeynets", "Segment IoT, OT and BYOD", "Separate guest networks"]}, "np.4.5": {"s": "Organisations must follow laws and standards. GDPR protects personal data of people in the EU, with rights like access and deletion and strict breach reporting. PCI DSS sets rules for anyone handling payment card data, such as segmentation, encryption and regular testing. Data locality (data sovereignty) means data may need to stay in a certain country or region, which affects cloud choices.", "k": ["Regulatory compliance", "GDPR for EU personal data", "PCI DSS for card payments", "Data locality / sovereignty"]}, "np.4.6": {"s": "Denial of service floods a target so real users cannot reach it; a DDoS uses many machines such as a botnet. Layer 2 attacks target switches: VLAN hopping (switch spoofing or double tagging) reaches other VLANs, MAC flooding overflows the MAC table, and ARP spoofing poisons ARP caches to intercept traffic. Defences include disabling auto-trunking, port security, DHCP snooping and dynamic ARP inspection.", "k": ["DoS vs DDoS and botnets", "VLAN hopping: switch spoofing, double tagging", "MAC flooding", "ARP spoofing and its defences"]}, "np.4.7": {"s": "Some attacks put a fake device in the path. DNS poisoning feeds false DNS answers to send users to malicious sites. A rogue DHCP server hands out wrong gateways or DNS servers. A rogue access point is an unauthorised AP on the network; an evil twin copies a real SSID to trick users. On-path (man-in-the-middle) attacks secretly sit between two parties to read or change traffic.", "k": ["DNS poisoning", "Rogue DHCP servers", "Rogue APs and evil twins", "On-path (man-in-the-middle) attacks"]}, "np.4.8": {"s": "Social engineering tricks people instead of systems: phishing (fake messages), vishing and smishing (voice and SMS), dumpster diving, shoulder surfing and tailgating or piggybacking through secure doors. Malware includes viruses, worms (spread on their own), trojans (hidden in useful-looking software), ransomware (encrypts files for money), spyware and rootkits. Training, filtering and endpoint protection are the main defences.", "k": ["Phishing, vishing, smishing", "Dumpster diving, shoulder surfing, tailgating", "Viruses, worms, trojans", "Ransomware, spyware, rootkits"]}, "np.4.9": {"s": "Hardening reduces the attack surface of network devices. Change default usernames and passwords, disable unused switch ports and services, update firmware, and use secure protocols: SSH not Telnet, HTTPS not HTTP, SFTP not FTP, SNMPv3 not v1/v2c. Put unused ports in an unused VLAN, keep logging on and back up configurations.", "k": ["Change default credentials", "Disable unused ports and services", "Patch firmware", "Secure protocols instead of plain text"]}, "np.4.10": {"s": "Network access control (NAC) checks users and devices before letting them on the network, for example for updates and antivirus. 802.1X does port-based authentication: the supplicant (client) talks to the authenticator (switch or AP), which asks an authentication server (RADIUS). Port security limits which or how many MAC addresses may use a switch port, and MAC filtering does similar on Wi-Fi.", "k": ["NAC posture checks", "802.1X: supplicant, authenticator, server", "Port security on switch ports", "MAC filtering limits"]}, "np.4.11": {"s": "Access control lists filter traffic by rules on source and destination IP, protocol and port, read from top to bottom; the first match wins. Every ACL ends with an implicit deny: anything not allowed is blocked. Firewall rules work the same way, so order matters. URL filtering and content filtering block websites or categories, often on a proxy or next-generation firewall.", "k": ["Rules match IP, protocol, port", "Top-down, first match wins", "Implicit deny at the end", "URL and content filtering"]}, "np.4.12": {"s": "Networks are split into zones by trust. The internal LAN is trusted, the internet untrusted. A screened subnet (DMZ) sits between them for public-facing servers like web and mail, so the internet can reach them but not the internal network. Best practices: deny by default, allow only needed traffic between zones, and inspect traffic at every boundary.", "k": ["Trusted vs untrusted zones", "Screened subnet (DMZ)", "Public servers live in the DMZ", "Deny by default between zones"]}, "np.5.1": {"s": "CompTIA's troubleshooting method has seven steps: 1. identify the problem (gather information, question users, reproduce it, check what changed); 2. establish a theory of probable cause (top-down, bottom-up or divide and conquer); 3. test the theory; 4. establish a plan of action and identify effects; 5. implement the solution or escalate; 6. verify full system functionality and add preventive measures; 7. document findings, actions and outcomes.", "k": ["1 Identify the problem", "2 Theory, 3 Test", "4 Plan, 5 Implement or escalate", "6 Verify, 7 Document"]}, "np.5.2": {"s": "The method in practice: a user reports a problem; you ask questions, check scope (one user or many) and recent changes, then form and test a theory, starting with the most likely and simplest cause. If the theory is wrong you form a new one or escalate. You plan the fix, consider its impact, apply it in a change window if needed, confirm everything works and record what happened.", "k": ["Question users and check scope", "Most likely cause first", "Escalate when needed", "Verify and document"]}, "np.5.3": {"s": "Cable problems are common. Wire pairs follow T568A or T568B; same standard on both ends makes a straight-through cable, different standards a crossover. Faults include opens (break), shorts, incorrect pinouts, split pairs, crosstalk, attenuation over long runs, EMI near power lines and bad or damaged connectors. A cable tester or certifier finds most of them.", "k": ["T568A vs T568B", "Straight-through vs crossover", "Opens, shorts, wrong pinout, crosstalk", "Attenuation and interference"]}, "np.5.4": {"s": "Interface status (up/up, up/down, administratively down, err-disabled) is the first check. Counters reveal problems: CRC errors (corrupted frames, often bad cables or interference), runts (frames under 64 bytes, often collisions or duplex mismatch), giants (over 1518 bytes, MTU mismatch), drops and discards (congestion), and late collisions (duplex mismatch). Clear the counters and watch whether they keep rising.", "k": ["Interface status states", "CRC errors", "Runts and giants", "Drops, discards and collisions"]}, "np.5.5": {"s": "PoE problems: a device fails to power on if the switch's PoE budget is used up or the standard does not match (a PoE++ device on a PoE+ port). Transceiver problems: both ends must use matching types, wavelengths and fibre type (single-mode vs multimode), or the link stays down. Low optical signal (dirty connectors, bends, too-long runs) causes errors; check light levels with the switch or a light meter.", "k": ["PoE budget exhausted", "PoE standard mismatch", "Transceiver and fibre mismatches", "Optical signal strength and dirty connectors"]}, "np.5.6": {"s": "Switching problems: loops cause broadcast storms and high CPU (check STP, find blocked/forwarding ports and root bridge). Wrong VLAN assignment puts a device in the wrong subnet. Trunk problems include a missing allowed VLAN, native VLAN mismatch or one side not trunking. ACLs may silently block needed traffic. Check port VLAN, trunk config and STP state.", "k": ["Loops and STP issues", "Wrong VLAN on the access port", "Trunk: allowed VLANs, native VLAN mismatch", "ACLs blocking traffic"]}, "np.5.7": {"s": "Routing and addressing problems: a missing route means packets cannot reach a network; a wrong default gateway lets local traffic work but not remote; a wrong subnet mask makes a host misjudge who is local; duplicate IP addresses cause intermittent drops and warnings; an exhausted DHCP pool leaves new clients with APIPA addresses.", "k": ["Missing routes", "Wrong default gateway", "Wrong subnet mask", "Duplicate IPs and exhausted DHCP pools"]}, "np.5.8": {"s": "Service problems: DHCP (no lease, APIPA, wrong scope options, relay missing), DNS (can ping IPs but not names, wrong DNS server, stale cache or bad record), NAT (internal hosts cannot reach out, or published servers unreachable because of wrong translations) and firewall rules (traffic blocked by order or implicit deny). Test each service separately to isolate the fault.", "k": ["DHCP: APIPA, scope, relay", "DNS: names fail, IPs work", "NAT translation mistakes", "Firewall rule order and implicit deny"]}, "np.5.9": {"s": "Latency is the delay for data to travel; jitter is variation in that delay (bad for voice and video); packet loss means packets never arrive. Causes include congestion, bottlenecks on slow links, faulty hardware, interference and long distances. Measure with ping, pathping, speed tests and monitoring, compare with the baseline and fix with more bandwidth, QoS or replacing faulty parts.", "k": ["Latency, jitter, packet loss", "Congestion and bottlenecks", "Measure against a baseline", "QoS and capacity fixes"]}, "np.5.10": {"s": "Wireless problems: weak signal (distance, walls, low power), interference from microwaves or neighbours, overlapping channels (use 1, 6, 11 on 2.4 GHz), poor roaming between APs, wrong passphrase or security mismatch, client capacity overload and the wrong band. A Wi-Fi analyser and a site survey show signal (RSSI), noise and channel use.", "k": ["Signal strength and attenuation", "Interference and channel overlap", "Roaming and capacity", "Security mismatch and wrong passphrase"]}, "np.5.11": {"s": "Hardware tools: a cable tester checks wiring and continuity; a toner and probe traces a cable to its port; a crimper attaches RJ45 connectors; a punchdown tool terminates wires on patch panels; a loopback plug tests a port; a Wi-Fi analyser checks wireless; a TDR finds the distance to a fault on copper and an OTDR on fibre; a light meter measures optical power.", "k": ["Cable tester, toner and probe", "Crimper and punchdown tool", "Loopback plug and Wi-Fi analyser", "TDR/OTDR and light meter"]}, "np.5.12": {"s": "Software tools: a protocol analyser like Wireshark captures and decodes packets; a port scanner like Nmap finds open ports and services (only with permission); speed testers measure bandwidth; other tools include IP scanners, NetFlow analysers, terminal emulators, Wi-Fi analysers and bandwidth monitors.", "k": ["Wireshark protocol analyser", "Nmap port scanner", "Speed tests and bandwidth", "IP scanners and NetFlow analysers"]}, "np.5.13": {"s": "Key commands: ping (reachability), ipconfig / ip addr (IP settings), tracert / traceroute (path), pathping (path plus loss), nslookup and dig (DNS), netstat and ss (connections and ports), arp -a (IP-to-MAC table) and tcpdump (command-line packet capture). Most have Windows and Linux versions with slightly different names.", "k": ["ping, ipconfig / ip", "tracert / traceroute, pathping", "nslookup and dig", "netstat / ss, arp, tcpdump"]}, "np.5.14": {"s": "On Cisco devices, show commands reveal the state: show running-config (current settings), show interfaces (status and counters), show ip interface brief (quick up/down and IP list), show ip route (routing table), show vlan (VLANs and ports), show mac address-table, show arp, show cdp neighbors / show lldp neighbors (connected devices) and show logging.", "k": ["show running-config", "show interfaces / show ip interface brief", "show ip route, show vlan", "show mac address-table, show cdp/lldp neighbors"]}, "np.5.15": {"s": "A practical lab ties it together: a user cannot reach a server. You follow the method, check the physical link and interface counters, verify IP, mask, gateway and VLAN, test with ping and traceroute, check DNS, routing and firewall rules, find the cause, apply the fix, confirm it works for the user and document everything.", "k": ["Follow the seven steps", "Physical → IP → VLAN → routing → DNS → firewall", "Use commands and show output", "Verify and document"]}}; var Q = {"np.1.1": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which OSI layer uses IP addresses to move packets between networks?", "o": ["Layer 4, Transport", "Layer 1, Physical", "Layer 2, Data Link", "Layer 3, Network"], "a": 3, "e": "Routers work at Layer 3."}, {"q": "What is data called at Layer 2?", "o": ["Frame", "Bit", "Segment", "Packet"], "a": 0, "e": "Switches forward frames."}, {"q": "Which device works mainly at Layer 1?", "o": ["Hub or repeater", "Router", "Firewall", "Switch"], "a": 0, "e": "Layer 1 only moves bits."}]}, "np.1.2": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "A MAC address belongs to which OSI layer?", "o": ["Transport (Layer 4)", "Physical (Layer 1)", "Data Link (Layer 2)", "Network (Layer 3)"], "a": 2, "e": "MAC addresses identify NICs on the local link."}, {"q": "A broken cable is a problem at which layer?", "o": ["Network (Layer 3)", "Application (Layer 7)", "Session (Layer 5)", "Physical (Layer 1)"], "a": 3, "e": "Cables and signals are Layer 1."}, {"q": "Which device makes forwarding decisions by IP address?", "o": ["Repeater", "Hub", "Router", "Patch panel"], "a": 2, "e": "Routing is a Layer 3 job."}]}, "np.1.3": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which layer uses port numbers?", "o": ["Data Link (Layer 2)", "Network (Layer 3)", "Transport (Layer 4)", "Session (Layer 5)"], "a": 2, "e": "TCP and UDP ports live at Layer 4."}, {"q": "Encryption and data formatting belong to which layer?", "o": ["Presentation (Layer 6)", "Physical (Layer 1)", "Application (Layer 7)", "Transport (Layer 4)"], "a": 0, "e": "Layer 6 translates and encrypts."}, {"q": "HTTP is a protocol at which layer?", "o": ["Session (Layer 5)", "Application (Layer 7)", "Network (Layer 3)", "Data Link (Layer 2)"], "a": 1, "e": "Application protocols are Layer 7."}]}, "np.1.4": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "The TCP/IP Application layer covers which OSI layers?", "o": ["4 and 5", "1 and 2", "5, 6 and 7", "3 only"], "a": 2, "e": "It combines Session, Presentation and Application."}, {"q": "Which header is added at the Internet layer?", "o": ["The HTTP header", "The IP header", "The Ethernet header", "The TCP header"], "a": 1, "e": "IP works at the Internet layer."}, {"q": "What is it called when the receiver removes headers layer by layer?", "o": ["Tunnelling", "Fragmentation", "De-encapsulation", "Routing"], "a": 2, "e": "It is the reverse of encapsulation."}]}, "np.1.5": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which device separates broadcast domains?", "o": ["Router", "Repeater", "Unmanaged switch", "Hub"], "a": 0, "e": "Broadcasts do not cross a router."}, {"q": "A switch forwards frames based on…", "o": ["Domain name", "Port number", "Destination IP address", "Destination MAC address"], "a": 3, "e": "It uses its MAC address table."}, {"q": "What can a Layer 3 switch do that a normal switch cannot?", "o": ["Assign MAC addresses", "Encrypt disks", "Make Wi-Fi", "Route between VLANs/subnets"], "a": 3, "e": "It adds routing to switching."}]}, "np.1.6": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "What is the main difference between an IDS and an IPS?", "o": ["An IPS can block traffic; an IDS only alerts", "An IDS encrypts traffic", "An IPS only logs", "There is no difference"], "a": 0, "e": "The IPS sits inline."}, {"q": "A firewall that tracks the state of connections is called…", "o": ["Stateful", "Stateless", "Hub-based", "Passive"], "a": 0, "e": "It remembers sessions."}, {"q": "Which firewall can identify applications and inspect content?", "o": ["Packet filter", "Bridge", "Repeater", "Next-generation firewall (NGFW)"], "a": 3, "e": "NGFWs work up to Layer 7."}]}, "np.1.7": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which device spreads traffic across many web servers?", "o": ["Hub", "NAS", "Load balancer", "Proxy"], "a": 2, "e": "It improves performance and availability."}, {"q": "What type of storage does a SAN provide?", "o": ["Email storage", "Block-level storage", "File-level shares only", "Cloud-only storage"], "a": 1, "e": "Servers see SAN storage like local disks."}, {"q": "A server that requests web pages for clients and caches them is a…", "o": ["DHCP server", "Load balancer", "Proxy server", "Switch"], "a": 2, "e": "It also filters and hides clients."}]}, "np.1.8": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "What does a CDN do?", "o": ["Serves content from servers close to the user", "Assigns IP addresses", "Blocks malware", "Translates names"], "a": 0, "e": "Shorter distance means faster loading."}, {"q": "Which feature gives voice traffic priority over downloads?", "o": ["QoS", "TTL", "DNS", "NAT"], "a": 0, "e": "Quality of service shapes traffic."}, {"q": "What happens when a packet's TTL reaches zero?", "o": ["The packet is discarded", "It is sent faster", "It is copied", "It is encrypted"], "a": 0, "e": "TTL stops packets looping forever."}]}, "np.1.9": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Webmail used in a browser is an example of…", "o": ["PaaS", "SaaS", "IaaS", "On-premises"], "a": 1, "e": "You use finished software."}, {"q": "Renting virtual machines and managing their OS is…", "o": ["CDN", "IaaS", "SaaS", "PaaS"], "a": 1, "e": "Infrastructure as a service."}, {"q": "A company using its own private cloud and a public cloud together has a…", "o": ["SaaS", "Community cloud only", "Private LAN", "Hybrid cloud"], "a": 3, "e": "Hybrid combines models."}]}, "np.1.10": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "What does a NAT gateway allow?", "o": ["Faster DNS", "Private instances to reach the internet outbound only", "Inbound access to private servers", "Physical cabling"], "a": 1, "e": "Nothing outside can start connections in."}, {"q": "What is NFV?", "o": ["Running network functions as software", "A fibre standard", "A routing protocol", "A Wi-Fi band"], "a": 0, "e": "Routers and firewalls become VMs."}, {"q": "What is a VPC?", "o": ["An isolated private network inside a public cloud", "A type of cable", "A VPN client", "A storage disk"], "a": 0, "e": "You control its address ranges and subnets."}]}, "np.1.11": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which cloud filter is stateless and works on subnets?", "o": ["Security group", "Network ACL", "WAF", "Proxy"], "a": 1, "e": "Return traffic must be allowed explicitly."}, {"q": "Automatically adding and removing resources with demand is…", "o": ["Elasticity", "Redundancy", "Multitenancy", "Latency"], "a": 0, "e": "Elastic resources grow and shrink."}, {"q": "Which connection to the cloud avoids the public internet?", "o": ["Dial-up", "Guest Wi-Fi", "Site-to-site VPN over the internet", "Direct connection (private link)"], "a": 3, "e": "It gives steady, private bandwidth."}]}, "np.1.12": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "What is the second step of the TCP handshake?", "o": ["ACK", "SYN", "SYN-ACK", "FIN"], "a": 2, "e": "SYN, SYN-ACK, ACK."}, {"q": "Which protocol is connectionless?", "o": ["SSH", "TCP", "UDP", "HTTPS"], "a": 2, "e": "UDP just sends datagrams."}, {"q": "Which flag closes a TCP connection gracefully?", "o": ["PSH", "FIN", "SYN", "URG"], "a": 1, "e": "RST closes it abruptly."}]}, "np.1.13": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which port does SSH use?", "o": ["22", "25", "21", "23"], "a": 0, "e": "Telnet uses 23 and is not encrypted."}, {"q": "DHCP uses which ports?", "o": ["TCP 443", "UDP 67 and 68", "UDP 53", "TCP 80"], "a": 1, "e": "67 for the server, 68 for the client."}, {"q": "Which port is HTTPS?", "o": ["8080", "80", "110", "443"], "a": 3, "e": "HTTP is 80."}]}, "np.1.14": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which port does RDP use?", "o": ["3306", "445", "1433", "3389"], "a": 3, "e": "Remote Desktop Protocol, TCP 3389."}, {"q": "SNMP traps are sent to which port?", "o": ["514", "123", "162", "161"], "a": 2, "e": "Polling uses 161."}, {"q": "LDAPS uses which port?", "o": ["636", "389", "993", "443"], "a": 0, "e": "LDAP over TLS."}]}, "np.1.15": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which IPsec part encrypts the data?", "o": ["IKE", "GRE", "ESP", "AH"], "a": 2, "e": "AH only authenticates."}, {"q": "Sending to the nearest of several servers sharing one address is…", "o": ["Broadcast", "Anycast", "Multicast", "Unicast"], "a": 1, "e": "Common for DNS root servers."}, {"q": "Which protocol does ping use?", "o": ["TCP 80", "ICMP", "GRE", "UDP 53"], "a": 1, "e": "Echo request and echo reply."}]}, "np.1.16": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Why use plenum-rated cable?", "o": ["It needs no connectors", "It is faster", "It is safer in air-handling spaces during a fire", "It is cheaper"], "a": 2, "e": "Less toxic smoke."}, {"q": "What does STP add compared with UTP?", "o": ["Wireless", "Power", "Shielding against interference", "Fiber strands"], "a": 2, "e": "Useful near electrical noise."}, {"q": "Which cable is used for short, fast links between data-centre switches?", "o": ["RJ11 phone cable", "Twinaxial", "Cat 3", "Coax for TV"], "a": 1, "e": "Twinax direct-attach cables."}]}, "np.1.17": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which fiber is best for long distances?", "o": ["Coax", "Single-mode", "Twinax", "Multimode"], "a": 1, "e": "Narrow core, laser light."}, {"q": "Which connector carries many fibers in one plug?", "o": ["RJ11", "F-type", "LC", "MPO"], "a": 3, "e": "Used for high-density links."}, {"q": "Which connector is used on cable TV/coax?", "o": ["ST", "LC", "RJ45", "F-type"], "a": 3, "e": "It screws on."}]}, "np.1.18": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "What does the T in 1000BASE-T mean?", "o": ["Transceiver", "Thin coax", "Token ring", "Twisted-pair copper"], "a": 3, "e": "SR/LR mean short/long range fiber."}, {"q": "Which transceiver supports 40 or 100 Gbps?", "o": ["QSFP/QSFP28", "SFP", "GBIC 100 Mbps", "RJ45"], "a": 0, "e": "Quad small form-factor pluggable."}, {"q": "Which wireless medium usually has the highest latency?", "o": ["5G", "Geostationary satellite", "Wi-Fi", "Fiber"], "a": 1, "e": "The signal travels very far."}]}, "np.1.19": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which topology gives the most redundancy?", "o": ["Bus", "Full mesh", "Star", "Point-to-point"], "a": 1, "e": "Every node links to every other."}, {"q": "Branch offices all connected to headquarters form a…", "o": ["Bus", "Hub-and-spoke", "Full mesh", "Ring"], "a": 1, "e": "The hub is the central site."}, {"q": "How data actually flows, regardless of cabling, is the…", "o": ["Logical topology", "Physical topology", "Cable map", "Rack diagram"], "a": 0, "e": "Physical is where cables go."}]}, "np.1.20": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which design merges core and distribution layers?", "o": ["Spine and leaf", "Collapsed core", "Full mesh", "Hub-and-spoke"], "a": 1, "e": "Good for small and medium sites."}, {"q": "In spine and leaf, servers connect to…", "o": ["Access points", "Spine switches only", "The internet router", "Leaf switches"], "a": 3, "e": "Leaves connect to every spine."}, {"q": "Server-to-server traffic in a data centre is called…", "o": ["North-south", "Inbound", "Upstream", "East-west"], "a": 3, "e": "North-south goes in and out."}]}, "np.1.21": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "What is 11000000 in decimal?", "o": ["128", "160", "224", "192"], "a": 3, "e": "128 + 64 = 192."}, {"q": "How many bits are in an IPv4 address?", "o": ["64", "32", "128", "48"], "a": 1, "e": "Four octets of eight bits."}, {"q": "What is 10 in binary (8 bits)?", "o": ["00010010", "00001010", "00001100", "00000110"], "a": 1, "e": "8 + 2 = 10."}]}, "np.1.22": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "255.255.255.0 is which CIDR prefix?", "o": ["/32", "/24", "/8", "/16"], "a": 1, "e": "24 bits set to 1."}, {"q": "For 10.20.30.40/16, what is the network ID?", "o": ["10.20.30.40", "10.20.30.0", "10.20.0.0", "10.0.0.0"], "a": 2, "e": "The first two octets are network."}, {"q": "What do the 0 bits in a subnet mask mark?", "o": ["The host part", "The gateway", "The network part", "The MAC address"], "a": 0, "e": "1 bits mark the network."}]}, "np.1.23": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which range is private?", "o": ["169.254.0.0/16", "8.8.8.0/24", "172.16.0.0/12", "224.0.0.0/4"], "a": 2, "e": "RFC 1918."}, {"q": "A host shows 169.254.33.7. What happened?", "o": ["It uses IPv6", "It is on the internet", "It did not get a DHCP address", "It is a router"], "a": 2, "e": "APIPA is self-assigned."}, {"q": "Class D addresses are used for…", "o": ["Multicast", "Loopback", "Experiments", "Private LANs"], "a": 0, "e": "224.0.0.0–239.255.255.255."}]}, "np.1.24": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "How many usable hosts are in a /26?", "o": ["62", "30", "64", "126"], "a": 0, "e": "6 host bits: 64 − 2."}, {"q": "What is the block size for a /27 (255.255.255.224)?", "o": ["16", "64", "32", "8"], "a": 2, "e": "256 − 224 = 32."}, {"q": "192.168.1.70/26 belongs to which subnet?", "o": ["192.168.1.128", "192.168.1.64", "192.168.1.0", "192.168.1.70"], "a": 1, "e": "Subnets go up in 64s."}]}, "np.1.25": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "A LAN needs 50 hosts. Which mask fits best?", "o": ["/24", "/28", "/26", "/27"], "a": 2, "e": "62 usable; /27 gives only 30."}, {"q": "Why use VLSM?", "o": ["To remove routers", "To add encryption", "To waste fewer addresses", "To speed up DNS"], "a": 2, "e": "Each subnet is right-sized."}, {"q": "In VLSM, which subnets do you assign first?", "o": ["The largest", "The smallest", "Random order", "Only point-to-point links"], "a": 0, "e": "That keeps blocks aligned."}]}, "np.1.26": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "What does SDN separate?", "o": ["Copper from fiber", "Control plane from data plane", "IPv4 from IPv6", "Users from groups"], "a": 1, "e": "A controller makes the decisions."}, {"q": "What does SD-WAN mainly improve?", "o": ["Disk speed", "Password strength", "Wi-Fi channels", "How branch sites use multiple WAN links"], "a": 3, "e": "It picks paths per application."}, {"q": "Why use VXLAN instead of VLANs in big data centres?", "o": ["It is wireless", "It supports about 16 million segments", "It needs no switches", "It replaces IP"], "a": 1, "e": "VLANs are limited to 4094."}]}, "np.1.27": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "What is the main idea of zero trust?", "o": ["Only use VPNs", "Trust everything inside the LAN", "Disable passwords", "Never trust, always verify"], "a": 3, "e": "Location does not grant trust."}, {"q": "SASE combines…", "o": ["Networking and security delivered from the cloud", "DHCP and DNS", "Copper and fiber", "Two routers"], "a": 0, "e": "SSE is only the security part."}, {"q": "Why keep IaC files in source control?", "o": ["To make them public", "To track changes and roll back", "To speed up Wi-Fi", "To encrypt traffic"], "a": 1, "e": "Every change is versioned."}]}, "np.1.28": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Which IPv6 prefix is link-local?", "o": ["ff00::/8", "fc00::/7", "2000::/3", "fe80::/10"], "a": 3, "e": "Every interface has one."}, {"q": "How many times can :: appear in one address?", "o": ["Twice", "Unlimited", "Once", "Never"], "a": 2, "e": "Otherwise it is ambiguous."}, {"q": "What does IPv6 use instead of broadcast?", "o": ["Unicast only", "NAT", "Anycast only", "Multicast"], "a": 3, "e": "Broadcast does not exist in IPv6."}]}, "np.1.29": {"type": "mcq", "color": "#38bdf8", "title": "Network+ check", "items": [{"q": "Running IPv4 and IPv6 together on the same device is…", "o": ["Anycast", "NAT64", "Tunnelling", "Dual stack"], "a": 3, "e": "The most common method."}, {"q": "Which method lets IPv6-only clients reach IPv4-only servers?", "o": ["Dual stack", "NAT64", "APIPA", "VLSM"], "a": 1, "e": "It translates between versions."}, {"q": "Carrying IPv6 packets inside IPv4 packets is…", "o": ["Trunking", "Tunnelling", "Multicast", "Subnetting"], "a": 1, "e": "For example 6to4 or Teredo."}]}, "np.2.1": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "What does a router use to forward a packet?", "o": ["DNS name", "Destination IP and its routing table", "Source MAC", "Port number"], "a": 1, "e": "It finds the best matching route."}, {"q": "What happens if no route matches and there is no default route?", "o": ["It is queued forever", "It is broadcast", "It is flooded", "The packet is dropped"], "a": 3, "e": "An ICMP unreachable may be returned."}, {"q": "Which routes appear without any configuration?", "o": ["BGP routes", "Static routes", "Directly connected networks", "Default routes"], "a": 2, "e": "Interfaces with an IP add them."}]}, "np.2.2": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "What is 0.0.0.0/0?", "o": ["A loopback address", "A broadcast", "An APIPA address", "The default route"], "a": 3, "e": "It matches everything."}, {"q": "What is a drawback of static routes?", "o": ["They use lots of bandwidth", "They need BGP", "They do not adapt to link failures", "They are insecure"], "a": 2, "e": "An admin must update them."}, {"q": "Routes learned from OSPF are…", "o": ["Dynamic routes", "Host routes only", "Static routes", "Connected routes"], "a": 0, "e": "Learned from neighbours."}]}, "np.2.3": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Which protocol routes the internet between organisations?", "o": ["EIGRP", "RIP", "OSPF", "BGP"], "a": 3, "e": "It connects autonomous systems."}, {"q": "OSPF is which type of protocol?", "o": ["Link-state", "Static", "Path-vector", "Distance-vector"], "a": 0, "e": "Every router builds a full map."}, {"q": "In OSPF, the backbone is…", "o": ["Area 1", "Area 0", "AS 100", "VLAN 1"], "a": 1, "e": "All areas connect to area 0."}]}, "np.2.4": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Routes 10.0.0.0/8 and 10.1.0.0/16 both match 10.1.2.3. Which wins?", "o": ["10.1.0.0/16", "10.0.0.0/8", "Neither", "Both, load balanced"], "a": 0, "e": "The longest prefix wins first."}, {"q": "Which has the lower (better) administrative distance?", "o": ["Static route (1)", "RIP (120)", "OSPF (110)", "EIGRP (90)"], "a": 0, "e": "Lower is more trusted."}, {"q": "Two OSPF routes to the same prefix: which is used?", "o": ["A random one", "The newest", "The one with higher AD", "The one with the lowest cost"], "a": 3, "e": "Metric breaks the tie."}]}, "np.2.5": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "What lets a whole office share one public IP address?", "o": ["DNS", "VLAN", "FHRP", "PAT (NAT overload)"], "a": 3, "e": "It uses port numbers to keep sessions apart."}, {"q": "What does a first hop redundancy protocol provide?", "o": ["Faster Wi-Fi", "A virtual gateway IP that survives a router failure", "Address assignment", "Encryption"], "a": 1, "e": "HSRP and VRRP are examples."}, {"q": "Router on a stick uses…", "o": ["Sub-interfaces on one physical port", "NAT", "One router per VLAN", "Hubs"], "a": 0, "e": "Each sub-interface carries one VLAN."}]}, "np.2.6": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "What does a switch learn from each incoming frame?", "o": ["The user", "The destination IP", "The DNS name", "The source MAC address and port"], "a": 3, "e": "It builds its MAC table."}, {"q": "What does a switch do with an unknown unicast frame?", "o": ["Encrypts it", "Floods it out all other ports", "Sends it to the router", "Drops it"], "a": 1, "e": "The reply teaches it the port."}, {"q": "Which attack fills the MAC table with fake addresses?", "o": ["DNS poisoning", "Phishing", "Smurf", "MAC flooding"], "a": 3, "e": "The switch may then flood like a hub."}]}, "np.2.7": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Which port type carries many VLANs between switches?", "o": ["Access port", "Console port", "Mirror port", "Trunk port"], "a": 3, "e": "Frames are tagged with 802.1Q."}, {"q": "What is special about the native VLAN on an 802.1Q trunk?", "o": ["Its frames are untagged", "It is encrypted", "It is always VLAN 4094", "It cannot carry data"], "a": 0, "e": "Mismatches cause problems."}, {"q": "Why use VLANs?", "o": ["To replace IP", "To power phones", "To increase cable length", "To separate traffic and reduce broadcasts"], "a": 3, "e": "Each VLAN is its own broadcast domain."}]}, "np.2.8": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "What is an SVI?", "o": ["A virtual interface for a VLAN on a Layer 3 switch", "A server role", "A type of cable", "A wireless SSID"], "a": 0, "e": "Its IP is the VLAN's gateway."}, {"q": "What is a drawback of router on a stick?", "o": ["It cannot route", "It needs no trunk", "One link can become a bottleneck", "It is wireless only"], "a": 2, "e": "All inter-VLAN traffic shares one port."}, {"q": "Why do two VLANs need routing to communicate?", "o": ["DNS requires it", "Switches block all traffic", "They are different broadcast domains/subnets", "They use different cables"], "a": 2, "e": "Layer 3 joins them."}]}, "np.2.9": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "What problem does STP solve?", "o": ["Slow Wi-Fi", "IP conflicts", "DNS errors", "Layer 2 switching loops"], "a": 3, "e": "It blocks redundant paths."}, {"q": "Which switch becomes the root bridge?", "o": ["The newest", "The fastest", "The one with the lowest bridge ID", "The one with most ports"], "a": 2, "e": "Priority then MAC address."}, {"q": "Which standard converges faster?", "o": ["802.1Q", "802.1D", "802.3af", "Rapid STP (802.1w)"], "a": 3, "e": "RSTP reacts in seconds."}]}, "np.2.10": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Which protocol negotiates link aggregation?", "o": ["LACP", "OSPF", "STP", "SNMP"], "a": 0, "e": "IEEE 802.3ad/802.1AX."}, {"q": "A full/half duplex mismatch causes…", "o": ["Faster speed", "IP conflicts", "Errors, collisions and slow performance", "DNS failures"], "a": 2, "e": "Both sides must match."}, {"q": "What is the standard Ethernet MTU?", "o": ["512 bytes", "1500 bytes", "64 bytes", "9000 bytes"], "a": 1, "e": "Jumbo frames are about 9000."}]}, "np.2.11": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Wi-Fi 6 is which standard?", "o": ["802.11ax", "802.11g", "802.11ac", "802.11n"], "a": 0, "e": "6E adds the 6 GHz band."}, {"q": "Which band has the longest range?", "o": ["5 GHz", "60 GHz", "6 GHz", "2.4 GHz"], "a": 3, "e": "Lower frequency travels further."}, {"q": "802.11ac works only in which band?", "o": ["6 GHz", "5 GHz", "900 MHz", "2.4 GHz"], "a": 1, "e": "Wi-Fi 5."}]}, "np.2.12": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Which 2.4 GHz channels do not overlap?", "o": ["All of them", "1, 6 and 11", "2, 7 and 12", "1, 2 and 3"], "a": 1, "e": "In most regions."}, {"q": "What is a BSSID?", "o": ["The MAC address of an access point radio", "The Wi-Fi password", "The network name", "The channel number"], "a": 0, "e": "The SSID is the name."}, {"q": "Devices connecting directly without an AP form…", "o": ["An ad hoc network", "A trunk", "A mesh backbone", "An infrastructure network"], "a": 0, "e": "Also called IBSS."}]}, "np.2.13": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Which Wi-Fi security mode gives each user their own login?", "o": ["WEP", "Personal (PSK)", "Enterprise (802.1X with RADIUS)", "Open"], "a": 2, "e": "No shared passphrase."}, {"q": "What does WPA3 Personal use instead of the old PSK handshake?", "o": ["SAE", "MAC filtering", "TKIP", "WEP keys"], "a": 0, "e": "Simultaneous authentication of equals."}, {"q": "A hotel web page asking guests to accept terms before browsing is a…", "o": ["Captive portal", "RADIUS server", "Firewall rule", "VPN"], "a": 0, "e": "Common on guest Wi-Fi."}]}, "np.2.14": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Which antenna is best for a long link between two buildings?", "o": ["Dipole", "Internal laptop antenna", "Directional (e.g. Yagi or parabolic)", "Omnidirectional"], "a": 2, "e": "It focuses energy one way."}, {"q": "Lightweight APs are managed by…", "o": ["A DHCP server", "A wireless LAN controller", "A firewall", "Each AP itself"], "a": 1, "e": "Central configuration."}, {"q": "A colour map of signal strength across a floor is a…", "o": ["Heat map", "Rack diagram", "Routing table", "Cable map"], "a": 0, "e": "Produced by a site survey."}]}, "np.2.15": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "What is 1U?", "o": ["1 user licence", "1 metre", "1 uplink", "1.75 inches of rack height"], "a": 3, "e": "Equipment height is counted in U."}, {"q": "Where does building cabling terminate in a wiring closet?", "o": ["UPS", "Access point", "Router console", "Patch panel"], "a": 3, "e": "Short patch cords connect to switches."}, {"q": "The main wiring room of a building is the…", "o": ["IDF", "VPC", "MDF", "DMZ"], "a": 2, "e": "IDFs serve floors or areas."}]}, "np.2.16": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Which standard is PoE+ (about 30 W)?", "o": ["802.3af", "802.11ax", "802.3bt", "802.3at"], "a": 3, "e": "af is 15.4 W, bt up to 100 W."}, {"q": "What does a UPS do?", "o": ["Assigns IPs", "Keeps equipment running during short power outages", "Blocks attacks", "Cools the rack"], "a": 1, "e": "A generator covers long outages."}, {"q": "What distributes power to devices inside a rack?", "o": ["SFP", "PDU", "IDF", "NAS"], "a": 1, "e": "Power distribution unit."}]}, "np.2.17": {"type": "mcq", "color": "#4ade80", "title": "Network+ check", "items": [{"q": "Why arrange racks in hot and cold aisles?", "o": ["To shorten cables", "To add security", "To reduce noise", "To keep hot and cool air separate for efficient cooling"], "a": 3, "e": "Fronts face the cold aisle."}, {"q": "Very low humidity in a server room can cause…", "o": ["Static electricity", "Rust only", "Condensation", "Faster CPUs"], "a": 0, "e": "High humidity causes condensation."}, {"q": "Which fire suppression is safest for electronics?", "o": ["Wet-pipe sprinklers", "Sand", "Clean-agent gas system", "Foam"], "a": 2, "e": "Pre-action sprinklers are a backup choice."}]}, "np.3.1": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "A diagram showing subnets and VLANs is a…", "o": ["Logical diagram", "Rack diagram", "Floor plan", "Physical diagram"], "a": 0, "e": "Physical shows real locations."}, {"q": "Which document shows what is in each rack unit?", "o": ["Change request", "Rack diagram", "Logical diagram", "SLA"], "a": 1, "e": "It lists device positions."}, {"q": "Why keep documentation up to date?", "o": ["To slow down attackers", "Because switches require it", "So troubleshooting and changes are faster and safer", "It is not needed"], "a": 2, "e": "Old diagrams mislead."}]}, "np.3.2": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "What does IPAM track?", "o": ["IP subnets, assignments and DHCP scopes", "Cable colours", "Employee salaries", "Firewall logs only"], "a": 0, "e": "It prevents duplicate addresses."}, {"q": "An SLA promising 99.9% uptime is a…", "o": ["Baseline", "Service level agreement", "Change request", "Asset tag"], "a": 1, "e": "It sets measurable targets."}, {"q": "Which detail belongs in an asset inventory?", "o": ["Packet captures", "Serial number and warranty date", "Wi-Fi heat map", "User passwords"], "a": 1, "e": "Plus location and owner."}]}, "np.3.3": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "What does end of support (EOS) mean?", "o": ["It is faster", "It has a warranty", "The vendor no longer provides updates or fixes", "The device is new"], "a": 2, "e": "Plan replacement before then."}, {"q": "Every planned change should include…", "o": ["A new VLAN", "A site survey", "A new password", "A rollback plan"], "a": 3, "e": "So you can undo a failed change."}, {"q": "A saved known-good configuration is a…", "o": ["Heat map", "Baseline (golden) configuration", "Packet capture", "SLA"], "a": 1, "e": "Used to spot drift."}]}, "np.3.4": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Which SNMP version adds encryption and authentication?", "o": ["SNMPv0", "SNMPv3", "SNMPv1", "SNMPv2c"], "a": 1, "e": "v1/v2c use community strings."}, {"q": "An alert sent by a device without being polled is a…", "o": ["MIB", "OID", "Trap", "Get"], "a": 2, "e": "Sent to UDP 162."}, {"q": "What uniquely identifies a value in the MIB?", "o": ["SSID", "MAC", "OID", "PID"], "a": 2, "e": "Object identifier."}]}, "np.3.5": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Which gives a summary of conversations without packet contents?", "o": ["NetFlow", "Syslog", "Full packet capture", "SNMP traps"], "a": 0, "e": "Flows are metadata."}, {"q": "Copying a switch port's traffic to another port is…", "o": ["NAT", "Bonding", "Trunking", "Port mirroring (SPAN)"], "a": 3, "e": "For analysers and IDS."}, {"q": "Which hardware device copies all traffic on a link?", "o": ["Patch panel", "Repeater", "Network tap", "Load balancer"], "a": 2, "e": "It does not drop packets under load."}]}, "np.3.6": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Which syslog severity is the most critical?", "o": ["0 - Emergency", "7 - Debug", "6 - Informational", "4 - Warning"], "a": 0, "e": "Lower number = more severe."}, {"q": "Why create a baseline?", "o": ["To encrypt logs", "To back up configs", "To know normal behaviour and spot anomalies", "To assign IPs"], "a": 2, "e": "Deviations stand out."}, {"q": "Which system correlates logs from many sources and raises alerts?", "o": ["NTP", "NAT", "DHCP", "SIEM"], "a": 3, "e": "Security information and event management."}]}, "np.3.7": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Backups every 4 hours mean the RPO is about…", "o": ["4 minutes", "4 hours", "Zero", "1 day"], "a": 1, "e": "Up to 4 hours of data could be lost."}, {"q": "Which metric measures average time to fix a failure?", "o": ["MTTR", "RPO", "SLA", "MTBF"], "a": 0, "e": "Mean time to repair."}, {"q": "Five nines availability allows roughly how much downtime per year?", "o": ["About 5 minutes", "None", "About 5 hours", "About 5 days"], "a": 0, "e": "99.999%."}]}, "np.3.8": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Which DR site can take over almost immediately?", "o": ["Warm site", "Hot site", "Cold site", "Backup tape"], "a": 1, "e": "It mirrors production."}, {"q": "In active-passive high availability…", "o": ["No failover exists", "One node waits as standby", "Only cloud is used", "Both nodes serve traffic"], "a": 1, "e": "Active-active shares the load."}, {"q": "Talking through a disaster scenario around a table is a…", "o": ["Tabletop exercise", "Site survey", "Failover test", "Penetration test"], "a": 0, "e": "No systems are touched."}]}, "np.3.9": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "What is the first DORA message?", "o": ["Offer", "Request", "Discover", "Acknowledge"], "a": 2, "e": "The client broadcasts it."}, {"q": "How do you make a printer always get the same IP from DHCP?", "o": ["Add an exclusion", "Create a reservation for its MAC", "Shorten the lease", "Disable DHCP"], "a": 1, "e": "Reservations tie IP to MAC."}, {"q": "Which DHCP setting gives clients their default gateway?", "o": ["An option (router option 3)", "A lease", "An exclusion", "A scope name"], "a": 0, "e": "DNS servers are option 6."}]}, "np.3.10": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Why is a DHCP relay needed?", "o": ["DNS requires it", "Clients have no MAC", "DHCP is encrypted", "Routers do not forward the client's broadcast"], "a": 3, "e": "The relay forwards it as unicast."}, {"q": "On Cisco routers, DHCP relay is configured with…", "o": ["switchport trunk", "ip helper-address", "ip nat inside", "spanning-tree"], "a": 1, "e": "Set on the client-facing interface."}, {"q": "How does a host using SLAAC learn its prefix?", "o": ["From DNS", "From ARP", "From router advertisements", "From a DHCPv4 offer"], "a": 2, "e": "It builds its own interface ID."}]}, "np.3.11": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Which record maps a name to an IPv6 address?", "o": ["PTR", "AAAA", "MX", "A"], "a": 1, "e": "A is for IPv4."}, {"q": "Which record says where to deliver email for a domain?", "o": ["MX", "NS", "CNAME", "TXT"], "a": 0, "e": "Mail exchanger."}, {"q": "Which record is used for reverse lookups?", "o": ["AAAA", "PTR", "SOA", "A"], "a": 1, "e": "IP to name."}]}, "np.3.12": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Which server holds the official records for a zone?", "o": ["Authoritative server", "Recursive resolver", "Proxy", "DHCP server"], "a": 0, "e": "Recursive servers look things up."}, {"q": "How does a secondary DNS server get its records?", "o": ["Manual typing only", "From DHCP", "Zone transfer from the primary", "From ARP"], "a": 2, "e": "AXFR or IXFR."}, {"q": "Which local file can override DNS on a computer?", "o": ["hosts", "boot.ini", "passwd", "resolv.log"], "a": 0, "e": "Checked before DNS queries."}]}, "np.3.13": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "What does DNSSEC provide?", "o": ["IP assignment", "Encryption of queries", "Proof that DNS answers are authentic", "Faster lookups"], "a": 2, "e": "It uses digital signatures."}, {"q": "DNS over TLS uses which port?", "o": ["53", "123", "853", "443"], "a": 2, "e": "DoH uses 443."}, {"q": "Which protocol gives the most precise time synchronisation?", "o": ["Syslog", "NTP", "PTP", "SNMP"], "a": 2, "e": "Precision Time Protocol."}]}, "np.3.14": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Which VPN connects two office networks permanently?", "o": ["Site-to-site", "Split tunnel", "Clientless", "Captive portal"], "a": 0, "e": "Gateways at each site."}, {"q": "In split tunnel mode…", "o": ["All traffic goes through the VPN", "The VPN is off", "Only company traffic goes through the VPN", "No encryption is used"], "a": 2, "e": "Full tunnel sends everything."}, {"q": "A VPN used only through a web browser is…", "o": ["Dial-up", "Clientless", "GRE", "Site-to-site"], "a": 1, "e": "It uses HTTPS."}]}, "np.3.15": {"type": "mcq", "color": "#fbbf24", "title": "Network+ check", "items": [{"q": "Why use SSH instead of Telnet?", "o": ["Telnet is newer", "SSH encrypts the session", "Telnet is faster", "SSH needs no password"], "a": 1, "e": "Telnet sends everything in plain text."}, {"q": "Managing devices over a separate network when production is down is…", "o": ["Out-of-band management", "Split tunnel", "Port mirroring", "In-band management"], "a": 0, "e": "For example via console servers."}, {"q": "A hardened host admins connect through to reach devices is a…", "o": ["Honeypot", "Load balancer", "Jump box", "Proxy cache"], "a": 2, "e": "It controls and logs access."}]}, "np.4.1": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "A DDoS attack mainly harms which part of the CIA triad?", "o": ["Confidentiality", "Integrity", "Accounting", "Availability"], "a": 3, "e": "The service goes down."}, {"q": "An unpatched server is an example of a…", "o": ["Control", "Threat", "Vulnerability", "Exploit"], "a": 2, "e": "A weakness that can be used."}, {"q": "Hashing files to detect changes protects…", "o": ["Non-existence", "Integrity", "Confidentiality", "Availability"], "a": 1, "e": "Any change alters the hash."}]}, "np.4.2": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "Which encryption uses one shared key?", "o": ["PKI", "Asymmetric", "Symmetric", "Hashing"], "a": 2, "e": "AES is symmetric."}, {"q": "What does a certificate authority do?", "o": ["Routes packets", "Stores passwords", "Issues and signs digital certificates", "Assigns IP addresses"], "a": 2, "e": "It vouches for public keys."}, {"q": "Which technique cannot be reversed to get the original data?", "o": ["Base64", "Hashing", "AES encryption", "RSA encryption"], "a": 1, "e": "It is one-way."}]}, "np.4.3": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "Which protocol encrypts the whole payload and is common for device administration?", "o": ["SNMPv1", "TACACS+", "LDAP", "RADIUS"], "a": 1, "e": "RADIUS encrypts only the password."}, {"q": "A password plus a phone code is an example of…", "o": ["Multi-factor authentication", "Single sign-on", "Accounting", "RBAC"], "a": 0, "e": "Two different factors."}, {"q": "Giving users only the rights their job needs is…", "o": ["Least privilege", "Zero knowledge", "Full access", "Implicit allow"], "a": 0, "e": "It limits damage."}]}, "np.4.4": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "A fake server set up to attract attackers is a…", "o": ["Honeypot", "Proxy", "Jump box", "Bastion"], "a": 0, "e": "A honeynet is a whole fake network."}, {"q": "Why put IoT devices on their own network segment?", "o": ["Because Wi-Fi requires it", "So a compromised device cannot reach critical systems", "To make them faster", "To save IP addresses"], "a": 1, "e": "Segmentation limits spread."}, {"q": "A small room with two doors that only opens one at a time is a…", "o": ["DMZ", "Hot aisle", "Access control vestibule (mantrap)", "Patch panel"], "a": 2, "e": "It stops tailgating."}]}, "np.4.5": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "Which standard applies to companies handling credit card data?", "o": ["PCI DSS", "HIPAA", "GDPR", "ISO 9001"], "a": 0, "e": "Payment Card Industry Data Security Standard."}, {"q": "GDPR protects…", "o": ["US government data", "Credit card numbers only", "Personal data of people in the EU", "Network cables"], "a": 2, "e": "It gives people rights over their data."}, {"q": "A rule that data must stay inside a country is…", "o": ["Data locality", "Load balancing", "Multitenancy", "Least privilege"], "a": 0, "e": "It affects where cloud data is stored."}]}, "np.4.6": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "What makes a DoS attack 'distributed'?", "o": ["It uses encryption", "It is wireless", "Many machines attack at once", "It targets DNS"], "a": 2, "e": "Often a botnet."}, {"q": "Double tagging is a form of…", "o": ["DNS poisoning", "Phishing", "VLAN hopping", "Evil twin"], "a": 2, "e": "It sends frames with two 802.1Q tags."}, {"q": "Which feature stops ARP spoofing?", "o": ["SNMPv1", "Dynamic ARP inspection", "Jumbo frames", "NAT"], "a": 1, "e": "It checks ARP against DHCP snooping data."}]}, "np.4.7": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "A fake Wi-Fi network with the same name as the real one is…", "o": ["An evil twin", "A mesh AP", "A honeypot", "A captive portal"], "a": 0, "e": "Users connect by mistake."}, {"q": "Which feature blocks rogue DHCP servers on a switch?", "o": ["QoS", "DHCP snooping", "STP", "LACP"], "a": 1, "e": "Only trusted ports may send offers."}, {"q": "An attacker secretly relaying traffic between two victims is doing…", "o": ["Tailgating", "A port scan", "Dumpster diving", "An on-path attack"], "a": 3, "e": "Also called man-in-the-middle."}]}, "np.4.8": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "Following an employee through a secure door without badging in is…", "o": ["Tailgating", "Phishing", "Smishing", "Shoulder surfing"], "a": 0, "e": "Mantraps and guards stop it."}, {"q": "Which malware spreads by itself across the network?", "o": ["Trojan", "Adware", "Spyware", "Worm"], "a": 3, "e": "No user action needed."}, {"q": "Malware that encrypts files and demands payment is…", "o": ["Keylogger", "Adware", "Rootkit", "Ransomware"], "a": 3, "e": "Backups are key."}]}, "np.4.9": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "Which is the secure replacement for Telnet?", "o": ["HTTP", "SSH", "TFTP", "FTP"], "a": 1, "e": "SSH encrypts the session."}, {"q": "What should you do with unused switch ports?", "o": ["Disable them (and put them in an unused VLAN)", "Trunk them", "Give them PoE", "Leave them open"], "a": 0, "e": "Attackers cannot plug in."}, {"q": "Which SNMP version should hardened devices use?", "o": ["SNMPv3", "Any version", "SNMPv2c", "SNMPv1"], "a": 0, "e": "It has authentication and encryption."}]}, "np.4.10": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "In 802.1X, the switch or AP is the…", "o": ["Authenticator", "Supplicant", "Certificate authority", "Authentication server"], "a": 0, "e": "RADIUS is the server."}, {"q": "What does port security do?", "o": ["Blocks DNS", "Assigns VLANs by name", "Limits which or how many MACs can use a port", "Encrypts traffic"], "a": 2, "e": "It can shut the port on violation."}, {"q": "Checking a laptop's updates before allowing access is…", "o": ["STP", "QoS", "NAC posture assessment", "NAT"], "a": 2, "e": "Non-compliant devices are quarantined."}]}, "np.4.11": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "What happens to traffic that matches no ACL rule?", "o": ["It is sent to DNS", "It is logged only", "It is allowed", "It is denied (implicit deny)"], "a": 3, "e": "Every ACL ends with deny all."}, {"q": "ACL rules are processed…", "o": ["All at once", "Randomly", "Top to bottom, first match wins", "Bottom to top"], "a": 2, "e": "Put specific rules first."}, {"q": "Blocking gambling websites by category is…", "o": ["DHCP snooping", "Port security", "Content/URL filtering", "NAT"], "a": 2, "e": "Often on a proxy or NGFW."}]}, "np.4.12": {"type": "mcq", "color": "#f87171", "title": "Network+ check", "items": [{"q": "Where should a public web server be placed?", "o": ["On the guest Wi-Fi", "On a user laptop", "In the screened subnet (DMZ)", "On the internal LAN"], "a": 2, "e": "The internet can reach it, not the LAN."}, {"q": "The internet is considered…", "o": ["A VLAN", "An untrusted zone", "A DMZ", "A trusted zone"], "a": 1, "e": "Assume it is hostile."}, {"q": "What is the best default rule between zones?", "o": ["Deny all, then allow what is needed", "Allow all", "Allow ICMP only", "Allow from the internet only"], "a": 0, "e": "Least privilege for traffic."}]}, "np.5.1": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "What is step 3 of the method?", "o": ["Implement the solution", "Verify functionality", "Document findings", "Test the theory to determine the cause"], "a": 3, "e": "If it fails, form a new theory."}, {"q": "When should you document?", "o": ["Never", "At the end, covering findings, actions and outcomes", "Before identifying the problem", "Only if asked"], "a": 1, "e": "Step 7."}, {"q": "Checking the OSI layers from Layer 1 upward is the…", "o": ["Bottom-up approach", "Top-down approach", "Escalation", "Rollback"], "a": 0, "e": "Divide and conquer starts in the middle."}]}, "np.5.2": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Many users on one floor lose network access. What do you suspect first?", "o": ["The internet provider worldwide", "Their shared switch or uplink", "DNS on one laptop", "Each user's keyboard"], "a": 1, "e": "Scope points to shared equipment."}, {"q": "Your theory is proven wrong. What next?", "o": ["Restart everything", "Replace all cables", "Close the ticket", "Establish a new theory or escalate"], "a": 3, "e": "The method loops."}, {"q": "Before applying a fix on a production switch you should…", "o": ["Disable logging", "Reboot the core", "Tell no one", "Plan it and consider its impact"], "a": 3, "e": "Use change management."}]}, "np.5.3": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "A cable with T568A on one end and T568B on the other is a…", "o": ["Coax cable", "Crossover cable", "Straight-through cable", "Rollover cable"], "a": 1, "e": "Same standard both ends = straight-through."}, {"q": "Signal loss over a long cable run is…", "o": ["Duplex", "Attenuation", "Jitter", "Crosstalk"], "a": 1, "e": "Keep copper under 100 m."}, {"q": "Signal bleeding from one wire pair to another is…", "o": ["An open", "Latency", "Attenuation", "Crosstalk"], "a": 3, "e": "NEXT and FEXT."}]}, "np.5.4": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Rising CRC errors usually point to…", "o": ["Expired lease", "Wrong VLAN", "A bad cable or interference", "DNS problems"], "a": 2, "e": "Frames arrive corrupted."}, {"q": "Frames smaller than 64 bytes are…", "o": ["Runts", "Trunks", "Jumbo frames", "Giants"], "a": 0, "e": "Often from collisions."}, {"q": "An interface shut down by an admin shows as…", "o": ["Err-disabled", "Administratively down", "Collisions", "Up/up"], "a": 1, "e": "Use no shutdown to enable it."}]}, "np.5.5": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "A new camera will not power on but others on the switch work. Likely cause?", "o": ["The PoE budget is used up", "DNS failure", "Wrong SSID", "Expired certificate"], "a": 0, "e": "Check the switch power budget."}, {"q": "A multimode transceiver on single-mode fibre causes…", "o": ["Encryption", "Link problems or no link", "Faster speed", "PoE"], "a": 1, "e": "Types must match."}, {"q": "Which tool measures optical power on fibre?", "o": ["Light meter", "Toner probe", "Loopback plug", "Crimper"], "a": 0, "e": "It reads signal levels."}]}, "np.5.6": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "A PC gets an address from the wrong subnet. What do you check?", "o": ["Its monitor", "The DNS server", "The VLAN on its switch port", "The Wi-Fi password"], "a": 2, "e": "The port is in the wrong VLAN."}, {"q": "VLAN 30 works on one switch but not across the trunk. Likely cause?", "o": ["Expired lease", "Bad keyboard", "VLAN 30 not allowed on the trunk", "Wrong DNS"], "a": 2, "e": "Check the allowed list."}, {"q": "A sudden broadcast storm suggests…", "o": ["A weak password", "A switching loop", "A DNS TTL issue", "Low disk space"], "a": 1, "e": "Check spanning tree."}]}, "np.5.7": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "A PC can reach local devices but not other networks. Likely cause?", "o": ["Bad monitor", "Wrong VLAN name", "Full disk", "Wrong default gateway"], "a": 3, "e": "Remote traffic goes to the gateway."}, {"q": "New laptops get 169.254.x.x addresses while old ones work. Likely cause?", "o": ["Bad DNS record", "A routing loop", "The DHCP pool is exhausted", "Low PoE"], "a": 2, "e": "No addresses left to lease."}, {"q": "Two hosts keep dropping off with an address conflict warning. Cause?", "o": ["Wrong MTU", "Expired certificate", "STP loop", "Duplicate IP address"], "a": 3, "e": "Find and fix the static IP."}]}, "np.5.8": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Pinging 8.8.8.8 works but names do not resolve. Which service?", "o": ["DNS", "STP", "DHCP", "NAT"], "a": 0, "e": "Check DNS settings and servers."}, {"q": "Clients on a new subnet get no DHCP address. What is often missing?", "o": ["A VLAN tag on the PC", "A DNS record", "A DHCP relay (ip helper-address)", "An SSID"], "a": 2, "e": "Broadcasts do not cross routers."}, {"q": "A new allow rule has no effect. Why?", "o": ["A deny rule above it matches first", "The implicit allow", "Rules are random", "DNS caching"], "a": 0, "e": "Order matters."}]}, "np.5.9": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Choppy voice calls are usually caused by…", "o": ["High MTU", "Wrong SSID", "Jitter", "Large DNS TTL"], "a": 2, "e": "Variation in delay breaks audio."}, {"q": "A single slow link limiting a whole path is a…", "o": ["Baseline", "Bottleneck", "Loopback", "Trunk"], "a": 1, "e": "Upgrade or reroute."}, {"q": "Which tool shows packet loss at each hop over time?", "o": ["pathping", "arp", "ipconfig", "nslookup"], "a": 0, "e": "It combines ping and tracert."}]}, "np.5.10": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Two nearby APs both on channel 3 and 4 cause…", "o": ["PoE failure", "Better speed", "DNS errors", "Channel overlap interference"], "a": 3, "e": "Use non-overlapping channels."}, {"q": "Users lose Wi-Fi when the microwave is on. Why?", "o": ["Wrong VLAN", "Interference in the 2.4 GHz band", "STP loop", "Expired DHCP lease"], "a": 1, "e": "Move to 5 GHz."}, {"q": "Which tool shows signal strength and channel use?", "o": ["Wi-Fi analyser", "Loopback plug", "Crimper", "Punchdown tool"], "a": 0, "e": "Used in site surveys."}]}, "np.5.11": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Which tool finds where a cable ends in a wiring closet?", "o": ["Loopback plug", "Light meter", "Crimper", "Toner and probe"], "a": 3, "e": "It follows a tone."}, {"q": "Which tool shows the distance to a break in a copper cable?", "o": ["Punchdown tool", "Wi-Fi analyser", "Multimeter app", "TDR"], "a": 3, "e": "OTDR does this for fibre."}, {"q": "Which tool terminates wires on a patch panel?", "o": ["Loopback plug", "Crimper", "Toner", "Punchdown tool"], "a": 3, "e": "Crimpers attach RJ45 plugs."}]}, "np.5.12": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Which tool decodes captured packets?", "o": ["Toner", "Speedtest", "Nmap", "Wireshark"], "a": 3, "e": "A protocol analyser."}, {"q": "Which tool discovers open ports on hosts?", "o": ["Wireshark", "Nmap", "ping", "nslookup"], "a": 1, "e": "Scan only with permission."}, {"q": "Checking how much bandwidth a connection really gives is a…", "o": ["Zone transfer", "Speed test", "Trap", "Port scan"], "a": 1, "e": "Compare with what is paid for."}]}, "np.5.13": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Which Linux command replaces ifconfig for IP settings?", "o": ["route print", "ipconfig", "dig", "ip addr"], "a": 3, "e": "From the iproute2 tools."}, {"q": "Which command captures packets on Linux in a terminal?", "o": ["ss", "arp", "host", "tcpdump"], "a": 3, "e": "Wireshark is the GUI option."}, {"q": "Which command shows the IP-to-MAC cache?", "o": ["netstat -r", "nslookup", "tracert", "arp -a"], "a": 3, "e": "ARP table."}]}, "np.5.14": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "Which command quickly lists interfaces, IPs and up/down status?", "o": ["show arp", "show vlan", "show logging", "show ip interface brief"], "a": 3, "e": "The short summary view."}, {"q": "Which command shows the routing table?", "o": ["show ip route", "show mac address-table", "show vlan", "show running-config"], "a": 0, "e": "Routes and their sources."}, {"q": "Which command shows directly connected Cisco devices?", "o": ["show cdp neighbors", "show interfaces", "show clock", "show ip route"], "a": 0, "e": "LLDP is the vendor-neutral version."}]}, "np.5.15": {"type": "mcq", "color": "#a78bfa", "title": "Network+ check", "items": [{"q": "What do you check first when a user cannot connect?", "o": ["DNS root servers", "Physical link and interface status", "The user's browser history", "Firewall policy for the whole company"], "a": 1, "e": "Start at Layer 1."}, {"q": "ping by IP works, ping by name fails. Next step?", "o": ["Change the VLAN", "Check DNS settings with nslookup", "Replace the cable", "Reboot the core router"], "a": 1, "e": "Names, not connectivity."}, {"q": "The last step of every lab and real ticket is…", "o": ["Clear all logs", "Escalate", "Document the findings and fix", "Turn off monitoring"], "a": 2, "e": "So others can learn from it."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

/* Network+ exam assessment: practice quiz and full mock exam (original exam-style questions) */
(function () { var S = {"np.6.1": {"s": "A 20-question practice quiz in the style of the CompTIA Network+ N10-009 exam, covering all five domains in proportion to their exam weight. Aim for 16/20 (80%) before you try the full mock exam. Every answer has a short explanation.", "k": ["20 questions from all 5 domains", "Pass mark 16/20 (80%)", "Explanation after each answer", "Then take the full mock exam"]}, "np.6.2": {"s": "A full mock exam with the same number of questions as the real N10-009 exam: 90 questions, weighted like the real domains (Concepts 21, Implementation 18, Operations 17, Security 13, Troubleshooting 21). Set a 90-minute timer and do not pause. The real exam is scored from 100 to 900 and needs 720, so aim for at least 72/90 (80%) here. The real exam also has performance-based questions (simulations, drag-and-drop) that this practice cannot fully copy.", "k": ["90 questions, 90 minutes", "Weighted like the real 5 domains", "Aim for 72/90 (80%)", "Real exam: passing score 720 on 100–900, plus PBQs"]}}; var Q = {"np.6.1": {"type": "mcq", "color": "#e8253f", "title": "Network+ Practice Quiz · 20 questions", "pass": 16, "items": [{"q": "Which protocol and version should be used to monitor devices securely?", "o": ["SNMPv3", "SNMPv2c", "Telnet", "SNMPv1"], "a": 0, "e": "SNMPv3 adds authentication and encryption.", "t": "Domain 3.0 Operations"}, {"q": "Which port must be allowed on a firewall for secure web traffic?", "o": ["80", "443", "22", "3389"], "a": 1, "e": "HTTPS uses TCP 443.", "t": "Domain 1.0 Networking Concepts"}, {"q": "A host has the address 172.20.5.10/22. What is its network ID?", "o": ["172.20.5.0", "172.20.0.0", "172.20.8.0", "172.20.4.0"], "a": 3, "e": "/22 has a block size of 4 in the third octet: 4–7 → 172.20.4.0.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which OSI layer is responsible for routing packets between networks?", "o": ["Network", "Transport", "Data Link", "Session"], "a": 0, "e": "Layer 3 uses IP addresses and routers.", "t": "Domain 1.0 Networking Concepts"}, {"q": "A user cannot browse by name but can ping 8.8.8.8. What is the MOST likely cause?", "o": ["Duplex mismatch", "Wrong VLAN", "Bad cable", "DNS misconfiguration"], "a": 3, "e": "IP connectivity works; name resolution fails.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which IEEE standard tags frames on a trunk link?", "o": ["802.3af", "802.1X", "802.11ax", "802.1Q"], "a": 3, "e": "802.1Q adds the VLAN tag.", "t": "Domain 2.0 Implementation"}, {"q": "A technician needs to connect two buildings 8 km apart with a single cable run. Which medium is BEST?", "o": ["Single-mode fiber", "Multimode fiber", "Coaxial cable", "Cat 6a UTP"], "a": 0, "e": "Single-mode fiber carries light over many kilometres.", "t": "Domain 1.0 Networking Concepts"}, {"q": "A company can lose no more than 1 hour of data. Which metric does this describe?", "o": ["RPO", "MTTR", "RTO", "MTBF"], "a": 0, "e": "Recovery point objective = acceptable data loss.", "t": "Domain 3.0 Operations"}, {"q": "An access point must power on from the switch and needs about 25 W. Which standard is the minimum?", "o": ["802.3at (PoE+)", "802.3ab", "802.1D", "802.3af (PoE)"], "a": 0, "e": "PoE+ supplies up to 30 W.", "t": "Domain 2.0 Implementation"}, {"q": "Two switches are connected with redundant links and users report a broadcast storm. Which protocol should be enabled?", "o": ["OSPF", "LACP", "Spanning Tree Protocol", "HSRP"], "a": 2, "e": "STP blocks redundant paths that cause loops.", "t": "Domain 2.0 Implementation"}, {"q": "Which protocol provides centralized AAA and encrypts the entire payload?", "o": ["Kerberos", "TACACS+", "LDAP", "RADIUS"], "a": 1, "e": "RADIUS encrypts only the password.", "t": "Domain 4.0 Security"}, {"q": "After identifying the problem, what is the NEXT step of the CompTIA troubleshooting method?", "o": ["Verify full functionality", "Document findings", "Establish a theory of probable cause", "Implement the solution"], "a": 2, "e": "Identify → theory → test → plan → implement → verify → document.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which tool helps locate which patch panel port a wall jack connects to?", "o": ["Light meter", "Loopback plug", "Toner and probe", "Spectrum analyzer"], "a": 2, "e": "It traces the cable by tone.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which DNS record type maps a hostname to an IPv4 address?", "o": ["A", "AAAA", "MX", "PTR"], "a": 0, "e": "AAAA is for IPv6.", "t": "Domain 3.0 Operations"}, {"q": "An interface shows a rising number of CRC errors. What is the MOST likely cause?", "o": ["Faulty cable or interference", "Wrong DNS server", "Expired certificate", "DHCP scope exhaustion"], "a": 0, "e": "Corrupted frames point to Layer 1.", "t": "Domain 5.0 Troubleshooting"}, {"q": "An attacker sets up an AP using the company's SSID to capture logins. What is this?", "o": ["Rogue DHCP", "Evil twin", "Tailgating", "VLAN hopping"], "a": 1, "e": "A copy of a legitimate wireless network.", "t": "Domain 4.0 Security"}, {"q": "Which cloud service model gives the customer control of the operating system but not the hardware?", "o": ["DaaS", "SaaS", "IaaS", "PaaS"], "a": 2, "e": "With IaaS you manage the OS and above.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Where should a public web server be placed?", "o": ["Guest VLAN", "Internal LAN", "Management network", "Screened subnet (DMZ)"], "a": 3, "e": "Internet users reach it without reaching the LAN.", "t": "Domain 4.0 Security"}, {"q": "A router has routes to 10.10.0.0/16 (OSPF) and 10.10.10.0/24 (static). Which is used for 10.10.10.5?", "o": ["Both equally", "Neither", "The /16 OSPF route", "The /24 static route"], "a": 3, "e": "Longest prefix match is checked first.", "t": "Domain 2.0 Implementation"}, {"q": "Users on a new VLAN cannot get IP addresses from the DHCP server in another subnet. What should be configured?", "o": ["A DHCP relay (IP helper)", "Port mirroring", "A new DNS zone", "NAT overload"], "a": 0, "e": "Routers do not forward the DHCP broadcast.", "t": "Domain 3.0 Operations"}]}, "np.6.2": {"type": "mcq", "color": "#e8253f", "title": "Network+ Full Mock Exam · 90 questions · set a 90-minute timer", "pass": 72, "items": [{"q": "A user logs in once and accesses many cloud apps without logging in again. What is this?", "o": ["Accounting", "MFA", "Least privilege", "Single sign-on"], "a": 3, "e": "Often implemented with SAML.", "t": "Domain 4.0 Security"}, {"q": "Which port does LDAPS use?", "o": ["443", "3268", "636", "389"], "a": 2, "e": "LDAP over TLS.", "t": "Domain 1.0 Networking Concepts"}, {"q": "A link between two switches must carry 20 VLANs. How should both switch ports be configured?", "o": ["As access ports", "As 802.1Q trunk ports", "As mirror (SPAN) ports", "As console ports"], "a": 1, "e": "Trunks carry multiple tagged VLANs.", "t": "Domain 2.0 Implementation"}, {"q": "Before making a change to a production router, which document is REQUIRED by change management?", "o": ["A packet capture", "A site survey", "An approved change request with a rollback plan", "A heat map"], "a": 2, "e": "Changes need approval and backout.", "t": "Domain 3.0 Operations"}, {"q": "A link shows late collisions and slow throughput. What is the MOST likely cause?", "o": ["DNS failure", "Wrong VLAN", "Duplex mismatch", "Expired DHCP lease"], "a": 2, "e": "One side half, one side full duplex.", "t": "Domain 2.0 Implementation"}, {"q": "Which SNMP message is sent by an agent without a request?", "o": ["Walk", "Trap", "Set", "Get"], "a": 1, "e": "Traps go to UDP 162.", "t": "Domain 3.0 Operations"}, {"q": "Which protocol uses UDP port 69?", "o": ["FTP", "SMTP", "SFTP", "TFTP"], "a": 3, "e": "Trivial FTP, no authentication.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which system tracks subnets and assigned addresses to avoid conflicts?", "o": ["CDN", "SIEM", "IPAM", "NAC"], "a": 2, "e": "IP address management.", "t": "Domain 3.0 Operations"}, {"q": "A new PoE camera does not power on, but other PoE devices on the switch work. What should be checked FIRST?", "o": ["The VLAN trunk", "The DHCP lease time", "The DNS server", "The switch PoE power budget"], "a": 3, "e": "The budget may be used up.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which transfers a full copy of a DNS zone to a secondary server?", "o": ["DNSSEC", "IXFR", "AXFR", "DoH"], "a": 2, "e": "IXFR is incremental.", "t": "Domain 3.0 Operations"}, {"q": "An employee receives a phone call pretending to be IT asking for a password. What is this?", "o": ["Smishing", "Phishing email", "Tailgating", "Vishing"], "a": 3, "e": "Voice phishing.", "t": "Domain 4.0 Security"}, {"q": "Which algorithm is symmetric?", "o": ["AES", "RSA", "Diffie-Hellman", "ECC"], "a": 0, "e": "One shared key.", "t": "Domain 4.0 Security"}, {"q": "OSPF chooses paths using which metric?", "o": ["Cost based on bandwidth", "Hop count", "AS path", "Delay only"], "a": 0, "e": "Lower cost wins.", "t": "Domain 2.0 Implementation"}, {"q": "Which should replace Telnet for device management?", "o": ["SSH", "TFTP", "HTTP", "FTP"], "a": 0, "e": "SSH encrypts the session.", "t": "Domain 4.0 Security"}, {"q": "A 10GBASE-LR transceiver is designed for…", "o": ["Long-range single-mode fiber", "Coax", "Copper twisted pair", "Short-range multimode fiber"], "a": 0, "e": "LR = long reach.", "t": "Domain 1.0 Networking Concepts"}, {"q": "A remote worker's VPN sends only corporate traffic through the tunnel. This is…", "o": ["Site-to-site", "Clientless VPN", "Full tunnel", "Split tunnel"], "a": 3, "e": "Internet traffic goes directly.", "t": "Domain 3.0 Operations"}, {"q": "Which concept separates the control plane from the data plane?", "o": ["SDN", "VLSM", "VXLAN", "PoE"], "a": 0, "e": "Software-defined networking.", "t": "Domain 1.0 Networking Concepts"}, {"q": "A router's gateway of last resort is configured with which route?", "o": ["255.255.255.255/32", "169.254.0.0/16", "127.0.0.0/8", "0.0.0.0/0"], "a": 3, "e": "The default route.", "t": "Domain 2.0 Implementation"}, {"q": "An office uses 2.4 GHz. Which channel set avoids overlap?", "o": ["3, 6, 9", "1, 5, 9", "1, 6, 11", "2, 7, 12"], "a": 2, "e": "The only three non-overlapping channels in most regions.", "t": "Domain 2.0 Implementation"}, {"q": "Which protocol provides highly precise time synchronization for financial or industrial networks?", "o": ["SNMP", "SNTP", "NTP", "PTP"], "a": 3, "e": "Precision Time Protocol.", "t": "Domain 3.0 Operations"}, {"q": "Which command queries DNS on Linux and shows detailed answer sections?", "o": ["ss", "route", "dig", "ping"], "a": 2, "e": "nslookup also works.", "t": "Domain 5.0 Troubleshooting"}, {"q": "A theory is confirmed. What is the NEXT step?", "o": ["Close the ticket", "Document findings", "Question users", "Establish a plan of action and identify potential effects"], "a": 3, "e": "Then implement.", "t": "Domain 5.0 Troubleshooting"}, {"q": "In a VPC, which component lets private instances download updates without being reachable from the internet?", "o": ["Security group", "Internet gateway", "Direct connect", "NAT gateway"], "a": 3, "e": "Outbound only.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which security goal is MOST affected by a ransomware attack that locks systems?", "o": ["Integrity of logs", "Availability", "Confidentiality", "Non-repudiation"], "a": 1, "e": "Systems cannot be used.", "t": "Domain 4.0 Security"}, {"q": "The last step of the troubleshooting method is to…", "o": ["Escalate", "Verify full functionality", "Test the theory", "Document findings, actions and outcomes"], "a": 3, "e": "Documentation is step 7.", "t": "Domain 5.0 Troubleshooting"}, {"q": "What is the correct order of DHCP messages?", "o": ["Discover, Request, Offer, Acknowledge", "Offer, Discover, Acknowledge, Request", "Request, Offer, Discover, Acknowledge", "Discover, Offer, Request, Acknowledge"], "a": 3, "e": "DORA.", "t": "Domain 3.0 Operations"}, {"q": "Which antenna is BEST for a point-to-point link between two buildings?", "o": ["Omnidirectional", "Dipole", "Internal", "Directional (Yagi/parabolic)"], "a": 3, "e": "It focuses energy in one direction.", "t": "Domain 2.0 Implementation"}, {"q": "A new firewall permit rule has no effect. What is the MOST likely reason?", "o": ["The implicit allow", "A deny rule above it matches first", "DNS caching", "The rule is too specific"], "a": 1, "e": "Rules are read top-down.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which control lures attackers to a fake system to study them?", "o": ["Bastion host", "Honeypot", "DMZ", "Jump box"], "a": 1, "e": "A honeynet is a fake network.", "t": "Domain 4.0 Security"}, {"q": "Which STP port state forwards frames?", "o": ["Forwarding", "Learning", "Blocking", "Listening"], "a": 0, "e": "Learning only builds the MAC table.", "t": "Domain 2.0 Implementation"}, {"q": "Which syslog severity level is the MOST severe?", "o": ["7 Debug", "1 Alert", "3 Error", "0 Emergency"], "a": 3, "e": "Lower numbers are more severe.", "t": "Domain 3.0 Operations"}, {"q": "Which device feature routes between VLANs at wire speed on a Layer 3 switch?", "o": ["Port mirroring", "SVIs", "Sub-interfaces on a router", "PoE"], "a": 1, "e": "Switch virtual interfaces.", "t": "Domain 2.0 Implementation"}, {"q": "Which TCP/IP model layer maps to OSI Layers 5, 6 and 7?", "o": ["Network Access", "Internet", "Application", "Transport"], "a": 2, "e": "The TCP/IP Application layer combines them.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which diagram shows VLANs, subnets and routing between them?", "o": ["Floor plan", "Physical diagram", "Logical diagram", "Rack diagram"], "a": 2, "e": "Physical diagrams show real locations.", "t": "Domain 3.0 Operations"}, {"q": "Two 1 Gbps links are bundled to give 2 Gbps between switches. What protocol negotiates this?", "o": ["LACP", "STP", "CDP", "VTP"], "a": 0, "e": "Link Aggregation Control Protocol.", "t": "Domain 2.0 Implementation"}, {"q": "A host can reach local devices but no other subnets. Which setting is MOST likely wrong?", "o": ["Default gateway", "MAC address", "Hostname", "DNS server"], "a": 0, "e": "Remote traffic goes to the gateway.", "t": "Domain 5.0 Troubleshooting"}, {"q": "What does a switch do with a frame whose destination MAC is not in its table?", "o": ["Drops it", "Floods it out all other ports in the VLAN", "Returns it", "Sends it to the default gateway"], "a": 1, "e": "Unknown unicast flooding.", "t": "Domain 2.0 Implementation"}, {"q": "A company wants to store files on a device that users reach over SMB on the LAN. What should it buy?", "o": ["NAS", "SAN", "Proxy", "Load balancer"], "a": 0, "e": "NAS provides file-level storage.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which tool captures and decodes packets for analysis?", "o": ["iperf", "traceroute", "Wireshark", "Nmap"], "a": 2, "e": "A protocol analyzer.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which topology connects every branch to one central site?", "o": ["Bus", "Full mesh", "Hub-and-spoke", "Ring"], "a": 2, "e": "Branches talk through the hub.", "t": "Domain 1.0 Networking Concepts"}, {"q": "An interface counter shows many giants. What is the MOST likely cause?", "o": ["Duplex mismatch", "Bad DNS", "Wrong VLAN", "MTU mismatch"], "a": 3, "e": "Frames larger than allowed.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which cable is BEST in an area with heavy electromagnetic interference?", "o": ["Cat 3", "Fiber optic", "UTP Cat 5e", "Coaxial RG-6"], "a": 1, "e": "Light is immune to EMI.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which feature limits a switch port to one learned MAC address?", "o": ["Content filter", "NAC posture check", "QoS", "Port security"], "a": 3, "e": "Violations can shut the port.", "t": "Domain 4.0 Security"}, {"q": "Users report a problem. What should a technician do FIRST according to the CompTIA method?", "o": ["Escalate", "Implement a fix", "Document the solution", "Identify the problem by gathering information"], "a": 3, "e": "Step 1.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which wireless security mode authenticates each user against RADIUS?", "o": ["WPA2/WPA3-Enterprise", "WPA2-Personal", "WEP", "Open with captive portal"], "a": 0, "e": "Enterprise uses 802.1X.", "t": "Domain 2.0 Implementation"}, {"q": "Which device inspects traffic and can block an attack in real time?", "o": ["IPS", "Repeater", "IDS", "Hub"], "a": 0, "e": "An IPS is inline; an IDS only alerts.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Two routers share a virtual gateway IP so hosts keep working if one fails. Which protocol type is this?", "o": ["NAT", "STP", "LACP", "FHRP (e.g. HSRP/VRRP)"], "a": 3, "e": "First hop redundancy protocol.", "t": "Domain 2.0 Implementation"}, {"q": "VLAN 40 works on one switch but not on the next switch. What should be checked?", "o": ["Allowed VLANs on the trunk", "The DNS zone", "The user's password", "PoE budget"], "a": 0, "e": "VLAN 40 may not be allowed across.", "t": "Domain 5.0 Troubleshooting"}, {"q": "At which OSI layer does a switch normally make forwarding decisions?", "o": ["Layer 4", "Layer 1", "Layer 3", "Layer 2"], "a": 3, "e": "Switches forward frames by MAC address.", "t": "Domain 1.0 Networking Concepts"}, {"q": "A segment is the data unit at which OSI layer?", "o": ["Physical", "Network", "Data Link", "Transport"], "a": 3, "e": "Segments (TCP) or datagrams (UDP) at Layer 4.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Cold air should enter racks from which side?", "o": ["Any side", "The hot aisle at the back", "The top", "The cold aisle at the front"], "a": 3, "e": "Hot air exits the back into the hot aisle.", "t": "Domain 2.0 Implementation"}, {"q": "Which has the LOWEST administrative distance?", "o": ["OSPF", "RIP", "Static", "Directly connected"], "a": 3, "e": "Connected is 0, static 1.", "t": "Domain 2.0 Implementation"}, {"q": "Which 802.11 standard can use the 6 GHz band?", "o": ["802.11ax (Wi-Fi 6E)", "802.11g", "802.11ac", "802.11n"], "a": 0, "e": "Wi-Fi 6E adds 6 GHz.", "t": "Domain 2.0 Implementation"}, {"q": "Which is the IPv6 loopback address?", "o": ["::1", "127.0.0.1", "fe80::1", "ff02::1"], "a": 0, "e": "127.0.0.1 is IPv4.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Wi-Fi users experience drops when a microwave is used. What is the BEST fix?", "o": ["Disable STP", "Increase DHCP lease time", "Change the DNS server", "Move clients to the 5 GHz band"], "a": 3, "e": "Microwaves interfere with 2.4 GHz.", "t": "Domain 5.0 Troubleshooting"}, {"q": "A network needs subnets of 100, 50 and 20 hosts from one /24 with minimal waste. Which technique is used?", "o": ["APIPA", "CIDR summarization only", "VLSM", "PAT"], "a": 2, "e": "Variable length subnet masking.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Admins need access to routers even when the production network is down. What should be implemented?", "o": ["In-band management", "Port mirroring", "Split tunnel VPN", "Out-of-band management"], "a": 3, "e": "A separate management path.", "t": "Domain 3.0 Operations"}, {"q": "A workstation receives an IP in the wrong subnet. What is the MOST likely cause?", "o": ["Its switch port is in the wrong VLAN", "DNS TTL too long", "A bad monitor", "Wrong MTU"], "a": 0, "e": "The VLAN decides the subnet.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which IPsec component provides encryption?", "o": ["AH", "ESP", "IKE", "GRE"], "a": 1, "e": "AH gives integrity and authentication only.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which Cisco command quickly shows each interface's IP address and status?", "o": ["show running-config", "show ip interface brief", "show vlan", "show logging"], "a": 1, "e": "A short summary table.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which feature on a switch prevents rogue DHCP servers?", "o": ["STP", "DHCP snooping", "LACP", "Port mirroring"], "a": 1, "e": "Only trusted ports may send offers.", "t": "Domain 4.0 Security"}, {"q": "How does an IPv6 host using SLAAC learn its network prefix?", "o": ["ARP replies", "DHCPv4 offers", "DNS queries", "Router advertisements"], "a": 3, "e": "It builds its own interface ID.", "t": "Domain 3.0 Operations"}, {"q": "An ACL contains only permit rules for HTTP and HTTPS. What happens to SSH traffic?", "o": ["It is denied by the implicit deny", "It is logged and allowed", "It is redirected", "It is allowed"], "a": 0, "e": "Anything not permitted is dropped.", "t": "Domain 4.0 Security"}, {"q": "Which tool shows packet loss at each hop over a period of time on Windows?", "o": ["arp", "ipconfig", "pathping", "nslookup"], "a": 2, "e": "Combines ping and tracert.", "t": "Domain 5.0 Troubleshooting"}, {"q": "What does a certificate authority do?", "o": ["Hashes passwords", "Encrypts disks", "Signs certificates that bind identities to public keys", "Assigns IP addresses"], "a": 2, "e": "Part of PKI.", "t": "Domain 4.0 Security"}, {"q": "Which service caches website content close to users around the world?", "o": ["NAT", "CDN", "QoS", "VPN"], "a": 1, "e": "A content delivery network.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which record is used for reverse DNS lookups?", "o": ["SOA", "SRV", "PTR", "CNAME"], "a": 2, "e": "Maps an IP to a name.", "t": "Domain 3.0 Operations"}, {"q": "Which routing protocol is used between autonomous systems on the internet?", "o": ["EIGRP", "RIP", "BGP", "OSPF"], "a": 2, "e": "BGP is the path-vector exterior protocol.", "t": "Domain 2.0 Implementation"}, {"q": "Which regulation applies to storing customer credit card data?", "o": ["GDPR", "HIPAA", "SOX", "PCI DSS"], "a": 3, "e": "Payment Card Industry Data Security Standard.", "t": "Domain 4.0 Security"}, {"q": "An attacker sends frames with two 802.1Q tags to reach another VLAN. What is this?", "o": ["Double tagging (VLAN hopping)", "Evil twin", "MAC flooding", "ARP spoofing"], "a": 0, "e": "Avoid using the native VLAN for users.", "t": "Domain 4.0 Security"}, {"q": "A printer must always receive 192.168.1.50 from DHCP. What should be configured?", "o": ["A reservation", "A new scope", "An exclusion", "A shorter lease"], "a": 0, "e": "Reservations bind IP to MAC.", "t": "Domain 3.0 Operations"}, {"q": "How many usable hosts does a /27 network have?", "o": ["32", "62", "30", "14"], "a": 2, "e": "2^5 − 2 = 30.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which Linux command shows listening sockets and connections?", "o": ["ss", "ip route", "arping", "dig"], "a": 0, "e": "netstat is the older equivalent.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which cloud firewall is stateful and applied to individual instances?", "o": ["Internet gateway", "Route table", "Security group", "Network ACL"], "a": 2, "e": "NACLs are stateless and per subnet.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which address is a valid private IPv4 address?", "o": ["192.169.1.1", "172.32.1.1", "10.255.1.4", "100.64.1.1"], "a": 2, "e": "10.0.0.0/8 is RFC 1918; 172.32 is outside 172.16–31.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which connector is small form factor and common on SFP fiber modules?", "o": ["LC", "ST", "F-type", "RJ11"], "a": 0, "e": "LC is the most common fiber connector on SFPs.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which allows many internal hosts to share one public IP using port numbers?", "o": ["Static NAT", "FHRP", "DNAT only", "PAT"], "a": 3, "e": "Port address translation / NAT overload.", "t": "Domain 2.0 Implementation"}, {"q": "A server must be restored within 4 hours after a failure. Which metric is this?", "o": ["RPO", "MTBF", "RTO", "SLA uptime"], "a": 2, "e": "Recovery time objective.", "t": "Domain 3.0 Operations"}, {"q": "In 802.1X, the client device is called the…", "o": ["Authentication server", "Supplicant", "Authenticator", "Certificate authority"], "a": 1, "e": "The switch/AP is the authenticator.", "t": "Domain 4.0 Security"}, {"q": "New devices receive 169.254.x.x addresses while existing devices work. What is the MOST likely cause?", "o": ["Bad DNS record", "DHCP scope is exhausted", "Routing loop", "Wrong SSID"], "a": 1, "e": "No addresses left.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Two hosts intermittently lose connectivity and show an address conflict. What is the cause?", "o": ["Duplex mismatch", "Expired certificate", "STP loop", "Duplicate IP address"], "a": 3, "e": "Find the device with the static IP.", "t": "Domain 5.0 Troubleshooting"}, {"q": "VoIP calls sound choppy, but downloads are fine. Which metric is MOST likely high?", "o": ["MTU", "Jitter", "Bandwidth", "TTL"], "a": 1, "e": "Variation in delay hurts real-time traffic.", "t": "Domain 5.0 Troubleshooting"}, {"q": "A fiber link is down after installing new SFPs. One end is multimode and the other single-mode. What is the issue?", "o": ["Transceiver mismatch", "DHCP exhaustion", "STP blocking", "Duplex mismatch"], "a": 0, "e": "Both ends must match.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which traffic type delivers to the nearest of several hosts sharing an address?", "o": ["Multicast", "Broadcast", "Unicast", "Anycast"], "a": 3, "e": "Used by DNS root servers and CDNs.", "t": "Domain 1.0 Networking Concepts"}, {"q": "Which provides metadata about conversations (who, when, how much) but not content?", "o": ["Port mirroring", "Packet capture", "NetFlow", "Syslog"], "a": 2, "e": "Flow data.", "t": "Domain 3.0 Operations"}, {"q": "Which device provides battery power to a rack during a short outage?", "o": ["PDU", "UPS", "Generator", "Patch panel"], "a": 1, "e": "A generator covers long outages.", "t": "Domain 2.0 Implementation"}, {"q": "Which DR site has equipment and current data ready to take over almost immediately?", "o": ["Hot site", "Cold site", "Cloud archive", "Warm site"], "a": 0, "e": "Most expensive, fastest.", "t": "Domain 3.0 Operations"}, {"q": "A cable was made with T568A on one end and T568B on the other. What type of cable is it?", "o": ["Crossover", "Rollover", "Console", "Straight-through"], "a": 0, "e": "Same standard both ends is straight-through.", "t": "Domain 5.0 Troubleshooting"}, {"q": "Which tool measures the distance to a break in a copper cable?", "o": ["OTDR", "Toner", "TDR", "Light meter"], "a": 2, "e": "An OTDR does this for fiber.", "t": "Domain 5.0 Troubleshooting"}, {"q": "A vendor states a switch model reaches end of support next year. What does this mean?", "o": ["It gets a free upgrade", "Its warranty starts", "No more security patches will be released", "It becomes faster"], "a": 2, "e": "Plan replacement.", "t": "Domain 3.0 Operations"}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

/* Cisco Packet Tracer course: summaries and quizzes */
(function () { var S = {"packettracer.0.1": {"s": "Cisco Packet Tracer is a free network simulator from Cisco Networking Academy. You build networks with virtual routers, switches, PCs and servers, configure them and test them on your laptop, with no real hardware. You create a free Networking Academy account, download the installer for Windows, macOS or Linux, install it and sign in.", "k": ["Free network simulator from Cisco", "Practice for CCNA without hardware", "Free Networking Academy account", "Download, install and sign in"]}, "packettracer.0.2": {"s": "The Packet Tracer window has a workspace in the middle (Logical view for topology, Physical view for racks and buildings), the device-type selection box at the bottom left with routers, switches, end devices and connections, Realtime and Simulation mode tabs at the bottom right, and menus and tools at the top. Clicking a device opens its Physical, Config, CLI and Desktop tabs.", "k": ["Logical vs Physical workspace", "Device and connection selection box", "Realtime vs Simulation mode", "Device tabs: Physical, Config, CLI, Desktop"]}, "packettracer.0.3": {"s": "Your first network: place two PCs, connect them with a copper crossover cable (or let the lightning-bolt auto connection choose), give each an IP address and subnet mask in the same network from Desktop › IP Configuration (for example 192.168.1.1 and 192.168.1.2 /24), then open the Command Prompt and ping the other PC. Green link lights mean the connection is up.", "k": ["Place devices and connect them", "Static IP and mask in the same subnet", "Ping from the Command Prompt", "Green link lights = link up"]}, "packettracer.0.4": {"s": "A small office LAN connects many PCs and a printer to a switch with straight-through copper cables. Give each device a unique IP address in the same subnet, wait for the switch ports to turn green, and test with ping. The switch learns MAC addresses and forwards traffic between all devices in the LAN.", "k": ["Switch as the centre of the LAN", "Straight-through cables to the switch", "Unique IPs in one subnet", "Test with ping between devices"]}, "packettracer.0.5": {"s": "Simulation mode slows everything down so you can watch packets travel. You filter to protocols like ARP and ICMP, send a ping, and step through events: first ARP asks who has the destination IP (broadcast) and gets a reply, then ICMP echo request and reply move across. Clicking an envelope shows its OSI layers and headers.", "k": ["Switch to Simulation mode", "Filter events: ARP and ICMP", "ARP before the first ping", "Open a packet to see its layers"]}, "packettracer.0.6": {"s": "To add Wi-Fi, place a wireless router, set its SSID and WPA2-PSK security with a passphrase in the GUI tab, and add laptops. Laptops need a wireless network card: power off, swap the Ethernet module for a wireless one, power on, then connect from Desktop › PC Wireless with the passphrase. The router's DHCP gives them addresses.", "k": ["Wireless router SSID and WPA2", "Swap in a wireless NIC on laptops", "Connect with the passphrase", "Router gives addresses by DHCP"]}, "packettracer.0.7": {"s": "A DNS server turns names into IP addresses. In Packet Tracer you add a server, give it a static IP, open Services › DNS, turn DNS on and add A records (name and IP). Then set that DNS server's IP on the PCs and test with ping using the name instead of the IP.", "k": ["Server with a static IP", "Services › DNS on", "Add A records (name → IP)", "Point PCs to the DNS server and ping by name"]}, "packettracer.0.8": {"s": "A web server shows a website. In Packet Tracer you turn on the HTTP service on a server, edit its index.html, add a DNS record for a name like www.mysite.com, then open the PC's Web Browser and visit the name. HTTP uses port 80 and HTTPS port 443.", "k": ["Turn on the HTTP service", "Edit index.html", "DNS name for the server", "Open the site from the PC's browser"]}, "packettracer.1.1": {"s": "Cisco devices are configured from the command line. You start in user EXEC mode (>), type enable for privileged EXEC mode (#), and configure terminal for global configuration mode (config). Useful first commands: hostname, show running-config, show ip interface brief, exit, end and copy running-config startup-config (or write memory) to save.", "k": ["User EXEC > and privileged EXEC #", "configure terminal → (config)", "hostname and show commands", "Save: copy run start"]}, "packettracer.1.2": {"s": "Secure a switch: set a hostname, an enable secret for privileged mode, a console password with login, encrypt plain passwords with service password-encryption, add a legal banner motd, and give the switch a management IP on interface vlan 1 (the SVI) with a default gateway so you can manage it remotely. Save the config.", "k": ["enable secret", "console password and login", "service password-encryption, banner motd", "Management IP on the SVI (interface vlan 1)"]}, "packettracer.1.3": {"s": "A router connects two networks. Each router interface gets an IP in its network (for example 192.168.1.1 and 192.168.2.1) and must be turned on with no shutdown. PCs in each network use their router interface's IP as the default gateway. Then a PC in one network can ping a PC in the other.", "k": ["One router interface per network", "ip address and no shutdown", "Default gateway on every PC", "Ping across networks"]}, "packettracer.1.4": {"s": "A Cisco router can be a DHCP server: exclude addresses you keep for static devices (ip dhcp excluded-address), create a pool (ip dhcp pool), set the network, default-router and dns-server, then switch the PCs to DHCP. Check leases with show ip dhcp binding.", "k": ["ip dhcp excluded-address", "ip dhcp pool with network", "default-router and dns-server", "show ip dhcp binding"]}, "packettracer.1.5": {"s": "VLANs split one switch into separate networks. Create VLANs with vlan 10 and name, put access ports into them with switchport mode access and switchport access vlan 10, and connect switches with a trunk (switchport mode trunk) to carry several VLANs. Devices in different VLANs cannot talk without a router. Check with show vlan brief.", "k": ["vlan 10 / name SALES", "switchport access vlan", "switchport mode trunk between switches", "show vlan brief"]}, "packettracer.1.6": {"s": "Static routing tells each router how to reach networks it is not connected to. Use ip route followed by the destination network, its mask and the next-hop IP (or exit interface), for example ip route 192.168.3.0 255.255.255.0 10.0.0.2. Every router needs routes in both directions, and show ip route shows them marked S.", "k": ["ip route network mask next-hop", "Routes needed in both directions", "Default route 0.0.0.0 0.0.0.0", "show ip route (S = static)"]}, "packettracer.1.7": {"s": "SSH gives encrypted remote management instead of Telnet. On the switch: set a hostname and ip domain-name, generate RSA keys (crypto key generate rsa, 1024 bits or more), create a local user, set ip ssh version 2, and on line vty 0 15 use login local and transport input ssh. Test from a PC with ssh -l user IP.", "k": ["hostname and ip domain-name", "crypto key generate rsa", "Local user, ip ssh version 2", "line vty: login local, transport input ssh"]}, "packettracer.2.1": {"s": "Router-on-a-stick routes between VLANs with one router port. The switch port to the router is a trunk. On the router you create a sub-interface per VLAN (interface g0/0.10), set encapsulation dot1Q 10 and an IP that becomes that VLAN's default gateway, and turn the physical interface on. PCs in different VLANs can then ping each other.", "k": ["Trunk from switch to router", "Sub-interface per VLAN", "encapsulation dot1Q VLAN-ID", "Sub-interface IP = VLAN gateway"]}, "packettracer.2.2": {"s": "OSPF shares routes automatically. On each router: router ospf 1, then network commands with wildcard masks and area 0 for every connected network (for example network 192.168.1.0 0.0.0.255 area 0). Routers form neighbour adjacencies and learn all networks; show ip ospf neighbor and show ip route (O routes) confirm it works.", "k": ["router ospf process-id", "network + wildcard mask + area 0", "Neighbour adjacencies", "show ip ospf neighbor, O routes"]}, "packettracer.2.3": {"s": "ACLs filter traffic. Standard ACLs (1–99) match only the source IP and go close to the destination; extended ACLs (100–199 or named) match source, destination, protocol and port and go close to the source. Each ACL ends with an implicit deny any, so add permit statements, then apply it to an interface with ip access-group in or out.", "k": ["Standard: source only, near the destination", "Extended: source, destination, port, near the source", "Implicit deny at the end", "ip access-group in/out"]}, "packettracer.2.4": {"s": "NAT lets private addresses reach the internet. Mark the inside and outside interfaces (ip nat inside / ip nat outside), create an ACL matching the inside network and enable PAT with ip nat inside source list 1 interface g0/1 overload so all hosts share one public IP. Check with show ip nat translations.", "k": ["ip nat inside / outside", "ACL for the inside network", "overload = PAT, one public IP", "show ip nat translations"]}, "packettracer.2.5": {"s": "Troubleshooting a broken network step by step: identify the problem, then check layer by layer. Cables and link lights, interface status (show ip interface brief), IP addresses, masks and gateways, VLAN assignments and trunks, routes (show ip route), and services like DHCP and DNS. Fix one thing at a time, test with ping and tracert, and document the fix.", "k": ["Follow a method, not guesses", "Layer 1: cables and interfaces", "Layer 2–3: VLANs, IPs, gateways, routes", "Services, then verify and document"]}, "packettracer.2.6": {"s": "Final project part 1: build a small company network from scratch. Plan the addressing, create VLANs for departments with access ports and trunks, route between them with router-on-a-stick, give clients addresses with DHCP pools per VLAN and add a DNS server so users reach internal services by name. Test every department.", "k": ["Plan addresses and VLANs", "Trunks and router-on-a-stick", "DHCP pools per VLAN", "DNS server and testing"]}, "packettracer.2.7": {"s": "Final project part 2: secure and test the company network. Give internet access with PAT on the edge router, restrict traffic between departments with ACLs, allow management only with SSH, then test everything: pings, web and DNS, blocked and allowed traffic, and save all configs.", "k": ["PAT for internet access", "ACLs between departments", "SSH-only management", "Test everything and save configs"]}}; var Q = {"packettracer.0.1": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "What do you need to use Packet Tracer?", "o": ["A paid licence", "Real Cisco routers", "A free Cisco Networking Academy account", "A Linux server"], "a": 2, "e": "The account is free."}, {"q": "Packet Tracer is mainly used to…", "o": ["Practise building and configuring networks", "Scan for viruses", "Edit videos", "Host websites on the internet"], "a": 0, "e": "It simulates network devices."}, {"q": "Which certification is Packet Tracer most used to practise for?", "o": ["AWS Cloud Practitioner", "Microsoft AZ-900", "Cisco CCNA", "CompTIA A+ only"], "a": 2, "e": "Its labs follow the CCNA topics."}]}, "packettracer.0.2": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Where do you choose routers, switches and PCs?", "o": ["The Simulation panel", "The Physical view only", "The File menu", "The device-type selection box at the bottom left"], "a": 3, "e": "Drag devices onto the workspace."}, {"q": "Which device tab gives you a command prompt and web browser on a PC?", "o": ["Desktop", "Attributes", "Config", "Physical"], "a": 0, "e": "Desktop has IP Configuration, Command Prompt and more."}, {"q": "Which mode lets you watch packets step by step?", "o": ["Realtime", "Physical", "Logical", "Simulation"], "a": 3, "e": "Realtime runs normally."}]}, "packettracer.0.3": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Two PCs connected directly need IP addresses…", "o": ["With no mask", "From the internet", "In the same subnet", "In different subnets"], "a": 2, "e": "Otherwise they cannot talk without a router."}, {"q": "Which command tests the connection?", "o": ["ipconfig /release", "cd", "netstat -r", "ping"], "a": 3, "e": "A reply means it works."}, {"q": "Where do you set a PC's IP address in Packet Tracer?", "o": ["Simulation panel", "Desktop › IP Configuration", "File › Save", "Physical tab"], "a": 1, "e": "Or the Config tab."}]}, "packettracer.0.4": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which cable connects a PC to a switch?", "o": ["Fiber", "Copper straight-through", "Console cable", "Copper crossover"], "a": 1, "e": "Straight-through for different device types."}, {"q": "What does an orange link light on a switch port usually mean in Packet Tracer?", "o": ["The link is encrypted", "The cable is broken", "The port is still starting up (STP)", "The PC is off"], "a": 2, "e": "It turns green after a few seconds."}, {"q": "What must be different on each device in the same LAN?", "o": ["Its IP address", "Its subnet mask", "Its cable type", "Its network ID"], "a": 0, "e": "Duplicate IPs cause conflicts."}]}, "packettracer.0.5": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Why does the first ping send an ARP message first?", "o": ["The PC needs the destination's MAC address", "DNS requires it", "ARP encrypts the ping", "The switch needs an IP"], "a": 0, "e": "ARP maps IP to MAC."}, {"q": "What is the ARP request?", "o": ["A broadcast", "A multicast to DNS", "An email", "A unicast to the router"], "a": 0, "e": "The reply is unicast."}, {"q": "What do you click to see a packet's headers in Simulation mode?", "o": ["The Physical view", "The envelope on the workspace or the event list", "The PC's power button", "File › Print"], "a": 1, "e": "It shows the OSI layers."}]}, "packettracer.0.6": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "What must you do before a laptop can join Wi-Fi in Packet Tracer?", "o": ["Add a console cable", "Install a wireless network module (with the power off)", "Install Windows", "Disable DHCP"], "a": 1, "e": "Laptops start with an Ethernet card."}, {"q": "Which security should you choose on the wireless router?", "o": ["WPA2-PSK (or better)", "Open", "None", "WEP"], "a": 0, "e": "WEP is broken."}, {"q": "What is the SSID?", "o": ["The router password", "The MAC address", "The wireless network name", "The IP address"], "a": 2, "e": "Clients look for it."}]}, "packettracer.0.7": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which DNS record maps a name to an IPv4 address?", "o": ["A record", "PTR record", "MX record", "NS record"], "a": 0, "e": "AAAA is for IPv6."}, {"q": "Why does a DNS server need a static IP?", "o": ["DHCP cannot reach servers", "It runs faster", "Clients must always find it at the same address", "It is required for Wi-Fi"], "a": 2, "e": "Clients are configured with its address."}, {"q": "How do you test DNS from a PC?", "o": ["ipconfig /all only", "tracert to 127.0.0.1", "ping using the name", "ping using the MAC"], "a": 2, "e": "If the name resolves, DNS works."}]}, "packettracer.0.8": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which port does HTTP use?", "o": ["80", "443", "53", "22"], "a": 0, "e": "HTTPS uses 443."}, {"q": "Which file is the server's home page?", "o": ["hosts", "boot.ini", "index.html", "config.sys"], "a": 2, "e": "Edit it in Services › HTTP."}, {"q": "The browser shows 'Host name unresolved'. What is wrong?", "o": ["The DNS record or DNS server setting", "The switch model", "The web page colour", "The cable colour"], "a": 0, "e": "The name could not be turned into an IP."}]}, "packettracer.1.1": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which command enters privileged EXEC mode?", "o": ["exit", "login", "configure terminal", "enable"], "a": 3, "e": "The prompt changes to #."}, {"q": "How do you save the configuration so it survives a reboot?", "o": ["reload", "erase startup-config", "copy running-config startup-config", "show running-config"], "a": 2, "e": "Or write memory."}, {"q": "Which prompt shows global configuration mode?", "o": ["Switch>", "Switch(config-if)#", "Switch#", "Switch(config)#"], "a": 3, "e": "Entered with configure terminal."}]}, "packettracer.1.2": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which command protects privileged EXEC mode with a hashed password?", "o": ["enable password", "enable secret", "line console 0", "banner motd"], "a": 1, "e": "enable secret is stronger than enable password."}, {"q": "Where do you put a switch's management IP address?", "o": ["On an SVI such as interface vlan 1", "On a physical access port", "On the console line", "In the banner"], "a": 0, "e": "Add ip default-gateway too."}, {"q": "What does service password-encryption do?", "o": ["Creates users", "Encrypts network traffic", "Hides plain-text passwords in the config", "Enables SSH"], "a": 2, "e": "It is weak encryption, but better than plain text."}]}, "packettracer.1.3": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Router interfaces are off by default. Which command turns one on?", "o": ["enable", "copy run start", "no shutdown", "ip routing"], "a": 2, "e": "Interfaces start administratively down."}, {"q": "What should a PC use as its default gateway?", "o": ["The DNS server", "The IP of its router interface", "The other PC", "255.255.255.0"], "a": 1, "e": "Traffic to other networks goes there."}, {"q": "Two PCs in different networks cannot ping each other, but each can ping its gateway. What is likely missing?", "o": ["A new cable", "A route or correct gateway on the other side", "DNS", "A Wi-Fi card"], "a": 1, "e": "Check both PCs' gateways and the router."}]}, "packettracer.1.4": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Why exclude addresses from a DHCP pool?", "o": ["To make DHCP faster", "To keep them for static devices like the router and servers", "To block hackers", "To save power"], "a": 1, "e": "They will never be handed out."}, {"q": "Which pool command gives clients their gateway?", "o": ["default-router", "network", "dns-server", "lease"], "a": 0, "e": "dns-server gives the DNS address."}, {"q": "Which command shows the addresses the router has leased?", "o": ["show vlan", "show arp only", "show ip route", "show ip dhcp binding"], "a": 3, "e": "It lists IP to MAC bindings."}]}, "packettracer.1.5": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which command puts a port into VLAN 10?", "o": ["vlan 10 trunk", "ip address vlan 10", "interface vlan 10 only", "switchport access vlan 10"], "a": 3, "e": "After switchport mode access."}, {"q": "How do two switches carry several VLANs over one link?", "o": ["A hub", "An access link", "A console cable", "A trunk link"], "a": 3, "e": "802.1Q tags each frame."}, {"q": "Which command lists VLANs and their ports?", "o": ["show cdp", "show running-config only", "show vlan brief", "show ip route"], "a": 2, "e": "Quick check of assignments."}]}, "packettracer.1.6": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "What does ip route 192.168.3.0 255.255.255.0 10.0.0.2 mean?", "o": ["Create a DHCP pool", "Send traffic for 192.168.3.0/24 to next hop 10.0.0.2", "Assign IP 10.0.0.2 to an interface", "Block 192.168.3.0"], "a": 1, "e": "Destination, mask, next hop."}, {"q": "Ping works one way only. What is often missing?", "o": ["A DNS record", "Wi-Fi", "The return route on the other router", "A VLAN"], "a": 2, "e": "Routing must work both ways."}, {"q": "In show ip route, what does S mean?", "o": ["Switch", "Static route", "Subnet", "Secure"], "a": 1, "e": "C is connected, O is OSPF."}]}, "packettracer.1.7": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Why use SSH instead of Telnet?", "o": ["Telnet is safer", "SSH encrypts the session", "Telnet is newer", "SSH needs no password"], "a": 1, "e": "Telnet sends passwords in plain text."}, {"q": "Which command creates the keys SSH needs?", "o": ["enable secret", "service password-encryption", "crypto key generate rsa", "ip dhcp pool"], "a": 2, "e": "Needs a hostname and domain name first."}, {"q": "Which line setting allows only SSH remotely?", "o": ["password cisco", "login", "transport input ssh", "transport input telnet"], "a": 2, "e": "Set under line vty 0 15."}]}, "packettracer.2.1": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which command links a sub-interface to VLAN 20?", "o": ["vlan 20", "ip helper-address 20", "encapsulation dot1Q 20", "switchport access vlan 20"], "a": 2, "e": "Set on interface g0/0.20."}, {"q": "How must the switch port facing the router be configured?", "o": ["Shut down", "As an access port in VLAN 1", "As a console port", "As a trunk"], "a": 3, "e": "It carries all VLANs."}, {"q": "What do PCs in VLAN 10 use as their default gateway?", "o": ["The IP of sub-interface .10", "The DNS server", "Any PC", "The switch's IP"], "a": 0, "e": "Each VLAN has its own gateway."}]}, "packettracer.2.2": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "What is the wildcard mask for a /24 network in an OSPF network command?", "o": ["255.0.0.0", "0.0.0.255", "0.0.0.0", "255.255.255.0"], "a": 1, "e": "Wildcards are the inverse of the subnet mask."}, {"q": "Which area is the OSPF backbone?", "o": ["Area 0", "Area 255", "Area 10", "Area 1"], "a": 0, "e": "Single-area labs use area 0."}, {"q": "Which command confirms routers have become OSPF neighbours?", "o": ["show ip dhcp binding", "show vlan", "show ip ospf neighbor", "show interfaces trunk"], "a": 2, "e": "Look for the FULL state."}]}, "packettracer.2.3": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which ACL type can block only web traffic to one server?", "o": ["Standard", "Both equally", "Neither", "Extended"], "a": 3, "e": "It can match port 80/443 and destination."}, {"q": "What happens to traffic that matches no ACL line?", "o": ["It is denied", "It is allowed", "It is sent to DNS", "It is logged only"], "a": 0, "e": "Every ACL ends with deny any."}, {"q": "Which command applies ACL 100 to traffic entering an interface?", "o": ["service acl 100", "ip acl 100", "access-list 100 apply", "ip access-group 100 in"], "a": 3, "e": "Use out for leaving traffic."}]}, "packettracer.2.4": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which keyword turns NAT into PAT?", "o": ["pool", "static", "overload", "inside"], "a": 2, "e": "Many hosts share one IP by port numbers."}, {"q": "Where is ip nat outside configured?", "o": ["On the switch", "On the DNS server", "On the interface facing the internet/ISP", "On every PC"], "a": 2, "e": "ip nat inside goes on the LAN side."}, {"q": "Which command shows current NAT translations?", "o": ["show arp", "show ip ospf neighbor", "show vlan brief", "show ip nat translations"], "a": 3, "e": "Lists inside and outside addresses."}]}, "packettracer.2.5": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "An interface shows administratively down. What fixes it?", "o": ["ip route", "enable secret", "no shutdown", "copy run start"], "a": 2, "e": "It was turned off by configuration."}, {"q": "A PC gets a 169.254.x.x address. What failed?", "o": ["DHCP", "OSPF", "SSH", "DNS"], "a": 0, "e": "Check the DHCP pool or relay."}, {"q": "Which command quickly checks all interfaces' IPs and status?", "o": ["show users", "show ip interface brief", "show clock", "show version"], "a": 1, "e": "Look for up/up."}]}, "packettracer.2.6": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "What should you do before building the company network?", "o": ["Delete the default VLAN", "Plan the IP addressing and VLANs", "Configure ACLs first", "Buy real routers"], "a": 1, "e": "A plan avoids mistakes."}, {"q": "How do clients in each VLAN get the right gateway from DHCP?", "o": ["One pool for all VLANs", "A separate pool per VLAN with its own default-router", "From DNS", "Static IPs only"], "a": 1, "e": "Each VLAN is a different subnet."}, {"q": "How do users reach internal servers by name?", "o": ["Through the DNS server", "Through the banner", "Through ARP only", "Through STP"], "a": 0, "e": "Add A records."}]}, "packettracer.2.7": {"type": "mcq", "color": "#049fd9", "title": "Packet Tracer check", "items": [{"q": "Which feature lets every department share one public IP?", "o": ["OSPF", "DHCP exclusion", "PAT (NAT overload)", "VLAN trunking"], "a": 2, "e": "Many-to-one translation."}, {"q": "After adding an ACL, what must you also test?", "o": ["Only the banner", "Nothing", "That allowed traffic still works", "Only Wi-Fi"], "a": 2, "e": "ACLs can block too much."}, {"q": "What is the last step of the project?", "o": ["Erase the startup config", "Verify and save all configurations", "Disable SSH", "Remove DNS"], "a": 1, "e": "copy running-config startup-config."}]}};
  Object.keys(S).forEach(function (k) { if (!SUMMARIES[k]) SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { if (!QUIZZES[k]) QUIZZES[k] = Q[k]; }); })();

/* Bash language course: summaries and quizzes */
(function () { var S = {"lang.bash.1.1": {"s": "The shell is the program that reads the commands you type and runs them; Bash is the most common shell on Linux and macOS. In the terminal you see a prompt (user@host:~$), type a command and press Enter. First commands: whoami, date, echo, clear, history and man to read the manual of any command.", "k": ["Shell = command interpreter, Bash = the common one", "The prompt: user, host, folder, $", "First commands: whoami, date, echo, clear", "man and --help for help"]}, "lang.bash.1.2": {"s": "Linux files live in one tree starting at /. pwd shows where you are, ls lists files (ls -la shows hidden files and details), and cd moves between folders. Absolute paths start at / (like /etc/ssh), relative paths start where you are; ~ is your home, . is here and .. is one level up.", "k": ["pwd, ls -la, cd", "Absolute paths start with /", "Relative paths, . and ..", "~ is your home folder"]}, "lang.bash.1.3": {"s": "To read files use cat for short files and less for long ones (scroll, / to search, q to quit); head and tail show the start and end, tail -f follows a growing log. To edit, open nano file: type, then Ctrl+O to save and Ctrl+X to exit.", "k": ["cat for short files, less for long ones", "head, tail and tail -f", "nano: edit, Ctrl+O save, Ctrl+X exit", "Search in less with /"]}, "lang.bash.1.4": {"s": "Every command has standard output (stdout, 1) and standard error (stderr, 2). > redirects output to a file (overwrites), >> appends, 2> redirects errors and &> sends both. The pipe | sends one command's output into the next command, for example ps aux | grep nginx | wc -l.", "k": ["stdout (1) and stderr (2)", "> overwrite, >> append", "2> errors, &> both", "| chains commands"]}, "lang.bash.1.5": {"s": "Every file has an owner, a group and permissions for owner, group and others: r (read 4), w (write 2), x (execute 1). ls -l shows them like -rwxr-x---. chmod changes permissions (chmod 750 file or chmod u+x file), chown changes the owner, and sudo runs one command as root.", "k": ["r=4, w=2, x=1 for owner, group, others", "Read ls -l output", "chmod 750 / chmod u+x", "chown and sudo"]}, "lang.bash.1.6": {"s": "A shell script is a text file of commands. Start with the shebang #!/bin/bash, write your commands, save it as name.sh, make it executable with chmod +x name.sh and run it with ./name.sh. Comments start with #, and echo prints messages.", "k": ["Shebang #!/bin/bash", "Save as .sh", "chmod +x then ./script.sh", "Comments with #, output with echo"]}, "lang.bash.1.7": {"s": "Beginner automation turns repeated manual work into scripts: create folders with dates, clean temp files, check disk space with df -h, or back up a folder with tar. Combine commands, use date for timestamps, and print what the script does so you can trust it.", "k": ["Turn repeated steps into a script", "Timestamps with date", "df -h and du for disk checks", "tar backups"]}, "lang.bash.2.1": {"s": "Variables store values: name=\"Raid\" (no spaces around =), used as $name or ${name}. Scripts receive arguments as $1, $2 and so on; $0 is the script name, $# the count and $@ all of them. read asks the user for input, and $(command) stores a command's output.", "k": ["name=value, no spaces", "$1, $2, $#, $@", "read for user input", "$(command) substitution"]}, "lang.bash.2.2": {"s": "if [ condition ]; then … elif … else … fi makes decisions. Common tests: -f file exists, -d folder exists, -z empty string, = for text and -eq, -gt, -lt for numbers. for item in list; do … done repeats over items, and while [ condition ]; do … done loops while something is true.", "k": ["if / elif / else / fi", "Tests: -f, -d, -z, -eq, -gt", "for … in … do … done", "while loops"]}, "lang.bash.2.3": {"s": "Functions group commands you reuse: name() { commands; } and call them with name arg1 arg2. Inside, arguments are $1, $2; use local for variables so they do not leak out, and return a status (0 success) or echo a value to capture with $(name).", "k": ["name() { … }", "Arguments $1, $2 inside", "local variables", "return status vs echo a value"]}, "lang.bash.2.4": {"s": "Finding and filtering: find searches for files by name, type, size or date (find /var/log -name \"*.log\" -mtime -1). grep searches text inside files (grep -i error app.log), cut takes columns, sort orders lines and uniq -c counts repeats. Together they answer questions quickly.", "k": ["find by name, type, size, time", "grep -i, -r, -n", "cut -d -f for columns", "sort | uniq -c for counts"]}, "lang.bash.2.5": {"s": "cron runs commands on a schedule. Edit your jobs with crontab -e; each line has five time fields (minute, hour, day of month, month, day of week) and a command, for example 0 2 * * * /home/user/backup.sh runs every night at 02:00. Use full paths and send output to a log file.", "k": ["crontab -e and crontab -l", "Five fields: m h dom mon dow", "0 2 * * * = every day at 02:00", "Full paths and logging"]}, "lang.bash.3.1": {"s": "Robust scripts fail safely. set -e stops on the first error, set -u stops on unset variables and set -o pipefail catches errors inside pipes (together: set -euo pipefail). Every command returns an exit code ($?): 0 success, anything else an error. trap runs cleanup code when the script exits or is interrupted.", "k": ["set -euo pipefail", "Exit codes and $?", "exit 1 on errors", "trap for cleanup"]}, "lang.bash.3.2": {"s": "Processes are running programs, each with a PID. ps aux lists them, top or htop show live usage, kill PID asks a process to stop (kill -9 forces it), and pkill stops by name. Add & to run a job in the background, then use jobs, fg and bg; nohup keeps it running after logout.", "k": ["ps aux, top, htop", "kill, kill -9, pkill", "& background, jobs, fg, bg", "nohup"]}, "lang.bash.3.3": {"s": "Logs are text, so Bash tools can analyse them. grep finds matching lines, sed edits or replaces text in a stream (sed 's/old/new/g'), and awk works with columns (awk '{print $1}'). For example, count failed SSH logins per IP from auth.log with grep, awk, sort and uniq -c.", "k": ["grep to find lines", "sed 's/old/new/g'", "awk '{print $1}' for columns", "Combine them to analyse logs"]}, "lang.bash.3.4": {"s": "SSH keys allow secure logins without passwords: create them with ssh-keygen and copy the public key with ssh-copy-id user@server. Then run remote commands (ssh user@server 'uptime'), loop over many servers in a script, and copy files with scp or rsync. Keep the private key secret.", "k": ["ssh-keygen and ssh-copy-id", "ssh user@host 'command'", "Loop over a list of servers", "scp and rsync to copy files"]}, "lang.bash.3.5": {"s": "Server automation scripts keep systems healthy: check disk usage, memory, load and whether key services run (systemctl is-active), and alert when something passes a limit. Backup scripts archive folders with timestamps, keep only the last N copies and log the result; cron runs them on schedule.", "k": ["Health checks: disk, memory, load", "systemctl is-active for services", "Timestamped backups with rotation", "Log results and schedule with cron"]}, "lang.bash.3.6": {"s": "Many services offer web APIs. curl sends HTTP requests from the terminal (curl -s URL, -X POST, -H for headers, -d for data), and jq reads JSON: jq '.name', jq '.items[].id'. Together they let scripts fetch data, check status codes and automate cloud and SaaS tasks. Keep API tokens out of scripts.", "k": ["curl -s, -X, -H, -d", "Read JSON with jq", "Check HTTP status codes", "Keep tokens in environment variables"]}, "lang.bash.3.7": {"s": "Secure scripts: quote variables (\"$var\"), check and validate input, never store passwords in scripts, use least privilege instead of running everything as root, create temp files with mktemp, avoid eval, set safe permissions, use set -euo pipefail, log actions and check scripts with ShellCheck.", "k": ["Quote variables, validate input", "No secrets in scripts", "Least privilege, mktemp, no eval", "ShellCheck and logging"]}}; var Q = {"lang.bash.1.1": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "What is Bash?", "o": ["A shell that runs the commands you type", "A text editor only", "A file system", "A web browser"], "a": 0, "e": "It is the default shell on most Linux systems."}, {"q": "Which command shows the manual for ls?", "o": ["man ls", "help ls.exe", "info.ls", "ls /?"], "a": 0, "e": "Press q to quit."}, {"q": "What does a $ at the end of the prompt usually mean?", "o": ["You are root", "You are a normal user", "The disk is full", "There is an error"], "a": 1, "e": "# usually means root."}]}, "lang.bash.1.2": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which command shows the folder you are in?", "o": ["pwd", "ls", "cd", "whoami"], "a": 0, "e": "Print working directory."}, {"q": "What does cd .. do?", "o": ["Goes to the home folder", "Deletes a folder", "Goes up one folder", "Lists files"], "a": 2, "e": ". is the current folder."}, {"q": "Which path is absolute?", "o": ["../etc", "./script.sh", "logs/today", "/var/log"], "a": 3, "e": "Absolute paths start at the root /."}]}, "lang.bash.1.3": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which command follows a log file as new lines arrive?", "o": ["head -f", "cat -f", "less -n", "tail -f"], "a": 3, "e": "Stop with Ctrl+C."}, {"q": "How do you save in nano?", "o": ["Ctrl+O", "Ctrl+S", "Esc :wq", "Ctrl+Q"], "a": 0, "e": "Ctrl+X exits."}, {"q": "Which tool is best to scroll through a long file?", "o": ["cat", "touch", "echo", "less"], "a": 3, "e": "Press q to quit."}]}, "lang.bash.1.4": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "What does >> do?", "o": ["Overwrites a file", "Appends output to a file", "Deletes the file", "Sends errors only"], "a": 1, "e": "> overwrites."}, {"q": "Which sends only error messages to a file?", "o": ["> errors.txt", "2> errors.txt", "| errors.txt", "< errors.txt"], "a": 1, "e": "Stream 2 is stderr."}, {"q": "What does the pipe | do?", "o": ["Runs commands in the background", "Passes one command's output to the next command", "Ends a script", "Saves to a file"], "a": 1, "e": "Chains commands together."}]}, "lang.bash.1.5": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "What does chmod 755 give the owner?", "o": ["Write only", "Read only", "Nothing", "Read, write and execute"], "a": 3, "e": "7 = 4+2+1."}, {"q": "Which command makes script.sh executable for its owner?", "o": ["sudo script.sh", "chown x script.sh", "chmod u+x script.sh", "run +x script.sh"], "a": 2, "e": "Then run ./script.sh."}, {"q": "What does sudo do?", "o": ["Shows disk usage", "Deletes a user", "Runs a command with root (admin) rights", "Switches off the computer"], "a": 2, "e": "Use it only when needed."}]}, "lang.bash.1.6": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "What is the first line of a Bash script?", "o": ["@echo off", "// bash", "#!/bin/bash", "<script>"], "a": 2, "e": "The shebang chooses the interpreter."}, {"q": "Why do you need chmod +x?", "o": ["To delete it", "To rename it", "To edit it", "To allow the script to run"], "a": 3, "e": "Without x it is just a text file."}, {"q": "How do you run a script in the current folder?", "o": ["run myscript", "./myscript.sh", "myscript.exe", "open myscript.sh"], "a": 1, "e": "./ means here."}]}, "lang.bash.1.7": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which command shows free disk space in a readable format?", "o": ["df -h", "ls -h", "free -d", "du -x"], "a": 0, "e": "-h means human readable."}, {"q": "Which command makes a compressed archive of a folder?", "o": ["zip -r -x", "mv folder.zip", "tar -czf backup.tar.gz folder", "copy /z"], "a": 2, "e": "c create, z gzip, f file."}, {"q": "Why print messages with echo in a script?", "o": ["It is required", "To encrypt it", "So you can see what it did", "To make it faster"], "a": 2, "e": "It helps when something goes wrong."}]}, "lang.bash.2.1": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which line correctly creates a variable?", "o": ["set user admin", "$user=admin", "user = \"admin\"", "user=\"admin\""], "a": 3, "e": "No spaces around =."}, {"q": "What is $1 in a script?", "o": ["The script name", "The user ID", "The first argument", "The exit code"], "a": 2, "e": "$0 is the script name."}, {"q": "How do you save the output of date in a variable?", "o": ["now=%date%", "now=date()", "now=<date>", "now=$(date)"], "a": 3, "e": "Command substitution."}]}, "lang.bash.2.2": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which test checks that a file exists?", "o": ["[ -z file ]", "[ -d file ]", "[ -f file ]", "[ -x file ] only"], "a": 2, "e": "-d checks a folder."}, {"q": "Which operator compares numbers for equality?", "o": ["-eq", "=~", "==", "-is"], "a": 0, "e": "= compares strings."}, {"q": "How does an if block end?", "o": ["fi", "done", "end", "endif"], "a": 0, "e": "Loops end with done."}]}, "lang.bash.2.3": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "How do you call a function named backup with one argument?", "o": ["call backup(/home)", "function backup /home", "backup.run /home", "backup /home"], "a": 3, "e": "Like a normal command."}, {"q": "Why use local inside a function?", "o": ["To keep the variable inside the function", "To encrypt it", "To make it global", "To speed it up"], "a": 0, "e": "Avoids side effects."}, {"q": "What does return 0 mean?", "o": ["Success", "Zero output", "Infinite loop", "Failure"], "a": 0, "e": "Non-zero means an error."}]}, "lang.bash.2.4": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which command searches for text inside files?", "o": ["grep", "find", "cut", "sort"], "a": 0, "e": "find searches for files themselves."}, {"q": "What does sort | uniq -c do?", "o": ["Finds files", "Sorts by size only", "Deletes the file", "Counts how many times each line appears"], "a": 3, "e": "uniq needs sorted input."}, {"q": "Which finds .log files changed in the last day?", "o": ["find /var/log -name \"*.log\" -mtime -1", "grep -mtime 1 *.log", "cut -f log", "ls -find log"], "a": 0, "e": "-mtime -1 = less than a day."}]}, "lang.bash.2.5": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "What does */5 * * * * mean?", "o": ["At 5 o'clock", "On the 5th of the month", "Every 5 minutes", "Every 5 hours"], "a": 2, "e": "*/5 in the minute field."}, {"q": "Which command lists your cron jobs?", "o": ["atq -c", "systemctl cron", "cron --show", "crontab -l"], "a": 3, "e": "crontab -e edits them."}, {"q": "Why use full paths in cron jobs?", "o": ["To encrypt the job", "cron has a minimal PATH", "It is faster", "It is required by Bash"], "a": 1, "e": "Commands may not be found otherwise."}]}, "lang.bash.3.1": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "What does set -u do?", "o": ["Runs as root", "Stops on unset variables", "Prints every command", "Ignores errors"], "a": 1, "e": "Catches typos in variable names."}, {"q": "Which exit code means success?", "o": ["127", "255", "1", "0"], "a": 3, "e": "Non-zero means failure."}, {"q": "What is trap used for?", "o": ["Scheduling jobs", "Catching viruses", "Running cleanup when the script exits or is stopped", "Opening ports"], "a": 2, "e": "For example deleting temp files."}]}, "lang.bash.3.2": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which command shows live CPU and memory usage per process?", "o": ["ls -p", "top", "df", "ps -l only"], "a": 1, "e": "htop is a friendlier version."}, {"q": "What does kill -9 do?", "o": ["Pauses a process", "Restarts the computer", "Lists processes", "Forces a process to stop immediately"], "a": 3, "e": "Try plain kill first."}, {"q": "How do you start a command in the background?", "o": ["Add & at the end", "Add | at the end", "Use sudo", "Use >>"], "a": 0, "e": "jobs lists background jobs."}]}, "lang.bash.3.3": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which tool is best for printing a specific column?", "o": ["sed", "cat", "awk", "touch"], "a": 2, "e": "$1 is the first field."}, {"q": "What does sed 's/error/ERROR/g' do?", "o": ["Counts errors", "Replaces every 'error' with 'ERROR'", "Finds files", "Deletes the file"], "a": 1, "e": "g = global, every match."}, {"q": "Which pipeline counts how often each IP appears?", "o": ["awk '{print $1}' log | sort | uniq -c", "sed -n log", "cut log | wc", "grep -c log"], "a": 0, "e": "Sort first, then count."}]}, "lang.bash.3.4": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which command creates an SSH key pair?", "o": ["sshd -k", "ssh-keygen", "ssh-copy-id", "scp -k"], "a": 1, "e": "The .pub file is the public key."}, {"q": "Which part of the key pair can be shared?", "o": ["The public key", "Both", "The private key", "Neither"], "a": 0, "e": "Never share the private key."}, {"q": "Which command copies a file to a remote server over SSH?", "o": ["ftp file", "rsync -ftp", "cp file server", "scp file user@server:/path"], "a": 3, "e": "rsync also works over SSH."}]}, "lang.bash.3.5": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which command checks if the nginx service is running?", "o": ["ps nginx --check", "systemctl is-active nginx", "nginx -running", "service nginx list"], "a": 1, "e": "Returns active or inactive."}, {"q": "Why keep only the last N backups?", "o": ["To hide files", "To avoid filling the disk", "It is required by tar", "To make backups faster"], "a": 1, "e": "Called rotation."}, {"q": "Which runs the health check every hour?", "o": ["An alias", "sudo", "A pipe", "A cron job"], "a": 3, "e": "For example 0 * * * *."}]}, "lang.bash.3.6": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Which tool reads and filters JSON in Bash?", "o": ["awk -j", "jq", "grep -json", "sed -J"], "a": 1, "e": "jq '.field' prints a field."}, {"q": "Which curl option adds a header?", "o": ["-L", "-H", "-X", "-o"], "a": 1, "e": "-X sets the method."}, {"q": "Where should an API token be stored?", "o": ["In the file name", "Hard-coded in the script", "In an environment variable or secret store, not in the script", "In a public GitHub repo"], "a": 2, "e": "Scripts get shared and committed."}]}, "lang.bash.3.7": {"type": "mcq", "color": "#3a8a2f", "title": "Bash check", "items": [{"q": "Why quote variables like \"$file\"?", "o": ["Spaces and special characters will not break the command", "To encrypt the value", "Bash requires it for numbers", "It makes scripts faster"], "a": 0, "e": "Unquoted variables split on spaces."}, {"q": "Which tool finds common mistakes in shell scripts?", "o": ["cron", "top", "ShellCheck", "jq"], "a": 2, "e": "Use it before deploying a script."}, {"q": "Why avoid eval?", "o": ["It can run injected commands", "It is slow", "It only works on Windows", "It deletes files"], "a": 0, "e": "User input could become code."}]}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();

/* CMD / Batch language course: summaries and quizzes */
(function () { var S = {"lang.cmd.1.1": {"s": "The Command Prompt (cmd.exe) is the classic Windows text interface: you type a command and press Enter. Open it from Start (type cmd), or Run as administrator for admin tasks. The prompt shows the current folder (C:\\Users\\name>). Useful first commands: ver, cls, help, and command /? to see help for any command.", "k": ["cmd.exe, the Windows command line", "Open normally or as administrator", "The prompt shows the current folder", "help and command /?"]}, "lang.cmd.1.2": {"s": "dir lists the files and folders in the current folder (dir /a shows hidden ones, dir /s searches subfolders). cd moves between folders: cd Documents, cd .. to go up, cd \\ to the root, and cd /d D:\\Data to change drive and folder. Typing a drive letter like D: switches drive. Press Tab to complete names.", "k": ["dir, dir /a, dir /s", "cd folder, cd .., cd \\", "cd /d to change drive", "Tab completion"]}, "lang.cmd.1.3": {"s": "Manage files from CMD: md (mkdir) creates a folder, rd /s removes a folder and its contents, copy copies files, move moves them, ren renames and del deletes files (del /q quietly, wildcards like *.tmp). xcopy and robocopy copy whole folder trees. Deleted files do not go to the Recycle Bin, so be careful.", "k": ["md and rd /s", "copy, move, ren", "del and wildcards like *.tmp", "robocopy for whole folders"]}, "lang.cmd.1.4": {"s": "Environment variables store settings such as %USERNAME%, %COMPUTERNAME%, %TEMP% and %PATH%. echo %VAR% shows one, set lists them all. PATH is the list of folders Windows searches to find programs, so a tool works from any folder once its folder is in PATH. setx saves a variable permanently; set only changes the current window.", "k": ["%USERNAME%, %TEMP%, %COMPUTERNAME%", "echo %VAR% and set", "PATH: where Windows finds programs", "set (this window) vs setx (permanent)"]}, "lang.cmd.1.5": {"s": "Network commands for support: ipconfig shows IP settings (ipconfig /all for details, /release and /renew for DHCP, /flushdns to clear the DNS cache). ping tests if a host answers, tracert shows each router on the way, and nslookup asks DNS for a name's IP address.", "k": ["ipconfig, /all, /release, /renew, /flushdns", "ping to test reachability", "tracert to see the path", "nslookup to test DNS"]}, "lang.cmd.1.6": {"s": "System information commands: hostname shows the computer name, systeminfo shows the Windows version, install date, RAM and patches, whoami shows the signed-in user (whoami /groups for groups), tasklist lists running processes and wmic or Get-CimInstance give hardware details. Pipe long output to more or find to read it.", "k": ["hostname and whoami", "systeminfo for OS, RAM, patches", "tasklist for running programs", "| more and | find to read long output"]}, "lang.cmd.1.7": {"s": "A batch file is a text file of CMD commands saved with the .bat or .cmd extension. Write it in Notepad, start with @echo off so commands are not printed, add your commands, save it as name.bat (All Files type) and run it by double-clicking or typing its name. Add pause at the end to keep the window open.", "k": ["Text file with .bat or .cmd", "@echo off at the top", "Save as All Files in Notepad", "Run by name or double-click; pause"]}, "lang.cmd.2.1": {"s": "Core batch commands: echo prints text (echo. prints an empty line), rem or :: adds comments, pause waits for a key, call runs another batch file and comes back, and start opens a program or new window without waiting. title and color change the window, and cls clears it.", "k": ["echo and echo.", "rem and :: comments", "pause, cls, title, color", "call vs start"]}, "lang.cmd.2.2": {"s": "Variables in batch: set name=value (no spaces around =) and use %name%. set /p name=Enter your name: asks the user, and set /a does maths (set /a total=5+3). Scripts receive parameters as %1 to %9; %0 is the script itself and %* is all of them. Use setlocal so variables stay inside the script.", "k": ["set name=value and %name%", "set /p for input", "set /a for maths", "%1 to %9, %0, %*"]}, "lang.cmd.2.3": {"s": "Decisions and loops: IF compares values (if \"%choice%\"==\"1\"), checks files (if exist file) and error levels; use ( ) for blocks and else. FOR loops over files or numbers (for %%f in (*.txt) do …, for /l %%i in (1,1,5) do …). GOTO jumps to a :label, which is how simple menus are built.", "k": ["IF ==, IF EXIST, IF … ELSE", "FOR %%f over files", "FOR /L for number ranges", "GOTO :label for menus"]}, "lang.cmd.2.4": {"s": "Batch can read and search text files: type shows a file, find searches for text (find /i \"error\" log.txt, find /c to count), findstr searches with more options and simple patterns, sort orders lines, and for /f reads a file line by line or splits lines into tokens with delims.", "k": ["type to show a file", "find and find /c", "findstr for patterns", "for /f to read lines and tokens"]}, "lang.cmd.2.5": {"s": "Every command sets an error level: 0 means success, other numbers mean failure. Check it with if errorlevel 1 (1 or higher) or if %errorlevel% neq 0. && runs the next command only if the previous worked, || only if it failed. exit /b 1 ends a script with an error code for the caller.", "k": ["0 = success, non-zero = error", "if errorlevel 1 / %errorlevel%", "&& on success, || on failure", "exit /b with a code"]}, "lang.cmd.2.6": {"s": "Admin commands from CMD: net user manages local accounts (net user name /add, /active:no), net localgroup adds users to groups, net use maps network drives (net use Z: \\\\server\\share), sc query and sc start/stop control services, tasklist finds processes and taskkill /im app.exe /f ends them. Many need an admin window.", "k": ["net user and net localgroup", "net use to map drives", "sc query / start / stop", "tasklist and taskkill /f"]}, "lang.cmd.3.1": {"s": "Support teams automate repeated fixes with batch scripts: clear temp folders, flush DNS and renew IP, restart the print spooler, map standard drives, collect system info into a file for a ticket, or check disk space. Keep scripts simple, ask before deleting and show clear messages.", "k": ["Clear temp files", "Network reset: flushdns, release, renew", "Restart services like the spooler", "Collect info for tickets"]}, "lang.cmd.3.2": {"s": "Logging makes scripts traceable: > writes output to a file, >> appends, 2> sends errors and 2>&1 sends both to the same file. Build dated log names from %date% and %time% (or wmic/powershell for a safe format) so each run keeps its own log, and write a start and end line with the result.", "k": ["> and >>", "2> and 2>&1", "Dated log file names", "Start, end and result lines"]}, "lang.cmd.3.3": {"s": "Task Scheduler runs scripts automatically. Use the GUI to create a basic task, or the command line: schtasks /create /tn \"Cleanup\" /tr C:\\Scripts\\cleanup.bat /sc daily /st 02:00. /ru SYSTEM runs it without a logged-in user, schtasks /query lists tasks and /run starts one now. Use full paths and logs.", "k": ["Task Scheduler GUI", "schtasks /create /tn /tr /sc /st", "/ru SYSTEM, /query, /run", "Full paths and logging"]}, "lang.cmd.3.4": {"s": "Batch is still great for quick, simple tasks and old systems. PowerShell is better when you need objects instead of text, error handling with try/catch, remote management, working with Active Directory, the registry, APIs or cloud services, and anything complex. Many teams keep small .bat launchers that call PowerShell scripts.", "k": ["Batch: quick, simple, everywhere", "PowerShell: objects, try/catch, remoting", "AD, APIs and cloud need PowerShell", "A .bat can launch a .ps1"]}, "lang.cmd.3.5": {"s": "Common batch mistakes: spaces around = in set, missing quotes around paths with spaces, using %f instead of %%f in scripts, variables inside ( ) blocks not updating (use setlocal enabledelayedexpansion and !var!), relative paths, missing exit codes and hidden errors because of @echo off. Debug with echo on, pause and echo of variables.", "k": ["No spaces in set name=value", "Quote paths with spaces", "%%f in scripts, delayed expansion !var!", "Debug with echo on and pause"]}}; var Q = {"lang.cmd.1.1": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "How do you get help for the dir command?", "o": ["help.exe dir", "dir --help only", "man dir", "dir /?"], "a": 3, "e": "/? works for almost every command."}, {"q": "Why run CMD as administrator?", "o": ["Some system commands need admin rights", "It changes the colour", "It is faster", "It is required for ping"], "a": 0, "e": "For example sc, net user or some network changes."}, {"q": "Which command clears the screen?", "o": ["del", "clear", "cls", "reset"], "a": 2, "e": "clear is the Linux version."}]}, "lang.cmd.1.2": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which command goes up one folder?", "o": ["cd ..", "cd /", "dir ..", "up"], "a": 0, "e": "cd \\ goes to the root."}, {"q": "How do you show hidden files with dir?", "o": ["dir /hidden", "dir /a", "dir /h", "dir -a"], "a": 1, "e": "/a shows all attributes."}, {"q": "Which command changes to D:\\Data from C:?", "o": ["dir D:\\Data", "cd /d D:\\Data", "cd D:\\Data only", "move D:\\Data"], "a": 1, "e": "/d also changes the drive."}]}, "lang.cmd.1.3": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which command renames a file?", "o": ["rn", "ren", "move /r", "name"], "a": 1, "e": "ren old.txt new.txt."}, {"q": "What does del *.tmp do?", "o": ["Lists .tmp files", "Deletes the folder", "Moves .tmp files", "Deletes all .tmp files in the folder"], "a": 3, "e": "* matches any name."}, {"q": "Which tool is best for copying a whole folder tree?", "o": ["copy", "robocopy", "type", "ren"], "a": 1, "e": "It also resumes and mirrors."}]}, "lang.cmd.1.4": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "How do you show the current user's name?", "o": ["echo $USER", "set /user", "echo %USERNAME%", "whoami /path"], "a": 2, "e": "whoami also works."}, {"q": "What is PATH used for?", "o": ["Mapping drives", "Finding programs without typing their full folder", "Setting the time", "Storing passwords"], "a": 1, "e": "Folders are separated by ;."}, {"q": "Which command saves a variable permanently?", "o": ["setx", "path /keep", "echo", "set"], "a": 0, "e": "set lasts only for the current window."}]}, "lang.cmd.1.5": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which command clears the DNS cache?", "o": ["ping /flush", "nslookup /clear", "tracert /dns", "ipconfig /flushdns"], "a": 3, "e": "Useful after DNS changes."}, {"q": "Which command shows every hop to a website?", "o": ["tracert", "ipconfig", "ping", "hostname"], "a": 0, "e": "Each line is one router."}, {"q": "A user can ping 8.8.8.8 but not open websites. Which command helps next?", "o": ["cls", "nslookup", "ipconfig /release", "dir"], "a": 1, "e": "It checks name resolution."}]}, "lang.cmd.1.6": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which command shows the Windows version and installed updates?", "o": ["tasklist", "hostname", "ver /all", "systeminfo"], "a": 3, "e": "It lists hotfixes too."}, {"q": "Which command lists running processes?", "o": ["tasklist", "dir /p", "ps", "sc list"], "a": 0, "e": "taskkill stops them."}, {"q": "How do you read long output one page at a time?", "o": ["Add /page", "Add &more", "Add | more", "Add > more"], "a": 2, "e": "Space for next page."}]}, "lang.cmd.1.7": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "What does @echo off do?", "o": ["Turns off the screen", "Deletes echo", "Hides the commands while the script runs", "Stops the script"], "a": 2, "e": "Only the output is shown."}, {"q": "Which extension makes a batch file?", "o": [".exe", ".ps1", ".bat", ".sh"], "a": 2, "e": ".cmd works too."}, {"q": "Why add pause at the end?", "o": ["To run as admin", "To save the file", "To keep the window open so you can read the result", "To slow the CPU"], "a": 2, "e": "It waits for a key."}]}, "lang.cmd.2.1": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which command runs another batch file and then returns?", "o": ["goto", "call", "run", "start"], "a": 1, "e": "Without call, the first script stops."}, {"q": "How do you add a comment?", "o": ["// comment", "# comment", "-- comment", "rem or ::"], "a": 3, "e": "Comments are ignored when running."}, {"q": "What does start notepad do?", "o": ["Runs Notepad and waits", "Prints notepad", "Opens Notepad without waiting for it to close", "Deletes Notepad"], "a": 2, "e": "Good for launching apps."}]}, "lang.cmd.2.2": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which command asks the user to type something?", "o": ["input answer", "set /p answer=Question: ", "set /a answer", "read answer"], "a": 1, "e": "The text after = is the prompt."}, {"q": "How do you add two numbers in batch?", "o": ["echo 2+3", "set /a sum=2+3", "set sum=2+3", "calc 2+3"], "a": 1, "e": "/a means arithmetic."}, {"q": "What is %1 in a batch file?", "o": ["The current folder", "The error level", "The first line", "The first parameter given to the script"], "a": 3, "e": "%0 is the script name."}]}, "lang.cmd.2.3": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Inside a batch file, how is a FOR variable written?", "o": ["%f", "@f", "%%f", "$f"], "a": 2, "e": "%f only at the command line."}, {"q": "Which loop counts from 1 to 5?", "o": ["for %%i in 1..5", "loop 1 5", "while 1 to 5", "for /l %%i in (1,1,5) do …"], "a": 3, "e": "(start,step,end)."}, {"q": "What does goto menu do?", "o": ["Opens a menu window", "Ends the script", "Calls another file", "Jumps to the line :menu"], "a": 3, "e": "Labels start with a colon."}]}, "lang.cmd.2.4": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which command counts lines containing 'error'?", "o": ["dir /c error", "type /c log.txt", "sort /c error", "find /c \"error\" log.txt"], "a": 3, "e": "/i ignores case."}, {"q": "Which command reads a file line by line in a script?", "o": ["for /f", "goto", "call", "for /l"], "a": 0, "e": "tokens and delims split each line."}, {"q": "What is findstr better at than find?", "o": ["Copying folders", "Deleting files", "Searching several words and simple patterns", "Sorting files"], "a": 2, "e": "It supports regular expressions."}]}, "lang.cmd.2.5": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "What does command1 && command2 do?", "o": ["Runs both always", "Runs command2 only if command1 failed", "Runs them at the same time", "Runs command2 only if command1 succeeded"], "a": 3, "e": "|| is the opposite."}, {"q": "Which error level means success?", "o": ["-1", "0", "255", "1"], "a": 1, "e": "Anything else is an error."}, {"q": "How do you end a batch script with error code 2?", "o": ["quit /2", "return 2", "exit /b 2", "end 2"], "a": 2, "e": "/b exits only the script."}]}, "lang.cmd.2.6": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which command maps Z: to a shared folder?", "o": ["drive Z: share", "sc map Z:", "map Z: server", "net use Z: \\\\server\\share"], "a": 3, "e": "net use Z: /delete removes it."}, {"q": "Which command forcibly ends notepad?", "o": ["del notepad.exe", "taskkill /im notepad.exe /f", "tasklist /kill notepad", "sc stop notepad"], "a": 1, "e": "/f forces it."}, {"q": "Which command shows the state of the Spooler service?", "o": ["tasklist /svc only", "ping spooler", "net user spooler", "sc query spooler"], "a": 3, "e": "sc start and sc stop control it."}]}, "lang.cmd.3.1": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which commands fix many simple network issues?", "o": ["pause and echo", "ren and copy", "dir and cls", "ipconfig /release, /renew and /flushdns"], "a": 3, "e": "Often the first support step."}, {"q": "Why should a cleanup script ask before deleting?", "o": ["It makes it slower", "To use more memory", "Batch requires it", "Deleted files do not go to the Recycle Bin"], "a": 3, "e": "Use choice or set /p to confirm."}, {"q": "Which service restart fixes many stuck print jobs?", "o": ["Print Spooler", "Windows Update", "Themes", "DNS Client"], "a": 0, "e": "sc stop spooler, then sc start spooler."}]}, "lang.cmd.3.2": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "What does command >> log.txt 2>&1 do?", "o": ["Prints to screen only", "Overwrites the log with errors only", "Appends output and errors to log.txt", "Deletes the log"], "a": 2, "e": "2>&1 joins errors to output."}, {"q": "Which symbol overwrites a file?", "o": [">", "|", ">>", "&&"], "a": 0, "e": ">> appends."}, {"q": "Why put the date in a log file name?", "o": ["To hide the file", "So each run keeps its own log", "It is required", "To make it faster"], "a": 1, "e": "Old logs are not overwritten."}]}, "lang.cmd.3.3": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which option sets the schedule frequency?", "o": ["/tr", "/tn", "/ru", "/sc"], "a": 3, "e": "/tn is the name, /tr the program."}, {"q": "Which command runs a scheduled task immediately?", "o": ["sc start Cleanup", "schtasks /now", "schtasks /run /tn \"Cleanup\"", "start /task Cleanup"], "a": 2, "e": "Good for testing."}, {"q": "Why use full paths in scheduled scripts?", "o": ["It is faster", "The task may start in a different folder", "To encrypt the task", "Windows requires short names"], "a": 1, "e": "Relative paths often fail."}]}, "lang.cmd.3.4": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Which works with objects instead of plain text?", "o": ["Batch", "Notepad", "PowerShell", "CMD only"], "a": 2, "e": "Objects keep properties like Name and Status."}, {"q": "When is batch still a good choice?", "o": ["Small quick tasks and old systems", "Large error-handling projects", "Cloud API scripts", "Complex AD automation"], "a": 0, "e": "Keep it simple."}, {"q": "How can a batch file run a PowerShell script?", "o": ["powershell -File script.ps1", "ps script.ps1 only", "start .ps1 /bat", "call script.ps1"], "a": 0, "e": "Add -ExecutionPolicy Bypass if allowed."}]}, "lang.cmd.3.5": {"type": "mcq", "color": "#4b5563", "title": "CMD check", "items": [{"q": "Why does set name = John break the variable?", "o": ["Names must be numbers", "It is not a command", "set needs quotes", "The spaces become part of the name and value"], "a": 3, "e": "Use set name=John."}, {"q": "A variable does not change inside a FOR block. What fixes it?", "o": ["More pause commands", "Running as admin", "setlocal enabledelayedexpansion and !var!", "Using %%var%%"], "a": 2, "e": "%var% is read once per block."}, {"q": "How do you see each command while debugging?", "o": ["Add cls", "Use exit", "Turn echo on", "Remove pause"], "a": 2, "e": "@echo off hides them."}]}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();

/* AI Fundamentals (Intermediate Module 8): summaries and quizzes */
(function () { var S = {"ai.f.1": {"s": "Artificial intelligence (AI) means computers doing tasks that normally need human thinking. Machine learning is a part of AI where systems learn patterns from data instead of following hand-written rules. Deep learning uses many-layered neural networks and powers image, speech and language tools. Large language models (LLMs) like ChatGPT, Claude and Gemini are deep learning models trained on huge amounts of text to understand and write language.", "k": ["AI → machine learning → deep learning → LLMs", "Learning from data instead of rules", "Neural networks with many layers", "LLMs: ChatGPT, Claude, Gemini, Copilot"]}, "ai.f.2": {"s": "An LLM reads and writes text as tokens, small pieces of words. During training it reads huge amounts of text and learns to predict the next token; fine-tuning and human feedback then make it helpful and safer. When you ask a question it generates the answer one token at a time, choosing likely next words. The context window is how much text it can consider at once, and it has no live memory of the world unless given tools or documents.", "k": ["Tokens: pieces of words", "Training: predict the next token", "Fine-tuning and human feedback", "Context window and knowledge cutoff"]}, "ai.f.3": {"s": "A good prompt gives the AI what it needs: a role (act as an IT support engineer), context (the system, the error, what you tried), a clear task, and the format you want (steps, table, short answer). Give examples when helpful, ask it to think step by step for complex problems, and refine the prompt with follow-up questions instead of starting over.", "k": ["Role, context, task, format", "Include the exact error and what you tried", "Give examples", "Iterate with follow-ups"]}, "ai.f.4": {"s": "AI can sound confident and still be wrong. A hallucination is an invented fact, command, link or source that looks real. Bias comes from the training data and can make answers unfair or one-sided. Models also have a knowledge cutoff, can misread context and cannot check the real world on their own. Always verify important facts, commands and code in official documentation before you trust or run them.", "k": ["Hallucinations: confident but invented", "Bias from training data", "Knowledge cutoff and limits", "Verify before you trust or run"]}, "ai.f.5": {"s": "Treat public AI chats like a public place. Never paste passwords, API keys, customer personal data, internal IP addresses or confidential company documents into tools your company has not approved. Use the company's approved AI (for example Microsoft 365 Copilot with business data protection), remove or mask sensitive details, follow the AI policy and GDPR, and remember that you are responsible for what you share and what you use.", "k": ["No passwords, keys or personal data", "Use company-approved AI tools", "Mask sensitive details", "Follow the AI policy and GDPR"]}, "im12.lab": {"s": "In this lab you use AI to solve a real IT problem: a user cannot open websites. You describe the symptoms to an AI assistant with a clear prompt, follow its suggested checks (ipconfig, ping by IP, nslookup), find that DNS is the cause, verify the fix against official documentation, apply it safely and test again. Then you note what the AI got right, what it got wrong and how you checked it.", "k": ["Describe the problem with a clear prompt", "Run the suggested checks yourself", "Find the cause: DNS", "Verify the fix and note what AI got wrong"]}}; var Q = {"ai.f.1": {"type": "mcq", "color": "#e879f9", "title": "AI check", "items": [{"q": "How does machine learning differ from normal programs?", "o": ["It learns patterns from data instead of fixed rules", "It only works offline", "It needs no computer", "It cannot make mistakes"], "a": 0, "e": "Rules are learned, not written by hand."}, {"q": "What is deep learning based on?", "o": ["Simple if-then rules", "Neural networks with many layers", "Databases only", "Spreadsheets"], "a": 1, "e": "The layers learn features step by step."}, {"q": "Which of these is an LLM?", "o": ["Claude", "Wireshark", "Excel", "Windows"], "a": 0, "e": "Also ChatGPT, Gemini and others."}]}, "ai.f.2": {"type": "mcq", "color": "#e879f9", "title": "AI check", "items": [{"q": "What is a token?", "o": ["A password", "A small piece of text the model reads and writes", "A type of GPU", "A network packet"], "a": 1, "e": "Roughly ¾ of a word on average."}, {"q": "What does an LLM learn to do during training?", "o": ["Store every web page", "Run Windows commands", "Search Google live", "Predict the next token"], "a": 3, "e": "Generation repeats that prediction."}, {"q": "What is the context window?", "o": ["The training time", "How much text the model can consider at once", "The size of the screen", "The number of users"], "a": 1, "e": "Long documents may not fit."}]}, "ai.f.3": {"type": "mcq", "color": "#e879f9", "title": "AI check", "items": [{"q": "Which prompt is best?", "o": ["Fix my computer", "Why Windows bad", "As an IT support engineer, explain this Windows error 0x80070005 when installing updates; I already restarted. Give 5 steps.", "Error help"], "a": 2, "e": "It has role, context, task and format."}, {"q": "Why include what you already tried?", "o": ["It makes answers shorter only", "To hide the error", "So the AI does not repeat useless steps", "It is required"], "a": 2, "e": "Context improves the answer."}, {"q": "The first answer is not quite right. What should you do?", "o": ["Give up", "Start a new chat every time", "Refine it with a follow-up message", "Type the same prompt again"], "a": 2, "e": "Iteration is normal."}]}, "ai.f.4": {"type": "mcq", "color": "#e879f9", "title": "AI check", "items": [{"q": "What is an AI hallucination?", "o": ["A slow response", "An image filter", "A security patch", "A confident answer that is made up"], "a": 3, "e": "It can invent commands or links."}, {"q": "Where does AI bias come from?", "o": ["The monitor colour", "The internet speed", "The user's keyboard", "The data it was trained on"], "a": 3, "e": "Unbalanced data gives unbalanced answers."}, {"q": "An AI gives you a PowerShell command to delete files. What should you do first?", "o": ["Ignore all AI forever", "Run it on production right away", "Share it with everyone", "Check it in the documentation and test it safely"], "a": 3, "e": "Verify, then test in a safe place."}]}, "ai.f.5": {"type": "mcq", "color": "#e879f9", "title": "AI check", "items": [{"q": "Which is safe to paste into a public AI chat?", "o": ["A generic error message with names and IPs removed", "An internal contract", "Your admin password", "A customer list with emails"], "a": 0, "e": "Mask anything sensitive."}, {"q": "Why use the company-approved AI tool?", "o": ["It cannot make mistakes", "It has data protection agreed by the company", "It needs no login", "It is always faster"], "a": 1, "e": "Public tools may store or train on your data."}, {"q": "Who is responsible for what you share with an AI tool?", "o": ["The internet provider", "You", "Nobody", "The AI"], "a": 1, "e": "Follow your company policy."}]}, "im12.lab": {"type": "mcq", "color": "#e879f9", "title": "AI check", "items": [{"q": "Ping 8.8.8.8 works but websites do not open. What does that point to?", "o": ["DNS", "A broken cable", "No power", "A full disk"], "a": 0, "e": "IP works, name resolution fails."}, {"q": "Which command tests whether a name resolves?", "o": ["nslookup", "cls", "dir", "taskkill"], "a": 0, "e": "It asks the DNS server."}, {"q": "Before applying an AI-suggested fix you should…", "o": ["Apply it to every PC at once", "Delete logs", "Skip testing", "Check it against official documentation"], "a": 3, "e": "Trust, but verify."}]}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();

(function () { var S = {"im2.9": {"s": "The CMD commands admins use every day. ipconfig (and /all) shows IP settings; ping, tracert and nslookup test connections and DNS, and ipconfig /flushdns clears the DNS cache. hostname, whoami and systeminfo describe the computer. tasklist and taskkill /IM name /F manage processes, net user and net localgroup manage local accounts, and net stop / net start (or sc query) control services, like restarting the Print Spooler. A batch file (.bat, starting with @echo off and ending with pause) runs these commands in order, and > or >> saves the output to a report for a ticket.", "k": ["Network: ipconfig, ping, tracert, nslookup, /flushdns", "Computer: hostname, whoami, systeminfo", "tasklist/taskkill, net user, net localgroup, net stop/start, sc", "Batch file: @echo off, pause, > and >> to save output"]}}; var Q = {"im2.9": {"type": "mcq", "color": "#38bdf8", "title": "Check what you learned", "items": [{"q": "Which command shows the MAC address and DNS servers too?", "o": ["hostname", "ping /all", "ipconfig", "ipconfig /all"], "a": 3, "e": "Plain ipconfig shows IP, mask and gateway."}, {"q": "How do you force Notepad to close from CMD?", "o": ["del notepad.exe", "tasklist notepad", "net stop notepad", "taskkill /IM notepad.exe /F"], "a": 3, "e": "/F forces a hung program closed."}, {"q": "What is the classic fix for a stuck print queue?", "o": ["net user /add", "net stop spooler, then net start spooler", "ipconfig /flushdns", "systeminfo"], "a": 1, "e": "It restarts the Print Spooler service."}, {"q": "Why save a batch file with Save as type: All files in Notepad?", "o": ["To run as admin", "To make it smaller", "It is required for pause", "Otherwise Notepad adds .txt and it will not run"], "a": 3, "e": "The name must end in .bat."}, {"q": "What does ipconfig > report.txt do?", "o": ["Deletes report.txt", "Writes the output into report.txt", "Sends it by email", "Prints it twice"], "a": 1, "e": ">> adds to the end instead."}]}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();

/* PowerShell language course: summaries and quizzes */
(function () { var S = {"lang.powershell.1.1": {"s": "PowerShell is Microsoft's command-line shell and scripting language for Windows (it also runs on Linux and macOS). Unlike the old Command Prompt it works with objects, not only text, which makes it far more powerful for IT work. Open it from Start or from Windows Terminal; right-click and choose Run as administrator for admin tasks. First commands: Get-Date shows the date and time, Get-Host shows the PowerShell version and Clear-Host clears the screen.", "k": ["Shell and scripting language by Microsoft", "Works with objects, not only text", "Open it normally or as administrator", "Get-Date, Get-Host, Clear-Host"]}, "im2.11": {"s": "PowerShell commands are called cmdlets and follow a Verb-Noun pattern, such as Get-Process or Set-Location. Get-Location shows where you are, Get-ChildItem lists files and folders and Set-Location changes folder. Parameters start with a dash (Get-ChildItem -Path C:\\Windows) and can use full or short paths. Press Tab to complete names, and use aliases like ls, dir and cd as shortcuts.", "k": ["Verb-Noun pattern: Get-Process, Set-Location", "Get-Location, Get-ChildItem, Set-Location", "Parameters start with a dash", "Tab completion and aliases (ls, dir, cd)"]}, "lang.powershell.1.3": {"s": "You do not need to memorize every cmdlet. Get-Command finds commands, and wildcards help: Get-Command *service*. Commands use approved verbs such as Get, Set, New and Remove. Get-Help shows how a cmdlet works; add -Examples for samples, or read about_ topics for concepts. Get-Member shows the properties and methods of the objects a command returns. Update-Help downloads the latest help files.", "k": ["Get-Command finds commands, wildcards work", "Approved verbs: Get, Set, New, Remove", "Get-Help -Examples and about_ topics", "Get-Member shows properties and methods"]}, "lang.powershell.1.4": {"s": "In PowerShell a command returns objects, not plain text. An object has properties (like Name or CPU) and methods. The pipeline | passes the output objects of one command into the next. Sort-Object orders them, Select-Object picks properties or the first items, and Measure-Object counts or sums them. Inside a pipeline, $_ means the current object. You can save results in a variable to use later.", "k": ["Commands return objects with properties", "The pipeline | sends objects to the next command", "Sort-Object, Select-Object, Measure-Object", "$_ is the current object"]}, "lang.powershell.1.7": {"s": "Where-Object keeps only the objects that match a condition, using operators like -eq, -gt, -like and -match. Filter early and format at the end, because Format-* cmdlets turn objects into display text and should be the last step. Sort-Object orders results, and -Unique removes duplicates. Format-Table shows columns, Format-List shows all properties of each item, and Out-GridView opens a window you can search and sort.", "k": ["Where-Object with -eq, -gt, -like", "Filter early, format at the end", "Sort-Object and -Unique", "Format-Table, Format-List, Out-GridView"]}, "lang.powershell.1.5": {"s": "A variable starts with $ and stores a value: $name = \"Server01\". It can hold text, numbers, true/false values or the result of a command. PowerShell understands sizes such as 1KB, 1MB and 1GB. Assignment shortcuts include += and ++. Comparison operators are -eq, -ne, -gt, -lt and -like; logical operators are -and, -or and -not. Special variables include $true, $false, $null and $_.", "k": ["Variables start with $", "Store text, numbers and command results", "Comparison: -eq -ne -gt -lt -like", "Logical: -and -or -not, and $true, $false, $null"]}, "im2.12": {"s": "A script is a text file with the extension .ps1 that holds PowerShell commands to run in order. Write it in VS Code or any editor. If running it gives an execution policy error, check Get-ExecutionPolicy and allow local scripts for your user with Set-ExecutionPolicy RemoteSigned -Scope CurrentUser. Use # for comments. A simple script can build a computer report or clean old files, and Out-File or Export-Csv saves the output.", "k": ["A script is a .ps1 text file", "Write it in VS Code and run it from PowerShell", "Execution policy error: RemoteSigned for the current user", "# comments and Out-File to save output"]}, "lang.powershell.2.6": {"s": "Strings can be changed with methods like ToUpper(), Replace() and Split(). Double quotes expand variables (\"Hello $name\") while single quotes do not. An array holds a list: $list = 1,2,3; you read an item by index starting at 0 ($list[0]) and loop over it with foreach. A hash table stores key-value pairs: @{ Name = \"Anna\"; Age = 30 }. Cast it with [PSCustomObject] to get a real object.", "k": ["String methods and double vs single quotes", "Arrays: index starts at 0", "Hash table: @{ key = value }", "[PSCustomObject] turns a hash table into an object"]}, "lang.powershell.2.1": {"s": "if, elseif and else run code depending on a condition: if ($disk -lt 10) { ... }. switch is cleaner when one value has many possible choices. foreach loops over every item in a list, ForEach-Object does the same inside a pipeline, for repeats a set number of times and while repeats as long as a condition is true. break leaves a loop early and continue skips to the next item.", "k": ["if, elseif, else", "switch for many choices", "foreach, ForEach-Object, for, while", "break and continue"]}, "lang.powershell.2.2": {"s": "A function groups commands under a name so you can reuse them: function Get-Report { ... }. A param() block defines parameters, which can have a type ([int]), a default value and Mandatory to force the caller to supply them. Functions return whatever they output, and can accept pipeline input. Variables inside a function have local scope. Add comment-based help and keep functions in a script or module file so you can load them.", "k": ["function Name { param(...) ... }", "Types, default values and Mandatory", "Output is returned; pipeline input works", "Local scope and comment-based help"]}, "lang.powershell.2.3": {"s": "PowerShell treats many things as drives: C:, the registry (HKLM:, HKCU:), certificates and more, so the same cmdlets work on all of them. New-Item creates files and folders, Get-Content reads, Set-Content and Add-Content write, Copy-Item, Move-Item, Rename-Item and Remove-Item manage them. Use -WhatIf to preview a delete first. In the registry, Get-ItemProperty reads a value and Set-ItemProperty changes it; back up before changing.", "k": ["Drives: C:, HKLM:, HKCU:", "New-Item, Get-Content, Set-Content, Add-Content", "Copy-Item, Move-Item, Rename-Item, Remove-Item", "Get-ItemProperty and Set-ItemProperty for the registry"]}, "lang.powershell.2.4": {"s": "Get-Process lists running programs; sort by CPU or memory to find heavy ones. Start-Process starts a program and Stop-Process ends one by name or Id. Get-Service lists services, can be filtered with Where-Object, and Start-Service, Stop-Service and Restart-Service control them. Set-Service changes the startup type (Automatic, Manual, Disabled). Check dependencies first, and a simple script can detect a stopped service and restart it.", "k": ["Get-Process, Start-Process, Stop-Process", "Get-Service, Start-Service, Restart-Service", "Set-Service -StartupType", "A self-healing script restarts stopped services"]}, "lang.powershell.2.5": {"s": "PowerShell has terminating errors, which stop the command, and non-terminating errors, which print a message and continue. try/catch only catches terminating errors, so add -ErrorAction Stop to make a command's error catchable. The code in catch runs on failure, and $_ holds the error. finally always runs, which is good for cleanup. You can catch a specific error type and use throw to raise your own error.", "k": ["Terminating vs non-terminating errors", "-ErrorAction Stop", "try { } catch { } finally { }", "throw raises your own error"]}, "lang.powershell.2.7": {"s": "Read the error message first: it names the line and the command. Write-Verbose and Write-Debug add extra output that you turn on with -Verbose or -Debug. In VS Code you can set breakpoints, run step by step and watch variable values. For logs, write a small function that adds a time stamp and message to a file, and use Start-Transcript to record everything shown in the session. PowerShell activity can also be seen in the Windows Event Viewer.", "k": ["Read the error message and line number", "Write-Verbose and Write-Debug", "VS Code breakpoints and stepping", "Log function, Start-Transcript, Event Viewer"]}, "lang.powershell.3.1": {"s": "Adding [CmdletBinding()] turns a function into an advanced function with common parameters such as -Verbose. Parameter validation like [ValidateSet()] and [ValidateRange()] rejects bad input early. The begin, process and end blocks handle pipeline input, and SupportsShouldProcess adds -WhatIf and -Confirm for risky actions. Save functions in a .psm1 file to make a module, import it with Import-Module, describe it in a manifest (.psd1) and share it on the PowerShell Gallery.", "k": ["[CmdletBinding()] and common parameters", "[ValidateSet()], [ValidateRange()]", "begin / process / end and SupportsShouldProcess", "Module .psm1, manifest .psd1, PowerShell Gallery"]}, "lang.powershell.3.2": {"s": "PowerShell remoting lets you manage other computers from your desk. On Windows it uses WinRM; enable it with Enable-PSRemoting. Enter-PSSession opens an interactive session on one computer, like logging in. Invoke-Command runs a command or script block on one or many computers at once and returns the results. You can reuse sessions with New-PSSession, supply credentials with Get-Credential, and remoting also works over SSH.", "k": ["WinRM and Enable-PSRemoting", "Enter-PSSession for one computer", "Invoke-Command for many computers", "Sessions, credentials and remoting over SSH"]}, "lang.powershell.3.3": {"s": "The ActiveDirectory module adds cmdlets for domain work, installed with RSAT. Get-ADUser finds users, New-ADUser creates them, Set-ADUser changes them and Set-ADAccountPassword resets a password. Groups use Get-ADGroup and Add-ADGroupMember. Import-Csv lets you create many users from one file with a loop. Reports on stale accounts and computers use Search-ADAccount -AccountInactive or filters on LastLogonDate.", "k": ["ActiveDirectory module (RSAT)", "Get-ADUser, New-ADUser, Set-ADUser", "Add-ADGroupMember and password reset", "Import-Csv for bulk users, reports on old accounts"]}, "lang.powershell.3.4": {"s": "A scheduled task has three parts: an action (what to run), a trigger (when) and settings or a principal (who runs it). Create them with New-ScheduledTaskAction, New-ScheduledTaskTrigger and then Register-ScheduledTask. Test with Start-ScheduledTask, change with Set-ScheduledTask and remove with Unregister-ScheduledTask. A script that runs alone must not ask questions, should use full paths and should write a log, for example a morning report.", "k": ["Action, trigger and settings", "New-ScheduledTaskAction / Trigger, Register-ScheduledTask", "Start-, Set- and Unregister-ScheduledTask", "Unattended scripts: full paths and logs"]}, "lang.powershell.3.5": {"s": "The execution policy (Restricted, AllSigned, RemoteSigned, Unrestricted) decides which scripts can run, but it is a safety belt, not a security boundary. Files from the internet carry a mark; after reading the code, Unblock-File removes it. Signing scripts proves who wrote them. Never store passwords in a script; use Get-Credential or a secret store. Follow least privilege, turn on script block logging and know that Constrained Language Mode limits what scripts can do.", "k": ["Execution policy is not a security boundary", "Internet mark and Unblock-File (after reading the code)", "Sign scripts and never store passwords", "Least privilege, logging, Constrained Language Mode"]}}, Q = {"lang.powershell.1.1": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "What is the main difference between PowerShell and CMD?", "o": ["PowerShell has no commands", "PowerShell works with objects, not only text", "CMD is newer", "They are the same"], "a": 1, "e": "Objects carry properties you can filter and sort."}, {"q": "How do you open PowerShell with admin rights?", "o": ["Type admin in the prompt", "Double-click it", "Right-click it and choose Run as administrator", "It always runs as admin"], "a": 2, "e": "Admin tasks need an elevated window."}, {"q": "Which command shows the current date and time?", "o": ["Get-Date", "Show-Time", "Clear-Host", "Get-Host"], "a": 0, "e": "Get-Host shows the PowerShell version instead."}]}, "im2.11": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "What pattern do cmdlet names follow?", "o": ["Noun only", "Verb-Noun", "Number-Letter", "Random words"], "a": 1, "e": "For example Get-Service."}, {"q": "Which cmdlet lists the files in a folder?", "o": ["Get-Location", "Set-Location", "Get-ChildItem", "Clear-Host"], "a": 2, "e": "The aliases dir and ls point to it."}, {"q": "What does the Tab key do?", "o": ["Closes the window", "Completes a command or path name", "Runs as administrator", "Clears the screen"], "a": 1, "e": "Press it again to cycle through matches."}]}, "lang.powershell.1.3": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which cmdlet finds commands whose name contains service?", "o": ["Get-Command *service*", "Find-Service", "Get-Help service", "Show-Commands"], "a": 0, "e": "The * is a wildcard."}, {"q": "How do you see usage examples for a cmdlet?", "o": ["Get-Help Get-Process -Examples", "Get-Example Get-Process", "Run it twice", "Get-Member Get-Process"], "a": 0, "e": "-Examples shows sample commands."}, {"q": "What does Get-Member show?", "o": ["Active Directory members", "The properties and methods of an object", "Installed programs", "Network members"], "a": 1, "e": "Pipe any command into it."}]}, "lang.powershell.1.4": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "What does the pipeline | do?", "o": ["Closes PowerShell", "Sends the output of one command into the next", "Deletes the output", "Saves a file"], "a": 1, "e": "Each step receives objects, not text."}, {"q": "Which cmdlet picks only some properties or the first items?", "o": ["Sort-Object", "Measure-Object", "Select-Object", "Get-Member"], "a": 2, "e": "Example: Select-Object -First 5."}, {"q": "What does $_ mean inside a pipeline?", "o": ["The last error", "The current object", "A hidden file", "An empty value"], "a": 1, "e": "It lets you refer to each item in turn."}]}, "lang.powershell.1.7": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which cmdlet keeps only objects that match a condition?", "o": ["Where-Object", "Select-String", "Sort-Object", "Out-File"], "a": 0, "e": "Example: Where-Object CPU -gt 100."}, {"q": "Why should Format-Table be the last step of a pipeline?", "o": ["It is slower", "It turns objects into display text", "It deletes data", "It needs admin rights"], "a": 1, "e": "After formatting you cannot filter by properties."}, {"q": "Which cmdlet opens a window you can search and sort?", "o": ["Format-List", "Out-GridView", "Get-Window", "Show-Table"], "a": 1, "e": "It needs a desktop session."}]}, "lang.powershell.1.5": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "How do you create a variable called name?", "o": ["var name", "$name = \"Anna\"", "name := Anna", "set name"], "a": 1, "e": "Variables always start with $."}, {"q": "Which operator tests if two values are equal?", "o": ["=", "==", "-eq", "-is"], "a": 2, "e": "A single = assigns a value."}, {"q": "What is $null?", "o": ["Zero", "An empty or missing value", "An error", "A text string"], "a": 1, "e": "It means there is no value."}]}, "im2.12": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "What extension does a PowerShell script have?", "o": [".ps1", ".bat", ".sh", ".cmd"], "a": 0, "e": "Batch files use .bat."}, {"q": "A script will not run because of the execution policy. What is a common safe fix for your own user?", "o": ["Delete the script", "Set-ExecutionPolicy RemoteSigned -Scope CurrentUser", "Rename it to .txt", "Turn off Windows"], "a": 1, "e": "The scope limits the change to your account."}, {"q": "Which character starts a comment?", "o": ["//", "#", "--", "'"], "a": 1, "e": "Comments explain the script and are not run."}]}, "lang.powershell.2.6": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which index returns the first item of an array?", "o": ["1", "0", "-0", "first"], "a": 1, "e": "Indexes start at 0."}, {"q": "What is the difference between \"$name\" and '$name'?", "o": ["None", "Double quotes show the variable's value, single quotes show the text $name", "Single quotes are faster only", "Double quotes cause an error"], "a": 1, "e": "Use double quotes to insert variables."}, {"q": "Which syntax creates a hash table?", "o": ["@{ Name = \"Anna\" }", "[ Name: Anna ]", "( Name, Anna )", "{{ Name }}"], "a": 0, "e": "It stores key-value pairs."}]}, "lang.powershell.2.1": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "When is switch a better choice than many elseif lines?", "o": ["When one value has many possible choices", "Never", "When there is only one choice", "When using loops"], "a": 0, "e": "It keeps the code short and readable."}, {"q": "Which loop repeats while a condition stays true?", "o": ["foreach", "for", "while", "if"], "a": 2, "e": "Make sure the condition can become false."}, {"q": "What does break do inside a loop?", "o": ["Skips one item", "Stops the loop", "Restarts PowerShell", "Shows an error"], "a": 1, "e": "continue skips to the next item instead."}]}, "lang.powershell.2.2": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which block defines the parameters of a function?", "o": ["args()", "param()", "input()", "set()"], "a": 1, "e": "It goes at the top of the function."}, {"q": "What does the Mandatory setting do?", "o": ["Makes the parameter optional", "Forces the caller to give a value", "Hides the parameter", "Deletes the function"], "a": 1, "e": "PowerShell asks for it if missing."}, {"q": "Where are variables created inside a function visible by default?", "o": ["Everywhere", "Only inside that function", "In every window", "On every computer"], "a": 1, "e": "This is called local scope."}]}, "lang.powershell.2.3": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which parameter shows what a command would do without doing it?", "o": ["-Force", "-WhatIf", "-Quiet", "-Recurse"], "a": 1, "e": "Use it before deleting files."}, {"q": "Which drive name points to the HKEY_LOCAL_MACHINE registry hive?", "o": ["HKLM:", "REG:", "C:\\Registry", "HIVE:"], "a": 0, "e": "HKCU: is the current user hive."}, {"q": "Which cmdlet reads the text of a file?", "o": ["Get-Content", "Read-File", "Open-Text", "Show-File"], "a": 0, "e": "Set-Content writes and Add-Content appends."}]}, "lang.powershell.2.4": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which cmdlet lists running programs?", "o": ["Get-Process", "Get-Program", "List-Tasks", "Show-Apps"], "a": 0, "e": "Pipe to Sort-Object CPU -Descending to find heavy ones."}, {"q": "Which cmdlet changes a service from Manual to Automatic start?", "o": ["Set-Service", "Get-Service", "Stop-Service", "New-Service"], "a": 0, "e": "Use -StartupType Automatic."}, {"q": "What should you check before stopping a service?", "o": ["The screen brightness", "Services that depend on it", "The date", "The keyboard layout"], "a": 1, "e": "Dependent services stop too."}]}, "lang.powershell.2.5": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Why add -ErrorAction Stop inside a try block?", "o": ["To hide all errors", "To turn a non-terminating error into one catch can handle", "To make it faster", "To log in"], "a": 1, "e": "Otherwise catch does not run."}, {"q": "When does the finally block run?", "o": ["Only on success", "Only on failure", "Always", "Never"], "a": 2, "e": "Use it for cleanup."}, {"q": "What does throw do?", "o": ["Deletes the script", "Raises an error on purpose", "Restarts the computer", "Hides an error"], "a": 1, "e": "Useful to stop on bad input."}]}, "lang.powershell.2.7": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "How do you see Write-Verbose messages?", "o": ["Run the command with -Verbose", "They always show", "Restart Windows", "Use Clear-Host"], "a": 0, "e": "They stay quiet by default."}, {"q": "What does a breakpoint do in the VS Code debugger?", "o": ["Deletes the line", "Pauses the script at that line", "Saves the file", "Speeds up the script"], "a": 1, "e": "You can then inspect variable values."}, {"q": "Which cmdlet records everything shown in the session to a file?", "o": ["Start-Transcript", "Save-Session", "Out-Window", "Write-Screen"], "a": 0, "e": "Stop-Transcript ends it."}]}, "lang.powershell.3.1": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "What does [CmdletBinding()] add to a function?", "o": ["A GUI", "Common parameters such as -Verbose", "Admin rights", "A password"], "a": 1, "e": "It makes the function behave like a real cmdlet."}, {"q": "Which file extension holds a PowerShell module's code?", "o": [".psm1", ".exe", ".dll only", ".mod"], "a": 0, "e": "The manifest uses .psd1."}, {"q": "Which setting adds -WhatIf and -Confirm to your function?", "o": ["SupportsShouldProcess", "ValidateSet", "Mandatory", "Alias"], "a": 0, "e": "It is useful for functions that change things."}]}, "lang.powershell.3.2": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which cmdlet opens an interactive session on one remote computer?", "o": ["Enter-PSSession", "Invoke-Command", "Get-Remote", "Open-Pc"], "a": 0, "e": "Exit-PSSession leaves it."}, {"q": "Which cmdlet runs the same command on many computers at once?", "o": ["Enter-PSSession", "Invoke-Command", "Set-Location", "Get-Help"], "a": 1, "e": "Give it a list with -ComputerName."}, {"q": "What does Windows PowerShell remoting normally use?", "o": ["WinRM", "FTP", "RDP only", "Bluetooth"], "a": 0, "e": "PowerShell 7 can also use SSH."}]}, "lang.powershell.3.3": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which cmdlet creates a new Active Directory user?", "o": ["New-ADUser", "Add-User", "Create-ADAccount", "Set-Domain"], "a": 0, "e": "Set-ADUser changes an existing one."}, {"q": "Which cmdlet reads a CSV file so you can create users in bulk?", "o": ["Import-Csv", "Get-Excel", "Open-List", "Read-Users"], "a": 0, "e": "Loop over the rows with foreach."}, {"q": "What can help you find accounts nobody uses?", "o": ["Search-ADAccount -AccountInactive", "Clear-Host", "Get-Date", "Stop-Process"], "a": 0, "e": "Disable old accounts after review."}]}, "lang.powershell.3.4": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "What are the three parts of a scheduled task?", "o": ["Action, trigger and settings", "Name, color and size", "Input, output and error", "Admin, user and guest"], "a": 0, "e": "What to run, when to run it and how."}, {"q": "Which cmdlet saves a new scheduled task on the computer?", "o": ["Register-ScheduledTask", "Save-Task", "New-Schedule", "Add-Job"], "a": 0, "e": "You pass it the action and trigger."}, {"q": "What should a script that runs by itself avoid?", "o": ["Writing logs", "Using full paths", "Waiting for someone to type an answer", "Having comments"], "a": 2, "e": "No one will be there to answer."}]}, "lang.powershell.3.5": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Is the execution policy a strong security boundary?", "o": ["Yes, it stops all attacks", "No, it is a safety belt that can be bypassed", "It encrypts scripts", "It blocks the internet"], "a": 1, "e": "Use proper controls such as signing and AppLocker."}, {"q": "What should you do before running Unblock-File on a downloaded script?", "o": ["Read and understand the code", "Delete the file", "Restart", "Nothing"], "a": 0, "e": "Never unblock code you have not checked."}, {"q": "How should a script get a password?", "o": ["Write it in the script", "Ask with Get-Credential or use a secret store", "Put it in a comment", "Email it"], "a": 1, "e": "Passwords in scripts are easily leaked."}]}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();

/* Windows module: PowerShell cmdlets for IT support and first script */
(function () { var S = {"im2.16": {"s": "Everyday admin tasks have a one-line PowerShell version. Files: New-Item, Copy-Item, Move-Item, Rename-Item, Remove-Item (skips the Recycle Bin) and Test-Path; find files with Get-ChildItem -Recurse -Filter *.pdf. Users: Get-LocalUser, New-LocalUser, Add-LocalGroupMember and Disable-LocalUser. Services: Restart-Service and Set-Service -StartupType. Network: Test-Connection, Test-NetConnection -Port 443 and Resolve-DnsName. Logs: Get-WinEvent -LogName System -MaxEvents 5. Save results with Export-Csv or Out-File.", "k": ["Files: New-Item, Copy-Item, Remove-Item, Test-Path", "Users: Get-LocalUser, New-LocalUser, Disable-LocalUser", "Services, network and logs: Restart-Service, Test-NetConnection, Get-WinEvent", "Export-Csv for reports"]}, "im2.17": {"s": "A script saves commands in a .ps1 file so PowerShell runs them the same way every time. Write it in VS Code; if Windows blocks it, set the execution policy with Set-ExecutionPolicy RemoteSigned -Scope CurrentUser and run it with .\\check.ps1. Variables start with $, foreach repeats work for every item in a list, and if/else makes decisions. A sample script checks the Print Spooler on three computers, starts it if stopped and writes a log. Run it every morning with Task Scheduler or Register-ScheduledTask.", "k": ["A script is a .ps1 file", "Execution policy: RemoteSigned for the current user", "Variables, foreach loop, if/else", "Task Scheduler or Register-ScheduledTask"]}}, Q = {"im2.16": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "Which cmdlet checks if one port on a computer is open?", "o": ["Test-NetConnection -Port 443", "Test-Path", "Get-Port", "Ping-Port"], "a": 0, "e": "Ping cannot test a port."}, {"q": "Which cmdlet turns off a local account without deleting it?", "o": ["Remove-LocalUser", "Disable-LocalUser", "Stop-LocalUser", "Hide-LocalUser"], "a": 1, "e": "Use it when someone leaves."}, {"q": "Which command shows the five newest events of the System log?", "o": ["Get-WinEvent -LogName System -MaxEvents 5", "Show-Log System 5", "Get-Log -Top 5", "Open-EventViewer"], "a": 0, "e": "Add Where-Object to keep only errors."}]}, "im2.17": {"type": "mcq", "color": "#2671be", "title": "PowerShell check", "items": [{"q": "What extension does a PowerShell script have?", "o": [".bat", ".sh", ".ps1", ".cmd"], "a": 2, "e": "Write it in VS Code or any editor."}, {"q": "Which loop runs the same code for every item in a list?", "o": ["foreach", "if", "break", "param"], "a": 0, "e": "Example: foreach ($pc in $computers)."}, {"q": "How can a script run every morning without anyone starting it?", "o": ["Send it by email", "Schedule it with Task Scheduler", "Rename it", "Add a comment"], "a": 1, "e": "Register-ScheduledTask does the same from PowerShell."}]}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();

/* Wireshark course: summaries and exam quizzes */
(function () { var S = {"wireshark.0.1": {"s": "Wireshark is a free tool that captures the data moving through a network and shows it so you can read it. Data travels in small pieces called packets, and each packet has headers (who sends it, who receives it, which protocol) and the data itself. IT support, network engineers and SOC analysts use Wireshark to find out why a network is slow or broken and to look for suspicious activity. Only capture on networks you own or have permission to test.", "k": ["The network is invisible; Wireshark makes it visible", "A packet = headers + data", "Used by support, network and SOC teams", "Always get permission before capturing"]}, "wireshark.0.2": {"s": "Download Wireshark from the official site wireshark.org and run the installer. It installs Npcap, the driver that lets Wireshark capture packets on Windows. On the start screen you see a list of interfaces with a small activity graph; the one with moving traffic (usually Wi-Fi or Ethernet) is the one to capture on. Always download from the official site only.", "k": ["Download only from wireshark.org", "Npcap is the capture driver", "Pick the interface with moving traffic", "Wi-Fi and Ethernet are the usual choices"]}, "wireshark.0.3": {"s": "A packet capture is a recording of the traffic on an interface. Double-click an interface (or press the blue shark fin) to start, generate some traffic such as opening a web page, then press the red square to stop and save the capture. The packet list shows each packet with its time, source, destination, protocol and info. Type a simple filter like dns in the filter bar to see only that protocol.", "k": ["Blue fin starts, red square stops", "Generate traffic while capturing", "Columns: time, source, destination, protocol, info", "A first filter: dns"]}, "wireshark.0.4": {"s": "The Wireshark window has the menu and toolbar on top, the filter bar, and three main panes. The packet list shows one line per packet. The packet details pane shows the selected packet as layers (frame, Ethernet, IP, TCP and so on) that you can expand. The packet bytes pane shows the raw bytes in hexadecimal and text. The status bar shows the file name and packet counts, and the layout can be changed in the preferences.", "k": ["Packet List, Packet Details, Packet Bytes", "Details are shown as layers", "Bytes pane = raw hex and text", "Status bar shows counts"]}, "wireshark.0.5": {"s": "Save a capture to study it later or share it with a colleague. Wireshark's default format is pcapng, which can store comments and extra information; the older pcap format is simpler and works with more tools. You can open a capture with File > Open, save only some packets with Export Specified Packets, and add a comment to a packet or file. A capture can hold passwords and private data, so share it carefully.", "k": ["pcapng is the default; pcap is older and simpler", "File > Open and Export Specified Packets", "Add comments to packets or files", "Captures can contain private data"]}, "wireshark.1.1": {"s": "Filters stop you drowning in packets. A capture filter is set before the capture starts and decides what is recorded at all; it uses BPF syntax, such as port 53 or host 10.0.0.5. A display filter is typed in the filter bar after capturing and only hides packets from view, so nothing is lost; it uses Wireshark's own syntax, such as dns or ip.addr == 10.0.0.5. The two languages are different. The filter bar turns green when valid, red when invalid and yellow as a warning.", "k": ["Capture filter: before capture, BPF syntax", "Display filter: after capture, Wireshark syntax", "Display filters only hide packets", "Green = valid, red = invalid, yellow = warning"]}, "wireshark.1.2": {"s": "A display filter is a field, an operator and a value. Filter by protocol (http, dns), by address (ip.addr == 192.168.1.10, or ip.src and ip.dst for one direction) and by port (tcp.port == 443, udp.port == 53). Combine with && (and), || (or) and ! (not), and compare with ==, !=, >, <, contains. Right-click a field and choose Apply as Filter to build one without typing, and save your favourites with the + button.", "k": ["field operator value", "ip.addr, ip.src, ip.dst, tcp.port, udp.port", "Combine with && || !", "Apply as Filter and saved filters"]}, "wireshark.1.3": {"s": "A stream is one conversation between two endpoints, split across many packets. Reading packet by packet is hard, so right-click a packet and choose Follow > TCP Stream (or UDP Stream) to see the whole conversation as text, with client and server in different colours. Wireshark applies a filter such as tcp.stream eq 0, and you can move between streams with the stream number. Encrypted traffic only shows unreadable data. Use Find to search inside a stream.", "k": ["A stream = one conversation", "Follow > TCP Stream / UDP Stream", "tcp.stream eq N moves between streams", "Encrypted data stays unreadable"]}, "wireshark.1.4": {"s": "Colours help your eyes find problems. View > Coloring Rules shows the built-in rules (for example black for TCP problems and light colours for protocols), and you can create your own rule with a name, a filter and colours. Columns can be added by right-clicking a field and choosing Apply as Column, such as the destination port or the DNS query name. The time format (View > Time Display Format) can show time since capture start or since the previous displayed packet.", "k": ["View > Coloring Rules; make your own rule", "Apply as Column", "Hide or reorder columns", "Time Display Format options"]}, "wireshark.1.5": {"s": "DNS turns names into addresses: a query from the client and a response with the answer, and a failed lookup shows an error code. DHCP gives a device an address in four steps: Discover, Offer, Request and Acknowledge. ARP finds the MAC address of a neighbour on the local network: a broadcast asks who has an IP address, and the owner replies. Filter with dns, dhcp (or bootp) and arp.", "k": ["DNS: query and response", "DHCP: Discover, Offer, Request, ACK", "ARP: who has this IP? It is me", "Filters: dns, dhcp, arp"]}, "wireshark.1.6": {"s": "HTTP is sent in plain text, so you can read the request (GET, POST and the URL) and the response with its status code, such as 200 OK or 404 Not Found. HTTPS wraps HTTP in TLS, so the content is encrypted. Even then you can still see the TCP handshake, the IP addresses, the TLS Client Hello with the server name (SNI), the TLS version and the packet sizes and timing. Filter with http and tls.", "k": ["HTTP is readable: methods, URLs, status codes", "TLS encrypts the content", "Still visible: IPs, SNI, TLS version, sizes", "Filters: http, tls"]}, "wireshark.2.w1": {"s": "Your computer normally sees only its own traffic. You can capture on the device itself, mirror a switch port to your analyser with a SPAN port, or insert a network tap that copies all traffic on a link. Capture close to the problem, and capture on both sides if you need to compare. For Wi-Fi you may need monitor mode to see traffic from other devices. Helpful capture options include ring buffers and limits on file size or time. Always ask for permission.", "k": ["Own device, SPAN port or tap", "Capture close to the problem", "Wi-Fi monitor mode", "Ring buffer and size limits; get permission"]}, "wireshark.2.1": {"s": "TCP starts a connection with a three-way handshake: SYN, SYN-ACK, ACK. The time between SYN and SYN-ACK gives a first measure of the round trip. A connection ends with FIN or RST. Three common problems look different: a closed port answers the SYN with an immediate RST, a blocked port (firewall) gets no reply and the SYN is repeated, and a reset later means one side dropped the connection. Useful filters: tcp.flags.syn == 1 and tcp.flags.reset == 1.", "k": ["SYN, SYN-ACK, ACK", "Closed port = immediate RST", "Blocked port = no answer, SYN repeats", "tcp.flags.syn / tcp.flags.reset"]}, "wireshark.2.2": {"s": "When a packet is lost, TCP sends it again, and Wireshark marks it as a TCP Retransmission (usually in black). A few are normal; many mean loss on the path, and the position of the capture helps locate where. TCP Zero Window means the receiver's buffer is full, so the problem is the receiving device, not the network. Timing columns show where delay builds up. Resets that happen in the middle of a transfer can break applications.", "k": ["Retransmissions = packet loss", "Zero Window = receiver is full", "Time columns show delay", "Mid-transfer resets hurt applications"]}, "wireshark.2.3": {"s": "Analyze > Expert Information lists warnings and problems Wireshark found, grouped by severity (Error, Warning, Note, Chat); open a group and click an item to jump to the packet, and limit it to the display filter. The Statistics menu gives the big picture: Protocol Hierarchy shows the share of each protocol, Conversations shows pairs of hosts and how much data they exchanged, Endpoints lists the hosts, and I/O Graphs plots traffic over time.", "k": ["Expert Information: Error, Warning, Note, Chat", "Protocol Hierarchy", "Conversations and Endpoints", "I/O Graphs"]}, "wireshark.2.4": {"s": "First a safety rule: open unknown captures only in a safe lab, and never run exported files. Know what is normal first. Signs to look for include a port scan (one host sending SYNs to many ports), strange DNS (very long or random names, many failed lookups) and unusual connections (unexpected countries, odd ports, regular beacons). File > Export Objects (HTTP, SMB and others) saves files that crossed the network. Write down what you find, with packet numbers and times.", "k": ["Safe lab; never run exported files", "Port scan: many ports from one host", "Odd DNS and unusual connections", "File > Export Objects; document findings"]}, "wireshark.2.5": {"s": "To read encrypted web traffic from your own browser, set the SSLKEYLOGFILE environment variable so the browser writes its session keys to a file, then point Wireshark to it in Preferences > Protocols > TLS. The traffic then appears decrypted. Large captures are slow, so use a capture filter, ring buffers, split files with editcap, and open them with a display filter and the statistics first.", "k": ["SSLKEYLOGFILE and the TLS key log setting", "Only for your own traffic", "Capture filters and ring buffers", "Split big files and start with statistics"]}, "wireshark.2.6": {"s": "A workflow keeps you calm and fast. Step 1 define the problem. Step 2 choose where to capture. Step 3 capture while the problem happens. Step 4 get the big picture with statistics and expert information. Step 5 filter to the conversation. Step 6 follow the conversation. Step 7 compare with a good capture. Step 8 write down the answer, with the evidence. The video walks through a real example from start to finish.", "k": ["Define the problem first", "Capture, then big picture", "Filter, follow, compare", "Write the answer with evidence"]}, "wireshark.2.x1": {"s": "The Wireshark Certified Analyst (WCA) is the official certification of the Wireshark Foundation for people who analyse network traffic. The video explains who it is for, the exam format, what you may use during the exam, how it is delivered, and what it covers. Exam details such as price and number of questions can change, so always check the official Wireshark Foundation certification page before you book.", "k": ["WCA = official Wireshark certification", "Who it is for", "Format and delivery", "Check the official page for current details"]}, "wireshark.2.x2": {"s": "The WCA objectives fall into six areas: Wireshark power user skills, traffic capture techniques, filters, customising Wireshark, protocol analysis and troubleshooting. Go through each objective and mark it green (I know it), yellow (I need practice) or red (I do not know it), then spend your study time on the reds and yellows first and practise in Wireshark with sample captures.", "k": ["Six objective areas", "Green, yellow, red self-check", "Study reds and yellows first", "Practise with sample captures"]}, "wireshark.2.x3": {"s": "Ten exam-style questions with answers and short explanations. They cover capture and display filters, file formats, following streams, the TCP handshake, closed ports, Expert Information, TLS decryption and where to capture. Answer each one before you check the explanation, and go back to the lesson for any topic you miss.", "k": ["10 exam-style questions", "Answer before reading the explanation", "Review missed topics", "Original practice, not real exam questions"]}, "wireshark.2.x4": {"s": "A 20-question mock exam in four parts: capture and filters, interface and statistics, protocols, and troubleshooting. Take it without notes, then read each explanation. Score 80% or more (16 of 20) to be ready to book; below that, go back to the weak part. The questions are original and are not taken from the real exam.", "k": ["20 questions, 4 parts", "Take it without notes", "16/20 = ready", "Review the weak part"]}, "wireshark.2.x5": {"s": "Before you book, check the objectives and take the mock exam. Then follow the booking steps on the official Wireshark Foundation page, and learn how rescheduling works. If you take the exam online, test your computer and room first. In the last week review your weak areas; on exam day arrive early and read each question carefully. After the exam, keep learning with real captures.", "k": ["Check readiness before booking", "Rescheduling rules", "Online exam: test your setup", "Exam day habits; keep learning"]}}, Q = {"wireshark.2.x3": {"type": "mcq", "color": "#1679a7", "title": "WCA practice questions", "items": [{"q": "Which kind of filter is set before the capture starts and decides what is recorded?", "o": ["Expert filter", "Display filter", "Capture filter", "Colouring rule"], "a": 2, "e": "Capture filters use BPF syntax, for example port 53."}, {"q": "Which display filter shows packets to or from 192.168.1.10?", "o": ["ip.addr == 192.168.1.10", "ip = 192.168.1.10", "show 192.168.1.10", "host 192.168.1.10"], "a": 0, "e": "Display filters use field == value; host is capture-filter syntax."}, {"q": "What is the default capture file format in current Wireshark?", "o": ["txt", "pcapng", "zip", "doc"], "a": 1, "e": "pcapng can store comments; older pcap is simpler."}, {"q": "What does Follow TCP Stream do?", "o": ["Starts a new capture", "Deletes the packets", "Blocks the connection", "Shows the whole conversation as readable text"], "a": 3, "e": "It reassembles one conversation in a single window."}, {"q": "The filter bar turns red. What does it mean?", "o": ["The capture is stopped", "The filter is valid", "The filter has invalid syntax", "The file is saved"], "a": 2, "e": "Green is valid and yellow is a warning."}, {"q": "What is the correct order of the TCP three-way handshake?", "o": ["SYN-ACK, SYN, ACK", "FIN, ACK, SYN", "ACK, SYN, SYN-ACK", "SYN, SYN-ACK, ACK"], "a": 3, "e": "The client sends SYN, the server answers SYN-ACK, the client sends ACK."}, {"q": "A SYN to a closed port usually gets which answer?", "o": ["An immediate RST", "A TLS handshake", "A DNS reply", "No answer at all"], "a": 0, "e": "A closed port resets at once; a firewall drop gives silence."}, {"q": "Where do you find warnings grouped by Error, Warning, Note and Chat?", "o": ["Capture > Options", "Statistics > Endpoints", "View > Coloring Rules", "Analyze > Expert Information"], "a": 3, "e": "Expert Information groups problems by severity."}, {"q": "What lets you decrypt your own browser's TLS traffic in Wireshark?", "o": ["A pcap converter", "A colouring rule", "A key log file (SSLKEYLOGFILE)", "A capture filter"], "a": 2, "e": "Point the TLS protocol preference to the key log file."}, {"q": "On a switched network, how can you see traffic of other hosts?", "o": ["Type a longer filter", "Change the colours", "Use the Bytes pane", "Use a SPAN (mirror) port or a network tap"], "a": 3, "e": "A switch only sends you your own traffic unless you mirror a port or use a tap."}]}, "wireshark.2.x4": {"type": "mcq", "color": "#1679a7", "title": "WCA mock exam", "items": [{"q": "Which capture filter records only DNS traffic?", "o": ["tcp.port == 53 only", "port 53", "dns.flags", "show dns"], "a": 1, "e": "port 53 is BPF syntax and covers UDP and TCP port 53."}, {"q": "Which display filter shows HTTP traffic from the host 10.0.0.5?", "o": ["http from 10.0.0.5", "ip.src = 10.0.0.5 and http", "src 10.0.0.5 http", "ip.src == 10.0.0.5 && http"], "a": 3, "e": "Combine conditions with && or and, and compare with ==."}, {"q": "What does the display filter tcp.port == 443 show?", "o": ["Only encrypted DNS", "Only UDP traffic", "Only packets sent to port 443", "TCP packets to or from port 443"], "a": 3, "e": "tcp.port matches either the source or the destination port."}, {"q": "Why can you not type ip.addr == 10.0.0.5 in the capture filter box?", "o": ["Capture and display filters use different languages", "It only works on Linux", "It is too long", "It needs admin rights"], "a": 0, "e": "Capture filters use BPF; display filters use Wireshark syntax."}, {"q": "Which setting helps limit a long capture to a fixed size of files?", "o": ["A colouring rule", "The Bytes pane", "A display filter", "A ring buffer in the capture options"], "a": 3, "e": "A ring buffer reuses a set of files so the disk does not fill up."}, {"q": "Which three panes make up the main Wireshark window?", "o": ["Packet List, Packet Details, Packet Bytes", "Capture, Filter, Save", "Menu, Toolbar, Status", "Hosts, Ports, Flows"], "a": 0, "e": "They show the list, the layers and the raw bytes."}, {"q": "What does Statistics > Conversations show?", "o": ["Pairs of hosts and the amount of data between them", "The saved file list", "Only DNS names", "Colour settings"], "a": 0, "e": "It lists each conversation with packets and bytes."}, {"q": "What does Statistics > Protocol Hierarchy show?", "o": ["Interface names", "The share of traffic for each protocol", "Packet bytes in hex", "The capture filter"], "a": 1, "e": "It shows the percentage of packets and bytes per protocol."}, {"q": "What does an I/O Graph show?", "o": ["Saved filters", "Traffic volume over time", "IP address owners", "Only errors"], "a": 1, "e": "Use it to see spikes and drops."}, {"q": "Which time format helps you find a delay between packets?", "o": ["Frame number", "Time of day only", "Packet length", "Seconds Since Previous Displayed Packet"], "a": 3, "e": "Set it in View > Time Display Format."}, {"q": "What does ARP do on a local network?", "o": ["Finds the MAC address that owns an IP address", "Translates names to IPs", "Encrypts web traffic", "Assigns IP addresses"], "a": 0, "e": "A broadcast asks who has an IP; the owner replies with its MAC."}, {"q": "What are the four DHCP messages in order?", "o": ["Request, Offer, Discover, Acknowledge", "Discover, Offer, Request, Acknowledge", "Hello, Offer, Accept, Done", "Offer, Discover, Acknowledge, Request"], "a": 1, "e": "Often remembered as DORA."}, {"q": "Which filter shows DNS replies with a name-not-found error?", "o": ["http.response.code == 3", "dns.name == error", "dns && !dns", "dns.flags.rcode == 3"], "a": 3, "e": "Response code 3 is NXDOMAIN, a name that does not exist."}, {"q": "In a TLS capture, which item can you still read in the Client Hello?", "o": ["The password", "The server name (SNI)", "The file content", "The web page text"], "a": 1, "e": "The SNI shows which site the client wants, unless it is encrypted."}, {"q": "An HTTP response with status 404 means what?", "o": ["Redirect", "Not found", "Server error", "OK"], "a": 1, "e": "404 means the page or file was not found."}, {"q": "Many TCP Retransmission packets usually point to what?", "o": ["A colour rule", "A perfect network", "A DNS problem", "Packet loss on the path"], "a": 3, "e": "TCP sends data again when it is not acknowledged."}, {"q": "What does TCP Zero Window mean?", "o": ["The receiver's buffer is full", "The sender has no data", "The capture is empty", "The port is closed"], "a": 0, "e": "The receiver tells the sender to stop; look at the receiving device."}, {"q": "A SYN is sent several times and nothing ever answers. What is the likely cause?", "o": ["A firewall silently dropping the packets", "A closed port", "A finished connection", "A DHCP lease"], "a": 0, "e": "A closed port would send RST; silence points to a block."}, {"q": "Which pattern suggests a port scan?", "o": ["A DNS reply", "One host loading one web page", "An ARP request", "One host sending SYNs to many different ports"], "a": 3, "e": "Scans touch many ports quickly."}, {"q": "Which command saves files that were transferred over HTTP in a capture?", "o": ["Edit > Copy", "File > Export Objects > HTTP", "View > Reload", "Statistics > Endpoints"], "a": 1, "e": "Only open exported files in a safe lab."}], "pass": 16}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();

/* Sysinternals course: summaries and quizzes */
(function () { var S = {"sysinternals.0.1": {"s": "The Sysinternals Suite is a free collection of Windows tools from Microsoft, started by Mark Russinovich and Bryce Cogswell. The tools show what Windows is really doing: processes, startup programs, files, the registry, memory, disks and network connections. They are grouped into process, file and disk, network, security, system information and memory tools. Use them only on computers you own or are allowed to work on, and be careful when you change or end things.", "k": ["Free Microsoft toolbox for Windows", "Shows processes, files, registry, memory, network", "Tool groups: process, file/disk, network, security, memory", "Use only on computers you may work on"]}, "sysinternals.0.2": {"s": "Get the suite from the official Microsoft Learn website. You can download the zip file and extract it (no installer needed), install it from the Microsoft Store, install it with winget, or run tools live from live.sysinternals.com without downloading anything. Extract to a folder such as C:\\Tools\\Sysinternals and add that folder to PATH so you can start tools by name from the command line. Most tools need to be run as administrator for full information, and you accept a licence window on first start.", "k": ["Download only from the official Microsoft site", "Zip, Microsoft Store, winget or Live", "Extract to a folder and add it to PATH", "Run as administrator for full details"]}, "sysinternals.0.3": {"s": "Process Explorer is Task Manager with super powers. It shows a process tree (which program started which), many extra columns, and colours that mark services, your own processes, packed files and new or ended items. The lower pane lists DLLs or handles for the selected process, so you can see which files it uses and who is locking a file with the find handle or DLL search. You can drag the target icon onto a window to find its process, check a file's signature and publisher (Verify), end, suspend or restart processes, and even replace Task Manager with Process Explorer.", "k": ["Process tree shows parent and child", "Colours and extra columns add detail", "Lower pane: DLLs and handles", "Find who locks a file; verify signatures"]}, "sysinternals.0.4": {"s": "A slow PC usually has one of four causes: CPU, memory, disk or drivers. In Process Explorer sort by CPU to find the process that eats the processor; for svchost.exe, hover or open it to see which services run inside. Check memory (private bytes, working set) and disk activity (I/O columns and the system information window), look at the driver and DPC activity for hardware problems, and as a quick fix lower the priority of a noisy process. Change one thing at a time and write down what you saw.", "k": ["Four suspects: CPU, memory, disk, drivers", "Sort by CPU to find the heavy process", "svchost hosts several services", "Lowering priority is a quick, safe fix"]}, "sysinternals.0.5": {"s": "Autoruns shows everything that starts with Windows: logon items, services, drivers, scheduled tasks, browser add-ons and more, organised in tabs. Each entry shows the image path, publisher and signature. Hide Microsoft and Windows entries and verify code signatures to focus on third-party items; colours mark items with problems (pink for no publisher or unsigned, yellow for missing files). Turn a program off by clearing its checkbox rather than deleting it, so you can bring it back, and use Jump to open the registry location or file. Save a snapshot and compare it later to see what changed.", "k": ["Tabs: Logon, Services, Drivers, Scheduled Tasks...", "Hide Windows entries, verify signatures", "Untick to disable; do not delete", "Save and compare snapshots"]}, "sysinternals.0.6": {"s": "TCPView shows every network connection on the PC: the process, local and remote address, ports and the state of each connection (Established, Listen, Time Wait, Close Wait and more). Colours show new, changing and closing connections. You can filter the list, turn on name resolution to see names instead of numbers, and close a connection or end its process. Listening ports show services waiting for connections, which matters for security. Tcpvcon is the command line version for scripts and remote sessions.", "k": ["Shows process, address, port and state", "Listen = waiting; Established = connected", "Filter and resolve names", "Tcpvcon is the command line version"]}, "sysinternals.0.7": {"s": "BgInfo writes computer information (name, IP address, OS version, uptime and more) onto the desktop wallpaper, so support staff see it in screenshots and on servers. You choose the fields, text position and background, save a configuration file and run BgInfo at every sign in (for example from the Startup folder with /timer:0 /silent). ZoomIt helps with presentations and training: zoom into the screen, draw and type on it, show a break timer, and record or snip the screen using hotkeys.", "k": ["BgInfo shows PC details on the desktop", "Choose fields; run at every sign in", "ZoomIt: zoom, draw, break timer", "ZoomIt can also record and snip"]}, "sysinternals.1.1": {"s": "Process Monitor (Procmon) records file system, registry, process and thread, and network activity live, in real time. Each event shows time, process, operation, path, result and detail. The Result column is key: SUCCESS is fine, while ACCESS DENIED or NAME NOT FOUND often point to the cause of a problem. Use the event class buttons to show only registry, file, network or process events, make a first simple filter, and use the target icon to follow one program. Stop and clear the capture before you reproduce a problem, double-click an event to see details, and save the capture as a PML file.", "k": ["Records file, registry, process and network events", "Result column: SUCCESS, ACCESS DENIED, NAME NOT FOUND", "Event class buttons; first filter", "Stop, clear, reproduce, save as PML"]}, "sysinternals.1.2": {"s": "A Procmon capture can hold millions of events, so filters matter. A filter rule has a column, a condition (is, contains, begins with), a value and an action (Include or Exclude). The default rules hide noisy system activity. Build a good filter with the process name and the result (for example Process Name is app.exe and Result is ACCESS DENIED), and look near the end of the capture, close to the failure. Use right-click shortcuts to include or exclude, highlight items, search with Find, and save filters for later. Keep Procmon light by dropping events you do not need, and use boot logging to capture activity during startup.", "k": ["Rule = column + condition + value + action", "Filter by process and by result", "Look near the end of the capture", "Boot logging captures startup"]}, "sysinternals.1.3": {"s": "When a file cannot be deleted because it is in use, a handle is the reason: a handle is a reference a process holds to a file, folder or registry key. Handle.exe (or Process Explorer's Find) shows which process holds a handle, can search by file or folder, can list the handles of one program, and can close a handle (a last resort, because the program may then fail). A DLL is a shared library of code that programs load. ListDLLs shows the DLLs each process loaded, who loaded a given DLL, and, with the unsigned option, DLLs without a valid signature, which is useful for security checks.", "k": ["Handle = reference to a file or key", "Handle.exe finds who holds a file", "Closing a handle is a last resort", "ListDLLs shows loaded DLLs and unsigned ones"]}, "sysinternals.1.4": {"s": "PsTools are command line tools for working with other Windows computers: PsInfo (system information), PsList and PsKill (processes), PsService, PsLoggedOn, PsGetSid and PsExec. PsExec runs a program on a remote computer, for example psexec \\\\PC01 cmd opens a remote command prompt, and options such as -s (run as SYSTEM), -u and -p (credentials) and -d (do not wait) change how it runs. You need administrator rights, access to the ADMIN$ share and the firewall rules allowing it. Security note: attackers also use PsExec, so use it only with permission, avoid typing passwords in plain text and expect it to be logged or blocked in secure networks.", "k": ["PsTools: PsInfo, PsList, PsKill, PsService...", "psexec \\\\PC cmd gives a remote prompt", "Needs admin rights and open access", "Attackers use PsExec too: use with care"]}, "sysinternals.1.5": {"s": "RAMMap shows how Windows really uses physical memory (RAM). The Use Counts tab splits memory into states: Active, Standby, Modified, Free and Zeroed. Standby memory is cached data that Windows can reuse at once, so a PC with 'full' memory is not always in trouble. The Processes and File Summary tabs show which processes and which cached files use RAM, and the Empty menu can clear working sets, standby lists and more (use with care, it can briefly slow things). RAMMap can save a snapshot for later comparison.", "k": ["Active, Standby, Modified, Free, Zeroed", "Standby memory is reusable cache", "Processes and File Summary tabs", "Empty menu clears lists; save a snapshot"]}, "sysinternals.1.6": {"s": "VMMap looks inside the memory of one program. Each process has virtual memory, which Windows maps to RAM or to the disk. VMMap shows three summary bars (committed, private bytes, working set) and the memory types: image, mapped file, shareable, heap, managed heap, stack and private data. A memory leak is when a program keeps taking memory and never gives it back; to find one, take snapshots over time with the timeline and use the changes view to see which type grows. The strings view and saved files help with deeper investigation.", "k": ["Virtual memory is mapped to RAM or disk", "Types: image, heap, stack, private data...", "Timeline and changes show growth", "A leak = memory taken and never returned"]}, "sysinternals.1.7": {"s": "ProcDump captures a dump file: a snapshot of a process memory that developers can open in a debugger to find why it failed. There are three main kinds: mini, full (-ma) and triage. You can capture a dump on demand, when a program crashes (-e), when it hangs or freezes (-h), when it uses too much CPU (-c) or too much memory (-m), and even for every crash on the computer with the install option (-i). After capturing, send the dump to the developer or vendor. Dumps can contain private data such as passwords and are large, so protect them and watch disk space.", "k": ["Dump = snapshot of a process memory", "-e crash, -h hang, -c CPU, -m memory", "-ma makes a full dump", "Dumps can hold secrets and use space"]}, "sysinternals.1.8": {"s": "Four disk tools: Du shows which folders use the most space; DiskView draws a map of the disk and shows where a file is stored; Contig checks and fixes file fragmentation (a file stored in many pieces); and SDelete deletes files securely by overwriting them, and can clean the free space. Fragmentation matters much less on SSDs. Important: on SSDs, secure overwrite is not reliable because of wear levelling and remapping, so use drive encryption or the vendor's secure erase instead, and be very careful because SDelete cannot be undone.", "k": ["Du: who uses my space", "DiskView: map of the disk", "Contig: check file pieces", "SDelete: secure delete; not reliable on SSDs"]}, "sysinternals.1.9": {"s": "Disk2vhd turns a physical disk into a virtual disk file (VHD or VHDX) while Windows is running, so you can open the old computer in a virtual machine or back it up. You choose which volumes to copy, create the file, then attach it in Windows or use it in Hyper-V or VirtualBox. WinObj shows the Windows object namespace, a hidden structure where Windows keeps devices, drive letters (under GLOBAL??), named objects and more. IT staff and developers use it to understand how names map to devices and to troubleshoot low-level problems.", "k": ["Disk2vhd: physical to virtual disk", "VHDX is the newer format", "WinObj shows the object namespace", "Drive letters are links to devices"]}, "sysinternals.2.1": {"s": "Sysmon (System Monitor) is a Windows service and driver that writes detailed security events to its own log: Applications and Services Logs > Microsoft > Windows > Sysmon > Operational. You install it with a configuration file (XML) that decides what to log, for example sysmon64 -accepteula -i config.xml. Key events: ID 1 process creation (with command line and hashes), ID 3 network connection, ID 7 image load, ID 11 file created, ID 13 registry value set, ID 22 DNS query. Read events in Event Viewer, filter by Event ID, update the config with -c and remove Sysmon with -u. SOC teams collect these logs in a SIEM.", "k": ["Sysmon writes detailed security events", "Config file controls what is logged", "ID 1 process, 3 network, 11 file, 22 DNS", "Update with -c; remove with -u"]}, "sysinternals.2.2": {"s": "A digital signature shows who published a file and that it was not changed; a hash is a fixed fingerprint of a file's content (for example SHA-256). Sigcheck shows a file's signature, publisher, version and hashes (-h), and can ask VirusTotal about it (-v, -vt). It can check a whole folder (-e for executables, -u for unsigned or unknown files), save results as CSV and check the certificate store (-tv). Many other Sysinternals tools use the same signature check. A signed file is not always safe and an unsigned file is not always bad, but unsigned files in system folders deserve attention.", "k": ["Signature = who made it, not changed", "Hash = file fingerprint", "Sigcheck -h hashes; -v VirusTotal", "Check folders and certificate store"]}, "sysinternals.2.3": {"s": "Permissions say who may read, write or run a file, key or service. Checking them finds mistakes and security holes, such as Everyone having write access to a program folder. AccessChk is a command line tool: show access to an object, ask what one user or group can access (accesschk user path), check the registry, services (accesschk -c) and folders. AccessEnum is the window version: it scans a folder or key and lists items whose permissions differ from the parent, and you can save and compare results. Run as administrator and change permissions only with a plan.", "k": ["Permissions = who can read, write, run", "AccessChk: command line checks", "AccessEnum: window and comparison", "Look for Everyone or Users with write access"]}, "sysinternals.2.4": {"s": "A calm malware hunt with Sysinternals follows steps. First disconnect the computer from the network. Then use Process Explorer to look for odd names, unsigned files, strange paths (Temp or AppData) and parent and child links; suspend a suspicious process instead of killing it, so evidence is kept. Use Autoruns to find how it starts, then Process Monitor and TCPView to see its activity and connections. Clean it, check again with Sigcheck and a scan, and know when to stop: if the system seems deeply infected, back up data and reinstall Windows. Hand serious cases to your security team.", "k": ["Step 1: disconnect from the network", "Process Explorer: odd names, unsigned, bad paths", "Suspend, do not kill", "Autoruns, Procmon, TCPView; reinstall if deep"]}, "sysinternals.2.5": {"s": "A real troubleshooting case uses a clear workflow: understand the problem, reproduce it, look with Process Explorer, capture with Process Monitor, fix, then check and write down what you did. Use the right tool for the question: Process Explorer for what is running, Process Monitor for what it does to files and registry, Autoruns for what starts, TCPView for connections, Handle for file locks, ProcDump for crashes, RAMMap and VMMap for memory, Sigcheck for trust. Change one thing at a time and document the case so the next person can learn from it.", "k": ["Understand, reproduce, observe, fix, check, document", "Procmon finds errors like ACCESS DENIED", "Autoruns fixes slow starts", "Pick the right tool for each question"]}}, Q = {"sysinternals.0.1": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Who provides the Sysinternals tools?", "o": ["Microsoft", "Cisco", "Google", "The Linux Foundation"], "a": 0, "e": "They started as independent tools and are now owned and hosted by Microsoft."}, {"q": "What do the Sysinternals tools mainly show?", "o": ["Only your internet speed", "What Windows is really doing inside", "Only your emails", "Only the weather on your desktop"], "a": 1, "e": "They show processes, files, registry, memory, disks and network connections."}, {"q": "Which is a good safety rule?", "o": ["Use them only on computers you are allowed to work on", "Turn off antivirus first", "Always end every process you do not know", "Run them on any computer you find"], "a": 0, "e": "Some actions can break Windows, so work only where you have permission and take care."}]}, "sysinternals.0.2": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Where should you download Sysinternals from?", "o": ["A link in an email", "A friend's USB stick", "The official Microsoft Learn website", "Any download site that ranks first"], "a": 2, "e": "Always use the official source so the tools are not changed."}, {"q": "What does Sysinternals Live let you do?", "o": ["Watch videos about the tools", "Install Windows updates", "Run tools straight from the web without downloading", "Stream your screen to others"], "a": 2, "e": "You can start tools from live.sysinternals.com directly."}, {"q": "Why add the tools folder to PATH?", "o": ["To update them automatically", "To make the tools faster", "To hide them from users", "To start a tool by name from any command window"], "a": 3, "e": "With PATH set you can just type the tool name."}]}, "sysinternals.0.3": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What does the process tree show?", "o": ["Which programs use the internet", "Which program started which", "Which programs are free", "Which programs are oldest"], "a": 1, "e": "Parent and child relationships help you understand where a process came from."}, {"q": "How can you find which process owns a window?", "o": ["Restart Windows", "Look in the Recycle Bin", "Open Device Manager", "Drag the target icon onto the window"], "a": 3, "e": "The target (crosshair) icon in Process Explorer points at a window and selects its process."}, {"q": "How do you find who is locking a file?", "o": ["Delete the file again and again", "Rename the drive", "Update the BIOS", "Use Find, then search for Handle or DLL"], "a": 3, "e": "Search the file name in the handle and DLL search to see the process holding it."}]}, "sysinternals.0.4": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Which is NOT one of the four usual suspects?", "o": ["Disk", "The monitor brand", "Memory", "CPU"], "a": 1, "e": "The four suspects are CPU, memory, disk and drivers."}, {"q": "How can you see what is inside an svchost process?", "o": ["Hover over it or open its properties to see the services", "Run chkdsk", "Delete svchost.exe", "Reinstall Windows"], "a": 0, "e": "svchost hosts several Windows services and Process Explorer lists them."}, {"q": "Which quick fix helps without stopping a process?", "o": ["Turn off the firewall", "Lower its priority", "Unplug the network", "Delete its folder"], "a": 1, "e": "Lower priority gives other programs more CPU time."}]}, "sysinternals.0.5": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What is the safest way to stop a startup item?", "o": ["Rename the drive", "Untick its checkbox", "Delete the file straight away", "Format the disk"], "a": 1, "e": "Disabling can be undone; deleting cannot."}, {"q": "What does a missing publisher or an unsigned entry call for?", "o": ["Restarting the router", "Ignoring it", "Immediate deletion", "A closer look"], "a": 3, "e": "It is not always bad, but unknown and unsigned items deserve checking."}, {"q": "What is the use of saving and comparing snapshots?", "o": ["Make Windows faster", "See what changed between two points in time", "Back up your documents", "Install updates"], "a": 1, "e": "Comparing shows new startup entries after an install or an infection."}]}, "sysinternals.0.6": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What does the state Established mean?", "o": ["The connection is blocked by a firewall", "The connection is open and in use", "The port is closed", "The computer is off"], "a": 1, "e": "Established means both sides are connected."}, {"q": "What does a Listen state show?", "o": ["A finished download", "A blocked website", "A program waiting for incoming connections", "A failed login"], "a": 2, "e": "A listening port means a service is ready to accept connections."}, {"q": "What is Tcpvcon?", "o": ["A web browser", "A password tool", "A VPN client", "The command line version of TCPView"], "a": 3, "e": "Use it in scripts or remote sessions where there is no window."}]}, "sysinternals.0.7": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What does BgInfo do?", "o": ["Changes the IP address", "Shows computer details on the desktop background", "Scans for viruses", "Backs up files"], "a": 1, "e": "It puts selected information into the wallpaper."}, {"q": "How do you keep BgInfo updated?", "o": ["Reinstall it weekly", "Restart the router", "Delete the wallpaper", "Run it at every sign in"], "a": 3, "e": "Starting it at logon refreshes the data each time."}, {"q": "Which is a ZoomIt feature?", "o": ["Driver update", "Password reset", "Break timer", "Disk cleanup"], "a": 2, "e": "ZoomIt can zoom, draw, show a break timer and record or snip."}]}, "sysinternals.1.1": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Which result often points to a permissions problem?", "o": ["ACCESS DENIED", "END OF FILE", "SUCCESS", "BUFFER OVERFLOW"], "a": 0, "e": "ACCESS DENIED means the process was not allowed to do the action."}, {"q": "What is the best way to start a clean capture?", "o": ["Run it for a week", "Capture without any filter and save everything", "Stop, clear, then reproduce the problem", "Only capture after the crash is fixed"], "a": 2, "e": "A short capture of just the problem is much easier to read."}, {"q": "What does Process Monitor see?", "o": ["Only printer jobs", "File, registry, process and network activity", "Only emails", "Only CPU temperature"], "a": 1, "e": "Those event classes can be switched on and off with the toolbar buttons."}]}, "sysinternals.1.2": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What are the two actions of a filter rule?", "o": ["Open and Close", "Include and Exclude", "Start and Stop", "Copy and Paste"], "a": 1, "e": "A rule either includes or excludes matching events."}, {"q": "Where in the capture is the cause of a failure usually found?", "o": ["At the very first line", "In the registry only", "Near the end, close to the moment of failure", "On another computer"], "a": 2, "e": "Look at the events just before the error appeared."}, {"q": "When do you use boot logging?", "o": ["To change the password", "To record activity during Windows startup", "To uninstall Windows", "To speed up the boot"], "a": 1, "e": "Boot logging starts the capture early, before you sign in."}]}, "sysinternals.1.3": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What is a handle?", "o": ["A network cable", "A type of password", "A printer driver", "A reference a process holds to a file, folder or key"], "a": 3, "e": "Open handles can block deleting or renaming files."}, {"q": "What does ListDLLs help you find?", "o": ["Free disk space", "Open network ports", "DLLs loaded by processes, including unsigned ones", "Weak passwords"], "a": 2, "e": "The unsigned option lists DLLs without a valid signature."}, {"q": "Why is closing a handle risky?", "o": ["It deletes Windows", "The program using it may crash or lose data", "It changes the IP address", "It blocks the internet"], "a": 1, "e": "Ending the program normally is safer than closing its handle."}]}, "sysinternals.1.4": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What does psexec \\\\PC01 cmd do?", "o": ["Opens a command prompt on the remote computer", "Copies files to your PC", "Scans PC01 for viruses", "Shuts down PC01"], "a": 0, "e": "PsExec starts the program you name on the remote computer."}, {"q": "Which PsExec option runs the program as the SYSTEM account?", "o": ["-u", "-p", "-d", "-s"], "a": 3, "e": "-s means run as SYSTEM; -d means do not wait; -u and -p give credentials."}, {"q": "Why is PsExec a security concern?", "o": ["It only works on Linux", "It needs no permissions", "Attackers also use it to move between computers", "It deletes logs"], "a": 2, "e": "Security tools often alert on it, so use it only with permission."}]}, "sysinternals.1.5": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What is Standby memory?", "o": ["Memory that is broken", "Memory on the hard disk", "Cached data that Windows can reuse quickly", "Memory used only by viruses"], "a": 2, "e": "Standby memory is not wasted; it makes the system faster."}, {"q": "Which RAMMap tab shows memory by state?", "o": ["Physical Pages", "Use Counts", "Disk", "File Summary"], "a": 1, "e": "Use Counts groups memory into Active, Standby, Modified, Free and Zeroed."}, {"q": "What does the Empty menu do?", "o": ["Deletes your files", "Formats the disk", "Closes the firewall", "Clears selected memory lists such as standby"], "a": 3, "e": "It frees lists, but Windows will rebuild the cache as needed."}]}, "sysinternals.1.6": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "How do you spot a memory leak in VMMap?", "o": ["Check the CPU temperature", "Compare snapshots over time and see which type keeps growing", "Look at the process icon", "Restart the program once"], "a": 1, "e": "A steady growth in one memory type, usually heap or private data, signals a leak."}, {"q": "What is the difference between RAMMap and VMMap?", "o": ["RAMMap shows the whole computer; VMMap shows one process", "VMMap is for networks", "They are the same tool", "RAMMap is for disks only"], "a": 0, "e": "Use RAMMap for the system view and VMMap to look inside one program."}, {"q": "Which is a VMMap memory type?", "o": ["Router", "Printer", "Cookie", "Heap"], "a": 3, "e": "Heap, stack, image and private data are among the types shown."}]}, "sysinternals.1.7": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Which option captures a dump when a program hangs?", "o": ["-i", "-h", "-m", "-c"], "a": 1, "e": "-h is for hung windows; -c is CPU; -m is memory commit; -i installs as the crash handler."}, {"q": "Why must you protect dump files?", "o": ["They run as viruses", "They are always empty", "They contain only logs", "They can contain private data such as passwords"], "a": 3, "e": "A full memory dump may include sensitive information."}, {"q": "Who usually reads a dump file?", "o": ["A developer using a debugger", "A printer", "A mail server", "A web browser"], "a": 0, "e": "Support sends the dump to a developer or vendor for analysis."}]}, "sysinternals.1.8": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Which tool shows which folders use the most space?", "o": ["Du", "DiskView only", "SDelete", "Contig"], "a": 0, "e": "Du summarises disk usage by folder."}, {"q": "What does SDelete do?", "o": ["Maps the network", "Overwrites files so they are hard to recover", "Updates drivers", "Defragments the registry"], "a": 1, "e": "It deletes files securely and can wipe free space."}, {"q": "Why is SDelete not reliable on SSDs?", "o": ["SSDs are too fast", "Wear levelling may keep old copies of data", "SSDs cannot be formatted", "SSDs have no files"], "a": 1, "e": "For SSDs use encryption or the manufacturer's secure erase."}]}, "sysinternals.1.9": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What does Disk2vhd create?", "o": ["A wireless network", "A virtual disk file from a real disk", "A new Windows licence", "A backup of emails"], "a": 1, "e": "The VHD or VHDX can be used in a virtual machine."}, {"q": "What does WinObj show?", "o": ["Printer ink levels", "The Windows object namespace", "Browser history", "Wi-Fi passwords"], "a": 1, "e": "It lists devices, drive letters and other named objects."}, {"q": "Where do drive letters link to devices in WinObj?", "o": ["In Documents", "In the GLOBAL?? folder", "In the Recycle Bin", "In the Start menu"], "a": 1, "e": "Drive letters such as C: are symbolic links to devices there."}]}, "sysinternals.2.1": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Which Sysmon Event ID is process creation?", "o": ["3", "11", "1", "22"], "a": 2, "e": "ID 1 process creation; ID 3 network connection; ID 11 file created; ID 22 DNS query."}, {"q": "What decides what Sysmon logs?", "o": ["The antivirus", "The wallpaper", "The browser", "The configuration file"], "a": 3, "e": "A good XML configuration reduces noise and keeps useful events."}, {"q": "Where do you read Sysmon events?", "o": ["In Event Viewer, in the Sysmon Operational log", "In Task Manager", "In the Control Panel", "In Notepad"], "a": 0, "e": "They are under Microsoft > Windows > Sysmon > Operational."}]}, "sysinternals.2.2": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What is a file hash?", "o": ["A fixed fingerprint of the file content", "A password", "The file's name", "The file's size only"], "a": 0, "e": "Different content gives a different hash."}, {"q": "What does Sigcheck -u help you find?", "o": ["Open ports", "Unsigned or unknown files", "Free memory", "Weak passwords"], "a": 1, "e": "It lists files without a valid signature or unknown to VirusTotal."}, {"q": "Is a signed file always safe?", "o": ["Yes, always", "Only on Fridays", "Only if it is small", "No, attackers can sign malware too"], "a": 3, "e": "A signature proves who signed, not that the program is harmless."}]}, "sysinternals.2.3": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Which tool is the window version for permissions?", "o": ["AccessChk", "AccessEnum", "Handle", "PsExec"], "a": 1, "e": "AccessEnum shows permissions in a window; AccessChk works on the command line."}, {"q": "What can AccessChk check besides files?", "o": ["Only printers", "Only the BIOS", "Registry keys and services", "Only emails"], "a": 2, "e": "It can ask about services, registry keys and more."}, {"q": "What is a typical permission warning sign?", "o": ["The folder has a long name", "The folder is empty", "The folder is on drive C", "Everyone can write to a program folder"], "a": 3, "e": "Write access for all users lets anyone replace programs."}]}, "sysinternals.2.4": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "What should you do first?", "o": ["Restart ten times", "Disconnect the computer from the network", "Delete random files", "Install more software"], "a": 1, "e": "Disconnecting stops data leaving and the malware spreading."}, {"q": "Why suspend a suspicious process instead of killing it?", "o": ["It is faster", "It cleans the disk", "It updates Windows", "To keep evidence while stopping its activity"], "a": 3, "e": "A suspended process can still be examined."}, {"q": "When should you stop cleaning and reinstall?", "o": ["When the wallpaper changes", "When the system is deeply compromised", "Never", "After one reboot"], "a": 1, "e": "A full reinstall is the safest choice when you cannot trust the system."}]}, "sysinternals.2.5": {"type": "mcq", "color": "#0078d4", "title": "Quick check", "items": [{"q": "Which tool answers 'what starts with Windows?'", "o": ["RAMMap", "Sigcheck", "TCPView", "Autoruns"], "a": 3, "e": "Autoruns lists every startup entry."}, {"q": "Which is the right first step in a case?", "o": ["Delete temporary files", "Understand the problem and reproduce it", "Reinstall Windows", "Buy a new PC"], "a": 1, "e": "Without a clear problem and a way to reproduce it you cannot confirm a fix."}, {"q": "Why write down the fix?", "o": ["To please the antivirus", "To make the PC faster", "It is not needed", "So you and others can solve it faster next time"], "a": 3, "e": "Documentation turns one fix into reusable knowledge."}]}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();

/* SQL course: summaries, quizzes and practice files */
var PRACTICE_FILES = {"lang.sql.1.1": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}, {"name": "SQL_Practice_Files.zip", "href": "assets/practice/sql/SQL_Practice_Files.zip", "note": "All practice files in one zip (about 10 MB)."}, {"name": "README.txt", "href": "assets/practice/sql/README.txt", "note": "Which file belongs to which lesson."}]}, "lang.sql.1.2": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.1.3": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.1.4": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.1.5": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.1.6": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.2.1": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.2.2": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.2.3": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.2.4": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.2.5": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.2.6": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.2.7": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.3.1": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.3.2": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.3.3": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.3.4": {"tool": "MySQL Server and MySQL Workbench (free, dev.mysql.com)", "files": [{"name": "shop_mysql.sql", "href": "assets/practice/sql/shop_mysql.sql", "note": "Creates the shop database in MySQL."}, {"name": "17_stored_procedures.sql", "href": "assets/practice/sql/17_stored_procedures.sql", "note": "Every procedure from the lesson (run in MySQL Workbench)."}]}, "lang.sql.3.5": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop.db", "href": "assets/practice/sql/shop.db", "note": "The practice shop database (customers, products, orders, accounts)."}]}, "lang.sql.3.6": {"tool": "MySQL Server and MySQL Workbench (free, dev.mysql.com)", "files": [{"name": "shop_mysql.sql", "href": "assets/practice/sql/shop_mysql.sql", "note": "Creates the shop database in MySQL."}, {"name": "19_database_security.sql", "href": "assets/practice/sql/19_database_security.sql", "note": "Users, GRANT, REVOKE, roles and a view (MySQL)."}]}, "lang.sql.3.7": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "shop_big.db.zip", "href": "assets/practice/sql/shop_big.db.zip", "note": "The shop with 1,000,000 orders (unzip first, about 25 MB)."}]}, "lang.sql.3.8": {"tool": "DB Browser for SQLite (free, sqlitebrowser.org)", "files": [{"name": "21_final_project_bookshop_solution.sql", "href": "assets/practice/sql/21_final_project_bookshop_solution.sql", "note": "My answers. Try every task yourself first, then compare."}]}};
(function () { var S = {"lang.sql.1.1": {"s": "A database is an organised place to store data so many people can search and change it safely, much better than paper or spreadsheets. SQL (Structured Query Language) is the language used to talk to relational databases. Every app, website and company system uses a database behind the scenes. SQL has four basic jobs: read data (SELECT), add data (INSERT), change data (UPDATE) and remove data (DELETE). In this course you practise on a small shop database.", "k": ["A database stores data in an organised way", "SQL is the language for relational databases", "Four jobs: SELECT, INSERT, UPDATE, DELETE", "You practise on the shop database"]}, "lang.sql.1.2": {"s": "SELECT chooses the columns and FROM names the table, for example SELECT first_name, city FROM customers; and SELECT * means all columns. In DB Browser for SQLite you write queries in the Execute SQL tab and run them. You can rename columns with AS, do simple maths in a query (price * quantity) and keep queries tidy: capital letters for keywords, one clause per line, and a semicolon at the end.", "k": ["SELECT = columns, FROM = table", "* means all columns", "AS gives a nicer column name", "Run queries in Execute SQL"]}, "lang.sql.1.3": {"s": "WHERE keeps only the rows that match a condition: WHERE city = 'Paris'. Text goes in single quotes, numbers do not. Combine conditions with AND (both true) and OR (either true), use IN for a list of values, BETWEEN for a range, LIKE with % for patterns ('A%' starts with A) and NOT to reverse. Common mistakes are missing quotes, using = for patterns and mixing AND and OR without brackets.", "k": ["WHERE filters rows", "Text in quotes, numbers without", "AND, OR, IN, BETWEEN, LIKE, NOT", "Use brackets when mixing AND and OR"]}, "lang.sql.1.4": {"s": "ORDER BY sorts results: ASC (A to Z, small to large, the default) or DESC (the opposite), and you can sort by two columns. LIMIT shows only the first rows, OFFSET skips rows (useful for pages) and DISTINCT removes duplicate rows. Together: WHERE first, then ORDER BY, then LIMIT. Other databases write this differently (for example TOP in SQL Server).", "k": ["ORDER BY ... ASC/DESC", "LIMIT shows the top rows; OFFSET skips", "DISTINCT removes duplicates", "Order: WHERE, ORDER BY, LIMIT"]}, "lang.sql.1.5": {"s": "Every column has a type: whole numbers (INTEGER), decimals, text, dates and true or false values. Types keep data clean and decide what you can do with it. NULL means 'no value' or 'unknown'; it is not zero and not an empty text. The NULL trap: you cannot test it with = NULL, you must write IS NULL or IS NOT NULL, and any maths with NULL gives NULL. COALESCE(column, default) replaces NULL with a default.", "k": ["Columns have types: numbers, text, dates", "NULL = unknown, not zero", "Use IS NULL, not = NULL", "COALESCE replaces NULL"]}, "lang.sql.1.6": {"s": "INSERT INTO adds a row (name the columns and give the values), UPDATE ... SET changes values and DELETE FROM removes rows. The safety rule: always use WHERE with UPDATE and DELETE, otherwise every row changes or disappears. Test with a SELECT using the same WHERE first. In DB Browser for SQLite save your changes with Write Changes. Together with SELECT these four are called CRUD: create, read, update, delete.", "k": ["INSERT adds, UPDATE changes, DELETE removes", "Always use WHERE, or all rows are affected", "Test the WHERE with SELECT first", "Save with Write Changes"]}, "lang.sql.2.1": {"s": "CREATE TABLE builds a table: name the columns, their types and rules. A primary key uniquely identifies each row (often an id number). A foreign key links a column to the primary key of another table, so orders point to real customers. Constraints protect the data: NOT NULL (value required), UNIQUE (no duplicates), CHECK (a rule such as price > 0) and DEFAULT (a value when none is given). You can change a table later with ALTER TABLE and remove it with DROP TABLE (careful).", "k": ["CREATE TABLE: columns, types, rules", "Primary key = unique row id", "Foreign key links tables", "NOT NULL, UNIQUE, CHECK, DEFAULT"]}, "lang.sql.2.2": {"s": "One big table that repeats customer and product details causes trouble: wasted space, mistakes when you change data, and rows you cannot add or delete cleanly. Normalization fixes this by giving each thing its own table and linking them with keys. First normal form (1NF): one value per cell, no repeating groups. Second normal form (2NF): every column depends on the whole key. Third normal form (3NF): columns depend only on the key, not on other columns. Do not over-normalize: sometimes a little repetition is fine for speed.", "k": ["Split one big table into one table per thing", "1NF: one value per cell", "2NF and 3NF: columns depend on the key only", "Do not over-normalize"]}, "lang.sql.2.3": {"s": "A JOIN combines rows from two or more tables using matching key columns. INNER JOIN returns only rows that match in both tables; write table.column and use short aliases (customers c). You can join three tables in a chain, for example customers, orders and products. LEFT JOIN keeps every row from the left table and fills NULL where there is no match, which is how you find rows with no match (customers without orders: WHERE o.id IS NULL). A common mistake is forgetting the ON condition, which multiplies rows.", "k": ["INNER JOIN = matching rows only", "LEFT JOIN keeps all left rows", "Use ON with the key columns", "LEFT JOIN + IS NULL finds missing matches"]}, "lang.sql.2.4": {"s": "Aggregate functions summarise many rows: COUNT, SUM, AVG, MIN and MAX. GROUP BY makes groups, so one result row is returned per group (orders per customer, sales per city). The golden rule: every column in SELECT must be inside an aggregate or listed in GROUP BY. WHERE filters rows before grouping; HAVING filters groups after grouping. The full order of a query is SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.", "k": ["COUNT, SUM, AVG, MIN, MAX", "GROUP BY: one row per group", "WHERE filters rows; HAVING filters groups", "Every selected column is aggregated or grouped"]}, "lang.sql.2.5": {"s": "CASE adds IF-THEN logic to a query: CASE WHEN condition THEN result ... ELSE other END. The searched form uses conditions; the simple form compares one column with values. SQL checks WHEN branches in order and stops at the first match, so order matters. Without ELSE the result is NULL when nothing matches. CASE can clean messy values, label groups (cheap, medium, expensive) and work inside ORDER BY, COUNT and SUM. It changes only the result, not the table.", "k": ["CASE WHEN ... THEN ... ELSE ... END", "First matching WHEN wins", "No ELSE gives NULL", "CASE does not change the table"]}, "lang.sql.2.6": {"s": "A subquery is a query inside another query. In WHERE it can supply a value or a list: WHERE price > (SELECT AVG(price) FROM products) or WHERE id IN (SELECT customer_id FROM orders). NOT IN finds rows that are not in the list (watch out for NULL values in the list); EXISTS checks whether any row exists. A subquery can also sit in SELECT (one value per row) or FROM (a temporary table). Often a JOIN does the same job and can be faster or clearer.", "k": ["A query inside a query", "IN and NOT IN use a list", "EXISTS checks if rows exist", "Sometimes a JOIN is better"]}, "lang.sql.2.7": {"s": "Without an index the database may read every row of a table (a full table scan), like searching a phone book page by page. An index is a separate sorted structure on one or more columns that lets the database jump straight to matching rows: CREATE INDEX idx_city ON customers(city). Indexes speed up WHERE, JOIN and ORDER BY on large tables, but they are not free: they use space and slow down INSERT, UPDATE and DELETE. Use them on columns you search often, and remove unused ones with DROP INDEX.", "k": ["Index = sorted shortcut to rows", "Full table scan reads every row", "Speeds up searches, slows down writes", "CREATE INDEX / DROP INDEX"]}, "lang.sql.3.1": {"s": "A Common Table Expression (CTE) gives a query a name so a long query becomes clear steps: WITH recent AS (SELECT ...) SELECT ... FROM recent. You can chain several CTEs separated by commas and test each step on its own. A recursive CTE refers to itself and is used for tree data such as an organisation chart (a manager and the people under them). A CTE exists only for that one query. Use a CTE when readability matters or you reuse the same result.", "k": ["WITH name AS (query)", "Chain several CTEs with commas", "Recursive CTE for trees and org charts", "Lives only for one query"]}, "lang.sql.3.2": {"s": "A window function calculates across related rows but keeps every row (unlike GROUP BY, which collapses rows). Use OVER(): PARTITION BY makes groups and ORDER BY sets the order inside each group. ROW_NUMBER gives 1, 2, 3 without ties; RANK leaves gaps after ties; DENSE_RANK does not. Use ROW_NUMBER with a partition to get the top one per group. SUM(...) OVER (ORDER BY ...) gives a running total and LAG looks at the previous row. Window functions run after WHERE, so filter on them with a CTE or subquery.", "k": ["OVER(): keeps every row", "PARTITION BY = groups, ORDER BY inside", "ROW_NUMBER, RANK, DENSE_RANK", "Running totals and LAG"]}, "lang.sql.3.3": {"s": "A view is a saved SELECT that you use like a table: CREATE VIEW customer_orders AS SELECT ... . You write the long query once and others simply SELECT from the view. A view stores the query, not the data, so it is always up to date. Companies love views to simplify reports and to show only some columns for security. Change one with DROP VIEW and CREATE VIEW (or CREATE OR REPLACE in MySQL). Good habits: clear names, no SELECT *, and do not stack many views on views.", "k": ["A view = a saved query", "Always up to date (no copy of data)", "Simplifies reports and limits columns", "Use clear names, avoid deep stacks"]}, "lang.sql.3.4": {"s": "A stored procedure is a block of SQL saved on the database server and run with one CALL, for example CALL get_customers(). It can have inputs (IN p_city VARCHAR(50)) and can combine several steps. A safe order procedure checks the stock, then inserts the order and updates the stock inside a transaction. Companies use them for reuse, speed and control, but they are written in a database-specific language (here MySQL, in MySQL Workbench), are harder to test and tie you to one database. Change one with DROP PROCEDURE and create it again.", "k": ["Saved SQL steps on the server", "CALL runs it; IN adds inputs", "Can use a transaction for safe orders", "Database-specific; harder to test"]}, "lang.sql.3.5": {"s": "A transaction groups several steps into one all-or-nothing unit. In the bank transfer problem, taking money from one account and failing before adding it to the other would lose money. BEGIN starts, COMMIT saves everything and ROLLBACK cancels everything. ACID describes safe transactions: Atomicity, Consistency, Isolation, Durability. When many users work at once the database uses locks (row, page or table) so changes do not collide; two transactions waiting for each other cause a deadlock. Isolation levels trade safety against speed. Keep transactions short.", "k": ["BEGIN, COMMIT, ROLLBACK", "ACID = Atomicity, Consistency, Isolation, Durability", "Locks protect data from many users", "Deadlock = two waiting for each other"]}, "lang.sql.3.6": {"s": "Protect the database with accounts and permissions. Create a user, give only what is needed (least privilege) with GRANT (for example SELECT on one table) and take it back with REVOKE. Test the permission by signing in as that user. Roles group permissions so you give a role to many users at once. Views can hide sensitive columns. Other good habits: strong passwords, no shared accounts, no admin account for apps, and stop SQL injection by using parameters (prepared statements) and never gluing user input into SQL text.", "k": ["Create users; give least privilege", "GRANT adds, REVOKE removes", "Roles group permissions", "Prevent SQL injection with parameters"]}, "lang.sql.3.7": {"s": "To see how the database will run a query, use EXPLAIN (EXPLAIN QUERY PLAN in SQLite). The plan shows whether it will SCAN the whole table (slow on big tables) or SEARCH using an index (fast). Fix a slow query by adding an index on the filtered column, then run the plan again. Warning signs: SCAN on a big table, a function on a column in WHERE, a leading % in LIKE and SELECT * of many columns. Write planner-friendly queries: select less, join smart, filter early. A composite index covers several columns. Routine: measure, read the plan, change one thing, measure again.", "k": ["EXPLAIN shows the plan", "SCAN = slow, SEARCH using index = fast", "Add an index, then check again", "Select less, filter early, one change at a time"]}, "lang.sql.3.8": {"s": "Use everything from the course in one real project. Start with an empty bookshop.db and build four linked tables with primary keys, foreign keys and constraints. Insert, update and delete data safely. Write reports with JOINs, GROUP BY, HAVING and CASE, then use a CTE, a window function, a view and an index. Finish with a safe transaction and think about security. Try every task yourself first, then compare with the solution file.", "k": ["Build four linked tables", "Insert, update, delete safely", "Reports: JOIN, GROUP BY, HAVING, CASE", "CTE, window function, view, index, transaction"]}}, Q = {"lang.sql.1.1": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What is SQL used for?", "o": ["Talking to a relational database", "Editing photos", "Sending emails", "Designing web pages"], "a": 0, "e": "SQL reads and changes data stored in a database."}, {"q": "Which is NOT one of the four basic jobs?", "o": ["Delete", "Compile", "Read", "Add"], "a": 1, "e": "The basic jobs are read, add, change and delete data."}, {"q": "Why use a database instead of a spreadsheet?", "o": ["Databases are always smaller", "Many users can store, search and change data safely", "Databases have no tables", "Spreadsheets cannot hold numbers"], "a": 1, "e": "Databases handle large data, rules and many users."}]}, "lang.sql.1.2": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "Which query returns all columns of the products table?", "o": ["FROM products SELECT;", "GET ALL products;", "SELECT * FROM products;", "SELECT products FROM *;"], "a": 2, "e": "The star means all columns."}, {"q": "What does AS do?", "o": ["Gives a column a new name in the result", "Deletes the column", "Adds a table", "Sorts the column"], "a": 0, "e": "SELECT price AS cost renames the output column only."}, {"q": "Where do you type queries in DB Browser for SQLite?", "o": ["The Browse Data tab", "The Pragmas tab", "The Database Structure tab", "The Execute SQL tab"], "a": 3, "e": "Execute SQL is the place to write and run queries."}]}, "lang.sql.1.3": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "Which condition finds names that start with A?", "o": ["name BETWEEN A", "name LIKE 'A%'", "name IN 'A%'", "name = 'A'"], "a": 1, "e": "% stands for any characters after the A."}, {"q": "Which operator checks a range of values?", "o": ["BETWEEN", "LIKE", "NOT", "DISTINCT"], "a": 0, "e": "price BETWEEN 10 AND 20 includes both ends."}, {"q": "Does a number need quotes in WHERE?", "o": ["Only on weekdays", "Yes, always", "No", "Only in SQLite"], "a": 2, "e": "Numbers go without quotes; text goes with single quotes."}]}, "lang.sql.1.4": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "How do you get the 3 most expensive products?", "o": ["ORDER BY price LIMIT 3", "ORDER BY price DESC LIMIT 3", "WHERE price = 3", "DISTINCT 3 price"], "a": 1, "e": "Sort high to low, then take the first three rows."}, {"q": "What does DISTINCT do?", "o": ["Sorts the result", "Adds a column", "Removes duplicate rows from the result", "Deletes rows from the table"], "a": 2, "e": "SELECT DISTINCT city lists each city once."}, {"q": "What does OFFSET 10 do?", "o": ["Shows only 10 rows", "Deletes 10 rows", "Sorts by 10", "Skips the first 10 rows"], "a": 3, "e": "OFFSET is used for paging through results."}]}, "lang.sql.1.5": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "How do you find rows with a missing phone number?", "o": ["WHERE phone = 0", "WHERE phone = NULL", "WHERE phone IS NULL", "WHERE phone = ''"], "a": 2, "e": "NULL can only be tested with IS NULL or IS NOT NULL."}, {"q": "What does COALESCE(phone, 'none') return for a NULL phone?", "o": ["0", "none", "NULL", "An error"], "a": 1, "e": "COALESCE returns the first value that is not NULL."}, {"q": "What is 5 + NULL?", "o": ["An error", "NULL", "0", "5"], "a": 1, "e": "Any maths with NULL gives NULL."}]}, "lang.sql.1.6": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What happens with DELETE FROM customers; (no WHERE)?", "o": ["Nothing", "Only one row is deleted", "All rows are deleted", "The table is renamed"], "a": 2, "e": "Without WHERE the command affects every row."}, {"q": "Which statement changes existing values?", "o": ["CREATE", "SELECT", "UPDATE", "INSERT"], "a": 2, "e": "UPDATE ... SET column = value WHERE ... changes rows."}, {"q": "What does CRUD stand for?", "o": ["Count, remove, unite, divide", "Copy, run, undo, drop", "Connect, rank, use, drop", "Create, read, update, delete"], "a": 3, "e": "CRUD names the four basic data jobs."}]}, "lang.sql.2.1": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What does a primary key do?", "o": ["Encrypts the data", "Sorts the table", "Uniquely identifies each row", "Deletes duplicates later"], "a": 2, "e": "No two rows can share the same primary key."}, {"q": "Which constraint rejects a price below zero?", "o": ["CHECK", "LIMIT", "UNIQUE", "DEFAULT"], "a": 0, "e": "CHECK (price >= 0) enforces a rule."}, {"q": "What is a foreign key?", "o": ["A column that points to the primary key of another table", "A column with no value", "A password column", "A backup copy"], "a": 0, "e": "It links related tables, such as orders to customers."}]}, "lang.sql.2.2": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What is the main idea of normalization?", "o": ["One table per thing, linked by keys", "Delete old data", "Put everything in one table", "Use only numbers"], "a": 0, "e": "This avoids repeated data and update mistakes."}, {"q": "What does first normal form require?", "o": ["Only text columns", "One value per cell and no repeating groups", "No primary key", "Every table has 3 columns"], "a": 1, "e": "A cell like 'Pen, Book, Bag' breaks 1NF."}, {"q": "What is a risk of repeating customer data in many rows?", "o": ["SQL stops working", "The database gets faster", "Keys disappear", "The data can become inconsistent"], "a": 3, "e": "Changing one copy and forgetting the others creates mistakes."}]}, "lang.sql.2.3": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What does INNER JOIN return?", "o": ["Only rows with NULL", "The first table only", "All rows of both tables", "Only rows that match in both tables"], "a": 3, "e": "Rows without a match are dropped."}, {"q": "How do you find customers who have no orders?", "o": ["LEFT JOIN orders, then WHERE orders.id IS NULL", "DELETE orders", "ORDER BY orders", "INNER JOIN orders"], "a": 0, "e": "LEFT JOIN keeps customers and fills NULL when there is no order."}, {"q": "What goes after ON?", "o": ["The table name only", "A sort order", "A LIMIT", "The condition that matches the keys"], "a": 3, "e": "For example ON c.id = o.customer_id."}]}, "lang.sql.2.4": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What is the difference between WHERE and HAVING?", "o": ["WHERE filters rows before grouping; HAVING filters groups after", "WHERE only works on text", "They are the same", "HAVING sorts"], "a": 0, "e": "HAVING is used with aggregate results such as COUNT(*) > 5."}, {"q": "Which function adds numbers together?", "o": ["COUNT", "AVG", "SUM", "MAX"], "a": 2, "e": "SUM totals, COUNT counts rows, AVG averages."}, {"q": "Which query shows the number of orders per customer?", "o": ["DELETE FROM orders GROUP BY customer_id", "SELECT customer_id FROM orders HAVING 1", "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id", "SELECT COUNT(*) FROM orders ORDER BY customer_id"], "a": 2, "e": "Group by the customer, then count the rows in each group."}]}, "lang.sql.2.5": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What does a CASE without ELSE return when nothing matches?", "o": ["An error", "NULL", "0", "An empty text"], "a": 1, "e": "Add ELSE to give a default."}, {"q": "Does CASE change the data stored in the table?", "o": ["Yes, permanently", "Only for text", "Only on Mondays", "No, only the query result"], "a": 3, "e": "To change stored data you need UPDATE."}, {"q": "Why does the order of WHEN lines matter?", "o": ["The last match wins", "All matches are added", "The first match wins", "Order is ignored"], "a": 2, "e": "Put the most specific conditions first."}]}, "lang.sql.2.6": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "Which clause checks that a value is in a list from another query?", "o": ["IN", "DISTINCT", "LIMIT", "GROUP BY"], "a": 0, "e": "WHERE id IN (SELECT ...) matches against the result list."}, {"q": "What can go wrong with NOT IN?", "o": ["It sorts the table", "It is always slow", "A NULL in the list can make it return no rows", "It deletes data"], "a": 2, "e": "Use NOT EXISTS or filter out NULLs."}, {"q": "When might a JOIN be better than a subquery?", "o": ["When you use LIMIT", "When the table is empty", "Never", "When you also need columns from both tables"], "a": 3, "e": "A JOIN returns columns from both tables in one result."}]}, "lang.sql.2.7": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What problem does an index solve?", "o": ["Missing columns", "Forgotten passwords", "Slow searching in big tables", "Duplicate tables"], "a": 2, "e": "An index lets the database find rows without scanning everything."}, {"q": "What is the cost of an index?", "o": ["It locks the network", "It deletes rows", "None at all", "More space and slower INSERT, UPDATE and DELETE"], "a": 3, "e": "Every change must also update the index."}, {"q": "Which columns are good for an index?", "o": ["Every column in every table", "Only tiny tables", "Columns nobody uses", "Columns used often in WHERE and JOIN"], "a": 3, "e": "Index what you search and join on."}]}, "lang.sql.3.1": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "Which keyword starts a CTE?", "o": ["JOIN", "WITH", "LIMIT", "WHERE"], "a": 1, "e": "WITH name AS (...) defines the CTE."}, {"q": "What is a recursive CTE good for?", "o": ["Deleting tables", "Hierarchies such as an org chart", "Encrypting data", "Sorting text"], "a": 1, "e": "It repeats until it has walked the whole tree."}, {"q": "How long does a CTE exist?", "o": ["Only for the query that uses it", "Until midnight", "Until the next restart", "Forever in the database"], "a": 0, "e": "For a saved query use a view."}]}, "lang.sql.3.2": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What is the difference from GROUP BY?", "o": ["They only work on text", "They are slower always", "They delete rows", "Window functions keep all rows"], "a": 3, "e": "GROUP BY returns one row per group."}, {"q": "Which function gives different numbers to tied rows?", "o": ["RANK", "DENSE_RANK", "ROW_NUMBER", "COUNT"], "a": 2, "e": "ROW_NUMBER always counts 1, 2, 3 even for ties."}, {"q": "What does LAG do?", "o": ["Sorts the table", "Adds a delay", "Reads a value from the previous row", "Deletes the last row"], "a": 2, "e": "LAG is useful to compare with yesterday or the last order."}]}, "lang.sql.3.3": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "Does a view store a copy of the data?", "o": ["No, it stores the query", "Only the first row", "Yes, a full copy", "Only numbers"], "a": 0, "e": "The data is read from the tables each time."}, {"q": "Why do companies use views?", "o": ["To avoid passwords", "To delete old tables", "To simplify reports and show only some columns", "To make tables bigger"], "a": 2, "e": "Views also help with security."}, {"q": "Which statement creates a view?", "o": ["ADD VIEW", "CREATE VIEW", "SAVE QUERY", "MAKE TABLE"], "a": 1, "e": "CREATE VIEW name AS SELECT ..."}]}, "lang.sql.3.4": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "How do you run a stored procedure?", "o": ["RUN procedure_name", "CALL procedure_name()", "SELECT procedure_name", "OPEN procedure_name"], "a": 1, "e": "MySQL uses CALL."}, {"q": "What is an input parameter?", "o": ["A backup file", "A user password", "A table column", "A value you pass in when you call the procedure"], "a": 3, "e": "IN p_city VARCHAR(50) is an input."}, {"q": "Which is a downside of stored procedures?", "o": ["They are tied to one database system", "They never run", "They cannot have inputs", "They cannot use SELECT"], "a": 0, "e": "Syntax differs between MySQL, SQL Server and others."}]}, "lang.sql.3.5": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What does ROLLBACK do?", "o": ["Cancels all changes since BEGIN", "Saves all changes", "Locks the database", "Deletes the table"], "a": 0, "e": "ROLLBACK returns the data to how it was."}, {"q": "What does the A in ACID stand for?", "o": ["Alias", "Archive", "Atomicity", "Access"], "a": 2, "e": "Atomicity means all steps happen or none."}, {"q": "What is a deadlock?", "o": ["A slow query", "A full disk", "A deleted table", "Two transactions waiting for each other forever"], "a": 3, "e": "The database ends one of them to continue."}]}, "lang.sql.3.6": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What does least privilege mean?", "o": ["Never create users", "Share one password", "Give a user only the permissions they need", "Give everyone admin rights"], "a": 2, "e": "Fewer permissions mean less damage if an account is misused."}, {"q": "Which command removes a permission?", "o": ["CLOSE", "DROP", "REVOKE", "DELETE"], "a": 2, "e": "GRANT gives a permission and REVOKE takes it back."}, {"q": "How do you stop SQL injection?", "o": ["Turn off indexes", "Hide the table names", "Use parameters, not text glued from user input", "Use longer queries"], "a": 2, "e": "Parameters keep user input separate from the SQL code."}]}, "lang.sql.3.7": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What does a SCAN in a plan usually mean?", "o": ["The database reads the whole table", "The table is empty", "It uses an index", "The query is locked"], "a": 0, "e": "SEARCH using an index is the faster result."}, {"q": "What is the first fix for a slow WHERE on a big table?", "o": ["Restart the PC", "Add an index on the filtered column", "Use SELECT *", "Delete the table"], "a": 1, "e": "Then run EXPLAIN again to check the plan changed."}, {"q": "What is a good tuning routine?", "o": ["Guess and hope", "Never measure", "Measure, read the plan, change one thing, measure again", "Change everything at once"], "a": 2, "e": "One change at a time shows what really helped."}]}, "lang.sql.3.8": {"type": "mcq", "color": "#d97706", "title": "Quick check", "items": [{"q": "What do you start the project with?", "o": ["Nothing, it needs no tools", "An empty database file", "A spreadsheet only", "A finished database"], "a": 1, "e": "You create all tables yourself."}, {"q": "When should you open the solution file?", "o": ["Never", "Before reading the tasks", "Only on the last day", "After you tried each task yourself"], "a": 3, "e": "You learn by trying first and comparing after."}, {"q": "Which feature keeps a multi-step change safe?", "o": ["DISTINCT", "A comment", "A transaction", "A LIMIT"], "a": 2, "e": "BEGIN, COMMIT and ROLLBACK keep the steps together."}]}};
  Object.keys(S).forEach(function (k) { SUMMARIES[k] = S[k]; });
  Object.keys(Q).forEach(function (k) { QUIZZES[k] = Q[k]; }); })();
