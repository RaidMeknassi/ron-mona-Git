/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* ------------------------------------------------------------
   ROADMAP DATA  -  edit this file to change lessons.

   Each lesson is written as:   ["number", "Title", lab]
     number : shown inside the circle on the map
     Title  : the lesson name
     lab    : 1 = this lesson has a hands-on lab (shows a lock), 0 = no lab

   To add a YouTube video to a lesson, add its video ID in the VIDEOS
   list at the bottom:   "15": "AbCdEf12345"
   (the ID is the part after v= in the YouTube link)
   ------------------------------------------------------------ */

const LEVELS = [
  { id: "l0", desc: "Start here: what IT is, the careers it offers and how to learn.", name: "Module 1", title: "Introduction to IT", color: "#2dd4bf", lessons: [
    ["0.1", "Welcome to the IT Roadmap", 0],
    ["0.2", "What Is Information Technology?", 0],
    ["0.3", "Different Careers in IT", 0],
    ["0.4", "How to Learn IT and Practise", 0]
  ]},

  { id: "l1", desc: "Understand how a computer is built, runs and stores information.", name: "Module 2", title: "Computer Fundamentals", color: "#a78bfa", lessons: [
    ["1", "What Is a Computer?", 1],
    ["2", "What Is Hardware?", 1],
    ["3", "What Is Software?", 1],
    ["4", "How Does a Computer Work?", 1],
    ["5", "How Computers Represent Information", 1],
    ["58", "Binary Calculation", 0]
  ]},

  { id: "l2", desc: "Learn how Windows, Linux and mobile systems work.", name: "Module 3", title: "Operating Systems", color: "#fb923c", lessons: [
    ["6", "Understanding Operating Systems", 0],
    ["10", "Windows", 1],
    ["11", "Linux", 1],
    ["13", "Mobile and Other Operating Systems", 0]
  ]},

  { id: "l3", desc: "Understand what networks are and learn the basic terminology: network types, devices, addressing and the OSI model.", name: "Module 4", title: "Networking Fundamentals", color: "#60a5fa", lessons: [
    ["15", "What Is a Network?", 0],
    ["n3.2", "Types of Networks", 0],
    ["16", "Network Devices and Their Functions", 0],
    ["n3.6", "Network Topologies", 0],
    ["17", "IP Addresses and MAC Addresses", 1],
    ["51", "Introduction to the OSI Model", 0],
    ["n3.10", "Your First Network Commands: ipconfig, ping, tracert and nslookup", 0],
    ["n3.11", "Basic Network Troubleshooting: No Internet, Step by Step", 0]
  ]},

  { id: "l4", desc: "Threats, attacks, passwords and the basics of staying safe.", name: "Module 5", title: "Cybersecurity Fundamentals", color: "#f472b6", lessons: [
    ["27", "What Is Cybersecurity?", 0],
    ["28", "Common Cyber Threats and Attacks", 0],
    ["31", "Password Security and MFA", 1],
    ["52", "Cybersecurity Best Practices", 0]
  ]},

  { id: "l5", desc: "Corporate IT, ticketing and getting your first IT job.", name: "Module 6", title: "IT Workplace and Career Preparation", color: "#4ade80", jobReady: "Ready to start applying for L1 Help Desk / IT Support", lessons: [
    ["54", "Finding Your First IT Job", 0],
    ["55", "A Day Working in an IT Company", 0]
  ]}
];

/* Level 5.5 - IT Support Fundamentals (shown on the map after the ITIL Foundation box) */
const LEVEL55 = { id: "l55", desc: "How real IT support works: the role, troubleshooting, remote tools and professional habits.", name: "Module 7", title: "IT Support Fundamentals", color: "#f59e0b",
  lessons: [
  ["5.5.1", "The Role of an IT Support Technician", 0],
  ["5.5.2", "Basic Troubleshooting Methodology", 1],
  ["5.5.3", "Remote Support Tools", 0],
  ["5.5.4", "Professional IT Support Practices", 1]
]};

/* Display labels: Level 0 keeps 0.1 ... ; other levels show level.position (1.1, 2.3 ...). Keys stay the same so progress is kept. */
const LBL = {};
LEVELS.forEach(function (lv, li) { lv.lessons.forEach(function (r, k) { LBL[r[0]] = "B.M" + (li + 1) + "." + (k + 1); }); });
LEVEL55.lessons.forEach(function (r, k) { LBL[r[0]] = "B.M7." + (k + 1); });
// Level 1 custom labels
LBL["58"] = "B.M2.5.1";   // sits between lessons 5 and the next module
// Level 2 custom labels (6, 7, 8, 9)

// Level 3 custom labels (3.1–3.5)


/* Intermediate Modules — full lesson data for the intermediate roadmap tree */
const INTERMEDIATE_LEVELS = [
  { id: "im4", name: "Module 4", title: "Intermediate Networking", color: "#a78bfa",
    desc: "Understand how devices communicate, exchange information and access network resources.",
    lessons: [
      ["im4.12","The OSI Model — A Deeper Look"],
      ["im4.30","The TCP/IP Model and Encapsulation"],
      ["im4.36","Cabling, Fiber and Transceivers"],
      ["im4.31","Routers, Switches and Network Appliances"],
      ["im4.14","MAC Addresses — How Devices Find Each Other"],
      ["im4.32","Ethernet Switching and MAC Tables"],
      ["im4.13","IP Addressing"],["im4.33","Public, Private and Special IP Addresses"],["im4.19","IPv4 vs IPv6"],
      ["im4.34","Subnet Masks and CIDR"],
      ["im4.3","Subnetting Fundamentals"],
      ["im4.4","What Is ARP and the Default Gateway?"],
      ["im4.6","DHCP — How Devices Get IP Addresses"],["im4.5","DNS — How Domain Names Are Resolved"],
      ["im4.7","TCP and UDP"],["im4.8","Network Ports"],["im4.24","Routing"],
      ["im4.15","ICMP — How Devices Test Connectivity"],
      ["im4.10","NAT and VLANs"],
      ["im4.38","Wireless Networking: Standards, Channels, Antennas and Site Surveys"],
      ["im4.41","Troubleshooting Common Network Problems and Tools"],
      ["im4.lab","Lab: Build and Test Your Own Small Network"]
    ]},
  { id: "im2", name: "Module 2", title: "Windows Administration", color: "#38bdf8",
    desc: "Manage, configure and automate Windows systems.",
    lessons: [
      ["im2.1","What a Windows Admin Does"],["im2.2","Managing Users and Groups"],
      ["im2.3","NTFS Permissions and File Sharing"],["im2.4","Windows Services and Processes"],
      ["im2.13","What Is the Windows Registry?"],
      ["im2.5","Windows Registry and System Configuration"],["im2.6","Windows Event Logs"],
      ["im2.7","Windows Updates and Troubleshooting"],
      ["im2.14","CMD vs PowerShell"],["im2.15","CMD vs PowerShell Practice"],
      ["im2.8","CMD Fundamentals"],["im2.9","CMD Commands and Batch Basics"],["im2.10","PowerShell Fundamentals"],["im2.16","PowerShell Cmdlets for IT Support: Files, Users, Services, Logs"],["im2.17","PowerShell Scripting and Automation: Your First Script"],
      ["im2.lab","Lab: Install Windows and Set It Up Like an Admin"]
    ]},
  { id: "im3", name: "Module 3", title: "Linux Administration", color: "#34d399",
    desc: "Manage Linux systems, servers, users and services.",
    lessons: [
      ["im3.14","Linux Explained for Beginners"],
      ["im3.13","Your First Steps in Linux"],
      ["im3.9","Bash Fundamentals"],
      ["im3.1","Linux File System Structure"],
      ["im3.12","Linux Folders Made Simple"],
      ["im3.2","Linux Users and Groups"],
      ["im3.3","Linux Permissions and Ownership"],["im3.4","Linux Processes and Services"],
      ["im3.5","Package Management"],
      ["im3.lab","Lab: Install Linux and Manage Your First Server"]
    ]},
  { id: "im5", name: "Module 5", title: "Active Directory Fundamentals", color: "#818cf8",
    desc: "Understand centralized identity and Windows domain management.",
    lessons: [
      ["im5.1","Understanding Active Directory"],["im5.2","Domains, Forests and Domain Controllers"],
      ["im5.3","Users, Groups and Organizational Units"],["im5.4","Group Policy Objects (GPO)"],
      ["im5.5","Authentication and Kerberos"],["im5.6","LDAP and Directory Services"],
      ["im5.7","Active Directory Administration"],
      ["im5.lab","Lab: Install Active Directory and Build Your First Domain"]
    ]},
  { id: "im8", name: "Module 8", title: "Web Fundamentals", color: "#f472b6",
    desc: "Understand how websites and web applications work.",
    lessons: [
      ["im8.1","How the Web Works"],["im8.2","HTML Fundamentals"],
      ["im8.3","CSS Fundamentals"],["im8.4","JavaScript Fundamentals"],
      ["im8.5","HTTP and HTTPS"],["im8.6","Understanding Web Servers"],
      ["im8.7","APIs and REST Fundamentals"],["im8.8","How Web Applications Communicate with Databases"],
      ["im8.lab","Lab: Create Your Own Website and Put It Online"]
    ]},
  { id: "im10", name: "Module 10", title: "Virtualization and Containers", color: "#4ade80",
    desc: "Create and manage virtual environments.",
    lessons: [
      ["im10.1","Understanding Virtualization"],["im10.2","Virtual Machines and Hypervisors"],
      ["im10.3","VirtualBox, VMware and Hyper-V"],["im10.4","Virtual Networks and Virtual Storage"],
      ["im10.5","Understanding Containers"],["im10.6","Docker Fundamentals"],
      ["im10.7","Containers vs Virtual Machines"],
      ["im10.lab","Lab: Create Your First Virtual Machine and Container"]
    ]},
  { id: "im7", name: "Module 7", title: "Database Fundamentals", color: "#fb923c",
    desc: "Understand how applications store and manage data.",
    lessons: [
      ["im7.1","Understanding Databases"],["im7.2","Relational vs Non-Relational Databases"],
      ["im7.3","Tables, Rows and Columns"],
      ["im7.6","Primary Keys and Foreign Keys"],
      ["im7.7","Database Relationships"],["im7.4","SQL Fundamentals"],["im7.9","SQL Queries and Filtering"],["im7.8","Database Backup and Recovery"],
      ["im7.lab","Lab: Create Your First Database and Run SQL Queries"]
    ]},
  { id: "im12", name: "Module 8", title: "Artificial Intelligence Fundamentals", color: "#e879f9",
    desc: "Understand what AI is, how it works and how to use it safely in IT work.",
    lessons: [
      ["ai.f.1","What Is AI? Machine Learning, Deep Learning and LLMs"],["ai.f.2","How Large Language Models Work"],
      ["ai.f.3","Prompting: Getting Good Answers from AI"],["ai.f.4","Hallucinations, Bias and the Limits of AI"],
      ["ai.f.5","Using AI Safely at Work: Privacy and Data Leaks"],
      ["im12.lab","Lab: Use AI to Solve a Real IT Problem"]
    ]},
  { id: "im11", name: "Module 11", title: "Cloud Computing Fundamentals", color: "#22d3ee",
    desc: "Understand cloud infrastructure and services.",
    lessons: [
      ["im11.1","Understanding Cloud Computing"],["im11.2","IaaS, PaaS and SaaS"],
      ["im11.3","Public, Private and Hybrid Cloud"],["im11.4","Cloud Infrastructure and Virtual Networks"],
      ["im11.5","Cloud Storage and Compute"],["im11.6","Microsoft Azure Fundamentals"],
      ["im11.7","AWS Fundamentals"],
      ["im11.9","Google Cloud Platform (GCP) Fundamentals"],["im11.8","Cloud Security and Identity Basics"],
      ["im11.lab","Lab: Create Your First Cloud Resources"]
    ]},
  { id: "im9", name: "Module 9", title: "Cybersecurity Practices", color: "#f87171",
    desc: "Apply security concepts and understand defensive tools.",
    lessons: [
      ["im9.1","Security Principles and CIA Triad"],["im9.2","Authentication and Access Control"],
      ["im9.3","Encryption and Hashing"],["im9.4","Firewalls and Endpoint Security"],
      ["im9.5","Vulnerabilities and Vulnerability Assessment"],["im9.9","Incident Response Basics"],
      ["im9.lab","Lab: Secure a Computer and Investigate an Alert"]
    ]},
];
/* extra lessons that sit between two numbered lessons (shown as M1.4.1, M1.7.1 ...) */
const SUB_LESSONS = ["im2.13", "im2.14", "im2.15"];
/* Build lesson labels for intermediate modules: M1.1, M1.2, … */
INTERMEDIATE_LEVELS.forEach(function(lv, mi) {
  lv.name = "Module " + (mi + 1);   // modules are numbered by their position
  var k = 0, subn = 0;
  lv.lessons.forEach(function(r) {
    if (SUB_LESSONS.indexOf(r[0]) >= 0) { subn++; LBL[r[0]] = "I.M" + (mi + 1) + "." + k + "." + subn; }
    else { k++; subn = 0; LBL[r[0]] = "I.M" + (mi + 1) + "." + k; }
  });
  /* the module numbers its own lessons (a lesson shared with an Advanced section keeps its own label there) */
  var own = lv.lessons.map(function (r) { return LBL[r[0]]; });
  lv.lbl = function (i) { return own[i]; };
});

/* Level 6 - Intermediate (a path tree on its own page) */
const INTERMEDIATE = { id: "l6m", desc: "Learn how to work with IT technologies.", name: "Stage 2", title: "Intermediate", color: "#38bdf8", items: [
  ["Intermediate Networking", "Configure and troubleshoot real networks.", ["Subnetting", "DNS", "DHCP", "TCP and UDP"]],
  ["Windows Administration", "Manage Windows systems, users and settings."],
  ["Linux Administration", "Manage Linux servers, users, services and permissions."],
  ["Active Directory Fundamentals", "Domains, users, groups and policies."],
  ["Database Fundamentals", "SQL, databases and data management."],
  ["Web Fundamentals", "HTML, CSS, JavaScript, HTTP and APIs."],
  ["Cybersecurity Practices", "Security tools, vulnerability assessment and monitoring."],
  ["Cloud Computing Fundamentals", "Azure, AWS, Google Cloud and cloud services."],
  ["Virtualization and Containers", "Virtual machines and Docker basics."]
]};

/* Level 7 (id l6) - choose a specialization path */
const PATHS = [
  { name: "Cybersecurity", color: "#f472b6", items: ["SIEM and Incident Response", "SOC Analyst", "Blue Team", "Penetration Testing", "Digital Forensics", "Threat Hunting", "Incident Response"] },
  { name: "Network Engineering", title: "Network Engineering · From Zero to Network Specialist", color: "#60a5fa",
    items: ["Switching Technologies", "Routing Technologies", "Network Security", "Troubleshooting and Monitoring", "High Availability",
            "Advanced Network Security", "Wireless Networking", "Cloud Networking", "Data Center Networking", "Network Automation and Programmability", "Service Provider and Telecom Networking", "Network Architecture and Design"],
    groups: [
      { title: "Advanced Networking", text: "Configure, operate, troubleshoot and secure real-world networks (CCNA is the backbone).", items: ["Switching Technologies", "Routing Technologies", "Network Security", "Troubleshooting and Monitoring", "High Availability"] },
      { title: "Specialized Networking", text: "Choose the professional field you want. You do not need to study every one.", items: ["Advanced Network Security", "Wireless Networking", "Cloud Networking", "Data Center Networking", "Network Automation and Programmability", "Service Provider and Telecom Networking", "Network Architecture and Design"] }
    ] },
  { name: "Systems Engineering", color: "#fb923c", items: ["Operating System Internals", "Windows Server", "Linux Server", "Active Directory", "Virtualization", "Enterprise Infrastructure"] },
  { name: "Cloud Computing", color: "#22d3ee", items: ["Microsoft Azure", "Amazon AWS", "Google Cloud", "Cloud Security", "Cloud Administration"] },
  { name: "DevOps and Automation", color: "#a78bfa", items: ["Git and GitHub", "CI/CD", "Docker and Containers", "Kubernetes", "Infrastructure as Code"] },
  { name: "Software Development", color: "#4ade80", items: ["Programming", "Web Development", "Backend Development", "APIs", "Application Development"] },
  { name: "Data and Artificial Intelligence", color: "#fbbf24", items: ["Databases and SQL", "Data Analysis", "Data Engineering", "Machine Learning", "Artificial Intelligence"] },
  { name: "IT Support Engineering", color: "#2dd4bf", items: ["Help Desk", "Desktop Support", "Hardware Troubleshooting", "Technical Support"] },
  { name: "Enterprise Systems", title: "Enterprise Systems · SAP & Salesforce Learning Roadmap", color: "#1b90ff",
    items: ["SAP Fundamentals", "SAP Functional Consultant", "SAP Technical Administration", "SAP Development", "SAP Security",
            "Salesforce Fundamentals", "Salesforce Administrator", "Salesforce Functional Consultant", "Salesforce Development", "Salesforce Security"],
    groups: [
      { title: "SAP", text: "ERP: the system large companies use to run finance, purchasing, sales and HR.", items: ["SAP Fundamentals", "SAP Functional Consultant", "SAP Technical Administration", "SAP Development", "SAP Security"] },
      { title: "Salesforce", text: "CRM: the platform companies use to manage customers, sales and service.", items: ["Salesforce Fundamentals", "Salesforce Administrator", "Salesforce Functional Consultant", "Salesforce Development", "Salesforce Security"] }
    ] },
  { name: "Artificial Intelligence", title: "Artificial Intelligence · AI for IT Professionals", color: "#e879f9", items: ["AI Foundations", "AI for IT Support and Administration", "AI in Security Operations", "AI Cloud Services", "Building with AI", "AI Governance and Safety"] }
];
/* short focus line shown under a specialization path */
const PATH_NOTES = {
  "AI Foundations": "What AI is, how it works and how to use it safely",
  "AI for IT Support and Administration": "Use AI to work faster as an IT professional",
  "AI in Security Operations": "AI for the SOC, and defending against AI attacks",
  "AI Cloud Services": "Azure, AWS and Google Cloud AI services",
  "Building with AI": "Build simple AI apps, RAG and agents",
  "AI Governance and Safety": "Privacy, rules and risk when using AI",
  "SAP Fundamentals": "Understand ERP, SAP and S/4HANA",
  "SAP Functional Consultant": "Finance, procurement, sales, HR",
  "SAP Technical Administration": "SAP Basis, HANA, system administration",
  "SAP Development": "ABAP, SAP BTP, Fiori",
  "SAP Security": "Authorizations, roles and access control",
  "Salesforce Fundamentals": "Understand CRM, the Salesforce platform and Trailhead",
  "Salesforce Administrator": "Users, data, reports and automation with Flow",
  "Salesforce Functional Consultant": "Sales Cloud, Service Cloud, business processes",
  "Salesforce Development": "Apex, Lightning Web Components, APIs",
  "Salesforce Security": "Profiles, permission sets, sharing and access control"
};

/* Lessons inside specialization paths (moved from Intermediate). Keys stay the same, so progress is kept. */
const SPEC_LESSONS = {
  "Linux Server": { path: "Systems Engineering", tag: "LX", lessons: [
    ["im3.6", "Linux Networking Configuration"], ["im3.7", "Linux Logs and Troubleshooting"], ["im3.8", "Remote Administration with SSH"]
  ]},
  "SOC Level 1": { path: "Cybersecurity", tag: "SOC", lessons: [
    ["im9.6", "Security Monitoring and Logging"], ["im9.7", "Introduction to SIEM Tools"], ["im9.8", "Incident Detection and Response Fundamentals"],
    ["av.im9.1", "The Cyber Kill Chain and MITRE ATT&CK"], ["av.im9.2", "Phishing Analysis: Headers, Links and Attachments"], ["av.im9.5", "Network Attacks and How to Detect Them"], ["av.im9.14", "Lab: Investigate a Phishing Incident from Alert to Report"]
  ]},
  "SIEM and Incident Response": { path: "Cybersecurity", tag: "SEC", lessons: [
    ["im9.7", "Introduction to SIEM Tools"], ["im9.8", "Incident Detection and Response Fundamentals"]
  ]},
  "Operating System Internals": { path: "Systems Engineering", tag: "OS", lessons: [
    ["im1.1", "Understanding the Kernel"], ["im1.2", "Understanding Processes"], ["im1.3", "Understanding Threads"],
    ["im1.4", "Memory Management"], ["im1.5", "CPU Scheduling"], ["im1.6", "File Systems and Storage Management"],
    ["im1.8", "User Mode vs Kernel Mode"], ["im1.7", "System Calls"], ["im1.9", "BIOS, UEFI and Firmware Settings"]
  ]},
  "Switching Technologies": { path: "Network Engineering", tag: "SW", lessons: [
    ["nw.sw.2", "VLAN Configuration and Management"], ["nw.sw.3", "Trunking and 802.1Q"], ["nw.sw.4", "Spanning Tree Protocol (STP)"], ["nw.sw.5", "Link Aggregation"], ["nw.sw.6", "VLAN Troubleshooting"]
  ]},
  "Routing Technologies": { path: "Network Engineering", tag: "RT", lessons: [
    ["im4.9", "Routing Fundamentals"], ["nw.rt.2", "Static and Default Routing"], ["nw.rt.3", "Dynamic Routing"], ["nw.rt.4", "OSPF — Open Shortest Path First"], ["nw.rt.7", "EIGRP"], ["nw.rt.5", "BGP — Border Gateway Protocol"], ["nw.rt.8", "Route Redistribution"], ["nw.rt.6", "IPv6 Routing"]
  ]},
  "Network Security": { path: "Network Engineering", tag: "NS", lessons: [
    ["nw.ns.5", "Network Security Fundamentals"], ["nw.ns.1", "Network Firewalls"], ["nw.ns.2", "ACLs — Access Control Lists"], ["nw.ns.3", "VPN Fundamentals"], ["nw.ns.4", "Network Segmentation and Security"], ["nw.ns.6", "Secure Network Management"]
  ]},
  "Troubleshooting and Monitoring": { path: "Network Engineering", tag: "TR", lessons: [
    ["im4.11", "Network Troubleshooting Methodology"], ["nw.tr.2", "Network Diagnostic Tools"], ["nw.tr.3", "Packet Analysis with Wireshark"], ["nw.tr.tcp", "TCP and UDP in Action"], ["im4.23", "Ports and Network Services"], ["nw.tr.4", "SNMP and Syslog"], ["nw.tr.5", "Network Performance Monitoring"]
  ]},
  "High Availability": { path: "Network Engineering", tag: "HA", lessons: [
    ["nw.ha.1", "HSRP and VRRP"], ["nw.ha.2", "Redundant Links"], ["nw.ha.3", "Failover and Recovery"]
  ]},
  "Advanced Network Security": { path: "Network Engineering", tag: "ANS", lessons: [
    ["nw.as.1", "Next-Generation Firewalls (NGFW)"], ["nw.as.2", "IDS and IPS"], ["nw.as.3", "Network Access Control (NAC)"], ["nw.as.4", "Zero Trust Network Architecture"], ["nw.as.5", "Network Security Monitoring"], ["nw.as.6", "DDoS Protection"]
  ]},
  "Wireless Networking": { path: "Network Engineering", tag: "WL", lessons: [
    ["nw.wl.1", "Wireless Networking Fundamentals"], ["nw.wl.3", "Wireless Security"], ["nw.wl.4", "Enterprise Wireless Architecture"], ["nw.wl.5", "Wireless Network Design"], ["nw.wl.6", "Wireless Troubleshooting"], ["nw.wl.7", "Wireless Controllers and Access Points"]
  ]},
  "Cloud Networking": { path: "Network Engineering", tag: "CN", lessons: [
    ["nw.cn.1", "Cloud Networking Fundamentals"], ["nw.cn.2", "AWS Networking"], ["nw.cn.3", "Microsoft Azure Networking"], ["nw.cn.4", "Hybrid Cloud Networking"], ["nw.cn.5", "Cloud Connectivity"], ["nw.cn.6", "Cloud Network Security"]
  ]},
  "Data Center Networking": { path: "Network Engineering", tag: "DC", lessons: [
    ["nw.dc.1", "Data Center Network Architecture"], ["nw.dc.3", "VXLAN and Network Overlays"], ["nw.dc.4", "Data Center Redundancy"], ["nw.dc.5", "Load Balancing"]
  ]},
  "Network Automation and Programmability": { path: "Network Engineering", tag: "AU", lessons: [
    ["nw.au.1", "Network Automation Fundamentals"], ["nw.au.2", "Python for Network Engineers"], ["nw.au.3", "Network APIs"], ["nw.au.4", "Ansible for Network Automation"], ["nw.au.5", "Network Monitoring and Telemetry"]
  ]},
  "Service Provider and Telecom Networking": { path: "Network Engineering", tag: "SP", lessons: [
    ["nw.sp.1", "Internet Service Provider Architecture"], ["nw.sp.2", "MPLS Networking"], ["nw.sp.3", "WAN Technologies"], ["nw.sp.4", "SD-WAN"], ["nw.sp.5", "5G and Mobile Networking Fundamentals"], ["nw.sp.6", "BGP for Internet Service Providers"]
  ]},
  "Network Architecture and Design": { path: "Network Engineering", tag: "ARC", lessons: [
    ["nw.ar.1", "Enterprise Network Architecture"], ["nw.ar.2", "Campus Network Design"], ["nw.ar.3", "Capacity Planning"], ["nw.ar.4", "Redundancy and Scalability Design"]
  ]},
  "AI Foundations": { path: "Artificial Intelligence", tag: "AIF", lessons: [
    ["ai.f.1", "What Is AI? Machine Learning, Deep Learning and LLMs"], ["ai.f.2", "How Large Language Models Work"], ["ai.f.3", "Prompting: Getting Good Answers from AI"], ["ai.f.4", "Hallucinations, Bias and the Limits of AI"], ["ai.f.5", "Using AI Safely at Work: Privacy and Data Leaks"]
  ]},
  "AI for IT Support and Administration": { path: "Artificial Intelligence", tag: "AIT", lessons: [
    ["ai.it.1", "AI Assistants for IT Support"], ["ai.it.2", "Writing Scripts and Commands with AI"], ["ai.it.3", "AI Copilots in Microsoft 365"], ["ai.it.4", "Automating IT Tasks with AI Workflows"], ["ai.it.5", "Reviewing and Testing AI-Generated Code"]
  ]},
  "AI in Security Operations": { path: "Artificial Intelligence", tag: "AIS", lessons: [
    ["ai.sec.1", "AI for Alert Triage and Investigation"], ["ai.sec.2", "Microsoft Security Copilot"], ["ai.sec.3", "Writing KQL and Detection Rules with AI"], ["ai.sec.4", "AI-Powered Threats: Phishing, Deepfakes and Prompt Injection"], ["ai.sec.5", "Securing AI Systems"]
  ]},
  "AI Cloud Services": { path: "Artificial Intelligence", tag: "AIC", lessons: [
    ["ai.cl.1", "Azure AI Services and Azure OpenAI"], ["ai.cl.2", "AWS AI: Bedrock and SageMaker"], ["ai.cl.3", "Google Cloud AI: Vertex AI and Gemini"], ["ai.cl.4", "Vision, Speech and Language AI Services"], ["ai.cl.5", "Costs and Limits of Cloud AI"]
  ]},
  "Building with AI": { path: "Artificial Intelligence", tag: "AIB", lessons: [
    ["ai.b.1", "Calling an AI API with Python"], ["ai.b.2", "Retrieval-Augmented Generation (RAG)"], ["ai.b.3", "Embeddings and Vector Databases"], ["ai.b.4", "AI Agents and Tools"], ["ai.b.5", "Evaluating AI Output"]
  ]},
  "AI Governance and Safety": { path: "Artificial Intelligence", tag: "AIG", lessons: [
    ["ai.g.1", "Responsible AI Principles"], ["ai.g.2", "AI, Privacy and Data Protection (GDPR)"], ["ai.g.3", "The EU AI Act in Plain Words"], ["ai.g.4", "Company AI Policy and Risk Assessment"]
  ]}
};
/* lessons that are only for one specialization live on that specialization's path (moved out of the Advanced level) */
(function () {
  var ADD = {"PowerShell Automation": {"path": "Systems Engineering", "tag": "PSA", "add": [["av.im2.4", "PowerShell Remoting and Automation"], ["sp.powershell-automation.1", "Scripts, functions and modules"], ["sp.powershell-automation.2", "Automating users and reports"], ["sp.powershell-automation.3", "Scheduled tasks"], ["sp.powershell-automation.4", "Error handling and logging"]]}, "Identity and Device Management": {"path": "IT Support Engineering", "tag": "IDM", "add": [["av.im2.9", "Endpoint Management with Intune and MDM"], ["sp.identity-and-device-management.1", "Single sign-on"], ["sp.identity-and-device-management.2", "MFA rollout"], ["sp.identity-and-device-management.3", "Conditional Access"], ["sp.identity-and-device-management.4", "Onboarding and offboarding"]]}, "Windows Deployment": {"path": "IT Support Engineering", "tag": "WDP", "add": [["av.im2.10", "Windows Deployment, Imaging and Autopilot"], ["sp.windows-deployment.1", "Drivers and updates"], ["sp.windows-deployment.2", "Application packaging"], ["sp.windows-deployment.3", "User profile migration"], ["sp.windows-deployment.4", "Asset tracking"]]}, "Linux Networking and Services": {"path": "Systems Engineering", "tag": "LNS", "add": [["av.im3.6", "Running Web and Database Servers on Linux"], ["sp.linux-networking-and-services.1", "NFS and Samba file sharing"], ["sp.linux-networking-and-services.2", "Troubleshooting connections"]]}, "Active Directory at Scale": {"path": "Systems Engineering", "tag": "ADS", "add": [["av.im5.1", "Active Directory Sites and Replication"], ["av.im5.2", "FSMO Roles"], ["av.im5.7", "Active Directory Backup and Disaster Recovery"], ["sp.active-directory-at-scale.1", "Delegation and least privilege"]]}, "Backend in Production": {"path": "Software Development", "tag": "BIP", "add": [["av.im8.4", "Caching and CDNs"], ["av.im8.6", "HTTP/2 and HTTP/3"], ["sp.backend-in-production.1", "Logging and monitoring"], ["sp.backend-in-production.2", "Testing"], ["sp.backend-in-production.3", "Deploying with containers"]]}, "Hypervisors in Production": {"path": "Systems Engineering", "tag": "HYP", "add": [["av.im10.2", "Live Migration and High Availability for Virtual Machines"], ["sp.hypervisors-in-production.1", "Proxmox and KVM"], ["sp.hypervisors-in-production.2", "Templates and cloning"], ["sp.hypervisors-in-production.3", "Resource planning"]]}, "Database Administration": {"path": "Data and Artificial Intelligence", "tag": "DBA", "add": [["av.im7.4", "Database Replication and High Availability"], ["sp.database-administration.1", "Installing and configuring"], ["sp.database-administration.2", "Users and permissions"], ["sp.database-administration.3", "Maintenance tasks"], ["sp.database-administration.4", "Monitoring"], ["sp.database-administration.5", "Upgrades"]]}, "Data Pipelines": {"path": "Data and Artificial Intelligence", "tag": "DPL", "add": [["av.im7.8", "ETL and Data Pipelines"], ["sp.data-pipelines.1", "Batch vs streaming"], ["sp.data-pipelines.2", "Orchestration"], ["sp.data-pipelines.3", "Error handling"], ["sp.data-pipelines.4", "Monitoring pipelines"]]}, "Data Warehouses and Lakes": {"path": "Data and Artificial Intelligence", "tag": "DWL", "add": [["av.im7.9", "Data Warehouses and Data Lakes in Practice"], ["sp.data-warehouses-and-lakes.1", "Star schemas"], ["sp.data-warehouses-and-lakes.2", "Cloud data platforms"], ["sp.data-warehouses-and-lakes.3", "Governance"]]}, "Spreadsheets and Power BI": {"path": "Data and Artificial Intelligence", "tag": "PBI", "add": [["av.im7.10", "Data Analysis and Dashboards with Power BI"], ["sp.spreadsheets-and-power-bi.1", "Excel for analysis"], ["sp.spreadsheets-and-power-bi.2", "Data models"], ["sp.spreadsheets-and-power-bi.3", "DAX basics"]]}, "Cloud Detection and Compliance": {"path": "Cloud Computing", "tag": "CDC", "add": [["av.im11.8", "Cloud Security Posture Management"], ["sp.cloud-detection-and-compliance.1", "Cloud logs and alerts"], ["sp.cloud-detection-and-compliance.2", "Common misconfigurations"], ["sp.cloud-detection-and-compliance.3", "Compliance frameworks"], ["sp.cloud-detection-and-compliance.4", "Incident response in the cloud"]]}, "SOC Level 2": {"path": "Cybersecurity", "tag": "SOC2", "add": [["av.im9.9", "Threat Hunting Basics"], ["av.im9.3", "Malware Types and Basic Malware Analysis"], ["av.im9.6", "Threat Intelligence and Indicators of Compromise (IOCs)"], ["sp.soc-level-2.1", "Detection engineering and rules"], ["sp.soc-level-2.3", "Escalation and response playbooks"]]}, "Windows Incident Response and Forensics": {"path": "Cybersecurity", "tag": "WIR", "add": [["av.im9.10", "Digital Forensics Basics"], ["sp.windows-incident-response-and-forensics.1", "Event logs and registry"], ["sp.windows-incident-response-and-forensics.2", "Disk and memory acquisition"], ["sp.windows-incident-response-and-forensics.3", "Lateral movement evidence"], ["sp.windows-incident-response-and-forensics.4", "Containment and recovery"], ["sp.windows-incident-response-and-forensics.5", "Forensic reporting"]]}, "Junior Penetration Tester": {"path": "Cybersecurity", "tag": "JPT", "add": [["av.im9.11", "Ethical Hacking Methodology and Rules of Engagement"], ["sp.junior-penetration-tester.1", "Recon and enumeration"], ["sp.junior-penetration-tester.2", "Scanning and vulnerability assessment"], ["sp.junior-penetration-tester.3", "Exploitation basics"], ["sp.junior-penetration-tester.4", "Privilege escalation"], ["sp.junior-penetration-tester.5", "Reporting findings"]]}, "Configuration Management": {"path": "DevOps and Automation", "tag": "CFG", "add": [["av.dev.6", "Configuration Management with Ansible"], ["sp.configuration-management.1", "Idempotent changes"], ["sp.configuration-management.2", "Inventories"], ["sp.configuration-management.3", "Secrets with Vault"], ["sp.configuration-management.4", "Testing automation"]]}, "Reliability Fundamentals": {"path": "DevOps and Automation", "tag": "SRE", "add": [["av.dev.8", "SRE Basics: SLIs, SLOs and Postmortems"], ["sp.reliability-fundamentals.1", "Reducing toil"], ["sp.reliability-fundamentals.2", "Capacity planning"], ["sp.reliability-fundamentals.3", "Release engineering"], ["sp.reliability-fundamentals.4", "Blameless culture"]]}, "Switching Technologies": {"first": [["av.im4.9", "Cisco Device Commands"]]}, "Routing Technologies": {"add": [["av.im4.2", "Route Selection"], ["av.im4.3", "IPv6 Transition"], ["av.im4.4", "DHCP Relay and IPv6 SLAAC"]]}, "High Availability": {"add": [["av.im4.8", "Availability, RTO/RPO and DR Sites"]]}, "Advanced Network Security": {"add": [["av.im4.7", "Zero Trust, SASE and Infrastructure as Code"]]}, "Data Center Networking": {"add": [["av.im4.6", "SDN, SD-WAN and VXLAN"]]}, "Network Architecture and Design": {"add": [["av.im4.ttl", "DNS TTL and Caching"], ["av.im4.5", "DNS Zones, Secure DNS and NTP"]]}, "Advanced Endpoint Investigations": {"path": "Cybersecurity", "tag": "AEI", "add": [["av.im9.4", "Endpoint Detection and Response (EDR)"], ["sp.advanced-endpoint-investigations.1", "Windows and Linux artifacts"], ["sp.advanced-endpoint-investigations.2", "Process and persistence analysis"], ["sp.advanced-endpoint-investigations.3", "Timeline building"], ["sp.advanced-endpoint-investigations.4", "Memory basics"]]}, "Security Engineer": {"path": "Cybersecurity", "tag": "SE", "add": [["av.im9.8", "Identity and Access Management: SSO, MFA and PAM"], ["av.im9.7", "Vulnerability Management and CVSS Scores"], ["av.im9.12", "Security Frameworks: NIST CSF, ISO 27001 and CIS Controls"], ["av.im9.13", "Governance, Risk and Compliance (GRC)"], ["sp.security-engineer.1", "Secure architecture"], ["sp.security-engineer.2", "Hardening systems and networks"], ["sp.security-engineer.3", "Security tooling and automation"]]}};
  Object.keys(ADD).forEach(function (name) {
    var a = ADD[name]; if (!SPEC_LESSONS[name]) SPEC_LESSONS[name] = { path: a.path, tag: a.tag, lessons: [] };
    var L = SPEC_LESSONS[name].lessons, has = function (k) { return L.some(function (r) { return r[0] === k; }); };
    (a.first || []).slice().reverse().forEach(function (r) { if (!has(r[0])) L.unshift(r); });
    (a.add || []).forEach(function (r) { if (!has(r[0])) L.push(r); });
  });
})();
const SPEC_LESSON_KEYS = [];
Object.keys(SPEC_LESSONS).forEach(function (name) { var s = SPEC_LESSONS[name]; s.lessons.forEach(function (r, k) { SPEC_LESSON_KEYS.push(r[0]); LBL[r[0]] = s.tag + "." + (k + 1); }); });   // labels OS.1, OS.2 ...

/* Certifications to aim for (edit freely). Shown in the Certifications section. */
const CERTS = [
  { stage: "Modules 1-3", title: "Foundations", color: "#a78bfa",
    items: ["CompTIA IT Fundamentals (ITF+)", "CompTIA A+", "Google IT Support Professional Certificate"] },
  { stage: "Module 4", title: "Networking", color: "#60a5fa",
    items: ["CompTIA Network+", "Cisco CCNA"] },
  { stage: "Module 5", title: "Cybersecurity", color: "#f472b6",
    items: ["CompTIA Security+", "ISC2 Certified in Cybersecurity (CC)", "Microsoft SC-900"] },
  { stage: "Module 6", title: "IT Workplace", color: "#4ade80",
    items: ["ITIL Foundation", "CompTIA A+"] }
];

/* Level 6: certifications for each specialization path */
const PATH_CERTS = [
  ["Cybersecurity", "#f472b6", ["Microsoft SC-200", "CompTIA CySA+", "CompTIA PenTest+", "OffSec OSCP"]],
  ["Network Engineering", "#60a5fa", ["CompTIA Network+", "Cisco CCNA", "Cisco CCNP Enterprise", "Cisco CCNP Security", "Cisco CCNA / CCNP Automation (formerly DevNet)", "AWS Advanced Networking", "Azure Network Engineer"]],
  ["Cloud Computing", "#22d3ee", ["Microsoft AZ-900 / AZ-104", "AWS Cloud Practitioner / Solutions Architect Associate", "Google Associate Cloud Engineer"]],
  ["DevOps and Automation", "#a78bfa", ["Certified Kubernetes Administrator (CKA)", "HashiCorp Terraform Associate", "GitHub Foundations"]],
  ["Systems Engineering", "#fb923c", ["Microsoft Windows Server Administrator (AZ-802)", "Red Hat RHCSA", "VMware VCP"]],
  ["Software Development", "#4ade80", ["Python Institute PCEP / PCAP", "Microsoft Azure AI Cloud Developer (AI-200)"]],
  ["Data and Artificial Intelligence", "#fbbf24", ["Microsoft DP-900 / AI-900", "Google Data Analytics Certificate"]],
  ["IT Support Engineering", "#2dd4bf", ["CompTIA A+", "ITIL Foundation", "Microsoft Endpoint Administrator (MD-102)"]],
  ["Enterprise Systems", "#1b90ff", ["SAP Financial Accounting on S/4HANA (C_TS4FI)", "SAP Sourcing and Procurement (C_TS452)", "SAP Sales (C_TS462)", "SAP SuccessFactors Employee Central (C_THR81)", "SAP HANA Database Administration (C_DBADM)", "SAP System Security and Authorizations (C_SEC)", "SAP Back-End Developer: ABAP Cloud (C_ABAPD)", "SAP BTP Developer (C_ADBTP)", "Salesforce Certified Associate", "Salesforce Certified Platform Administrator", "Salesforce Certified Platform App Builder", "Salesforce Certified Platform Developer", "Salesforce Certified Sales Cloud Consultant", "Salesforce Certified Service Cloud Consultant"]]
];

/* YouTube video IDs, by lesson number. Leave empty until the video is ready. */
const VIDEOS = {
  "0.2": "oOPpmy0bbOg", // What Is IT?
  "0.3": "fwtvIdJAo8w", // Careers in IT
  "0.4": "Cxleu_NBkkM", // How to Learn IT | A Beginner's Guide to Learning Technology
  "1":   "vAC-H0WmxtM", // What Is a Computer?
  "2":   "INuCWyL0C40", // What Is Hardware?
  "3":   "r6trL01su2w", // What Is Software?
  "4":   "_jvHKsBNcRY", // How Does a Computer Work?
  "5":   "lE3M-oPZUTQ", // How Computers Represent Information
  "6":   "OYSLIOZQ1hw", // Understanding Operating Systems
  "10":  "6qBUwYLLe_U", // Windows
  "11":  "xM5UZDypWmA", // Linux
  "13":  "XID0Vgtylt8", // Mobile and Other Operating Systems
  "15":  "CRYJtPPXak0", // What Is a Network?
  "16":  "WETARwhb1RM", // Network Devices and Their Functions
  "n3.2": "w5ZdvINekC8", // Types of Networks (PAN, LAN, WLAN, CAN, MAN, WAN, SAN)
  "n3.6": "niJKvLDVBDw", // Network Topologies (Bus, Ring, Star, Mesh, Wireless)
  "17":  "-6vIzRJt2vk", // MAC Address and IP Address Explained
  "27":  "JSanFqS5_nM", // What Is Cybersecurity?
  "28":  "-S4RcR5zM6s", // Common Cyber Threats and Attacks
  "31":  "V0yEzSyIsiQ", // Password Security and MFA Explained
  "51":  "KvRj8-frEHU", // What Is the OSI Model?
  "52":  "0bVW9aI1exE", // Cybersecurity Best Practices
  "54":  "VlwUAFHQPfo", // Finding Your First IT Job
  "55":  "GEFlkUeh0IU", // A Day Working in an IT Company
  "57":  "3NG1EqnIRXs", // Understanding ITSM and ITIL
  "5.5.1": "g_lPiuAqSf8", // The Role of an IT Support Technician
  "5.5.2": "0RQUFHYX2PQ", // Basic Troubleshooting Methodology
  "5.5.3": "w6V56fsX7Qk", // Remote Support Tools
  "5.5.4": "SSTCBHDDtp8", // Professional IT Support Practices
  "servicenow.0.1": "TM3_vAdGZnA", // What Is ServiceNow?
  "servicenow.0.2": "wKNf6ootoZo", // Incidents vs Service Requests
  "servicenow.0.3": "YVxOj4NwIIc", // Knowledge Base + PDI Lab
  "servicenow.1.1": "K-vS398IRXU", // CSA 1.1
  "servicenow.1.2": "1JaGR57fjvE", // CSA 1.2
  "servicenow.1.3": "RBCjQf83c0M", // CSA 1.3
  "servicenow.1.4": "T4tNA8FzERA", // CSA 1.4
  "servicenow.1.5": "wcDHHE1Gx3U", // CSA 1.5
  "servicenow.1.6": "9j4UeO247q0", // CSA 1.6
  "servicenow.1.7": "Mml5s_T60BA", // CSA 1.7
  "servicenow.1.8": "IPYHytHQCxE", // CSA 1.8
  "servicenow.1.9": "Nj5-nMwIjXI", // CSA 1.9
  "servicenow.1.10": "AAVU0MuAnhc", // CSA 1.10
  "servicenow.1.11": "8CCCps5U-lg", // CSA 1.11
  "servicenow.1.12": "2xpTxSJYbLU", // CSA 1.12
  "servicenow.1.13": "vvInCu0-SBQ", // CSA 1.13
  "servicenow.1.14": "Ehz75y72_Bg", // CSA 1.14
  "servicenow.1.15": "TDToy5T2WAM", // CSA 1.15
  "servicenow.1.16": "9YfRoCo0_8w", // CSA 1.16
  "servicenow.1.17": "etPzSpcHtec", // CSA 1.17
  "servicenow.1.x1": "F6T60AyT3tU", // CSA 1.E1 exam explained
  "servicenow.1.x2": "3u2caY3y3io", // CSA 1.E2 objectives checklist
  "googleworkspace.0.1": "bL555LNDh3k", // Introduction to Google Workspace
  "googleworkspace.0.2": "t5xWGLne2tM", // Gmail Support
  "googleworkspace.0.3": "BDOq3WNDaV4", // Google Drive Support
  "googleworkspace.0.4": "eLrysLrCj_0", // Google Meet & Chat
  "googleworkspace.0.5": "qejZOv7v82k", // Docs, Sheets & Slides
  "googleworkspace.0.6": "LT14dnWmRi4", // Account & Password Support
  "googleworkspace.0.7": "DbtTFs6Oubs", // Common Problems & Fixes
  "googleworkspace.0.8": "oBM7F-PsZ9w", // Real Support Scenarios
  "servicenow.2.1": "5uM5fVw2n3M", // CAD 2.1 Application Design, Scope & Modules
  "servicenow.2.2": "eCI5jcQrS1Y", // CAD 2.2 Data Models, Tables & Relationships
  "servicenow.2.3": "sHSMiGsucuI", // CAD 2.3 Forms, Lists, UI Actions & Record Producers
  "servicenow.2.4": "h8DTiOEWo70", // CAD 2.4 Client Scripts, g_form & g_user Explained
  "servicenow.2.5": "fG-ISfsJwTU", // CAD 2.5 Business Rules & GlideRecord for Beginners
  "servicenow.2.6": "rgPTQrz0Bbw", // CAD 2.6 Application Security & Access Control Lists (ACLs)
  "servicenow.2.7": "dXmWXIUBiFo", // CAD 2.7 Scope, Cross-Scope Access & GlideSystem
  "servicenow.2.8": "A6wROkYwtg4", // CAD 2.8 Flow Designer & Workflow Automation
  "servicenow.2.9": "boWfAxsDUOk", // CAD 2.9 Application Properties, Events & Scheduled Jobs
  "servicenow.2.10": "jTWOSaJ4H7M", // CAD 2.10 Script Includes & Reusable Utilities
  "servicenow.2.11": "5T5K9vlHPwc", // CAD 2.11 Sending & Receiving Email
  "servicenow.2.12": "drT_zvpYcV8", // CAD 2.12 Importing CSV & Excel Data
  "servicenow.2.13": "sPjpH1L6ozU", // CAD 2.13 REST APIs & External Integrations
  "servicenow.2.14": "j7eM_Zcfrmo", // CAD 2.14 Testing, Debugging & Troubleshooting
  "servicenow.2.15": "NRIuDd5PDxU", // CAD 2.15 Managing, Reviewing & Delivering Applications
  "servicenow.2.x1": "8DfjAi7wH0k", // CAD exam explained
  "servicenow.2.x2": "xvB9sjEY-zY", // CAD objectives checklist
  "servicenow.2.x5": "9xb2IG5cTx8", // CAD booking & exam day tips
  /* ITIL V5 Foundation videos */
  "itil.0.1": "LW1eGJ-kKwM", // ITIL 0.1
  "itil.0.2": "pgRkDDI7vsw", // ITIL 0.2
  "itil.0.3": "1FPYMs4oZWQ", // ITIL 0.3
  "itil.0.4": "VvlycJ6qVA0", // ITIL 0.4
  "itil.1.1": "yHKuQGkWIBQ", // ITIL 1.1
  "itil.1.2": "YI1PsLQkFb0", // ITIL 1.2
  "itil.1.3": "4w7VFm4cVYs", // ITIL 1.3
  "itil.1.4": "x19jIOLcf_I", // ITIL 1.4
  "itil.1.5": "FRccdbVLlto", // ITIL 1.5
  "itil.1.6": "X7Rzfd4Yok8", // ITIL 1.6
  "itil.1.7": "qdRLnUU18Rc", // ITIL 1.7
  "itil.1.8": "_EdcjKmeQFE", // ITIL 1.8
  "itil.2.1": "DR-JpLWDnwg", // ITIL 2.1
  "itil.2.2": "58UMLdcoRgs", // ITIL 2.2
  "itil.2.3": "FA0BORaExEk", // ITIL 2.3
  "itil.2.4": "GfB180VTJWM", // ITIL 2.4
  "itil.2.5": "zBKcB6s_aUM", // ITIL 2.5
  "itil.3.1": "ss6CJ_k-kaA", // ITIL 3.1
  "itil.3.2": "uUrUw_z3k6M", // ITIL 3.2
  "itil.3.3": "SsUswOES86I", // ITIL 3.3
  "itil.3.4": "uyf0triYP8g", // ITIL 3.4
  "itil.3.5": "zibTekw1Ly4", // ITIL 3.5
  "itil.3.6": "9ziF-UIK3ew", // ITIL 3.6
  "itil.4.1": "aqunk8e0cjI", // ITIL 4.1
  "itil.4.2": "kc5SUBanSs8", // ITIL 4.2
  "itil.4.3": "i-N1cm9ebiM", // ITIL 4.3
  "itil.4.4": "strF-cvsiek", // ITIL 4.4
  "itil.4.5": "ANvrTP7H_wk", // ITIL 4.5
  "itil.4.6": "G53eYa_tQn8", // ITIL 4.6
  "itil.4.7": "t-IYjjlbqzA", // ITIL 4.7
  "itil.4.8": "8Hg2CqLLvwI", // ITIL 4.8
  "itil.4.9": "iYfZMtw2W_8", // ITIL 4.9
  "itil.4.10": "CfAWKSN4ixQ", // ITIL 4.10
  "itil.4.11": "0czIA0Srhqk", // ITIL 4.11
  "itil.4.12": "1DIRrtv0k0s", // ITIL 4.12
  "itil.5.1": "2LNIQlMSzg4", // ITIL 5.1
  "itil.5.2": "3894unIZh7U", // ITIL 5.2
  "itil.5.3": "g-1K70GPJuQ", // ITIL 5.3
  "itil.5.4": "8YDtIadBC04", // ITIL 5.4
  "itil.6.1": "4XH1vdDA2Qc", // ITIL 6.1
  "itil.6.2": "02AUW9Jx8Cc", // ITIL 6.2
  "itil.6.3": "GaVxhaDW3V4", // ITIL 6.3
  "itil.6.4": "_graBUgi_Sk", // ITIL 6.4
  "itil.7.1": "9M3ezt__QQA", // ITIL 7.1
  "itil.7.2": "tUiLNj9oU4w", // ITIL 7.2
  "itil.7.3": "EvMjPQHhfOM", // ITIL 7.3
  "itil.7.4": "yazaApvDTgQ", // ITIL 7.4
  "itil.e.1": "psQ0XpfvDXE", // ITIL 2.E1
  "itil.e.2": "bLZ7GDLcEC0", // ITIL 2.E2
  "itil.e.3": "ywbH0GLN4hM", // ITIL 2.E3
  "itil.e.4": "457dQc5kHHU", // ITIL 2.E4
  "itil.e.5": "5HOj_MvRHzE", // ITIL 2.E5
  "itil.e.6": "83rxotT4Dh8", // ITIL 2.E6
  "itil.e.8": "7OW-fBQW350", // ITIL 2.E8
  "im10.1": "JChJe3Ocaq4", // Understanding Virtualization
  "im10.2": "5WqriDsFiqQ", // Virtual Machines and Hypervisors
  "im10.3": "mzGoOMPi2Yc", // VirtualBox, VMware and Hyper-V
  "im10.4": "QNb8mcNauL8", // Virtual Networks and Virtual Storage
  "im10.5": "0kDzvdvxbs8", // Understanding Containers
  "im10.6": "oIAcQoQPYaE", // Docker Fundamentals
  "im10.7": "FuVRCZsIbPU", // Containers vs Virtual Machines
  "im8.1": "AqCOvcC05Zg", // How the Web Works
  "im8.2": "XyYoTcyDv9Y", // HTML Fundamentals
  "im8.3": "4-nRU3UecGE", // CSS Fundamentals
  "im8.4": "HVm4ABNDacQ", // JavaScript Fundamentals
  "im8.5": "X-N9ryKwso0", // HTTP and HTTPS
  "im8.6": "6H8WJ4z3lSA", // Web Servers
  "im8.7": "KGI4T7W59-A", // APIs and REST
  "im8.8": "tlQS3Z5l-2A", // Web Apps and Databases
  "zoom.0.1": "JR_r2w0pONY",       // Zoom Meetings for IT Support (Level 5.1)
  "notepadpp.0.1": "nwrQLoFRHF8", // Notepad and Notepad++ for Beginners
  "rdp.0.1": "1RHpe7gc_Po",        // Microsoft Remote Desktop (RDP) (Level 5.1)
  "teamviewer.0.1": "aMg-MOJWcoo", // TeamViewer for IT Support (Level 5.1)
  "anydesk.0.1": "pbgu2ydPWXg",    // AnyDesk for IT Support (Level 5.1)
  "microsoft365.0.2": "Bi4pZ9m2sJA", // Outlook for IT Support (Level 5.2)
  "microsoft365.0.4": "r0lm_sZLyMc", // OneDrive for IT Support (Level 5.2)
  "microsoft365.0.5": "nUr8xgQ1MjA", // SharePoint: Sites, Permissions & Access (Level 5.2)
  "microsoft365.0.6": "7FD5XMkWGsc", // Top 10 Microsoft 365 Issues (Level 5.2)
  "slack.0.1": "08tCIiXc8Z8",      // Slack (Level 5.1)
  "microsoft365.0.1": "PLcNq2KzEFA", // What Is Microsoft 365? / Admin Center (Level 5.2)
  "microsoft365.0.3": "5Hg7GuQCYvA", // Microsoft Teams: Chat, Meetings & Devices (Level 5.2)
  "jira.0.4": "8iFVbAuMB8M",         // Jira Service Management: Handling Your First Request (Level 5.1)
  "jira.0.2": "7xUB-mSc-AQ",         // Jira: Service Projects, Queues & Requests (Level 5.1)
  "jira.0.3": "_Ujdr1p9Uu0",         // How to Get a FREE Jira Cloud Site (Level 5.1)
  "jira.0.1": "Cjdh9ZMLVSo",         // What Is Jira Service Management? (Level 5.1)
  "im2.1":  "B5bl2iICzkc", // What a Windows Admin Does
  "im2.2":  "nhuogqgvBgU", // Managing Users and Groups
  "im2.3":  "FioiwHD4WQY", // NTFS Permissions and File Sharing
  "im2.4":  "4Jstj_OvdrM", // Windows Services and Processes
  "im2.13": "p-JWuZHxH3U", // What Is the Windows Registry?
  "im2.5":  "nEusztqABN8", // Windows Registry and System Configuration
  "im2.6":  "m-DRuyJQYgc", // Windows Event Logs
  "im2.7":  "GWsHB4EgjTc", // Windows Updates and Troubleshooting
  "im2.14": "GCOOZXDblYM", // CMD vs PowerShell
  "im2.15": "StAlwPxXEzo", // CMD vs PowerShell Practice (The Real Difference Between CMD and PowerShell: Text vs Objects)
  "im2.8":  "5r3unso1fo4", // CMD Fundamentals
  "im2.10": "9aGTvgEiA10", // PowerShell Fundamentals
  "im2.16": "xo14HBOj75E", // PowerShell Cmdlets for IT Support: Files, Users, Services, Logs
  "im2.17": "X9rsZQA5fjQ", // PowerShell Scripting and Automation: Your First Script
  "linkedin.0.1": "1haDfgG7waE", // LinkedIn for IT Jobs
  "glassdoor.0.1": "MeM2IGOA6yM", // Glassdoor: research companies
  "indeed.0.1": "MI-nP0w4Wh8", // Indeed: search, filter and apply
  "58":  "3kp40W0oT0Q", // How to Calculate in Binary
  "im4.14": "hy5FD9k1Hd8", // MAC Addresses Explained
  "im1.1": "0VVAza-8CUY", // Understanding the Kernel
  "im4.12": "qOhK8otyr2Q", // The OSI Model — A Deeper Look at the 7 Layers
  "im5.1": "Y0ibns8gOhU", // What is Active Directory? AD DS
  "im5.2": "eu9-6Jc51t4", // Active Directory Domains, Trees & Forests
  "im5.3": "t7g9Sn3lFCA", // Active Directory Users, Groups & OUs
  "im5.4": "5Ka1UxF1Hi4", // Group Policy Explained
  "im5.5": "OFYuM76K4lY", // Kerberos Authentication Explained
  "im5.6": "jybyokJXAaQ", // LDAP Explained
  "im5.7": "3GAMUVEyujs", // Active Directory Administration
  "im11.1": "nLmnMxs4xUI", // Understanding Cloud Computing
  "im11.2": "6vno8x79S4Y", // IaaS, PaaS and SaaS
  "im11.3": "9BUXK499URI", // Public, Private and Hybrid Cloud
  "im11.4": "SQui9I5QJng", // Cloud Infrastructure and Virtual Networks
  "im11.5": "Njvvz0jydEs", // Cloud Storage and Compute
  "im11.6": "2TT0b45vh7s", // Microsoft Azure Fundamentals
  "im11.7": "WOzdCqd2KM4", // AWS Fundamentals
  "im11.9": "THPNHitegdQ", // Google Cloud Platform (GCP) Fundamentals
  "im11.8": "khysMiInPLY", // Cloud Security and Identity Basics
  "im9.1": "j2G1iSzFhU0", // Security Principles and the CIA Triad
  "im9.2": "LRub3oWAduc", // Authentication and Access Control
  "im9.3": "9EF0JsRQ-sk", // Encryption and Hashing
  "im9.4": "skAUuoiumAE", // Firewalls and Endpoint Security
  "im9.5": "q8nihg0AHnA", // Vulnerabilities and Vulnerability Assessment
  "im9.6": "DD64VwOOXt8", // Security Monitoring and Logging
  "im9.9": "48BcbX__nlc", // Incident Response for Beginners
  "im7.1": "FgD13uQapgU", // Understanding Databases
  "im7.2": "PoFxe9hTASY", // Relational vs Non-Relational Databases
  "im7.3": "ZzGWMLy5OrQ", // Tables, Rows and Columns
  "im7.6": "LsWSm78DSM0", // Primary & Foreign Keys
  "im7.7": "sTXNhhfqRGc", // Database Relationships
  "im7.4": "wm9qmYsMjxA", // SQL Fundamentals
  "im7.8": "MEqBCsecnQg", // Database Backup & Recovery
  "im7.9": "K2manP2bMZ4", // SQL Queries and Filtering
  "im1.2": "67BngL6bF1U", // Understanding Processes (Deep Operating System)
  "im1.3": "4CbXYvWZFXg", // Understanding Threads (Deep Operating System)
  "im1.4": "0RwGa7Iryqg", // Memory Management (Deep Operating System)
  "im1.5": "EqtRu5Pvp7U", // CPU Scheduling (Deep Operating System)
  "im1.6": "A88yEOisHw8", // File Systems and Storage Management (Deep Operating System)
  "im1.8": "vqpmnwh_0L4", // User Mode vs Kernel Mode (Deep Operating System)
  "im1.7": "EFoI2HoHVJg", // System Calls (Deep Operating System)
  "im1.9": "CmmK5IUtgV0", // BIOS, UEFI and Firmware Settings (Deep Operating System)
  "im4.13": "HXJjk7_T0qk", // IP Addressing
  "im4.19": "8fNruiAWESs", // IPv4 and IPv6 Addresses Explained
  "im4.3": "W-da6yjDtkI", // What is Subnetting?
  "im4.4": "whFqM6YS9BQ", // What is ARP?
  "im4.6": "0F576vFtWYc", // What is DHCP?
  "im4.5": "78cRI8OC_4w", // What is DNS?
  "im4.7": "AyKJAzFls38", // What are TCP and UDP?
  "im4.8": "Gy7_qht2I2c", // What is a Port?
  "im4.24": "wHJvocTaAIA", // What is Routing?
  "im4.34": "CIGkYcGbTV4", // Subnet Masks and CIDR Explained Simply
  "im4.21": "zHVQUa4GWuk", // Subnetting Step by Step
  "im4.22": "c2WkdUfSK_8", // ARP and the Default Gateway Explained
  "av.im4.dhcp": "LMf0GoDaklo", // DHCP and DORA Explained
  "av.im4.dns": "hfNrUw4zJWo", // DNS and Name Resolution Explained
  "im4.9": "g3TD0LwCU5k", // Routing Fundamentals
  "im4.11": "eCfj9p-EqIo", // Network Troubleshooting Method
  "nw.tr.tcp": "A28qAyKxKAw", // TCP and UDP Explained
  "im4.23": "HBaDNgnjRQg", // Ports and Network Services Explained
  "im11.lab": "K0IwnB8ER4g", // Lab: Create Your First Cloud Resources
  "im3.lab": "YCqTrALRcAs", // Linux Server Lab: Install Ubuntu Server in VirtualBox
  "im2.lab": "jCP8brgTM-U", // Lab: Install Windows in VirtualBox and Set It Up Like an Admin
  "im8.lab": "w2rmJ_ADNFA", // Lab: Create Your Own Website and Put It Online Free with GitHub Pages
  "im5.lab": "9zcaZ5Qxhac", // Lab: Install Active Directory and Build Your First Domain
  "im7.lab": "46plQDLjkYM", // Lab: Create Your First Database and Run SQL Queries
  "im10.lab": "-E6SdHkPvP8", // Lab: Create Your First Virtual Machine and Container
  "im9.lab": "UHEQTjspIbs", // Lab: Secure a Windows 11 PC and Investigate a Security Alert
  "im4.30": "52YPKAd7WeE", // The TCP/IP Model and Encapsulation
  "im4.31": "g60t3Qv1UFI", // Routers, Switches and Network Appliances
  "im4.32": "TWTQ7xEIlwI", // Ethernet Switching and MAC Address Tables
  "im4.36": "rtjBQV6E8xI", // Network Cabling, Fiber and Transceivers
  "im4.37": "hPA6EmxSPk8", // Network Architectures: Three-Tier, Spine-Leaf and SOHO
  "im4.38": "rUEoFVTPZaA", // Wireless Networking: Standards, Channels, Antennas and Site Surveys
  "im4.39": "cyLF7BG8c14", // Network Rooms, Racks and Power: PoE, UPS and Cooling
  "im4.40": "NsAjIoNSsbk", // Network Documentation, IPAM and Change Management
  "im4.41": "PfFqxnoOzoM", // Troubleshooting Common Network Problems and Tools
  "im4.lab": "TGu2Gl-pSEQ", // Lab: Build and Test Your Own Small Network
  "im4.35": "PSHCHQLiCkU", // IPv6 Addressing Explained Simply
  "im4.33": "fFxxOfERz3k", // Public, Private and Special IP Addresses Explained
  "ai.f.1": "e5C7vStMfeU", // AI: What Is AI? Machine Learning, Deep Learning and LLMs
  "ai.f.2": "i_LIUXy_LwI", // AI: How Large Language Models Work
  "ai.f.3": "lRrHc4GqQV8", // AI: Prompting for Beginners
  "ai.f.4": "DEMG6ZVC_bM", // AI: AI Hallucinations, Bias and Limits
  "ai.f.5": "bV-ihc2gzLU", // AI: Using AI Safely at Work
  "im12.lab": "Vd_nwSugFvA", // AI: Lab: Use AI to Solve a Real IT Problem (DNS)
  "n3.10": "rjfRxA4ODb4", // ipconfig, ping, tracert and nslookup (Beginner Networking)
  "n3.11": "MXZQ_7IfBhg", // No Internet? Basic Network Troubleshooting, Step by Step
  "im2.9": "pI3s3SiQlh4", // CMD Commands for IT Support: ipconfig, ping, tasklist + Batch Files
  "lang.bash.1.1": "TCn1e5JMQbc", // Bash: What Is the Shell and Bash? Your First Linux Terminal Commands
  "lang.bash.1.2": "-3f7CfgkrHk", // Bash: Navigating Files and Folders: pwd, ls, cd and Paths
  "lang.bash.1.3": "_mDhXckj-QQ", // Bash: Viewing and Editing Files: cat, less, nano
  "lang.bash.1.4": "_PxjTcks8pc", // Bash: Pipes and Redirection: stdout, stderr and |
  "lang.bash.1.5": "iCdI-ZD7AJg", // Bash: Permissions and sudo: chmod, chown, rwx
  "lang.bash.1.6": "wsNNZ7VXNpU", // Bash: Your First Bash Shell Script: Write, Save and Run It
  "lang.bash.1.7": "7jqk2K153jw", // Bash: Bash Automation for Beginners: Practical Scripts
  "lang.bash.2.1": "OXjx6C08TTA", // Bash: Variables and Arguments ($name, $1, read)
  "lang.bash.2.2": "oqGnIo14J1o", // Bash: Conditions and Loops: if, for and while
  "lang.bash.2.3": "jbLPZG7soBQ", // Bash: Functions in Bash: Reusable Scripts
  "lang.bash.2.4": "qQtUpODayX4", // Bash: Finding and Filtering: find, grep, cut, sort, uniq
  "lang.bash.2.5": "2MfroTx2b88", // Bash: Scheduling Tasks with cron: crontab Explained
  "lang.bash.3.1": "AQBPTP4yXvQ", // Bash: Robust Scripts: set -euo pipefail, Exit Codes and trap
  "lang.bash.3.2": "uT9T6nV6Pbg", // Bash: Process Management: ps, top, kill and Background Jobs
  "lang.bash.3.3": "LqzEtFVhaYM", // Bash: Text Processing for Logs: grep, sed and awk
  "lang.bash.3.4": "o-Hl_KDcX4E", // Bash: SSH Automation: Keys, Remote Commands and scp
  "lang.bash.3.5": "rM07j-Oqcnw", // Bash: Automating Server Tasks: Health Checks and Backups
  "lang.bash.3.6": "GYz8ydPUwQ8", // Bash: Working with APIs Using curl and jq
  "lang.bash.3.7": "UPMYSweagzA", // Bash: Bash Script Security Best Practices: 10 Rules
  "lang.cmd.1.1": "Wxj33gtMC14", // CMD: What Is the Command Prompt? CMD for Absolute Beginners
  "lang.cmd.1.2": "6OwmgsHJHMA", // CMD: CMD Navigation: cd and dir
  "lang.cmd.1.3": "xOFwnNpKFHw", // CMD: Manage Files and Folders: md, copy, move, ren, del
  "lang.cmd.1.4": "wnhp2mRy724", // CMD: Environment Variables and PATH
  "lang.cmd.1.5": "5QQm0F6aLy0", // CMD: Network Commands: ipconfig, ping, tracert and nslookup
  "lang.cmd.1.6": "6LykHkX1yCI", // CMD: System Information: hostname, systeminfo, tasklist
  "lang.cmd.1.7": "RWd46IOFJIE", // CMD: Your First Batch File: Write and Run a .bat Script
  "lang.cmd.2.1": "gVX4ci294Dg", // CMD: Batch File Basics: echo, rem, pause, call and start
  "lang.cmd.2.2": "w7m7iGJrojU", // CMD: Variables and Parameters: set, set /p, set /a, %1
  "lang.cmd.2.3": "lb0iDWrK3s8", // CMD: IF, FOR and GOTO: Decisions, Loops and Menus
  "lang.cmd.2.4": "MXE-lVIsUSc", // CMD: Text Files: type, find, findstr, sort and for /f
  "lang.cmd.2.5": "v20JE2EDVjw", // CMD: Error Levels and Exit Codes: errorlevel, && and ||
  "lang.cmd.2.6": "4RG5OhPZf8g", // CMD: Admin Commands: net user, net use, sc, tasklist, taskkill
  "lang.cmd.3.1": "cz6PE7bh8mQ", // CMD: Automate IT Support Tasks with Batch Scripts
  "lang.cmd.3.2": "3tCuNGUyAIc", // CMD: Logging: Redirect Output, Errors and Dated Log Files
  "lang.cmd.3.3": "roqfxiQraN0", // CMD: Schedule Scripts with Task Scheduler and schtasks
  "lang.cmd.3.4": "zs5ZABZ70hU", // CMD: Batch vs PowerShell: When Should You Switch?
  "lang.cmd.3.5": "xMlvkpdwP6U", // CMD: Troubleshooting Batch Scripts: 7 Common Mistakes and Fixes
  "lang.powershell.1.1": "e5E_UpIWHyo", // PowerShell: What Is PowerShell? Open It and Type Your First Commands
  "im2.11": "oo6Dfbr4rgY", // PowerShell: PowerShell Cmdlets Basics: Verb-Noun, Parameters and Moving Around
  "lang.powershell.1.3": "GtIrL3lvLAw", // PowerShell: Get-Help and Get-Command: Find Any PowerShell Command
  "lang.powershell.1.4": "ExgNy2AiQ9Q", // PowerShell: The PowerShell Pipeline and Objects Explained
  "lang.powershell.1.7": "Kt7G2ms2vV0", // PowerShell: Filter, Sort and Format Data in PowerShell
  "lang.powershell.1.5": "p_V4aQ-IUS8", // PowerShell: PowerShell Variables and Operators for Beginners
  "im2.12": "ajjRJwLy11E", // PowerShell: Your First PowerShell Script: Scripting and Automation
  "lang.powershell.2.6": "HthE4Qnykgs", // PowerShell: PowerShell Strings, Arrays and Hash Tables
  "lang.powershell.2.1": "ZIALrro3anY", // PowerShell: PowerShell If, Switch and Loops (foreach, for, while)
  "lang.powershell.2.2": "f-DR-aBvIj8", // PowerShell: PowerShell Functions and Parameters
  "lang.powershell.2.3": "QaskYtG9Ihw", // PowerShell: Working with Files and the Registry in PowerShell
  "lang.powershell.2.4": "avhA4B1bJY0", // PowerShell: Manage Windows Services and Processes with PowerShell
  "lang.powershell.2.5": "CBCQIkO7qEI", // PowerShell: PowerShell Error Handling: Try, Catch and Finally
  "lang.powershell.2.7": "krhRZa01r6k", // PowerShell: Debugging and Logging in PowerShell
  "lang.powershell.3.1": "dTW3USLlBiQ", // PowerShell: Advanced PowerShell Functions and Modules
  "lang.powershell.3.2": "9h5z49soOi0", // PowerShell: PowerShell Remoting: Enter-PSSession and Invoke-Command
  "lang.powershell.3.3": "gCPLSWxtD4o", // PowerShell: Active Directory Automation with PowerShell
  "lang.powershell.3.4": "ZOoSDHriEaE", // PowerShell: PowerShell Scheduled Tasks: Automate Scripts
  "lang.powershell.3.5": "nvzU1GF13e4", // PowerShell: PowerShell Script Security and Execution Policy
  "sysinternals.0.1": "NWBjj_FntRw", // Sysinternals: What Is Sysinternals?
  "sysinternals.0.2": "lwsvjps-lJ0", // Sysinternals: Downloading and Running the Tools
  "sysinternals.0.3": "s5psFvZR874", // Sysinternals: Process Explorer: A Better Task Manager
  "sysinternals.0.4": "kdqMlM22Woc", // Sysinternals: Finding What Is Slowing Your PC
  "sysinternals.0.5": "oJwL1pu-jzo", // Sysinternals: Autoruns: What Starts with Windows
  "sysinternals.0.6": "jT6BBLy7yVs", // Sysinternals: TCPView: Who Is Connected to the Network
  "sysinternals.0.7": "xmPMGYUtjOc", // Sysinternals: BgInfo and ZoomIt: Handy Everyday Tools
  "sysinternals.1.1": "Lflvftb63GU", // Sysinternals: Process Monitor: Watching Files and Registry
  "sysinternals.1.2": "SHFVpQRpKCY", // Sysinternals: Process Monitor Filters: Finding the Problem
  "sysinternals.1.3": "XZ29EYePo9I", // Sysinternals: Handle and ListDLLs: Who Is Using That File
  "sysinternals.1.4": "Pvbk1q7Qsso", // Sysinternals: PsExec and PsTools for Remote Work
  "sysinternals.1.5": "OhmWn1KOn5Y", // Sysinternals: RAMMap: Understanding Memory Usage
  "sysinternals.1.6": "f6fBLBPptLs", // Sysinternals: VMMap: Memory Inside One Program
  "sysinternals.1.7": "vnbo3G2ucO8", // Sysinternals: ProcDump: Capturing Crashes and Hangs
  "sysinternals.1.8": "Go0sMKvlqmc", // Sysinternals: Disk Tools: Du, DiskView, Contig and SDelete
  "sysinternals.1.9": "FiDqcdxE3b0", // Sysinternals: Disk2vhd and WinObj: Virtual Disks and Windows Objects
  "sysinternals.2.1": "d4a_9lpYuNc", // Sysinternals: Sysmon: Better Logs for Security
  "sysinternals.2.2": "iM0DdvnEkCQ", // Sysinternals: Sigcheck: Checking Files and Digital Signatures
  "sysinternals.2.3": "PDJWdDrdGlk", // Sysinternals: AccessChk and AccessEnum: Checking Permissions
  "sysinternals.2.4": "Zq49IoF9DNI", // Sysinternals: Finding Malware with Sysinternals
  "sysinternals.2.5": "m4ufKUrbOb0", // Sysinternals: A Real Troubleshooting Workflow
  "lang.php.1.1": "jO4px5Wg92o", // PHP: What Is PHP? PHP for Beginners Explained Simply
  "lang.php.1.2": "m18dy82Z984", // PHP: How to Install XAMPP and VS Code for PHP (Windows, Step by Step)
  "lang.php.1.3": "V0M5EXafkVo", // PHP: Your First PHP Page: echo, PHP Tags and Errors
  "lang.php.1.4": "yx-wor509fM", // PHP: PHP Variables and Data Types for Beginners
  "lang.php.1.5": "9b9C7-kZGPw", // PHP: PHP Strings and Numbers: Joining Text and Doing Maths
  "lang.php.1.6": "VcjAwSifoUA", // PHP: PHP if, else and Comparisons Explained
  "lang.php.1.7": "wk1vqxAi__w", // PHP: PHP Arrays for Beginners: Lists and Associative Arrays
  "lang.php.1.8": "RdTBahqttRM", // PHP: PHP Loops: for, while and foreach
  "lang.php.2.1": "AnUhiIcGMCE", // PHP: PHP Functions: Parameters, Return Values and Scope
  "lang.php.2.2": "hwbHFLbgI-g", // PHP: PHP Built-in Functions and How to Use the PHP Manual
  "lang.php.2.3": "pPrQ4JJqzh4", // PHP: PHP include and require: Reuse Headers and Footers
  "lang.php.2.4": "LHuOwt_B71w", // PHP: PHP Forms with GET and POST for Beginners
  "lang.php.2.5": "yYw922IaBA0", // PHP: Validating and Cleaning Form Input in PHP
  "lang.php.2.6": "0xB0VTy59Rg", // PHP: PHP Sessions and Cookies Explained
  "lang.php.2.7": "FlL-hxaC9sM", // PHP: PHP Files and Uploads: Read, Write and Upload Safely
  "lang.php.2.8": "KLE2XqjsjBk", // PHP: PHP Errors and Debugging for Beginners
  "lang.php.3.1": "nU7pKPztAWw", // PHP: Connect PHP to MySQL with PDO (phpMyAdmin Tutorial)
  "lang.php.3.2": "tMT8SfNFoEE", // PHP: PHP CRUD with Prepared Statements (PDO)
  "lang.php.3.3": "R4vf3NA_xcY", // PHP: PHP Security Basics: SQL Injection, XSS, Passwords and CSRF
  "lang.php.3.4": "chZ5rPAIVPU", // PHP: Build a Login System in PHP and MySQL (Step by Step)
  "lang.php.3.5": "U7BYaMIMHxg", // PHP: Object-Oriented PHP for Beginners: Classes and Objects
  "lang.php.3.6": "cSwlGNs_8ZA", // PHP: JSON and APIs in PHP: Build Your Own Small API
  "lang.php.3.7": "-0f7RyrJ5uQ", // PHP: Composer and Namespaces in PHP for Beginners
  "lang.php.3.8": "ZRCOtZuLFqA", // PHP: PHP Final Project: Build a Notes App with Login
  "quickassist.0.1": "WED8Ga0zuXI", // Quick Assist Tutorial for Beginners: Free Remote Help in Windows 11
  "bitwarden.0.1": "IZiN0Gdrk2o", // Bitwarden Tutorial for Beginners: Free Password Manager Step by Step
  "onepassword.0.1": "5-f1r2u2Jzo", // 1Password Tutorial for Beginners: Secret Key, Watchtower and Travel Mode
  "lang.javascript.1.1": "cdQbFPKUpHo", // JavaScript: What Is JavaScript? JavaScript for Absolute Beginners
  "lang.javascript.1.2": "6xWUTNUOKts", // JavaScript: JavaScript Setup: VS Code, Chrome and the Console
  "lang.javascript.1.3": "qLujSjXzDZA", // JavaScript: Your First JavaScript Program: script.js, console.log and alert
  "lang.javascript.1.4": "QEPQLRDhZIs", // JavaScript: JavaScript Variables: let, const and var Explained
  "lang.javascript.1.5": "bj6CjUVTq24", // JavaScript: JavaScript Data Types: Strings, Numbers, Booleans, null and undefined
  "lang.javascript.1.6": "Hk1C_M7unuI", // JavaScript: JavaScript Operators and Math for Beginners
  "lang.javascript.1.7": "3w3cKeY7j7c", // JavaScript: JavaScript Strings and Template Literals
  "lang.javascript.1.8": "BGKeAsVNoeY", // JavaScript: JavaScript if, else and Comparisons
  "lang.javascript.2.1": "czUn3kkJ214", // JavaScript: JavaScript Loops: for and while
  "lang.javascript.2.2": "qtJiLgx1vic", // JavaScript: JavaScript Functions for Beginners
  "lang.javascript.2.3": "mzS_nwAZGrI", // JavaScript: JavaScript Arrays for Beginners
  "lang.javascript.2.4": "a1sZZd7yvrA", // JavaScript: JavaScript Objects for Beginners
  "lang.javascript.2.5": "tAaO_DUS--0", // JavaScript: JavaScript DOM Tutorial: Find and Change Page Elements
  "lang.javascript.2.6": "kYgnftiPOP4", // JavaScript: JavaScript Events: Clicks, Inputs and Forms
  "lang.javascript.2.7": "bhOEI2jErqs", // JavaScript: JavaScript Array Methods: forEach, map, filter, find, reduce
  "lang.javascript.2.8": "1PbfYLyl0fI", // JavaScript: JavaScript Errors and Debugging with Chrome DevTools
  "lang.javascript.3.1": "eKwMx_Abx8M", // JavaScript: JavaScript Scope and Closures Explained
  "lang.javascript.3.2": "vAZ3hEZbXh8", // JavaScript: Modern JavaScript: Arrow Functions, Destructuring, Spread and Modules
  "lang.javascript.3.3": "q6gsket4ugw", // JavaScript: JavaScript Classes and this Explained
  "lang.javascript.3.4": "375IdDK42l0", // JavaScript: Async JavaScript: setTimeout, Callbacks and Promises
  "lang.javascript.3.5": "lYDZ0u23_5o", // JavaScript: JavaScript async await and fetch: Load Data from an API
  "lang.javascript.3.6": "ZN10BIQkYL8", // JavaScript: JavaScript JSON and Local Storage Tutorial
  "lang.javascript.3.7": "O0lNycOYOOg", // JavaScript: Node.js and npm Basics for Beginners
  "lang.javascript.3.8": "7O9tXvVPOqo", // JavaScript: JavaScript Project for Beginners: Build a To-Do App
  "microsoft365.1.1": "JgUlffp10G8", // AB-900: What Is Microsoft 365 Copilot?
  "microsoft365.1.2": "KEMHKF7K_W0", // AB-900: Microsoft 365 Licenses: Who Gets Which Feature
  "microsoft365.1.3": "lfyKKkrYEjU", // AB-900: Microsoft 365 Admin Center: Domains and Org Settings
  "microsoft365.1.4": "axliXUY6axU", // AB-900: Exchange Admin Center: Mailboxes and Groups
  "microsoft365.1.5": "K47luUxPetA", // AB-900: SharePoint Admin Center: Sites and Permissions
  "microsoft365.1.6": "sYzLiDTenQs", // AB-900: Teams Admin Center: Teams, Channels and Policies
  "microsoft365.1.7": "MLnLh9IhUdo", // AB-900: Zero Trust, Sign-in and Permissions
  "microsoft365.1.8": "nEDtDsAQ_X8", // AB-900: Threat Protection and Microsoft Defender XDR
  "microsoft365.1.9": "dbbXk3IHbO8", // AB-900: Microsoft Entra ID: Users, Groups, SSO and Apps
  "microsoft365.1.10": "Ss0-bynx-jQ", // AB-900: Conditional Access and Sign-in Problems
  "microsoft365.1.11": "2ALgOjKy588", // AB-900: Secure Score, Audit Logs and PIM
  "microsoft365.1.12": "SI-iDdFBvMc", // AB-900: Microsoft Purview: The Big Picture
  "microsoft365.1.13": "M7AbQUIRsfk", // AB-900: Sensitivity Labels and Data Classification
  "microsoft365.1.14": "mHpB0X7_nI0", // AB-900: DLP, Retention and Data Lifecycle
  "microsoft365.1.15": "IN6lO_kKqKg", // AB-900: How Microsoft 365 Copilot Uses Your Data
  "microsoft365.1.16": "h-PEy0CI4lg", // AB-900: Compliance Manager, Data Explorer and Activity Explorer
  "microsoft365.1.17": "nIthWFESuLY", // AB-900: Insider Risk, DLP Alerts and Communication Compliance
  "microsoft365.1.18": "k7FTEpbpmMA", // AB-900: DSPM for AI and eDiscovery Search
  "microsoft365.1.19": "NjR4hcW0kJc", // AB-900: Stopping Oversharing in SharePoint Before Copilot
  "microsoft365.1.20": "xlW1Qm5EY_A", // AB-900: Copilot, Agents, Researcher and Analyst
  "microsoft365.1.21": "1V_K3Q3Yoak", // AB-900: Copilot Licenses vs Pay-as-you-go Billing
  "microsoft365.1.22": "yUUuhOYxRr8", // AB-900: Assigning Copilot Licenses and Turning Features On or Off
  "microsoft365.1.23": "QOBLOki6iVU", // AB-900: Copilot Usage Reports, Adoption and Prompts
  "microsoft365.1.24": "wn-TKAJ9Gxw", // AB-900: Creating Your First Copilot Agent
  "microsoft365.1.25": "wNY-1qmia9s", // AB-900: Agent Access, Approval and Monitoring
  "microsoft365.1.26": "w0E-_y0ra9U", // AB-900: AB-900 Exam Guide: Format, Domains and Study Plan
  "nmap.0.1": "9k_CYbvaOHs", // Nmap: What Is Nmap? Nmap Explained for Beginners
  "nmap.0.2": "uBYg36GQV3w", // Nmap: How to Install Nmap and Zenmap on Windows and Linux
  "nmap.0.3": "ZjSe528WKg8", // Nmap: Your First Nmap Scan: Step by Step for Beginners
  "nmap.0.4": "Q3ASMLFCDcM", // Nmap: Nmap Port States Explained: Open, Closed and Filtered
  "nmap.0.5": "kF6KAkvUHRY", // Nmap: Zenmap Tutorial for Beginners: Nmap with a Graphical Interface
  "nmap.0.6": "1kv4EaQiK2I", // Nmap: Nmap Host Discovery: Find Live Hosts with a Ping Scan
  "nmap.0.7": "lI_xK4cdH5w", // Nmap: Nmap Targets and Ports: Choose What to Scan
  "nmap.1.1": "l7RBVykDd98", // Nmap: Nmap Scan Types: SYN vs Connect vs UDP Scan
  "nmap.1.2": "4mEmAzPBz4I", // Nmap: Nmap Version Detection: Find Services and Versions with -sV
  "nmap.1.3": "ZVvwFg_3rcc", // Nmap: Nmap OS Detection and the Aggressive Scan (-O and -A)
  "nmap.1.4": "Zjm5YMSoRtk", // Nmap: Nmap Timing and Speed: T0 to T5 Templates Explained
  "nmap.1.5": "prRas_AClP0", // Nmap: Save and Compare Nmap Scans: Output Formats and Ndiff
  "nmap.1.6": "r_ogXYpdPyY", // Nmap: Nmap Scripting Engine (NSE) for Beginners
  "nmap.1.7": "6cygsBi7OZI", // Nmap: Find Vulnerabilities with Nmap NSE Scripts (vuln and vulners)
  "nmap.2.1": "56K4v7V1pho", // Nmap: Nmap and Firewalls: Filtered Ports Explained
  "nmap.2.2": "rPjGxvykpYE", // Nmap: Zenmap Topology and Profiles: Map Your Network Visually
  "nmap.2.3": "twHROr51_N4", // Nmap: Nmap for the Blue Team: Audit Your Own Network
  "nmap.2.4": "a3O-3g3uVrw", // Nmap: Nmap in Penetration Testing: Workflow for Beginners
  "nmap.2.5": "9oAqYOW48rw", // Nmap: Nmap Exam Questions: Security+ and CEH Practice
  "nmap.2.6": "E5ni6zWDSkY", // Nmap: Nmap Lab: Audit Your Home Network Step by Step
  "phpmyadmin.0.1": "g5bXliLGXLw", // phpMyAdmin: What Is phpMyAdmin? Log In and Take the Tour
  "phpmyadmin.0.2": "akdbFj3zlkY", // phpMyAdmin: Create a Database and Tables
  "phpmyadmin.0.3": "6OUK_5fIzrE", // phpMyAdmin: Insert, Browse, Edit and Search Data
  "phpmyadmin.0.4": "_bCwHj8ftBU", // phpMyAdmin: The SQL Tab, Run Your Own Queries
  "phpmyadmin.0.5": "1jTuIQvu-Lw", // phpMyAdmin: Import, Export, Backups and User Accounts
  "xampp.0.1": "RS7Vm5_Yej0", // XAMPP: What Is XAMPP and Why Use a Local Server?
  "xampp.0.2": "5BnL4afh6Y0", // XAMPP: Install XAMPP and Use the Control Panel
  "xampp.0.3": "hrShAkYfnUk", // XAMPP: Your First Local Website
  "xampp.0.4": "OMuhsfbF-0M", // XAMPP: PHP and MySQL in XAMPP
  "xampp.0.5": "gGVOV2OMlUQ", // XAMPP: Fixing Common XAMPP Problems and Staying Safe
  "composer.0.1": "FGTEfoE1dB8", // Composer: What Is Composer?
  "composer.0.2": "pAEERHiBcGI", // Composer: Install Composer and Add Your First Package
  "composer.0.3": "ea7JH-RuL00", // Composer: composer.json, composer.lock and Autoloading
  "composer.0.4": "07WYdj1phpM", // Composer: Update, Remove, Scripts and Starting a Project
  "postman.0.1": "OqGwl5oYq4Y", // Postman: What Is an API? What Is Postman? Explained Simply for Beginners
  "postman.0.2": "IWu4mge4TUE", // Postman: How to Install Postman and Send Your First API Request
  "postman.0.3": "VKBiwpIOd74", // Postman: HTTP Methods and Status Codes in Postman: GET, POST, PUT, PATCH, DELETE
  "postman.0.4": "lHGRlUeA4fY", // Postman: Postman Params, Headers and Request Bodies for Beginners
  "postman.1.1": "5KH4xI9Xr54", // Postman: Postman Collections and Folders: Organise Your API Requests
  "postman.1.2": "sg5wd0TC4AQ", // Postman: Postman Variables and Environments Explained
  "postman.1.3": "ZXEEj_Qu4gE", // Postman: Postman Authorization: API Keys, Bearer Tokens and Basic Auth
  "postman.1.4": "riFKQC5FMzg", // Postman: Postman Tests, Collection Runner and Sharing for Beginners
  "virtualbox.0.1": "7eDvt9haRBQ", // VirtualBox: What Is VirtualBox and Why Use VMs?
  "virtualbox.0.2": "da5v84O6ebQ", // VirtualBox: Install VirtualBox (and Turn On Virtualization in BIOS)
  "virtualbox.0.3": "gRNMbUw7B2I", // VirtualBox: Create Your First VM: Ubuntu
  "virtualbox.0.4": "nw10bsiLl6Q", // VirtualBox: Guest Additions: Full Screen, Clipboard, Shared Folders
  "virtualbox.1.1": "g5NbvBfp8GY", // VirtualBox: A Windows VM for Practice
  "virtualbox.1.2": "j_Y7WIcqU_s", // VirtualBox: Networking Modes: NAT, Bridged, Host-only, Internal
  "virtualbox.1.3": "_LkCxWhDg64", // VirtualBox: Snapshots and Clones
  "virtualbox.1.4": "z3KU1aWl6kg", // VirtualBox: Export/Import (OVA) and Fixing Common Errors
  "mysqlworkbench.0.1": "EBEtzsMCDow", // MySQL Workbench: What Is MySQL Workbench? Install and Connect
  "mysqlworkbench.0.2": "8mfKpZcszBI", // MySQL Workbench: Tour: Navigator, SQL Editor, Results
  "mysqlworkbench.0.3": "ywsCpGEwQfA", // MySQL Workbench: Create a Schema and Tables Without Code
  "mysqlworkbench.0.4": "CaYKUw1zWJ4", // MySQL Workbench: Write and Run Queries, Edit Results
  "mysqlworkbench.1.1": "f7xZKQWqAt4", // MySQL Workbench: EER Diagrams and Reverse Engineering
  "mysqlworkbench.1.2": "Eka21zFp_zE", // MySQL Workbench: Import and Export Data: CSV, Dump, Restore
  "mysqlworkbench.1.3": "7URHh_J4BGk", // MySQL Workbench: Users, Roles and Privileges
  "mysqlworkbench.1.4": "eMP94jOohh8", // MySQL Workbench: Server Status, Performance and Query Plans
  "apache.0.1": "M-K5Y6ALxqw", // Apache: What Is a Web Server? Meet Apache
  "apache.0.2": "C9rBr_uCJ7k", // Apache: Install Apache on Windows and Ubuntu Linux
  "apache.0.3": "2D6oVlyneTc", // Apache: DocumentRoot: Serving Your First Website
  "apache.0.4": "3L8aQlc7KAU", // Apache: httpd.conf: Reading the Main Config File
  "apache.0.5": "jQ7KCSqA74k", // Apache: Start, Stop, Restart and Check Apache
  "apache.1.1": "yGpumGZ28kQ", // Apache: Virtual Hosts: Many Websites on One Server
  "apache.1.2": "q3CLJiZHN7s", // Apache: Logs: access.log and error.log
  "apache.1.3": "EabuoiN-Yko", // Apache: Modules, .htaccess and URL Rewriting
  "apache.1.4": "o-5hJtoXwgI", // Apache: HTTPS with SSL Certificates and Basic Hardening
  "vscode.0.1": "mbsWoK8fogI", // VS Code: What Is VS Code and Why Everyone Uses It
  "vscode.0.2": "n5s6Lu9rTVA", // VS Code: Install VS Code on Windows and Take the Tour
  "vscode.0.3": "64lJes0k73U", // VS Code: Files, Folders and the Explorer
  "vscode.0.4": "aBVZdWVDY_Q", // VS Code: Editing Like a Pro
  "vscode.1.1": "8dHryAaDX40", // VS Code: Extensions
  "vscode.1.2": "a-Ne-IF8JFs", // VS Code: Settings, Themes and Profiles
  "vscode.1.3": "-JNYX3Z6cw4", // VS Code: The Built-in Terminal
  "vscode.1.4": "X1T_JnywqqE", // VS Code: Search, Replace and Navigating Code
  "vscode.2.1": "0T7lvpaaRR4", // VS Code: Git and GitHub Inside VS Code
  "vscode.2.2": "pZXMHU4Q5fM", // VS Code: Debugging Step by Step
  "vscode.2.3": "wKlqMZXNefg", // VS Code: Remote Work, SSH, WSL and Dev Containers
  "vscode.2.4": "TCMBfD8FHLE", // VS Code: AI Help, Snippets and Tasks
  "vscode.2.5": "NEl0hBaM8oU", // VS Code: Final Project: Build and Publish a Small Website
  "docker.0.1": "pkZ-9MZO3dw", // Docker: What Is Docker?
  "docker.0.2": "S4NoiwzlPVI", // Docker: Install Docker Desktop
  "docker.0.3": "5MgYapoN4Yg", // Docker: Your First Container: docker run
  "docker.0.4": "0uG7sybldwo", // Docker: Images, Containers and Docker Hub
  "docker.1.1": "z6N1R1rbMvI", // Docker: Ports, Names and Environment Variables
  "docker.1.2": "tlxLmyAbwsk", // Docker: Write Your First Dockerfile
  "docker.1.3": "blNc9iFqBqU", // Docker: Volumes: Keep Your Data
  "docker.1.4": "H6BZElE263w", // Docker: Networks: Containers Talking to Each Other
  "docker.1.5": "l5tquePNE4o", // Docker: Docker Compose: a Whole App in One File
  "docker.2.1": "l4t5t3Fqyag", // Docker: Logs, exec and Debugging Containers
  "docker.2.2": "0tdjAAD6hPQ", // Docker: Smaller, Faster Images
  "docker.2.3": "GkUTXELuep0", // Docker: Push Your Image to Docker Hub
  "docker.2.4": "eUJA-3Kb1tQ", // Docker: Security Basics and Cleaning Up
  "lang.python.1.1": "JbdhP_I7kbM", // Python: What Is Programming? Beginner Introduction
  "lang.python.1.2": "mpMjmlRsbt0", // Python: Install Python and VS Code and Write Your First Script
  "lang.python.1.3": "IxwDXHxXZ54", // Python: Variables, Data Types and Operators
  "lang.python.1.4": "6rN4DRJKJTI", // Python: Strings and f-strings: Slicing, Methods and Formatting
  "lang.python.1.5": "camST3FC0Og", // Python: If, Elif, Else, While and For Loops
  "lang.python.1.6": "hhW5l1DCfPM", // Python: Functions and Modules
  "lang.python.1.7": "Jp4PqG2W1rQ", // Python: Lists, Dictionaries, Tuples and Sets
  "lang.python.1.8": "qNR1MaKvnzI", // Python: Error Handling: Try, Except, Else and Finally
  "lang.python.1.9": "dPYLyOqrEoY", // Python: Working with Files: Read, Write and Append
  "lang.python.1.10": "N8-9ixet0AQ", // Python: Python Automation for IT: Practical Scripts
  "lang.python.2.1": "9kyBTWf7l08", // Python: range, enumerate and zip: Smarter For Loops
  "lang.python.2.2": "jCaAAnGoJ1U", // Python: List and Dictionary Comprehensions
  "lang.python.2.3": "d5bQPiIVp00", // Python: Sorting, lambda, *args and **kwargs
  "lang.python.2.4": "ap52YcZLmWA", // Python: Virtual Environments (venv) and requirements.txt
  "lang.python.2.5": "uTKdZhzNO8Q", // Python: Classes and Objects: OOP for Beginners
  "lang.python.2.6": "8aEOrdexsds", // Python: Inheritance, super() and Method Overriding
  "lang.python.2.7": "xIqqj4crxIo", // Python: CSV Files: Read and Write Spreadsheets
  "lang.python.2.8": "HjqVMGtRF5M", // Python: Dates and Times with datetime and timedelta
  "lang.python.3.1": "BREG277IYVs", // Python: Regular Expressions (re) for Log Files
  "lang.python.3.2": "gdwFOfjTEUY", // Python: requests: Call Web APIs and Read JSON
  "lang.python.3.3": "q1O3yR0HXz4", // Python: argparse: Build Real Command-Line Tools
  "lang.python.3.4": "DDpDeJDWugs", // Python: logging: Stop Using print for Your Scripts
  "lang.python.3.5": "m2kI6g_Af0E", // Python: subprocess: Run System Commands from Python
  "lang.python.3.6": "InRCb4UcY-Q", // Python: Testing with pytest for Beginners
  "lang.python.3.7": "X_-4utZs-L8", // Python: Python and SQLite Databases with sqlite3
  "lang.python.3.8": "K2SjEYIeCh4", // Python: Final Project: Build an IT Health-Check Report Tool
  "lang.yaml.1.1": "V9F_bWsuJhI", // YAML: What Is YAML and Where Is It Used?
  "lang.yaml.1.2": "ljtvK6p-jBE", // YAML: Your First YAML File in VS Code
  "lang.yaml.1.3": "miY1pyOzou4", // YAML: YAML Syntax Rules: Indentation, Colons and Spaces
  "lang.yaml.1.4": "RYilCo0VkaU", // YAML: YAML Data Types: Strings, Numbers, Booleans and Null
  "lang.yaml.1.5": "25U-DnaaPVs", // YAML: Lists and Mappings: Nesting Data
  "lang.yaml.1.6": "zXFbm--YLNw", // YAML: Comments, Quotes and Multi-line Text
  "lang.yaml.1.7": "bLplgP3QiPE", // YAML: Finding and Fixing YAML Errors
  "lang.yaml.2.1": "rPuuIDLOGzk", // YAML: YAML and JSON: Converting Between Them
  "lang.yaml.2.2": "V_BSKPKwpdU", // YAML: Reading and Writing YAML in Python
  "lang.yaml.2.3": "0P_ufsliozI", // YAML: Multiple Documents, Anchors and Aliases
  "lang.yaml.2.4": "2Ms8k-v1P_0", // YAML: Docker Compose with YAML
  "lang.yaml.2.5": "zNEIQJ9LHGU", // YAML: GitHub Actions Workflows in YAML
  "lang.yaml.2.6": "bjvb8bInf_M", // YAML: Ansible Playbooks in YAML
  "lang.yaml.3.1": "i3Bx2TDP5Jg", // YAML: Kubernetes Manifests in YAML
  "lang.yaml.3.2": "WWVzi6qlB9M", // YAML: yq: YAML on the Command Line
  "lang.yaml.3.3": "eQr-l3GTjDs", // YAML: YAML Traps: The Norway Problem and Other Surprises
  "lang.yaml.3.4": "tTmkyRmyvAc", // YAML: Validating YAML with yamllint and JSON Schema
  "lang.yaml.3.5": "tJZRewasBsY", // YAML: YAML Security and Best Practices
  "lang.yaml.3.6": "4gsbvOqealc", // YAML: Final Project: A Config-Driven Website Checker
  "im9.7": "XV0SZiimRpM", // Introduction to SIEM Tools: What a SIEM Does, Correlation and SOAR
  "av.im4.rec": "DcDjhUDjQXc", // DNS Records
  "nw.sw.2": "QY6boVkpf0g", // VLAN Configuration and Management
  "nw.sw.3": "0nIUbCbcL20", // Trunking and 802.1Q
  "nw.rt.2": "DGpnk9DL96c", // Static and Default Routing
  "nw.ns.5": "Agos1SKy8CY", // Network Security Fundamentals
  "nw.ns.1": "Z17bFVt3gvY", // Network Firewalls
  "nw.ns.2": "W4X8Y97CJeQ", // ACLs: Access Control Lists
  "nw.ns.3": "-UT2-MzXYHc", // VPN Fundamentals
  "nw.tr.2": "bXfVzvnuj3I", // Network Diagnostic Tools
  "nw.tr.3": "QvXQkbhbl9I", // Packet Analysis with Wireshark
  "av.im4.1": "GBviIMk7rIk", // VLSM and Address Planning
  "av.im5.3": "G3nFG8IqB5U", // Advanced Group Policy: Design, Loopback, Targeting and Troubleshooting
  "av.im5.4": "u62tovzZOBI", // Kerberos in Depth: Tickets, SPNs, Delegation and Kerberos Attacks
  "av.im5.5": "5YEJAKBSOrQ", // Active Directory Security and Tiered Administration (Tier 0, PAW, LAPS)
  "av.im5.6": "TRJp7kxdZ40", // Hybrid Identity with Microsoft Entra Connect and Cloud Sync Explained
  "ai.it.1": "wYDIDRfqnoE", // AI Assistants for IT Support: Use ChatGPT, Copilot and Claude Like a Pro Technician
  "ai.it.2": "McoL2e0kgS0", // Writing Scripts and Commands with AI: PowerShell and Bash the Safe Way
  "ai.it.4": "s8fBKvTouu4", // Automating IT Tasks with AI Workflows: Ticket Triage with Power Automate, n8n and Zapier
  "ai.it.5": "5U6BuKQARLw", // Reviewing and Testing AI-Generated Code: A Six-Step Checklist
  "ai.sec.4": "giewcvPuAFE", // AI-Powered Threats: Phishing, Deepfakes, Voice Cloning and Prompt Injection
  "ai.b.1": "QFcFyBGP0qs", // Calling an AI API with Python: Your First Claude API Request Step by Step
  "ai.b.2": "Z-UjMvrgG4c", // RAG Explained: Retrieval-Augmented Generation for IT Knowledge Bases
  "ai.b.4": "of24wbFNEHQ", // AI Agents and Tools Explained: The Agent Loop and MCP (Model Context Protocol)
  "ai.g.1": "O2r43ZG5D4s", // Responsible AI Principles: Fairness, Transparency, Accountability and NIST AI RMF
  "ai.g.2": "h7VMPePpF20", // AI, Privacy and GDPR: Using AI Tools Safely with Personal Data (and the EU AI Act)
  "im9.8": "L0qr_qMKybw", // Incident Detection and Response Explained (SOC, Triage, NIST 800-61r3)
  "av.im9.1": "X31u2arM014", // Cyber Kill Chain vs MITRE ATT&CK Explained (7 Steps, 15 Tactics, TTPs)
  "av.im9.2": "0fWc8jXvPBw", // Phishing Email Analysis: Headers, SPF/DKIM/DMARC, Links and Attachments
  "av.im9.3": "baAoH93QBt8", // Malware Types and Basic Malware Analysis (Static vs Dynamic)
  "av.im9.4": "qVTF9wC5w9o", // EDR Explained: Endpoint Detection and Response for Beginners
  "av.im9.5": "dOUfh7fng4g", // Network Attacks and How to Detect Them (Scans, DDoS, MITM, C2)
  "av.im9.6": "xk1bJOi3BN8", // Threat Intelligence and IOCs Explained (Pyramid of Pain, STIX/TAXII)
  "av.im9.7": "S3wk2rLxYeY", // Vulnerability Management and CVSS Scores Explained (CVSS 4.0, CVE, KEV)
  "av.im9.8": "HVhYseI8FQc", // Identity and Access Management Explained: SSO, MFA and PAM
  "av.im9.12": "MYVmciU0YQs", // Security Frameworks Explained: NIST CSF 2.0, ISO 27001 and CIS Controls
  "av.im9.13": "RkrVx9y-TpU", // GRC Explained: Governance, Risk and Compliance for Beginners
  "av.im9.14": "s99n-VwoPbY", // Phishing Incident Lab: Investigate from Alert to Report (Microsoft Defender)
  "obsidian.0.1": "IWbOj8JF0H8", // Obsidian Tutorial for Beginners: Notes, Links, Graph, Canvas and Bases
  "virustotal.0.1": "588OAcMhsN0", // VirusTotal Explained: Check a File or a Link Before You Open It
  "linpeas.0.1": "KwsB1OpwQVM", // LinPEAS Explained: Linux Privilege Escalation for Beginners
  "av.im11.1": "MpxEAr_Y3pc", // Cloud IAM Explained: Users, Roles, Policies and Least Privilege (AWS + Azure)
  "av.im11.2": "RFn-X3pl_rI", // Infrastructure as Code with Terraform: Write, Plan and Apply Cloud Resources
  "av.im11.3": "f7ky-6x6nmg", // Cloud Monitoring and Logging: Metrics, Logs, Alerts and Dashboards
  "av.im11.4": "1Dh6XVBkY_Y", // Cloud High Availability and Disaster Recovery: Zones, Regions, RTO and RPO
  "av.im11.5": "SSlX-e2SOyg", // Serverless Computing Explained: AWS Lambda, Azure Functions and Event-Driven Apps
  "av.im11.6": "ld1IPjiFmkU", // Containers in the Cloud: Docker, Kubernetes, ECS, EKS, AKS and Serverless Containers
  "av.im11.7": "qhCaHUHUEfg", // Cloud Cost Management and FinOps: Budgets, Tags, Reserved and Spot Savings
  "av.im11.9": "8UeH4NN6AEQ", // Cloud Networking: VPC, Subnets, Gateways, Security Groups and NFV
  "av.im7.1": "vg3EAdI6ubE", // Advanced SQL: Joins, Subqueries and Window Functions
  "av.im7.2": "XvsaFn_a3PM", // Indexes and Query Optimization
  "av.im7.3": "SdCcLeQNMXQ", // Transactions, ACID and Locking
  "av.im7.5": "DZbjKqJJmPY", // Database Security and Auditing
  "av.im7.6": "cCzbC-EVnck", // NoSQL Databases in Practice
  "av.im7.7": "VvQZIMKLxQA", // Backup Strategies and Point-in-Time Recovery
  "av.dev.1": "bJ8VwYbZ2UM", // Git Fundamentals: Commits, History and Undo
  "av.dev.2": "-sfQ_DgTSmk", // GitHub: Branches, Merges and Pull Requests
  "av.dev.3": "kED5ZUwLTHQ", // Python Scripting for IT Automation
  "av.dev.4": "dPyj6OyunRM", // YAML and JSON for Configuration
  "av.dev.5": "oByJNSNe9Wg", // CI/CD Pipelines with GitHub Actions
  "av.dev.7": "ID6WOMI6oUI", // Monitoring and Observability: Metrics, Logs and Traces
  "av.dev.9": "GwOv2wh_ENI", // Lab: Automate a Deployment with Git and CI/CD
  "im3.6": "pQM34DkroGY", // Linux Networking Configuration
  "im3.7": "xi17eOQ5sCc", // Linux Logs and Troubleshooting
  "im3.8": "M1EACXDKiRk", // Remote Administration with SSH
  "av.im3.1": "KHg_drxTo3M", // Bash Shell Scripting
  "av.im3.2": "yfLPd1HZiyk", // Scheduling Tasks with cron and systemd Timers
  "av.im3.3": "Nt_Iu5QEKQY", // Disks, Partitions, LVM and Mounting
  "av.im3.4": "dLddsHCWPos", // Linux Firewalls: ufw, firewalld and iptables
  "av.im3.5": "HzZqkmuOCrM", // Linux Security Hardening: sudo, SSH Keys and SELinux
  "av.im3.7": "5zzc3DLogPE", // Linux Performance Monitoring
  "av.im3.8": "VzTHPS4980c", // Backup and Restore with tar and rsync
  "av.im10.1": "kCADJyokXpM", // VMware vSphere and Hyper-V Administration
  "av.im10.3": "h4hrHy6LRGA", // Docker Images and Dockerfiles
  "av.im10.4": "JBgfzUEmwgM", // Docker Networking and Volumes
  "av.im10.5": "8hQ5bZjLleQ", // Docker Compose
  "av.im10.6": "Qk9yyK05jrE", // Kubernetes Fundamentals
  "av.im10.7": "v5seOb-CrkI", // Container Security
  "av.im8.1": "nWF5FKQIC9c", // TLS and Certificates in Depth
  "av.im8.2": "IHtlRI7dzr0", // Nginx and Apache Configuration
  "av.im8.3": "DlD_xbK6CN8", // Reverse Proxies and Load Balancers
  "av.im8.5": "FVFvKlfQQVY", // Web Application Security and the OWASP Top 10
  "av.im8.7": "aUusmlfEMV8", // Web Performance and Troubleshooting
  "av.im8.8": "YZZ2VxtR1jI", // Web Authentication - Sessions, Cookies, JWT and OAuth
  "lang.sql.1.1": "hTsCFiTLorQ", // SQL: What Is SQL and a Database?
  "lang.sql.1.2": "mhhONIWh1mA", // SQL: SELECT and FROM: Your First Query
  "lang.sql.1.3": "7NknyDyrvdY", // SQL: WHERE: Filtering Rows
  "lang.sql.1.4": "UfM4bhu5QL4", // SQL: ORDER BY, LIMIT, OFFSET and DISTINCT
  "lang.sql.1.5": "XXgYG-1ZlQc", // SQL: Data Types and NULL Values
  "lang.sql.1.6": "Ai7lSN5riFw", // SQL: INSERT, UPDATE and DELETE
  "lang.sql.2.1": "Z6M-ww2XMiA", // SQL: CREATE TABLE: Primary Keys, Foreign Keys and Constraints
  "lang.sql.2.2": "jzw1LKDiRY4", // SQL: Database Normalization
  "lang.sql.2.3": "6GRRy2zZ8RU", // SQL: JOINs Explained
  "lang.sql.2.4": "Z9htrY3re4k", // SQL: GROUP BY, HAVING and Aggregate Functions
  "lang.sql.2.5": "jsUzrqxw_N0", // SQL: CASE Expressions
  "lang.sql.2.6": "GVK6F6E-YKQ", // SQL: Subqueries: IN, NOT IN, EXISTS
  "lang.sql.2.7": "RmQYdCyU1sQ", // SQL: Indexes: Make Queries Faster
  "lang.sql.3.1": "eP2drjICz0g", // SQL: CTEs: WITH and Recursive Queries
  "lang.sql.3.2": "5-s_OFOIYE0", // SQL: Window Functions
  "lang.sql.3.3": "RufHILtUA4U", // SQL: Views: Save Your Queries
  "lang.sql.3.4": "ryJ9UNuFAdo", // SQL: Stored Procedures
  "lang.sql.3.5": "WdQKj6w5RQs", // SQL: Transactions and Locking
  "lang.sql.3.6": "ZKfDsvS9X3k", // SQL: Database Security: Users, GRANT, REVOKE and Roles
  "lang.sql.3.7": "FA9X-ypGyUE", // SQL: Query Tuning and Execution Plans
  "lang.sql.3.8": "UVrH_tUS_uM", // SQL: Final Project: Build and Query a Bookshop Database
  "wireshark.0.1": "lJjsNJ8v58E", // Wireshark
  "wireshark.0.2": "xE8rrDP0gFc", // Wireshark
  "wireshark.0.3": "Xo43cMtIOMo", // Wireshark
  "wireshark.0.4": "hnNdYp9SR-I", // Wireshark
  "wireshark.0.5": "xaZk1H7w5pA", // Wireshark
  "wireshark.1.1": "3g0yxGgkHOs", // Wireshark
  "wireshark.1.2": "Oi38ph2Ua7g", // Wireshark
  "wireshark.1.3": "zrsB9E9MYMQ", // Wireshark
  "wireshark.1.4": "SxXr67M6QDY", // Wireshark
  "wireshark.1.5": "jLiIjQaBAN0", // Wireshark
  "wireshark.1.6": "nPv25wH3M6Y", // Wireshark
  "wireshark.2.w1": "6r8fg_lhO2Q", // Wireshark
  "wireshark.2.1": "xiKV4r55UYc", // Wireshark
  "wireshark.2.2": "B9OYX2FsZyk", // Wireshark
  "wireshark.2.3": "biSAikXhgOA", // Wireshark
  "wireshark.2.4": "8kp4I54E9m0", // Wireshark
  "wireshark.2.5": "g6oRjyqCHYc", // Wireshark
  "wireshark.2.6": "raaRE4B9HfU", // Wireshark
  "wireshark.2.x1": "OEkQZfpaQTY", // Wireshark
  "wireshark.2.x2": "P89lL9FbOjk", // Wireshark
  "wireshark.2.x3": "Qmk9TuEwYtI", // Wireshark
  "wireshark.2.x4": "a5y_CJ3gvJw", // Wireshark
  "wireshark.2.x5": "y5uI9eszs24", // Wireshark
  "packettracer.0.1": "I_oKIChVlqw", // Packet Tracer: What Is Cisco Packet Tracer? Free Download and Install
  "packettracer.0.2": "UhtIhPkRKLc", // Packet Tracer: Packet Tracer Interface Tour: Every Area Explained
  "packettracer.0.3": "py7kKoCZwyQ", // Packet Tracer: Your First Network: Connect Two PCs and Ping
  "packettracer.0.4": "-ovCO-73Y-A", // Packet Tracer: Build a Small Office LAN with a Switch
  "packettracer.0.5": "VQeh-5_EwnI", // Packet Tracer: Simulation Mode: Watch Your Packets Move (ARP and ICMP)
  "packettracer.0.6": "1kCb8kZTQ7k", // Packet Tracer: Add Wi-Fi: Wireless Router, WPA2 and Laptops
  "packettracer.0.7": "RbwWUn-vgY8", // Packet Tracer: Configure Your First DNS Server
  "packettracer.0.8": "G2YUzECkMLU", // Packet Tracer: Host a Website with a Web Server (HTTP + DNS)
  "packettracer.1.1": "AckSqrAgPfA", // Packet Tracer: Meet the Cisco Command Line (CLI): Modes and First Commands
  "packettracer.1.2": "uyAEXMBGSHo", // Packet Tracer: Configure and Secure a Cisco Switch (Passwords, Banner, SVI)
  "packettracer.1.3": "pNqUcKBjRDU", // Packet Tracer: Connect Two Networks with a Router (Default Gateway)
  "packettracer.1.4": "pT9Mf9R9KWQ", // Packet Tracer: Configure DHCP on a Cisco Router
  "packettracer.1.5": "lBqydIEx4Ok", // Packet Tracer: Split Your Network with VLANs
  "packettracer.1.6": "T6egWGFM4cc", // Packet Tracer: Static Routing: Connect Three Offices (ip route)
  "packettracer.1.7": "Kq5FsN4Q0u4", // Packet Tracer: Configure SSH on a Cisco Switch
  "packettracer.2.1": "KKc3z0ctDOw", // Packet Tracer: Router-on-a-Stick: Inter-VLAN Routing
  "packettracer.2.2": "f2G0_XfSRsA", // Packet Tracer: Dynamic Routing with OSPF (Single Area)
  "packettracer.2.3": "cTBY88B_1NM", // Packet Tracer: Control Traffic with ACLs (Standard and Extended)
  "packettracer.2.4": "kTvHF9KNjDg", // Packet Tracer: NAT and PAT: Share One Public IP
  "packettracer.2.5": "M64nrQuKPWQ", // Packet Tracer: Troubleshoot a Broken Network (Step-by-Step Method)
  "packettracer.2.6": "6TJgtcP1XJg", // Packet Tracer: Final Project, Part 1: Build a Company Network (VLANs, DHCP, DNS)
  "packettracer.2.7": "-hnLqUbgGAo", // Packet Tracer: Final Project, Part 2: Secure and Test (PAT, ACL, SSH)
  "im4.15": "keV7FK6YGLE", // ICMP, Ping and Tracert Explained
  "im4.10": "vEIQXzGTzFs", // What are NAT and VLANs?
  "av.im4.natvlan": "ozC1pUpuRGs", // NAT and VLAN Fundamentals Explained (Advanced Networking)
  "im3.14": "xM5UZDypWmA", // Linux Explained for Beginners
  "im3.13": "5paBuSF4d7I", // Your First Steps in Linux
  "im3.12": "gfmTXPaEIhI", // Linux Folders Made Simple
  "im3.1": "5FYXR-LvSTg", // Linux File System Structure
  "im3.9": "768ePDvHTFs", // Bash Fundamentals
  "im3.2": "cV5paWUustQ", // Linux Users and Groups
  "im3.3": "uQVB6t2ITxU", // Linux Permissions and Ownership
  "im3.5": "oJ3SoqrAVqg", // Package Management
  "im3.4": "PBNc2-gj4xc", // Linux Processes and Services
};

/* Web-version lessons (HTML pages inside the "lessons" folder), by lesson number.
   To add a lesson: put its folder in lessons/ and add a line here. */
const LESSON_PAGES = {
};

/* QUIZZES - one per lesson, each with its own style (type):
   mcq (multiple choice) | tf (true/false) | match (pairs) | order (arrange steps) | fill (type the answer)
   To add a quiz for another lesson, add an entry here. */
const QUIZZES = {
  "1": { type: "mcq", color: "#a78bfa", title: "Pick the right answer", items: [
    { q: "What does a computer do?", o: ["Takes input, processes it, gives output", "Only plays videos", "Only stores paper files", "Only connects to the internet"], a: 0 },
    { q: "Which one is an INPUT device?", o: ["Monitor", "Speaker", "Keyboard", "Printer"], a: 2 },
    { q: "Which of these is NOT a computer?", o: ["Smartphone", "Laptop", "Paper notebook", "Smartwatch"], a: 2 },
    { q: "What is the correct order of how a computer handles data?", o: ["Output, Process, Input", "Input, Process, Output", "Process, Output, Input", "Input, Output, Process"], a: 1 }
  ]},
  "2": { type: "tf", color: "#2dd4bf", title: "True or false?", items: [
    { q: "The CPU is often called the brain of the computer.", a: true },
    { q: "RAM keeps your files after you turn the computer off.", a: false },
    { q: "An SSD is usually faster than an HDD.", a: true },
    { q: "A monitor is an input device.", a: false },
    { q: "The motherboard connects all the main parts together.", a: true },
    { q: "Hardware means the parts you can physically touch.", a: true }
  ]},
  "3": { type: "match", color: "#fb923c", title: "Match each item with what it is", pairs: [
    ["Windows", "Operating system"],
    ["Google Chrome", "Application"],
    ["Antivirus", "Security software"],
    ["Driver", "Lets the OS talk to hardware"],
    ["Firmware", "Software stored on a hardware chip"]
  ]},
  "4": { type: "order", color: "#60a5fa", title: "Put the steps in the right order", steps: [
    "You double-click an app",
    "The program is copied from storage into RAM",
    "The CPU fetches instructions from RAM",
    "The CPU executes the instructions",
    "The result appears on the screen"
  ]},
  "5": { type: "fill", color: "#4ade80", title: "Type the answer", items: [
    { q: "A single 0 or 1 is called a ...", a: ["bit"] },
    { q: "How many bits are in one byte?", a: ["8", "eight"] },
    { q: "The binary number 101 equals what in decimal?", a: ["5", "five"] },
    { q: "The decimal number 10 equals what in binary?", a: ["1010"] },
    { q: "Name a standard that gives every letter a number (A = 65).", a: ["ascii", "unicode"] }
  ]}
};

/* LABS - hands-on lab description per lesson (labs are for subscribers later) */
const LABS = {
  "im12.lab": { title: "Lab: Use AI to Solve a Real IT Problem", text: "Pick a real IT problem (a failing script, a confusing error or a ticket to answer). Ask an AI assistant with a clear prompt, check its answer against the official documentation, test the fix in a safe place, and write down what the AI got right and wrong." },
  "im4.lab": { title: "Lab: Build and Test Your Own Small Network", text: "Set up a small network with Cisco Packet Tracer or two virtual machines: give each device an IP address, check it with ipconfig/ip a, test with ping and tracert, look at the ARP table and watch DHCP and DNS at work." },
  "im2.lab": { title: "Lab: Install Windows and Set It Up Like an Admin", text: "Install Windows in a virtual machine, create local users and groups, share a folder with the right NTFS permissions, check services and Event Viewer, and run your first CMD and PowerShell commands." },
  "im3.lab": { title: "Lab: Install Linux and Manage Your First Server", text: "Install Ubuntu or another Linux in a virtual machine, move around the file system, create users and set permissions, install software with the package manager and manage running processes." },
  "im5.lab": { title: "Lab: Install Active Directory and Build Your First Domain", text: "Install Windows Server, promote it to a domain controller, create OUs, users and groups, join a Windows PC to the domain and apply a simple Group Policy." },
  "im8.lab": { title: "Lab: Create Your Own Website and Put It Online", text: "Build a simple page with HTML, CSS and JavaScript, host it on a web server (or a free hosting service), turn on HTTPS and check the requests with your browser's developer tools." },
  "im10.lab": { title: "Lab: Create Your First Virtual Machine and Container", text: "Install VirtualBox or Hyper-V, create a virtual machine with its own virtual network and disk, take a snapshot, then install Docker and run your first container." },
  "im7.lab": { title: "Lab: Create Your First Database and Run SQL Queries", text: "Install a database (for example MySQL or SQLite), create tables, insert data, run SELECT queries with WHERE, JOIN and ORDER BY, and make a backup." },
  "im11.lab": { title: "Lab: Create Your First Cloud Resources", text: "Open a free cloud account (Azure, AWS or Google Cloud), create a virtual machine and a storage bucket, set access permissions, check the costs and delete everything at the end." },
  "im9.lab": { title: "Lab: Secure a Computer and Investigate an Alert", text: "Harden a Windows or Linux virtual machine (updates, firewall, strong passwords, MFA), then look through its logs to find failed logins and write a short incident note." },
  "5.5.2": { title: "Practical troubleshooting scenarios", text: "Real support cases step by step: a user can't print, Wi-Fi drops, Outlook won't open, a PC is slow. Find the cause, fix it and write the ticket." },
  "5.5.4": { title: "Practical troubleshooting scenarios", text: "Work a ticket from start to finish: talk to the user, decide when to escalate, write clear notes and close it the right way." },
  "56": { title: "Real-World IT Scenarios", text: "Practical support cases and workplace situations: handle tickets, talk to users and decide priorities like a real IT team." },
  "1": { title: "Input, Process, Output", text: "Type any number into the input box, watch the processor work, and see which emoji comes out. Then find the secret rule." },
  "2": { title: "3D hardware teardown", text: "Explore 20 computer parts in 3D: inside the PC, storage and peripherals. Click a part, turn it around and learn what it does." },
  "3": { title: "Build the software stack", text: "Drag the layers into place: hardware, BIOS/UEFI, drivers, operating system, applications. Then press Power On and watch the layers work together." },
  "4": { title: "Build your PC", text: "Drag the CPU, fan, RAM, SSD and graphics card onto the motherboard, then mount the board and power supply in the case and power on." },
  "5": { title: "Binary name tag", text: "Use an ASCII table to turn your name into binary, then decode a friend's message back into letters." }
};

/* Interactive labs (web pages inside the "labs" folder), by lesson number.
   Lessons without a page here show only the lab description for now. */
const LAB_PAGES = {
  "1": "labs/lab1/index.html",
  "2": "labs/lab2/index.html",
  "3": "labs/lab3/index.html",
  "4": "labs/lab4/index.html"
};

/* Small 3D-style icon for each lesson (an emoji on a glossy tile in the level colour).
   Change any icon by editing the emoji here. */
const ICONS = {
  "0.1":"👋","0.2":"💡","0.3":"🧑‍💼","0.4":"🎯",
  "1":"💻","2":"🔩","3":"🪟","4":"⚙️","5":"🔢","58":"🧮",
  "6":"🖥️","7":"🗂️","8":"🧠","9":"🚀","10":"🟦","11":"🐧","12":"🍎","13":"📱","14":"⚖️",
  "15":"🌐","n3.2":"🧭","n3.6":"🕸️","16":"📡","17":"📍","51":"🗂️","18":"✂️","19":"🏷️","20":"📖","21":"🎫","22":"📦","23":"🚪","24":"🔀","25":"📶","26":"🛠️",
  "27":"🛡️","28":"☠️","29":"🦠","30":"🎣","31":"🔑","32":"🪪","33":"🔺","34":"🧱","35":"🔐","36":"⚠️","37":"🚨",
  "38":"🏢","39":"👥","40":"🔒","41":"🗃️","42":"🧰","43":"🧑‍💻","44":"📜","45":"⬇️","46":"⌨️","47":"🤖","48":"📈","49":"💾","50":"🧊"
};

/* ---------- Cybersecurity track: Level 7 (career skills) and Level 8 (real attack practice) ----------
   Choose Cybersecurity in Level 6, then continue here. Edit names and topics freely. */
const LEVEL7 = { id: "l7", desc: "Career skills for Analyst, Pentester and Security Engineer.", name: "Stage 3", title: "Cybersecurity Career Skills", color: "#fb7185" };
const LEVEL8 = { id: "l8", desc: "Practise real attack chains safely in guided labs.", name: "Stage 4", title: "Real Attack Practice", color: "#ef4444" };

const TRACKS = {
  l7: [
    { name: "Security Analyst", color: "#60a5fa", blurb: "Detect, investigate and respond to attacks as a SOC analyst.", paths: [
      { name: "SOC Level 1", topics: ["Alerts and triage", "Phishing analysis", "SIEM basics and log searching", "Endpoint and network monitoring", "Writing an incident report"] },
      { name: "SOC Level 2", topics: ["Threat hunting", "Detection engineering and rules", "Malware triage", "Threat intelligence", "Escalation and response playbooks"] },
      { name: "Advanced Endpoint Investigations", topics: ["Windows and Linux artifacts", "Process and persistence analysis", "EDR investigations", "Timeline building", "Memory basics"] },
      { name: "Windows Incident Response and Forensics", topics: ["Event logs and registry", "Disk and memory acquisition", "Lateral movement evidence", "Containment and recovery", "Forensic reporting"] },
      { name: "Defending Azure", topics: ["Microsoft Entra ID security", "Defender and Sentinel basics", "Azure logging", "Detecting cloud attacks", "Hardening Azure resources"] }
    ]},
    { name: "Penetration Tester", color: "#f472b6", blurb: "Think like an attacker to find weaknesses before real attackers do.", paths: [
      { name: "Junior Penetration Tester", topics: ["Penetration testing process and rules", "Recon and enumeration", "Scanning and vulnerability assessment", "Exploitation basics", "Privilege escalation", "Reporting findings"] },
      { name: "Web Application Pentesting", topics: ["How web apps work", "Injection and XSS", "Authentication and session flaws", "Access control bugs", "APIs", "Writing a web test report"] },
      { name: "Web Application Red Teaming", topics: ["Advanced web exploitation", "Chaining vulnerabilities", "Business logic abuse", "Bypassing defenses", "Reporting at professional level"] },
      { name: "Red Teaming", topics: ["Adversary emulation", "Initial access", "Active Directory attacks", "Command and control basics", "Evading detection", "Full operation planning"] }
    ]},
    { name: "Security Engineer", color: "#4ade80", blurb: "Build and automate security into systems, pipelines and the cloud.", paths: [
      { name: "Security Engineer", topics: ["Secure architecture", "Hardening systems and networks", "Identity and access management", "Security tooling and automation", "Vulnerability management"] },
      { name: "DevSecOps", topics: ["Secure CI/CD pipelines", "Code and dependency scanning", "Container and Kubernetes security", "Secrets management", "Infrastructure as code security"] },
      { name: "Defending AWS", topics: ["AWS IAM security", "Logging with CloudTrail and GuardDuty", "Network and storage security", "Detecting cloud attacks", "Incident response in AWS"] }
    ]},
    { name: "AI Security", color: "#a78bfa", blurb: "Secure AI systems and understand how they get attacked.", paths: [
      { name: "AI Security", topics: ["How AI and LLM systems work", "Prompt injection", "Data and model risks", "Securing AI applications", "AI in defence"] },
      { name: "Agentic AI Security", topics: ["How AI agents use tools", "Excessive permissions and tool abuse", "Indirect prompt injection", "Guardrails and monitoring", "Safe agent design"] }
    ]}
  ],
  l8: [
    { name: "Attack Chains", color: "#ef4444", blurb: "Follow a real attack from the first click to the final damage, inside a safe lab.", paths: [
      { name: "Phishing to Ransomware", topics: ["A phishing email lands", "Initial foothold on a workstation", "Spreading through the network", "Encryption and the ransom note", "How each step could have been stopped"] },
      { name: "Web Application Breach", topics: ["Finding the weak page", "Exploiting it", "Stealing data", "Reading the logs afterwards", "Fixing the root cause"] },
      { name: "Active Directory Takeover", topics: ["From one user to domain admin", "Credential attacks", "Lateral movement", "Persistence", "Detection and cleanup"] },
      { name: "Cloud Account Compromise", topics: ["Leaked keys", "Abusing cloud permissions", "Data exposure", "Detecting it in cloud logs", "Locking it down"] }
    ]},
    { name: "Red vs Blue", color: "#fb923c", blurb: "Play both sides: attack the lab, then defend it.", paths: [
      { name: "Attack Day", topics: ["Plan the attack", "Break into a practice network", "Move and collect proof", "Document what you did"] },
      { name: "Defense Day", topics: ["Spot the attack in the logs", "Contain the damage", "Remove the attacker", "Harden what was weak"] },
      { name: "Purple Team Exercise", topics: ["Attack and detect together", "Tune detections", "Measure what you missed", "Improve the defence"] },
      { name: "Incident Response War Room", topics: ["A live incident scenario", "Triage under time pressure", "Decisions and communication", "Post-incident review"] }
    ]},
    { name: "Capstone", color: "#fbbf24", blurb: "Prove everything you learned.", paths: [
      { name: "Final Challenge", topics: ["A full attack and defence scenario", "Your report", "Review and feedback"] },
      { name: "Build Your Portfolio", topics: ["Choose your best work", "Write clear case studies", "Prepare for interviews"] }
    ]}
  ]
};

/* Advanced level: the same 9 modules as Intermediate. Lessons already published are collected from SPEC_LESSONS; new ones are added below. */
const ADV_NEW = {"im4": {"tag": "NX", "title": "Addressing, Services and Modern Networks", "keep": [["im4.37", "Network Architectures: Three-Tier, Spine-Leaf and SOHO"], ["im4.39", "Network Rooms, Racks and Power: PoE, UPS and Cooling"], ["im4.40", "Network Documentation, IPAM and Change Management"]], "lessons": [[1, "VLSM and Address Planning"], [2, "Route Selection"], [3, "IPv6 Transition"], [4, "DHCP Relay and IPv6 SLAAC"], [5, "DNS Zones, Secure DNS and NTP"], [6, "SDN, SD-WAN and VXLAN"], [7, "Zero Trust, SASE and Infrastructure as Code"], [8, "Availability, RTO/RPO and DR Sites"], [9, "Cisco Device Commands"]]}, "im2": {"tag": "AWN", "lessons": [[1, "Windows Server Roles and Features"], [2, "DNS and DHCP on Windows Server"], [3, "Advanced PowerShell Scripting"], [4, "PowerShell Remoting and Automation"], [5, "Windows Performance Monitoring"], [6, "Windows Security Hardening"], [7, "Windows Server Backup and Recovery"], [8, "Troubleshooting Windows Boot and Startup Problems"], [9, "Endpoint Management with Intune and MDM"], [10, "Windows Deployment, Imaging and Autopilot"]]}, "im5": {"tag": "AAD", "lessons": [[1, "Active Directory Sites and Replication"], [2, "FSMO Roles"], [3, "Advanced Group Policy Design and Troubleshooting"], [4, "Kerberos in Depth"], [5, "Active Directory Security and Tiered Administration"], [6, "Hybrid Identity with Microsoft Entra ID Connect"], [7, "Active Directory Backup and Disaster Recovery"]]}, "im8": {"tag": "AWB", "lessons": [[1, "TLS and Certificates in Depth"], [2, "Nginx and Apache Configuration"], [3, "Reverse Proxies and Load Balancers"], [4, "Caching and CDNs"], [5, "Web Application Security and the OWASP Top 10"], [6, "HTTP/2 and HTTP/3"], [7, "Web Performance and Troubleshooting"], [8, "Web Authentication: Sessions, Cookies, JWT and OAuth"]]}, "im10": {"tag": "AVC", "lessons": [[1, "VMware vSphere and Hyper-V Administration"], [2, "Live Migration and High Availability for Virtual Machines"], [3, "Docker Images and Dockerfiles"], [4, "Docker Networking and Volumes"], [5, "Docker Compose"], [6, "Kubernetes Fundamentals"], [7, "Container Security"]]}, "im7": {"tag": "ADB", "lessons": [[1, "Advanced SQL: Joins, Subqueries and Window Functions"], [2, "Indexes and Query Optimization"], [3, "Transactions, ACID and Locking"], [4, "Database Replication and High Availability"], [5, "Database Security and Auditing"], [6, "NoSQL Databases in Practice"], [7, "Backup Strategies and Point-in-Time Recovery"], [8, "ETL and Data Pipelines"], [9, "Data Warehouses and Data Lakes in Practice"], [10, "Data Analysis and Dashboards with Power BI"]]}, "im11": {"tag": "ACL", "lessons": [[1, "Cloud Identity and Access Management"], [2, "Infrastructure as Code with Terraform"], [3, "Cloud Monitoring and Logging"], [4, "Cloud High Availability and Disaster Recovery"], [5, "Serverless Computing"], [6, "Containers in the Cloud"], [7, "Cloud Cost Management (FinOps)"], [8, "Cloud Security Posture Management"], [9, "Cloud Networking: VPC, NFV and Cloud Gateways"]]}, "im3": {"tag": "ALX", "title": "Linux Administration in Depth", "lessons": [[1, "Bash Shell Scripting"], [2, "Scheduling Tasks with cron and systemd Timers"], [3, "Disks, Partitions, LVM and Mounting"], [4, "Linux Firewalls: ufw, firewalld and iptables"], [5, "Linux Security Hardening: sudo, SSH Keys and SELinux"], [6, "Running Web and Database Servers on Linux"], [7, "Linux Performance Monitoring"], [8, "Backup and Restore with tar and rsync"]]}, "im9": {"tag": "ASC", "title": "Security Operations and Defense", "lessons": [[1, "The Cyber Kill Chain and MITRE ATT&CK"], [2, "Phishing Analysis: Headers, Links and Attachments"], [3, "Malware Types and Basic Malware Analysis"], [4, "Endpoint Detection and Response (EDR)"], [5, "Network Attacks and How to Detect Them"], [6, "Threat Intelligence and Indicators of Compromise (IOCs)"], [7, "Vulnerability Management and CVSS Scores"], [8, "Identity and Access Management: SSO, MFA and PAM"], [9, "Threat Hunting Basics"], [10, "Digital Forensics Basics"], [11, "Ethical Hacking Methodology and Rules of Engagement"], [12, "Security Frameworks: NIST CSF, ISO 27001 and CIS Controls"], [13, "Governance, Risk and Compliance (GRC)"], [14, "Lab: Investigate a Phishing Incident from Alert to Report"]]}};
const ADV_FROM_SPEC = {
  im12: ["AI for IT Support and Administration", "AI in Security Operations", "AI Cloud Services", "Building with AI", "AI Governance and Safety"],
  im4: ["Switching Technologies", "Routing Technologies", "Network Security", "Troubleshooting and Monitoring", "High Availability"],
  im3: ["Linux Server"],
  im9: ["SIEM and Incident Response"]
};
const ADV_SEC_NAME = { "Switching Technologies": "Advanced Switching", "Routing Technologies": "Advanced Routing", "Troubleshooting and Monitoring": "Troubleshooting" };
const ADV_TITLE = { im4: "Advanced Networking", im5: "Active Directory", im8: "Web Technologies", im7: "Database Administration", im12: "Artificial Intelligence", im11: "Cloud Computing" };
/* lessons moved here from the Intermediate level (keys unchanged, so videos, quizzes and progress stay) */
const ADV_EXTRA = { im9: { title: "Security Monitoring", tag: "MON", rows: [["im9.6", "Security Monitoring and Logging"]] }, im4: { title: "Subnetting and Addressing", tag: "SN", rows: [["im4.21", "Subnetting Practice"], ["im4.22", "ARP and Default Gateway"], ["im4.35", "IPv6 Addressing in Depth"], ["av.im4.dhcp", "DHCP and the DORA Process"], ["av.im4.natvlan", "NAT and VLAN Fundamentals"], ["av.im4.dns", "DNS Resolution"], ["av.im4.ttl", "DNS TTL and Caching"], ["av.im4.rec", "DNS Records"]] } };
const ADVANCED_LEVELS = INTERMEDIATE_LEVELS.map(function (lv) {
  var rows = [], sections = [];
  if (ADV_EXTRA[lv.id]) { var ex = ADV_EXTRA[lv.id]; sections.push({ title: ex.title, from: 0 }); ex.rows.forEach(function (r, k) { LBL[r[0]] = ex.tag + "." + (k + 1); rows.push(r); }); }
  (ADV_FROM_SPEC[lv.id] || []).forEach(function (n) { if (SPEC_LESSONS[n]) { sections.push({ title: ADV_SEC_NAME[n] || n, from: rows.length }); SPEC_LESSONS[n].lessons.forEach(function (r) { rows.push(r); }); } });
  if (ADV_NEW[lv.id] && ADV_NEW[lv.id].title && sections.length) sections.push({ title: ADV_NEW[lv.id].title, from: rows.length });
  if (ADV_NEW[lv.id]) ADV_NEW[lv.id].lessons.forEach(function (r) { var key = "av." + lv.id + "." + r[0]; LBL[key] = ADV_NEW[lv.id].tag + "." + r[0]; rows.push([key, r[1]]); });
  if (ADV_NEW[lv.id] && ADV_NEW[lv.id].keep) ADV_NEW[lv.id].keep.forEach(function (r, k) { LBL[r[0]] = ADV_NEW[lv.id].tag + "." + (ADV_NEW[lv.id].lessons.length + k + 1); rows.push(r); });   // lessons moved up from Intermediate keep their key, video and progress
  var t = ADV_TITLE[lv.id] || lv.title.replace(/^Intermediate /, "");
  return { id: "adv-" + lv.id, name: "Advanced Module " + (INTERMEDIATE_LEVELS.indexOf(lv) + 1), title: t, color: lv.color, desc: "Go deeper in " + t + ".", lessons: rows, sections: sections.length > 1 ? sections : [] };
});
/* Advanced Module 2: Operating System Internals (between Networking and the Windows / Linux split).
   Same lessons as the "Operating System Internals" path of the Systems Engineering specialization, so progress is shared. */
(function () {
  var S = SPEC_LESSONS["Operating System Internals"]; if (!S) return;
  ADVANCED_LEVELS.splice(1, 0, { id: "adv-im1", title: "Operating System Internals", color: "#2dd4bf",
    desc: "How an operating system works inside: the kernel, processes, threads, memory, scheduling and system calls.", lessons: S.lessons, sections: [] });
  /* Advanced Module 12: DevOps and Automation (prepares for DevOps, Kubernetes, IaC, SRE and developer specializations) */
  var DEV = ["Git Fundamentals: Commits, History and Undo", "GitHub: Branches, Merges and Pull Requests", "Python Scripting for IT Automation", "YAML and JSON for Configuration",
    "CI/CD Pipelines with GitHub Actions", "Configuration Management with Ansible", "Monitoring and Observability: Metrics, Logs and Traces", "SRE Basics: SLIs, SLOs and Postmortems",
    "Lab: Automate a Deployment with Git and CI/CD"];
  ADVANCED_LEVELS.push({ id: "adv-dev", title: "DevOps and Automation", color: "#a78bfa",
    desc: "Version control, scripting, pipelines and monitoring: the base for DevOps, cloud and developer careers.",
    lessons: DEV.map(function (t, k) { var key = "av.dev." + (k + 1); LBL[key] = "DEV." + (k + 1); return [key, t]; }), sections: [] });
  /* Advanced keeps what every specialist needs; lessons for one specialization are only on that specialization's path */
  var DROP = ["nw.sw.4", "nw.sw.5", "nw.sw.6", "nw.rt.3", "nw.rt.4", "nw.rt.7", "nw.rt.5", "nw.rt.8", "nw.rt.6", "av.im4.2", "nw.ns.4", "nw.ns.6", "nw.tr.4", "nw.tr.5", "nw.ha.1", "nw.ha.2", "nw.ha.3", "av.im4.8", "av.im4.ttl", "av.im4.5", "av.im4.3", "av.im4.4", "av.im4.6", "av.im4.7", "av.im4.9", "av.im2.4", "av.im2.9", "av.im2.10", "av.im3.6", "av.im5.1", "av.im5.2", "av.im5.7", "av.im8.4", "av.im8.6", "av.im10.2", "av.im7.4", "av.im7.8", "av.im7.9", "av.im7.10", "ai.it.3", "ai.sec.1", "ai.sec.2", "ai.sec.3", "ai.sec.5", "ai.cl.1", "ai.cl.2", "ai.cl.3", "ai.cl.4", "ai.cl.5", "ai.b.3", "ai.b.5", "ai.g.3", "ai.g.4", "av.im11.8", "av.im9.9", "av.im9.10", "av.im9.11", "av.dev.6", "av.dev.8"];
  ADVANCED_LEVELS.forEach(function (l) {
    var keep = [], map = {};
    l.lessons.forEach(function (r, i) { map[i] = keep.length; if (DROP.indexOf(r[0]) < 0) keep.push(r); });
    map[l.lessons.length] = keep.length;
    var secs = (l.sections || []).map(function (s) { return { title: s.title === "Addressing, Services and Modern Networks" ? "Planning and Real-World Networks" : s.title, from: map[s.from] }; });
    secs = secs.filter(function (s, i) { var next = i + 1 < secs.length ? secs[i + 1].from : keep.length; return next > s.from; });
    l.lessons = keep; l.sections = secs.length > 1 ? secs : [];
  });
  Object.keys(SPEC_LESSONS).forEach(function (n) { var s = SPEC_LESSONS[n]; s.lessons.forEach(function (r, k) { if (DROP.indexOf(r[0]) >= 0) LBL[r[0]] = s.tag + "." + (k + 1); }); });
  ADVANCED_LEVELS.forEach(function (l, i) { l.name = "Advanced Module " + (i + 1); l.lbl = function (k) { return "A.M" + (i + 1) + "." + (k + 1); }; });   // Advanced numbers its lessons A.M1.1 ... (the same lesson keeps its own label on a specialization page)
})();
