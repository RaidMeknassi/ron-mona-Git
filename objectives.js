/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Objectives: LEVEL_OBJECTIVES[levelId] = list of goals for the whole level (shown above its lessons),
   LESSON_OBJECTIVES[lessonKey] = one goal for that lesson (shown above the lesson).
   Written from lesson titles: edit freely. A lesson without an entry gets a general goal from its title. */
const LEVEL_OBJECTIVES = {
 "l0": [
  "Explain what IT is and how it touches everyday life",
  "Name the main IT careers and what each person does",
  "Decide which direction you want to explore first"
 ],
 "l1": [
  "Name the main parts of a computer and what each one does",
  "Tell hardware and software apart",
  "Explain how a computer turns input into output",
  "Understand how computers store information as 0s and 1s"
 ],
 "l2": [
  "Explain what an operating system does",
  "Recognise Windows, Linux and mobile operating systems",
  "Choose the right operating system for a job"
 ],
 "l3": [
  "Understand what networks are and learn the basic terminology",
  "Recognise network types (LAN, WAN, WLAN, PAN, MAN), common network devices and topologies",
  "Understand basic addressing with IP and MAC addresses and the OSI model"
 ],
 "l4": [
  "Explain what cybersecurity protects and why it matters",
  "Recognise common cyber threats and attacks",
  "Build strong passwords and turn on multi-factor authentication",
  "Follow basic security best practices every day"
 ],
 "l5": [
  "Prepare for your first IT job search",
  "Use LinkedIn, Glassdoor and Indeed to find and research jobs",
  "Understand what a normal day in an IT company looks like",
  "Be ready to apply for Help Desk / IT Support roles"
 ],
 "l55": [
  "Describe the role of an IT support technician",
  "Troubleshoot problems with a clear step-by-step method",
  "Explain ITSM and ITIL and why ticketing matters",
  "Handle tickets in ServiceNow and Jira Service Management",
  "Work in a professional way with users"
 ],
 "l54": [
  "Use chat and meeting tools like Slack and Zoom for support work",
  "Connect to a user's computer with remote tools",
  "Pick the right remote tool (RDP, TeamViewer, AnyDesk) for each situation"
 ],
 "l52": [
  "Explain what Microsoft 365 includes",
  "Support users with Outlook, Teams, OneDrive and SharePoint",
  "Fix the most common Microsoft 365 problems"
 ],
 "l56": [
  "Explain technical problems in plain words and listen to users",
  "Stay calm with frustrated users and write clear tickets and emails",
  "Manage your time, work in a team and escalate at the right moment"
 ],
 "l53": [
  "Support users with Gmail, Drive, Meet and Docs",
  "Help with account and password problems",
  "Fix common Google Workspace problems in real support scenarios"
 ],
 "im4": [
  "Understand how devices communicate and exchange information",
  "Work with IP addresses (IPv4 and IPv6) and understand subnetting fundamentals",
  "Explain ARP and the default gateway, DHCP, DNS, TCP/UDP, ports and ICMP",
  "Explain NAT, VLANs and the OSI model in depth"
 ],
 "im2": [
  "Manage users, groups, permissions and file sharing in Windows",
  "Control services, processes, the registry and updates",
  "Read event logs to find problems",
  "Work confidently in CMD and PowerShell"
 ],
 "im3": [
  "Take your first steps in the Linux terminal and Bash",
  "Understand the Linux file system, users and permissions",
  "Manage processes, services and software packages"
 ],
 "im5": [
  "Explain what Active Directory is and how a domain is built",
  "Manage users, groups, OUs and Group Policy",
  "Understand how Kerberos and LDAP sign people in"
 ],
 "im8": [
  "Explain how the web works from browser to server",
  "Read basic HTML, CSS and JavaScript",
  "Understand HTTPS, web servers and APIs"
 ],
 "im10": [
  "Explain virtualization and why companies use it",
  "Run virtual machines and virtual networks",
  "Understand containers and how Docker works"
 ],
 "im7": [
  "Explain what a database is and how data is organised in tables",
  "Write basic SQL queries",
  "Understand keys, relationships and backups"
 ],
 "im12": [
  "Explain what AI, machine learning and large language models are",
  "Write good prompts and recognise hallucinations and bias",
  "Use AI at work safely, without leaking private data"
 ],
 "im11": [
  "Explain the main cloud ideas and service models (IaaS, PaaS, SaaS)",
  "Understand cloud networking and storage",
  "Know the basics of Azure, AWS and Google Cloud and how cloud security is shared"
 ],
 "im9": [
  "Explain the CIA triad and basic security principles",
  "Understand authentication, access control, encryption and firewalls",
  "Find vulnerabilities and watch systems with logs and monitoring"
 ],
 "adv-im4": [
  "Use subnet masks and CIDR to plan and calculate subnets",
  "Troubleshoot ARP and default gateway problems",
  "Configure and troubleshoot VLANs, trunks, STP, OSPF, EIGRP and BGP",
  "Secure, monitor and troubleshoot a real network",
  "Keep networks available with HSRP/VRRP, redundant links and failover"
 ],
 "adv-im2": [
  "Manage Windows Server roles, DNS and DHCP",
  "Automate administration with advanced PowerShell",
  "Monitor, secure, back up and troubleshoot Windows systems"
 ],
 "adv-im3": [
  "Administer Linux servers, networking, logs and SSH",
  "Explain how the kernel, processes, memory and file systems work"
 ],
 "adv-im5": [
  "Explain how Active Directory replicates and who holds the FSMO roles",
  "Design and troubleshoot Group Policy and Kerberos",
  "Secure, back up and recover Active Directory, and connect it to the cloud"
 ],
 "adv-im8": [
  "Configure HTTPS, web servers, proxies and caching",
  "Explain the main web vulnerabilities and how to prevent them",
  "Measure and fix web performance problems"
 ],
 "adv-im10": [
  "Administer virtualization platforms and keep virtual machines available",
  "Build and run multi-container applications with Docker",
  "Explain Kubernetes basics and secure containers"
 ],
 "adv-im7": [
  "Write advanced SQL and optimize slow queries",
  "Explain transactions, locking, replication and high availability",
  "Secure, back up and restore databases"
 ],
 "adv-im12": [
  "Use AI for IT support, security operations and automation",
  "Use Azure, AWS and Google Cloud AI services and build simple AI apps",
  "Apply privacy rules, the EU AI Act and a company AI policy"
 ],
 "adv-im11": [
  "Manage identities, monitoring and recovery in the cloud",
  "Deploy cloud resources as code",
  "Control cloud cost and security posture"
 ],
 "adv-im9": [
  "Use a SIEM to detect incidents",
  "Follow incident detection and response steps"
 ]
};
const LESSON_OBJECTIVES = {
 "1": "Explain what a computer is and name what it does with data.",
 "2": "Name the main hardware parts (CPU, RAM, storage) and what each one does.",
 "3": "Tell system software from application software and explain why a computer needs both.",
 "4": "Follow the input, process, storage and output cycle of a computer.",
 "5": "Explain bits and bytes and how text, pictures and sound become numbers.",
 "6": "Explain what an operating system does and name the common ones.",
 "10": "Describe what Windows is and where it is used.",
 "11": "Describe what Linux is and why servers use it.",
 "13": "Recognise mobile operating systems (Android, iOS) and other systems.",
 "15": "Explain what a network is and why we build one.",
 "16": "Name the main network devices (router, switch, access point) and what each one does.",
 "17": "Tell IP addresses from MAC addresses and say what each is used for.",
 "27": "Explain what cybersecurity is and what it protects.",
 "28": "Recognise common threats such as phishing, malware and ransomware.",
 "31": "Create a strong password and explain how multi-factor authentication protects you.",
 "51": "Name the 7 OSI layers and describe what happens at each one.",
 "52": "Apply simple security habits at work and at home.",
 "54": "Find entry-level IT jobs and prepare your first application.",
 "55": "Describe what a normal workday in an IT company looks like.",
 "57": "Explain what ITSM and ITIL are and why companies use them.",
 "58": "Convert between binary and decimal numbers.",
 "0.2": "Explain what information technology is and where you see it every day.",
 "0.3": "Name the main IT careers and what each one does.",
 "5.5.1": "Describe what an IT support technician does and what skills the job needs.",
 "5.5.2": "Troubleshoot a problem using clear steps: identify, test, fix and confirm.",
 "5.5.3": "Explain what remote support tools are and when to use them.",
 "5.5.4": "Work with users in a professional way: communicate, document and escalate.",
 "servicenow.0.1": "Explain what ServiceNow is and how a support agent uses it.",
 "servicenow.0.2": "Tell an incident from a service request, and create, update and resolve each.",
 "servicenow.0.3": "Set up your free Personal Developer Instance (PDI) and find answers in the Knowledge Base.",
 "jira.0.1": "Explain what Jira Service Management is and who uses it.",
 "jira.0.2": "Explain service projects, queues and requests and how they connect.",
 "jira.0.3": "Create your own free Jira Cloud site to practise in.",
 "jira.0.4": "Open, work on and close your first request in Jira Service Management.",
 "slack.0.1": "Use Slack channels, messages and notifications for support work.",
 "zoom.0.1": "Host and join Zoom meetings and help users with common Zoom problems.",
 "rdp.0.1": "Connect to another Windows computer with Remote Desktop (RDP).",
 "teamviewer.0.1": "Connect to a user's computer with TeamViewer to help them.",
 "anydesk.0.1": "Connect to a user's computer with AnyDesk to help them.",
 "microsoft365.0.1": "Explain what Microsoft 365 includes and what the admin center is for.",
 "microsoft365.0.2": "Help users with Outlook mail and calendar problems.",
 "microsoft365.0.3": "Support users with Teams chat, meetings and calls.",
 "microsoft365.0.4": "Fix OneDrive sync problems and explain file sharing.",
 "microsoft365.0.5": "Explain SharePoint sites, libraries and permissions.",
 "microsoft365.0.6": "Fix the ten most common Microsoft 365 issues users report.",
 "linkedin.0.1": "Build a strong LinkedIn profile and search for entry-level IT jobs.",
 "glassdoor.0.1": "Research companies, salaries and reviews on Glassdoor before you apply.",
 "indeed.0.1": "Search, filter and apply for IT jobs on Indeed.",
 "servicenow.1.1": "Describe the ServiceNow platform and its main capabilities.",
 "servicenow.1.2": "Explain applications, plugins and basic instance configuration.",
 "servicenow.1.3": "Tell personalization from customization and use the different interfaces.",
 "servicenow.1.4": "Use lists, filters, tags and forms to find and edit records.",
 "servicenow.1.5": "Configure forms and use templates.",
 "servicenow.1.6": "Manage tasks and use visual task boards.",
 "servicenow.1.7": "Build simple reports and dashboards.",
 "servicenow.1.8": "Set up notifications so the right people are told at the right time.",
 "servicenow.1.9": "Explain how knowledge articles are created, approved and used.",
 "servicenow.1.10": "Describe the service catalog and how catalog items work.",
 "servicenow.1.11": "Explain what Workflow Studio and Virtual Agent do.",
 "servicenow.1.12": "Explain tables, fields and the data schema.",
 "servicenow.1.13": "Manage users, groups and roles and explain access control.",
 "servicenow.1.14": "Explain data import, the CMDB and CSDM.",
 "servicenow.1.15": "Explain Security Center and the shared responsibility model.",
 "servicenow.1.16": "Tell UI policies from business rules and know when to use each.",
 "servicenow.1.17": "Explain update sets and the basics of ServiceNow scripting.",
 "servicenow.1.x1": "Understand how the CSA exam is built and how to prepare for it.",
 "servicenow.1.x2": "Check yourself against every CSA exam objective.",
 "im2.1": "Describe what a Windows administrator does and which tools they use.",
 "im2.2": "Create and manage local users and groups using least privilege.",
 "im2.3": "Set NTFS and share permissions and predict the result.",
 "im2.4": "Manage Windows services and processes with Task Manager and services.msc.",
 "im2.13": "Explain what the registry is and how keys and values are organised.",
 "im2.5": "Use regedit, msconfig and system properties to change system settings.",
 "im2.6": "Open Event Viewer and find the cause of a problem in the logs.",
 "im2.7": "Fix common Windows Update problems step by step.",
 "im2.14": "Explain the difference between CMD and PowerShell and when to use each.",
 "im2.15": "Practise the same everyday tasks in CMD and in PowerShell side by side: navigating folders, listing and copying files, checking network settings, viewing processes and services.",
 "im2.8": "Move around the file system and manage files with CMD commands.",
 "im2.10": "Use PowerShell cmdlets and the pipeline to find and manage things.",
 "im4.12": "Describe what each OSI layer does and which protocols and devices belong to it.",
 "im4.13": "Read an IPv4 address and subnet mask and tell private ranges from public ones.",
 "im4.14": "Explain what a MAC address is and how switches and ARP use it.",
 "im1.1": "Explain what the kernel is and how programs use it through system calls.",
 "n3.2": "Explain and use these ideas: LAN, WAN, WLAN, PAN, MAN.",
 "im4.2": "Explain and use these ideas: Subnet masks, prefix notation, network and host portions.",
 "im4.3": "Explain and use these ideas: Network IDs, broadcast addresses, usable hosts, subnet calculations.",
 "im4.4": "Explain and use these ideas: How ARP finds a MAC address from an IP address, ARP tables, and how the default gateway sends traffic outside the local network.",
 "im4.6": "Explain and use these ideas: DHCP Discover, Offer, Request, Acknowledge (DORA), leases.",
 "im4.5": "Explain and use these ideas: DNS records, recursive and authoritative servers, resolution.",
 "im4.7": "Explain and use these ideas: Connection-oriented vs connectionless, reliability, use cases.",
 "im4.8": "Explain and use these ideas: Port numbers, well-known ports, client and server ports.",
 "im4.21": "Explain and use these ideas: Splitting a network into subnets, choosing a prefix, network and broadcast addresses, usable hosts.",
 "im3.13": "Open the terminal, understand Bash and run your first commands.",
 "im3.9": "Use command options, help, Tab completion, history and variables in Bash.",
 "im3.1": "Explain the single Linux file tree and move around with pwd, ls and cd.",
 "im3.12": "Name the main Linux folders and compare them with Windows.",
 "im3.2": "Create users, set passwords, manage groups and use sudo.",
 "im3.3": "Read and change permissions and ownership with chmod and chown.",
 "im3.4": "List, watch and stop processes and manage services with systemctl.",
 "im3.5": "Install, update and remove software with apt, dnf and snap.",
 "im3.14": "Explain and use these ideas: What Linux is, distributions, open source, where Linux is used.",
 "im4.20": "Explain and use these ideas: Public and private address ranges, why private addresses exist, how NAT connects them to the internet.",
 "im4.19": "Explain and use these ideas: IPv4 and IPv6 address formats, address space, why IPv6 exists, dual stack.",
 "im4.15": "Explain and use these ideas: Echo requests, replies, error messages, ping.",
 "im4.lab": "Apply what you learned in this module in a hands-on lab: set up a small network with Cisco Packet Tracer or two virtual machines: give each device an IP address, check it with ipconfig/ip a, test with ping and tracert, look at the ARP table and watch DHCP and DNS at work.",
 "im2.lab": "Apply what you learned in this module in a hands-on lab: install Windows in a virtual machine, create local users and groups, share a folder with the right NTFS permissions, check services and Event Viewer, and run your first CMD and PowerShell commands.",
 "im3.lab": "Apply what you learned in this module in a hands-on lab: install Ubuntu or another Linux in a virtual machine, move around the file system, create users and set permissions, install software with the package manager and manage running processes.",
 "im5.lab": "Apply what you learned in this module in a hands-on lab: install Windows Server, promote it to a domain controller, create OUs, users and groups, join a Windows PC to the domain and apply a simple Group Policy.",
 "im8.lab": "Apply what you learned in this module in a hands-on lab: build a simple page with HTML, CSS and JavaScript, host it on a web server (or a free hosting service), turn on HTTPS and check the requests with your browser's developer tools.",
 "im10.lab": "Apply what you learned in this module in a hands-on lab: install VirtualBox or Hyper-V, create a virtual machine with its own virtual network and disk, take a snapshot, then install Docker and run your first container.",
 "im7.lab": "Apply what you learned in this module in a hands-on lab: install a database (for example MySQL or SQLite), create tables, insert data, run SELECT queries with WHERE, JOIN and ORDER BY, and make a backup.",
 "im11.lab": "Apply what you learned in this module in a hands-on lab: open a free cloud account (Azure, AWS or Google Cloud), create a virtual machine and a storage bucket, set access permissions, check the costs and delete everything at the end.",
 "im9.lab": "Apply what you learned in this module in a hands-on lab: harden a Windows or Linux virtual machine (updates, firewall, strong passwords, MFA), then look through its logs to find failed logins and write a short incident note.",
 "im4.22": "Explain and use these ideas: ARP cache, proxy and gratuitous ARP, ARP spoofing, gateway selection and troubleshooting.",
 "im4.23": "Explain and use these ideas: common services and their ports (HTTP, HTTPS, SSH, DNS, DHCP, SMTP, RDP), how a port maps to a service, and checking open ports on a computer.",
 "im4.24": "Explain and use these ideas: what a router does, routing tables, next hop and default route, how a packet travels between networks, and reading a route with tracert/traceroute.",
 "av.im4.dhcp": "Explain and use these ideas: the DORA steps (Discover, Offer, Request, Acknowledge), leases and renewal, DHCP relay, reservations and scopes, and troubleshooting with packet captures.",
 "av.im4.natvlan": "Explain and use these ideas: static NAT, dynamic NAT and PAT, VLAN IDs, access and trunk ports, inter-VLAN routing, and how NAT and VLANs work together in a network design.",
 "nw.tr.tcp": "Explain and use these ideas: the TCP three-way handshake, sequence and acknowledgement numbers, windowing and retransmission, UDP and when it is used, and how to see both in a packet capture.",
 "av.im4.dns": "Explain and use these ideas: recursive vs iterative queries, resolver and authoritative servers, caching and TTL, record types, and troubleshooting resolution with nslookup and dig.",
 "av.im4.ttl": "Explain and use these ideas: what TTL means, resolver and browser caching, negative caching, lowering TTL before a change, and why DNS changes take time to propagate.",
 "av.im4.rec": "Explain and use these ideas: A, AAAA, CNAME, MX, TXT, NS, SOA and PTR records, SPF/DKIM/DMARC in TXT, and how to query records with nslookup and dig.",
 "im4.10": "Explain and use these ideas: Private and public addresses, SNAT, DNAT, PAT, VLAN concepts, access ports, trunk ports and segmentation.",
 "im4.17": "Explain and use these ideas: VLAN concepts, access ports, trunk ports, segmentation.",
 "n3.6": "Explain and use these ideas: Star, bus, ring, mesh, hybrid.",
 "nw.sw.1": "Explain and use these ideas: Frame forwarding, MAC address tables, switching decisions.",
 "nw.sw.2": "Explain and use these ideas: Creating VLANs, assigning ports, VLAN databases.",
 "nw.sw.3": "Explain and use these ideas: VLAN tagging, native VLANs, trunk configuration.",
 "nw.sw.4": "Explain and use these ideas: Switching loops, root bridge, port states, BPDU.",
 "nw.sw.5": "Explain and use these ideas: EtherChannel, LACP, redundancy and bandwidth.",
 "im4.9": "Explain and use these ideas: Routing tables, next hops, packet forwarding.",
 "nw.rt.2": "Explain and use these ideas: Static routes, default routes, route configuration.",
 "nw.rt.3": "Explain and use these ideas: How routers exchange routing information.",
 "nw.rt.4": "Explain and use these ideas: Areas, neighbors, LSAs, cost, shortest-path calculation.",
 "nw.rt.5": "Explain and use these ideas: Autonomous systems, peering, route advertisements, internet routing.",
 "nw.rt.6": "Explain and use these ideas: IPv6 routing tables, static routes, OSPFv3.",
 "nw.ns.1": "Explain and use these ideas: Packet filtering, stateful inspection, firewall rules.",
 "nw.ns.2": "Explain and use these ideas: Standard and extended ACLs, filtering traffic.",
 "nw.ns.3": "Explain and use these ideas: Remote access VPN, site-to-site VPN, IPsec, SSL VPN.",
 "nw.ns.4": "Explain and use these ideas: DMZ, network isolation, zero trust principles.",
 "im4.11": "Explain and use these ideas: Identify, isolate, diagnose, resolve and verify.",
 "nw.tr.2": "Explain and use these ideas: Ping, Traceroute, ipconfig, nslookup, netstat, arp.",
 "nw.tr.3": "Explain and use these ideas: Packet capture, filtering, TCP handshake, DNS and ARP analysis.",
 "nw.as.1": "Explain and use these ideas: Application awareness, deep packet inspection, security policies.",
 "nw.as.2": "Explain and use these ideas: Intrusion detection, prevention, signatures and anomaly detection.",
 "nw.as.3": "Explain and use these ideas: Device authentication, authorization, 802.1X.",
 "nw.as.4": "Explain and use these ideas: Identity-based access, least privilege, microsegmentation.",
 "nw.as.5": "Explain and use these ideas: Network traffic monitoring, NetFlow, SIEM integration.",
 "nw.as.6": "Explain and use these ideas: Attack types, mitigation, traffic filtering.",
 "nw.wl.1": "Explain and use these ideas: Radio waves, frequencies, channels, SSIDs.",
 "nw.wl.2": "Explain and use these ideas: 802.11 a/b/g/n/ac/ax/be, Wi-Fi 4/5/6/6E/7.",
 "nw.wl.3": "Explain and use these ideas: WPA2, WPA3, encryption and authentication.",
 "nw.wl.4": "Explain and use these ideas: Wireless controllers, access points, centralized management.",
 "nw.wl.5": "Explain and use these ideas: Coverage, interference, roaming, capacity.",
 "nw.wl.6": "Explain and use these ideas: Signal strength, channel interference, connectivity problems.",
 "nw.cn.1": "Explain and use these ideas: Virtual networks, cloud infrastructure, network virtualization.",
 "nw.cn.2": "Explain and use these ideas: VPC, subnets, route tables, Internet Gateway, NAT Gateway.",
 "nw.cn.3": "Explain and use these ideas: Virtual Networks, NSGs, Azure Firewall, peering.",
 "nw.cn.4": "Explain and use these ideas: Connecting on-premises infrastructure to cloud.",
 "nw.cn.5": "Explain and use these ideas: Site-to-site VPN, ExpressRoute, Direct Connect.",
 "nw.cn.6": "Explain and use these ideas: Private endpoints, security groups, segmentation.",
 "nw.dc.1": "Explain and use these ideas: Core, aggregation and access architectures.",
 "nw.dc.2": "Explain and use these ideas: Leaf switches, spine switches, east-west traffic.",
 "nw.dc.3": "Explain and use these ideas: Overlay networks, VTEPs, VXLAN tunnels.",
 "nw.dc.4": "Explain and use these ideas: High availability, redundant links, failover.",
 "nw.dc.5": "Explain and use these ideas: Layer 4 and Layer 7 load balancing, health checks.",
 "nw.au.1": "Explain and use these ideas: Why automate, APIs, configuration management.",
 "nw.au.2": "Explain and use these ideas: Python fundamentals, scripts and network libraries.",
 "nw.au.3": "Explain and use these ideas: REST APIs, JSON, HTTP methods.",
 "nw.au.4": "Explain and use these ideas: Playbooks, inventory, automated configurations.",
 "nw.au.5": "Explain and use these ideas: SNMP, Syslog, NetFlow, streaming telemetry.",
 "nw.sp.1": "Explain and use these ideas: ISP infrastructure, backbone networks, peering.",
 "nw.sp.2": "Explain and use these ideas: Labels, LSPs, VPNs, provider networks.",
 "nw.sp.3": "Explain and use these ideas: Leased lines, broadband, Metro Ethernet.",
 "nw.sp.4": "Explain and use these ideas: Software-defined WAN, centralized management, application-aware routing.",
 "nw.sw.6": "Explain and use these ideas: VLAN mismatches, trunk problems, native VLAN errors, step-by-step fault finding.",
 "nw.rt.7": "Explain and use these ideas: EIGRP neighbors, metrics, feasible successors, basic configuration.",
 "nw.rt.8": "Explain and use these ideas: Moving routes between protocols, seed metrics, avoiding routing loops.",
 "nw.ns.5": "Explain and use these ideas: The CIA triad, common network threats, defense in depth, secure design basics.",
 "nw.ns.6": "Explain and use these ideas: SSH instead of Telnet, AAA, device hardening, secure configuration backups.",
 "nw.tr.4": "Explain and use these ideas: SNMP versions, traps, syslog levels, central log collection.",
 "nw.tr.5": "Explain and use these ideas: Bandwidth, latency, jitter, packet loss, baselines and alerts.",
 "nw.ha.1": "Explain and use these ideas: First-hop redundancy, virtual gateway, active and standby routers, failover.",
 "nw.ha.2": "Explain and use these ideas: Redundant paths, link aggregation, avoiding single points of failure.",
 "nw.ha.3": "Explain and use these ideas: Failover testing, recovery time, backup devices, disaster recovery basics.",
 "nw.wl.7": "Explain and use these ideas: Lightweight access points, controller types, centralized wireless management.",
 "nw.sp.6": "Explain and use these ideas: eBGP and iBGP at ISP scale, route policy, peering and transit.",
 "nw.ar.1": "Explain and use these ideas: Enterprise network layers, core, distribution and access, design goals.",
 "nw.ar.2": "Explain and use these ideas: Campus building blocks, wiring closets, VLAN and IP planning.",
 "nw.ar.3": "Explain and use these ideas: Traffic estimates, growth planning, oversubscription, upgrade timing.",
 "nw.ar.4": "Explain and use these ideas: Redundant design, scaling up and out, avoiding bottlenecks.",
 "nw.ar.5": "Explain and use these ideas: Network diagrams, IP address records, configuration and change documentation.",
 "nw.sp.5": "Explain and use these ideas: Cellular architecture, radio access networks, core network.",
 "av.im2.1": "Install and manage server roles such as file, print, DNS and DHCP.",
 "av.im2.2": "Set up zones, records, scopes and reservations, and fix common problems.",
 "av.im2.3": "Write functions, loops, error handling and reusable scripts.",
 "av.im2.4": "Run commands on many computers and automate daily admin tasks.",
 "av.im2.5": "Use Performance Monitor, Resource Monitor and counters to find bottlenecks.",
 "av.im2.6": "Apply security baselines, Defender, firewall rules and least privilege.",
 "av.im2.7": "Back up a server, restore files and systems, and plan recovery.",
 "av.im2.8": "Diagnose boot failures, safe mode, recovery tools and startup items.",
 "av.im5.1": "How domain controllers copy changes between sites and how to control it.",
 "av.im5.2": "The five special roles of a domain, where they live and how to move them.",
 "av.im5.3": "Design GPO structure, filtering and inheritance, and fix policy problems.",
 "av.im5.4": "Tickets, the KDC, SPNs, delegation and common Kerberos errors.",
 "av.im5.5": "Protect privileged accounts and reduce attack paths in a domain.",
 "av.im5.6": "Sync on-premises identities with the cloud and choose sign-in methods.",
 "av.im5.7": "Back up system state, restore objects and recover a failed domain controller.",
 "av.im8.1": "Handshakes, certificate chains, renewal and common HTTPS errors.",
 "av.im8.2": "Configure virtual hosts, redirects, logging and static content.",
 "av.im8.3": "Spread traffic across servers and protect back-end applications.",
 "av.im8.4": "Browser, server and CDN caching, headers and cache invalidation.",
 "av.im8.5": "The most common web vulnerabilities and how they are prevented.",
 "av.im8.6": "How newer HTTP versions speed up the web and what changes for admins.",
 "av.im8.7": "Measure page speed, read server logs and fix slow or failing sites.",
 "av.im10.1": "Manage hosts, virtual machines, templates and snapshots.",
 "av.im10.2": "Move running VMs, cluster hosts and survive host failures.",
 "av.im10.3": "Build, tag and publish images, and keep them small and clean.",
 "av.im10.4": "Connect containers and store data safely outside them.",
 "av.im10.5": "Describe and run multi-container applications with one file.",
 "av.im10.6": "Pods, deployments, services and how Kubernetes runs containers.",
 "av.im10.7": "Secure images, registries, runtime settings and secrets.",
 "av.im7.1": "Combine tables, nest queries and calculate across rows.",
 "av.im7.2": "Read execution plans and speed up slow queries.",
 "av.im7.3": "Keep data correct when many users change it at once.",
 "av.im7.4": "Copy data to other servers and fail over safely.",
 "av.im7.5": "Control access, encrypt data and track who changed what.",
 "av.im7.6": "Document, key-value and graph databases and when to use them.",
 "av.im7.7": "Full, differential and log backups, and restoring to an exact moment.",
 "av.im11.1": "Users, roles, policies and least privilege in the cloud.",
 "av.im11.2": "Describe cloud resources in code and deploy them repeatably.",
 "av.im11.3": "Collect metrics and logs, build alerts and investigate incidents.",
 "av.im11.4": "Regions, zones, backups and recovery plans.",
 "av.im11.5": "Run code without servers: functions, triggers and limits.",
 "av.im11.6": "Run Docker and Kubernetes workloads on managed cloud services.",
 "av.im11.7": "Understand cloud bills, tag resources and cut waste.",
 "av.im11.8": "Find misconfigurations and keep cloud accounts compliant."
};

/* Lesson objectives written from the lesson scripts (Nov 2026). Only fills lessons that had none. */
(function () { var O = {"0.4":"Plan how to learn IT step by step: fundamentals first, regular practice, labs and certifications.","googleworkspace.0.1":"Explain what Google Workspace is, name its main apps and tell a work account from a personal Google account.","googleworkspace.0.2":"Find any email with Gmail search and fix missing email, full storage and attachment problems.","googleworkspace.0.3":"Find, share, restore and sync files in Google Drive and fix Drive for desktop problems.","googleworkspace.0.4":"Help users join Google Meet, fix audio, camera and screen sharing, and support Google Chat.","googleworkspace.0.5":"Fix sharing, access and editing problems in Google Docs, Sheets and Slides.","googleworkspace.0.6":"Reset passwords safely, support 2-Step Verification and react to account security alerts.","googleworkspace.0.7":"Use a simple troubleshooting method to fix browser, access, sync and slow-app problems in Google Workspace.","googleworkspace.0.8":"Work Google Workspace tickets from start to finish: understand, check, fix, confirm and close.","servicenow.2.1":"Decide if ServiceNow fits a business problem, and explain application scope and modules.","servicenow.2.2":"Design tables, fields and relationships for a ServiceNow application.","servicenow.2.3":"Build lists, forms, UI Actions and Record Producers that fit how users work.","servicenow.2.4":"Use onLoad, onChange and onSubmit Client Scripts with g_form and g_user.","servicenow.2.5":"Write server-side logic with before, after and async Business Rules and GlideRecord.","servicenow.2.6":"Protect application data with roles, table and field ACLs and least privilege.","servicenow.2.7":"Explain application scope, cross-scope access and GlideSystem security methods.","servicenow.2.8":"Automate a process with Flow Designer triggers, actions, conditions, data pills and subflows.","servicenow.2.9":"Use application properties, events and scheduled jobs in an application.","servicenow.2.10":"Write reusable server-side code with Script Includes and call it safely.","servicenow.2.11":"Send outbound email notifications and process inbound email safely.","servicenow.2.12":"Import CSV and Excel data using import sets, transform maps and coalesce.","servicenow.2.13":"Explain REST requests and build safe integrations between ServiceNow and other systems.","servicenow.2.14":"Test and debug a ServiceNow application, including edge cases and ATF.","servicenow.2.15":"Deliver applications with controlled publishing, delegated development, code review and Git.","servicenow.2.x1":"Describe the CAD exam domains, weights, format and how to prepare.","servicenow.2.x2":"Use the official CAD blueprint as a practical self-check list.","servicenow.2.x5":"Book the CAD exam and use good exam-day strategies.","itil.0.1":"Explain what IT service management is and name the provider and consumer roles.","itil.0.2":"Describe what ITIL is, what it is not and what it contains.","itil.0.3":"Explain the four main reasons organisations adopt ITIL.","itil.0.4":"Trace how ITIL evolved from version 1 to ITIL Version 5.","itil.1.1":"Tell the difference between an organisation's products and its services.","itil.1.2":"Describe a service offering and its three components.","itil.1.3":"Define value and explain value co-creation between provider and consumer.","itil.1.4":"Identify customers, users, sponsors and other stakeholders of a service.","itil.1.5":"Explain outputs, outcomes, costs and risks when judging a service.","itil.1.6":"Explain utility and warranty and why a service needs both.","itil.1.7":"Describe service provision, service consumption and service relationship management.","itil.1.8":"Review and tell apart the key ITIL terms that appear on the exam.","itil.2.1":"Name the four dimensions of service management and explain why they matter.","itil.2.2":"Explain the organisations and people dimension: structure, roles, skills, culture and leadership.","itil.2.3":"Explain the information and technology dimension of service management.","itil.2.4":"Explain the partners and suppliers dimension and the range of supplier relationships.","itil.2.5":"Tell value streams from processes and explain external factors.","itil.3.1":"Describe the product and service lifecycle and its eight activities.","itil.3.2":"Explain the discover activity: understand needs and priorities before building.","itil.3.3":"Explain the design activity and designing the experience with users.","itil.3.4":"Explain acquire and build, including make-or-buy decisions and building in small steps.","itil.3.5":"Explain transition: preparing, releasing and handing over a new or changed service.","itil.3.6":"Tell operate, deliver and support apart and explain how feedback improves services.","itil.4.1":"Describe the ITIL value system and its inputs, outputs and parts.","itil.4.2":"List the seven guiding principles and explain how they work together.","itil.4.3":"Apply the focus on value principle.","itil.4.4":"Apply the start where you are principle.","itil.4.5":"Apply the progress iteratively with feedback principle.","itil.4.6":"Apply the collaborate and promote visibility principle.","itil.4.7":"Apply the think and work holistically principle.","itil.4.8":"Apply the keep it simple and practical principle.","itil.4.9":"Apply the optimise and automate principle in the right order.","itil.4.10":"Explain governance and how the governing body evaluates, directs and monitors.","itil.4.11":"Explain the service value chain in ITIL Version 5.","itil.4.12":"Describe management practices and the continual improvement model.","itil.5.1":"Define a value stream and give an example.","itil.5.2":"Map a value stream with its steps, people, information and timing.","itil.5.3":"Identify waste and bottlenecks in a value stream.","itil.5.4":"Improve a value stream from start to finish.","itil.6.1":"Explain what AI is and how it is used in IT service management.","itil.6.2":"Describe how AI helps in each activity of the product and service lifecycle.","itil.6.3":"Explain how AI supports the value chain and key practices.","itil.6.4":"Explain AI governance, responsible AI and levels of human oversight.","itil.7.1":"Explain what DevOps is and its main ideas.","itil.7.2":"Explain how ITIL and DevOps work together.","itil.7.3":"Explain what PRINCE2 is and when it is used.","itil.7.4":"Explain how ITIL and PRINCE2 work together on projects that change services.","itil.e.1":"Know the ITIL Foundation exam format, pass mark and rules.","itil.e.2":"Check your readiness against the official ITIL exam objectives.","itil.e.3":"Revise the key ITIL terms that are easiest to confuse.","itil.e.4":"Recognise the four ITIL exam question types and remove wrong answers.","itil.e.5":"Plan your time in the ITIL exam and avoid common mistakes.","itil.e.6":"Practise one exam-style question for each of the seven ITIL topics.","itil.e.8":"Review the mock exam, fix weak areas and book the ITIL exam.","im1.2":"Explain what a process is, its ID, memory space, states and parent/child links, and view processes on Windows and Linux.","im1.3":"Explain what a thread is, what threads share and why programs use more than one.","im1.4":"Explain RAM, virtual memory, paging and what happens when memory runs out.","im1.5":"Explain how the OS shares the CPU between processes with scheduling and context switches.","im1.6":"Explain how file systems organise data on disks and compare NTFS, FAT32, exFAT and ext4.","im1.8":"Explain user mode and kernel mode and why the CPU keeps them separate.","im1.7":"Explain what system calls are and how programs use them to ask the kernel for work.","im1.9":"Describe what happens from power-on to the OS: firmware, BIOS vs UEFI, POST and the boot loader.","im5.1":"Explain what Active Directory is, its objects, OUs, groups and domain controllers.","im5.2":"Explain domains, trees, forests, domain controllers, replication, sites and RODCs.","im5.3":"Create and manage user and computer accounts, groups (type and scope) and OUs, using AGDLP.","im5.4":"Create, link and troubleshoot Group Policy Objects and understand processing order.","im5.5":"Explain authentication vs authorization and how Kerberos tickets work in a domain.","im5.6":"Explain directory services and LDAP: distinguished names, searches, filters, schema and secure binds.","im5.7":"Do daily Active Directory admin tasks safely: tools, password resets, stale accounts and the Recycle Bin.","im7.1":"Explain what a database and a DBMS are, and what CRUD and SQL mean.","im7.2":"Compare relational and non-relational (NoSQL) databases and when to use each.","im7.3":"Create a table with rows, columns, data types, NULL and constraints.","im7.6":"Use primary keys to identify rows and foreign keys to link tables with referential integrity.","im7.7":"Design one-to-one, one-to-many and many-to-many relationships and read an ER diagram.","im7.4":"Write basic SQL: INSERT, SELECT, UPDATE and DELETE, and use WHERE safely.","im7.8":"Plan database backups (full, differential, incremental), use transaction logs and test restores.","im8.1":"Explain how a web page loads: internet vs web, client and server, URLs, DNS and HTTP.","im8.2":"Build a basic HTML page with its skeleton, headings, paragraphs, links, images and attributes.","im8.3":"Style a web page with CSS rules, selectors, common properties and the box model.","im8.4":"Write basic JavaScript: variables, types, functions, if, and changing the page with the DOM.","im8.5":"Explain HTTP requests and responses, methods, status codes and why HTTPS matters.","im8.6":"Explain what web servers do, static vs dynamic sites, reverse proxies and load balancing.","im8.7":"Explain APIs and REST: resources, HTTP methods, statelessness and JSON.","im8.8":"Explain the three-tier architecture and how a web app safely reads and writes a database.","im9.1":"Explain the CIA triad, AAA and core security principles like least privilege and defence in depth.","im9.2":"Explain authentication factors, MFA, SSO and access control models (DAC, MAC, RBAC, ABAC).","im9.3":"Explain encryption (symmetric and asymmetric), hashing, certificates and the three states of data.","im9.4":"Explain firewall rules, stateless vs stateful and NGFW, host firewalls and endpoint security (EDR).","im9.5":"Explain vulnerability, threat and risk, CVE and CVSS, and the vulnerability assessment process.","im9.6":"Explain logs, where they come from, good logging practices and security monitoring.","im9.9":"Tell events from incidents and follow the incident response process from preparation to lessons learned.","im10.1":"Explain virtualization: host, guest, virtual machine and hypervisor, and why companies use it.","im10.2":"Explain how a VM uses virtual CPU, memory, disk and network, and compare type 1 and type 2 hypervisors.","im10.3":"Compare VirtualBox, VMware and Hyper-V and create a VM with the GUI and command line.","im10.4":"Choose VM network modes (NAT, bridged, host-only, internal) and manage virtual disks and snapshots.","im10.5":"Explain containers, how they differ from VMs, and the words image, container and registry.","im10.6":"Run, inspect, stop and remove containers with Docker, and build an image with a Dockerfile.","im10.7":"Compare containers and virtual machines and choose the right one for a job.","im11.1":"Explain cloud computing and its five essential characteristics.","im11.2":"Compare IaaS, PaaS and SaaS and who manages what in each model.","im11.3":"Compare public, private and hybrid cloud models and when to use each.","im11.4":"Explain regions, availability zones, region pairs and virtual networks in the cloud.","im11.5":"Choose between VMs, containers and serverless compute, and between blob, file and disk storage.","im11.6":"Navigate Azure: account, portal, Resource Manager and the management group → subscription → resource group → resource hierarchy.","im11.7":"Use AWS basics: root user, console, regions, core services, IAM and least privilege, and S3.","im11.9":"Use Google Cloud basics: free trial, console, organisation → folders → projects, IAM and core services.","im11.8":"Secure cloud identities and data: shared responsibility, MFA, identity providers, RBAC, Zero Trust and encryption."};
  Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"im4.34":"Read a subnet mask in binary, find the network and host parts, and write masks in CIDR notation."}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"ai.f.1": "Explain AI, machine learning, deep learning and large language models in simple words.", "ai.f.2": "Describe how an LLM predicts text from tokens and what a context window is.", "ai.f.3": "Write clear prompts with a role, context, task and format, and improve weak answers.", "ai.f.4": "Spot hallucinations and bias, and know when not to trust an AI answer.", "ai.f.5": "Use AI at work without leaking passwords, customer data or company secrets.", "ai.it.1": "Use an AI assistant to draft tickets replies and knowledge articles, then check them.", "ai.it.2": "Ask AI for scripts and commands, and understand them before you run them.", "ai.it.3": "Use Microsoft 365 Copilot for mail, documents and meetings, and know its data limits.", "ai.it.4": "Build simple AI workflows that automate repeat IT tasks.", "ai.it.5": "Review, test and secure code written by AI before using it.", "ai.sec.1": "Use AI to sort alerts, summarise incidents and speed up investigation.", "ai.sec.2": "Understand what Microsoft Security Copilot does and how analysts use it.", "ai.sec.3": "Write and check KQL queries and detection rules with AI help.", "ai.sec.4": "Recognise AI-powered phishing, deepfakes and prompt injection, and how to defend.", "ai.sec.5": "Protect AI systems: data, models, access and abuse.", "ai.cl.1": "Know the main Azure AI services and what Azure OpenAI offers.", "ai.cl.2": "Know AWS Bedrock and SageMaker and when to use each.", "ai.cl.3": "Know Vertex AI and Gemini on Google Cloud.", "ai.cl.4": "Use ready-made vision, speech and language AI services.", "ai.cl.5": "Understand cloud AI pricing, quotas and limits, and control the cost.", "ai.b.1": "Call an AI API from Python and handle the answer.", "ai.b.2": "Explain retrieval-augmented generation and how it answers from your own documents.", "ai.b.3": "Explain embeddings and how vector databases find similar content.", "ai.b.4": "Explain how AI agents use tools to complete tasks, and their risks.", "ai.b.5": "Test and score AI output so you can trust and improve it.", "ai.g.1": "Apply the main responsible AI principles: fairness, privacy, safety and accountability.", "ai.g.2": "Handle personal data correctly when using AI under GDPR.", "ai.g.3": "Explain the EU AI Act risk levels in plain words.", "ai.g.4": "Write a simple company AI policy and run a basic AI risk assessment.", "im12.lab": "Apply what you learned in a hands-on lab: ask AI for help with a real IT problem, check the answer, test the fix and note what the AI got wrong."}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"im4.30": "Explain the four TCP/IP layers, map them to OSI and describe encapsulation from data to bits.", "im4.31": "Describe what routers, switches, access points, firewalls, load balancers, proxies and IDS/IPS do.", "im4.32": "Explain how a switch learns MAC addresses, forwards, floods and ages out entries.", "im4.36": "Choose the right copper or fiber cable, connector and transceiver for a link.", "im4.37": "Compare three-tier, spine-leaf and SOHO designs and explain north-south and east-west traffic.", "im4.38": "Choose Wi-Fi standards, bands, channels and antennas and plan coverage with a site survey.", "im4.39": "Describe racks, patch panels, power (PDU, UPS, PoE) and cooling in a network room.", "im4.40": "Document a network with diagrams, IPAM and baselines and follow a change management process.", "im4.41": "Diagnose common network problems and choose the right command or hardware tool."}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"im4.35":"Read, shorten and classify IPv6 addresses: prefix and interface ID, global, link-local, unique local, multicast and loopback."}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"im4.33":"Tell public, private and special IPv4 addresses apart and explain why NAT is needed."}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"n3.10":"Use ipconfig, ping, tracert and nslookup to check a network connection step by step."}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"n3.11":"Fix a \"no internet\" problem step by step: physical checks, IP settings, gateway, internet and DNS."}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

/* CompTIA Network+ course objectives */
(function () { var O = {"np.1.1": "Explain what a network is and name the seven OSI layers with their data units and devices.", "np.1.2": "Describe the jobs, data units and devices of OSI Layers 1, 2 and 3.", "np.1.3": "Describe the jobs of OSI Layers 4 to 7 and give example protocols for each.", "np.1.4": "Map the four TCP/IP layers to OSI and explain encapsulation and de-encapsulation.", "np.1.5": "Compare routers, switches and Layer 3 switches and their roles in a network.", "np.1.6": "Explain firewall types and the difference between an IDS and an IPS.", "np.1.7": "Describe load balancers, proxy servers, NAS and SAN.", "np.1.8": "Describe access points, CDNs, VPNs, QoS and TTL.", "np.1.9": "Explain cloud deployment models and the IaaS, PaaS and SaaS service models.", "np.1.10": "Explain VPCs, NFV and the difference between internet and NAT gateways.", "np.1.11": "Compare cloud security groups and ACLs, cloud connection options and cloud scaling terms.", "np.1.12": "Explain ports, compare TCP and UDP and describe the TCP handshake and teardown.", "np.1.13": "Recall the common file, remote login, email, DNS, DHCP and web ports and their protocols.", "np.1.14": "Recall the ports for NTP, SNMP, LDAP/LDAPS, SMB, Syslog, SQL Server, RDP and SIP.", "np.1.15": "Explain ICMP, GRE and IPsec and the four traffic types.", "np.1.16": "Compare copper cable types, categories, shielding and plenum ratings.", "np.1.17": "Compare single-mode and multimode fiber and identify common connectors.", "np.1.18": "Choose transceivers, read Ethernet standard names and compare wireless media.", "np.1.19": "Identify network topologies and explain physical versus logical topologies.", "np.1.20": "Compare three-tier, collapsed core and spine-and-leaf designs and traffic directions.", "np.1.21": "Describe the structure of an IPv4 address and convert between binary and decimal.", "np.1.22": "Use subnet masks and CIDR to find the network and host parts of an address.", "np.1.23": "Identify public, private, APIPA, loopback and class-based IPv4 addresses.", "np.1.24": "Subnet an IPv4 network: subnets, usable hosts, block size, network and broadcast addresses.", "np.1.25": "Plan an addressing scheme with VLSM, from the largest to the smallest subnet.", "np.1.26": "Explain SDN, SD-WAN and VXLAN and why modern networks use them.", "np.1.27": "Explain zero trust, SASE/SSE, infrastructure as code and source control.", "np.1.28": "Write, shorten and classify IPv6 addresses and compare IPv6 with IPv4.", "np.1.29": "Compare dual stack, tunnelling and NAT64 for moving to IPv6.", "np.2.1": "Explain how routers forward packets hop by hop using the routing table.", "np.2.2": "Compare static, default and dynamic routes.", "np.2.3": "Compare distance-vector, link-state and path-vector protocols: OSPF, EIGRP and BGP.", "np.2.4": "Apply longest prefix match, administrative distance and metric to choose a route.", "np.2.5": "Explain NAT, PAT, first hop redundancy protocols and sub-interfaces.", "np.2.6": "Describe Ethernet frames and how a switch learns, forwards, floods and filters.", "np.2.7": "Configure the idea of VLANs, access and trunk ports and 802.1Q tagging.", "np.2.8": "Explain inter-VLAN routing with router on a stick and SVIs.", "np.2.9": "Explain switching loops and how STP and RSTP prevent them.", "np.2.10": "Explain link aggregation, speed and duplex, MTU and jumbo frames.", "np.2.11": "Compare the 802.11 standards and the 2.4, 5 and 6 GHz bands.", "np.2.12": "Plan Wi-Fi channels and widths and identify SSIDs and wireless network types.", "np.2.13": "Secure wireless networks with WPA2/WPA3, personal or enterprise mode, guest networks and captive portals.", "np.2.14": "Choose antennas and AP types and plan coverage with site surveys and heat maps.", "np.2.15": "Describe MDFs, IDFs, racks, patch panels and cable management.", "np.2.16": "Plan PoE, UPS, PDU and power loads for network equipment.", "np.2.17": "Explain airflow, temperature, humidity and fire suppression in network rooms.", "np.3.1": "Describe the network diagrams and documents every team should keep.", "np.3.2": "Maintain asset inventories, IPAM and SLAs.", "np.3.3": "Apply life-cycle, change and configuration management to network devices.", "np.3.4": "Explain SNMP versions, community strings, the MIB, OIDs and traps.", "np.3.5": "Compare flow data, packet capture, port mirroring and taps for monitoring.", "np.3.6": "Use syslog, baselines, log aggregation and SIEM to monitor networks.", "np.3.7": "Explain RTO, RPO, MTTR, MTBF and availability targets.", "np.3.8": "Compare disaster recovery sites, high-availability designs and recovery testing.", "np.3.9": "Explain DHCP DORA, scopes, exclusions, reservations, options and leases.", "np.3.10": "Explain DHCP relay, the ip helper-address and IPv6 SLAAC.", "np.3.11": "Explain DNS resolution and the main DNS record types.", "np.3.12": "Describe DNS zones, server roles, zone transfers and the hosts file.", "np.3.13": "Explain DNSSEC, DoH, DoT, NTP, PTP and NTS.", "np.3.14": "Compare site-to-site, remote access and clientless VPNs, and split vs full tunnel.", "np.3.15": "Choose secure ways to manage network devices, in-band and out-of-band.", "np.4.1": "Explain the CIA triad and the terms risk, vulnerability, threat and exploit.", "np.4.2": "Compare symmetric and asymmetric encryption, hashing, PKI and certificates.", "np.4.3": "Explain AAA, MFA, SSO, RADIUS, TACACS+, LDAP, SAML, RBAC and least privilege.", "np.4.4": "Describe physical security, deception technology and network segmentation.", "np.4.5": "Explain regulatory compliance, GDPR, PCI DSS and data locality.", "np.4.6": "Recognise DoS/DDoS and Layer 2 attacks and their defences.", "np.4.7": "Recognise DNS poisoning, rogue DHCP, rogue APs, evil twins and on-path attacks.", "np.4.8": "Recognise social engineering attacks and common malware types.", "np.4.9": "Harden network devices with secure defaults and secure protocols.", "np.4.10": "Explain NAC, 802.1X and port security.", "np.4.11": "Write and order ACL and firewall rules and use URL and content filtering.", "np.4.12": "Design security zones and screened subnets.", "np.5.1": "Apply the seven-step CompTIA troubleshooting methodology.", "np.5.2": "Use the troubleshooting method on a realistic network problem.", "np.5.3": "Identify common cabling faults and T568A/T568B wiring.", "np.5.4": "Read interface status and counters to find link problems.", "np.5.5": "Troubleshoot PoE budget and standard issues, transceiver mismatches and optical signal.", "np.5.6": "Troubleshoot switching loops, STP, VLAN, trunk and ACL problems.", "np.5.7": "Troubleshoot routes, gateways, masks, duplicate IPs and DHCP exhaustion.", "np.5.8": "Troubleshoot DHCP, DNS, NAT and firewall problems.", "np.5.9": "Troubleshoot latency, jitter, packet loss, congestion and bottlenecks.", "np.5.10": "Troubleshoot wireless signal, interference, channels, roaming and connection problems.", "np.5.11": "Choose the right hardware tool for cable, port, wireless and fibre problems.", "np.5.12": "Use protocol analysers, port scanners, speed testers and other software tools.", "np.5.13": "Use Windows and Linux network commands to troubleshoot.", "np.5.14": "Use the most useful Cisco show commands to check device state.", "np.5.15": "Solve a full network problem using the method, commands and tools."}, L = {"netplus-1": ["Explain the OSI and TCP/IP models, network devices and cloud networking", "Use ports, protocols, cabling and topologies correctly", "Address networks with IPv4 subnetting, VLSM and IPv6"], "netplus-2": ["Configure and compare routing: static, dynamic, OSPF, EIGRP, BGP and route selection", "Build switched networks with VLANs, trunks, inter-VLAN routing and STP", "Plan wireless networks and the physical installation: racks, power and cooling"], "netplus-3": ["Document networks and manage changes, configurations and assets", "Monitor with SNMP, flows, syslog and SIEM, and plan disaster recovery", "Run network services: DHCP, DNS, time sync, VPNs and secure device management"], "netplus-4": ["Explain security basics, encryption, PKI and identity and access", "Recognise common network attacks and social engineering", "Harden networks with NAC, 802.1X, ACLs, segmentation and security zones"], "netplus-5": ["Apply the CompTIA troubleshooting methodology", "Fix cabling, interface, switching, routing and service problems", "Use hardware tools, software tools and commands to solve real problems"]}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); Object.keys(L).forEach(function (k) { if (!LEVEL_OBJECTIVES[k]) LEVEL_OBJECTIVES[k] = L[k]; }); })();

(function () { var O = {"np.6.1": "Check your readiness across all five Network+ domains with 20 exam-style questions.", "np.6.2": "Sit a full-length, timed Network+ mock exam and find the domains you still need to review."}, L = {"netplus-6": ["Measure your readiness with a 20-question practice quiz", "Sit a full 90-question, 90-minute mock exam", "Find and review your weakest domains before booking the real exam"]}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); Object.keys(L).forEach(function (k) { if (!LEVEL_OBJECTIVES[k]) LEVEL_OBJECTIVES[k] = L[k]; }); })();

(function () { var O = {"packettracer.0.1": "Explain what Packet Tracer is and install it with a free Networking Academy account.", "packettracer.0.2": "Find your way around the Packet Tracer workspace, device box, modes and device tabs.", "packettracer.0.3": "Build a two-PC network, set IP addresses and test it with ping.", "packettracer.0.4": "Build and test a small office LAN with a switch.", "packettracer.0.5": "Use Simulation mode to watch ARP and ICMP and read packet details.", "packettracer.0.6": "Add a wireless router with WPA2 and connect laptops to it.", "packettracer.0.7": "Set up a DNS server with A records and test name resolution.", "packettracer.0.8": "Host a website and reach it by name with HTTP and DNS.", "packettracer.1.1": "Use Cisco CLI modes and the first essential commands.", "packettracer.1.2": "Configure basic switch security and a management SVI.", "packettracer.1.3": "Connect two networks with a router and set default gateways.", "packettracer.1.4": "Configure a Cisco router as a DHCP server and check its leases.", "packettracer.1.5": "Create VLANs, assign ports and build trunks.", "packettracer.1.6": "Configure static routes between three routers and check the routing table.", "packettracer.1.7": "Enable SSH for secure remote management of a switch.", "packettracer.2.1": "Configure router-on-a-stick to route between VLANs.", "packettracer.2.2": "Configure single-area OSPF and verify neighbours and routes.", "packettracer.2.3": "Write and apply standard and extended ACLs.", "packettracer.2.4": "Configure NAT overload (PAT) to share one public IP.", "packettracer.2.5": "Troubleshoot a network in Packet Tracer with a step-by-step method.", "packettracer.2.6": "Build a complete company network with VLANs, DHCP and DNS.", "packettracer.2.7": "Secure and fully test the company network with PAT, ACLs and SSH."}; Object.keys(O).forEach(function (k) { if (!LESSON_OBJECTIVES[k]) LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"lang.bash.1.1": "Explain what the shell and Bash are and run your first terminal commands.", "lang.bash.1.2": "Move around the Linux file system with pwd, ls, cd and paths.", "lang.bash.1.3": "View files with cat, less, head and tail and edit them with nano.", "lang.bash.1.4": "Use redirection and pipes to control command output.", "lang.bash.1.5": "Read and change Linux permissions and use sudo safely.", "lang.bash.1.6": "Write, save, make executable and run your first Bash script.", "lang.bash.1.7": "Automate simple daily tasks with beginner Bash scripts.", "lang.bash.2.1": "Use variables, script arguments and user input in Bash.", "lang.bash.2.2": "Write if statements and for and while loops in Bash.", "lang.bash.2.3": "Write reusable Bash functions with arguments and local variables.", "lang.bash.2.4": "Find files and filter text with find, grep, cut, sort and uniq.", "lang.bash.2.5": "Schedule scripts with cron and read crontab lines.", "lang.bash.3.1": "Make Bash scripts robust with set -euo pipefail, exit codes and trap.", "lang.bash.3.2": "Monitor and control processes and background jobs.", "lang.bash.3.3": "Analyse log files with grep, sed and awk.", "lang.bash.3.4": "Automate remote work with SSH keys, remote commands and scp.", "lang.bash.3.5": "Write scripts for server health checks and rotating backups.", "lang.bash.3.6": "Call web APIs with curl and process the JSON with jq.", "lang.bash.3.7": "Apply security best practices to Bash scripts."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"lang.cmd.1.1": "Open the Command Prompt and use its first basic commands.", "lang.cmd.1.2": "Navigate drives and folders with cd and dir.", "lang.cmd.1.3": "Create, copy, move, rename and delete files and folders in CMD.", "lang.cmd.1.4": "Use environment variables and understand PATH in Windows.", "lang.cmd.1.5": "Troubleshoot network connections with ipconfig, ping, tracert and nslookup.", "lang.cmd.1.6": "Collect system information from the command line.", "lang.cmd.1.7": "Write, save and run your first batch file.", "lang.cmd.2.1": "Use echo, rem, pause, call and start in batch files.", "lang.cmd.2.2": "Use variables, user input, maths and parameters in batch files.", "lang.cmd.2.3": "Build decisions, loops and menus with IF, FOR and GOTO.", "lang.cmd.2.4": "Read, search and sort text files in batch scripts.", "lang.cmd.2.5": "Handle errors with error levels, && and ||.", "lang.cmd.2.6": "Manage users, drives, services and processes with admin commands.", "lang.cmd.3.1": "Automate common IT support fixes with batch scripts.", "lang.cmd.3.2": "Log batch script output and errors to dated files.", "lang.cmd.3.3": "Schedule batch scripts with Task Scheduler and schtasks.", "lang.cmd.3.4": "Decide when to keep batch and when to switch to PowerShell.", "lang.cmd.3.5": "Find and fix the most common batch script mistakes."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"im2.9": "Use everyday admin commands in CMD for network, processes, users and services, and write a batch file that saves a report."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"lang.powershell.1.1": "Explain what PowerShell is, open it as a normal user or administrator and run your first commands.", "im2.11": "Read and write cmdlets in the Verb-Noun pattern and move around folders with Get-Location, Get-ChildItem and Set-Location.", "lang.powershell.1.3": "Find commands with Get-Command, read help with Get-Help and inspect objects with Get-Member.", "lang.powershell.1.4": "Explain objects and build pipelines with Sort-Object, Select-Object and Measure-Object.", "lang.powershell.1.7": "Filter with Where-Object, sort and remove duplicates, and choose the right format for the output.", "lang.powershell.1.5": "Create variables, store command results and use maths, comparison and logical operators.", "im2.12": "Write, save and run a simple .ps1 script, fix the execution policy error and save output to a file.", "lang.powershell.2.6": "Work with strings, arrays and hash tables, and turn a hash table into an object.", "lang.powershell.2.1": "Make decisions with if and switch, and repeat work with foreach, for and while loops.", "lang.powershell.2.2": "Write functions with typed, default and mandatory parameters and return results.", "lang.powershell.2.3": "Create, read, copy, move and delete files safely, and read and change the registry.", "lang.powershell.2.4": "List, start, stop and restart processes and services, and write a script that restarts a stopped service.", "lang.powershell.2.5": "Handle errors with -ErrorAction, try, catch, finally and throw.", "lang.powershell.2.7": "Debug scripts with verbose output and breakpoints, and write logs and transcripts.", "lang.powershell.3.1": "Build advanced functions with CmdletBinding and validation, and package them in a module.", "lang.powershell.3.2": "Run commands on other computers with Enter-PSSession and Invoke-Command.", "lang.powershell.3.3": "Find, create and change AD users and groups, create users from a CSV file and report on old accounts.", "lang.powershell.3.4": "Create, test, change and remove scheduled tasks that run PowerShell scripts.", "lang.powershell.3.5": "Explain what the execution policy does, handle downloaded scripts and write scripts safely."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"im2.16": "Use everyday PowerShell cmdlets for files, local users, services, network checks and event logs, and save results to a file.", "im2.17": "Write a simple PowerShell script with variables, a loop and a decision, run it safely and schedule it to run on its own."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"wireshark.0.1": "Explain what Wireshark is, what a packet is and why people use it.", "wireshark.0.2": "Install Wireshark on Windows with Npcap and choose the right network interface.", "wireshark.0.3": "Start, stop and save your first capture and apply a first simple filter.", "wireshark.0.4": "Name the main parts of the Wireshark window and what each shows.", "wireshark.0.5": "Save, open and share capture files and explain pcap versus pcapng.", "wireshark.1.1": "Tell capture filters from display filters and know when to use each.", "wireshark.1.2": "Build display filters for protocols, IP addresses and ports and combine them.", "wireshark.1.3": "Follow a TCP or UDP stream to read a whole conversation in one place.", "wireshark.1.4": "Use colouring rules and custom columns to read captures faster.", "wireshark.1.5": "Recognise and read DNS, DHCP and ARP traffic.", "wireshark.1.6": "Read HTTP and TLS traffic and know what TLS still reveals.", "wireshark.2.w1": "Choose where to capture: on the device, a SPAN port, a tap or Wi-Fi monitor mode.", "wireshark.2.1": "Read the TCP three-way handshake and diagnose closed, blocked and reset connections.", "wireshark.2.2": "Spot retransmissions, resets and zero window to find the cause of a slow network.", "wireshark.2.3": "Use Expert Information and the Statistics menu to understand a capture quickly.", "wireshark.2.4": "Find signs of suspicious traffic safely and export objects from a capture.", "wireshark.2.5": "Decrypt TLS with a key log file and work comfortably with large captures.", "wireshark.2.6": "Follow a repeatable workflow to troubleshoot a problem step by step.", "wireshark.2.x1": "Explain what the Wireshark Certified Analyst exam is and how it is delivered.", "wireshark.2.x2": "Check yourself against the six WCA exam areas and make a study plan.", "wireshark.2.x3": "Practise with ten original exam-style Wireshark questions.", "wireshark.2.x4": "Test your readiness with a 20-question mock exam in four parts.", "wireshark.2.x5": "Know the steps to book the WCA exam and how to prepare for exam day."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"sysinternals.0.1": "Explain what the Sysinternals Suite is, where it comes from and which groups of tools it has.", "sysinternals.0.2": "Download the suite safely, install it in several ways and start your first tool.", "sysinternals.0.3": "Use Process Explorer to read the process tree, inspect one process and find which process locks a file.", "sysinternals.0.4": "Find the cause of a slow Windows PC by checking CPU, memory, disk and drivers in Process Explorer.", "sysinternals.0.5": "Read Autoruns, check signatures and turn off a startup program safely.", "sysinternals.0.6": "Use TCPView to see which program uses which connection and to close one safely.", "sysinternals.0.7": "Set up BgInfo on the desktop and use ZoomIt for zooming, drawing and timers.", "sysinternals.1.1": "Capture activity in Process Monitor, read its columns and results and save a capture.", "sysinternals.1.2": "Build useful Procmon filters and find the event that explains a problem.", "sysinternals.1.3": "Find which process holds a file with Handle and inspect loaded DLLs with ListDLLs.", "sysinternals.1.4": "Run PsInfo and PsExec on a remote computer and explain the security risks.", "sysinternals.1.5": "Read RAMMap to see what uses RAM and understand memory states.", "sysinternals.1.6": "Use VMMap to look at one process and spot a memory leak by comparing snapshots.", "sysinternals.1.7": "Capture crash, hang and high-CPU dumps with ProcDump.", "sysinternals.1.8": "Find disk space users and understand fragmentation and secure deletion.", "sysinternals.1.9": "Create a virtual disk with Disk2vhd and explore the object namespace with WinObj.", "sysinternals.2.1": "Install Sysmon with a configuration and read its key events in Event Viewer.", "sysinternals.2.2": "Check signatures and hashes of files and folders with Sigcheck, including VirusTotal lookups.", "sysinternals.2.3": "Find risky permissions on files, registry keys and services with AccessChk and AccessEnum.", "sysinternals.2.4": "Follow a safe step-by-step malware investigation and know when to reinstall.", "sysinternals.2.5": "Solve a real support case from start to finish and choose the right Sysinternals tool for each question."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"lang.sql.1.1": "Explain what a database and SQL are and name the four basic jobs of SQL.", "lang.sql.1.2": "Write a first query with SELECT and FROM, rename columns and do simple maths.", "lang.sql.1.3": "Filter rows with WHERE using AND, OR, IN, BETWEEN, LIKE and NOT.", "lang.sql.1.4": "Sort, limit and de-duplicate query results.", "lang.sql.1.5": "Choose data types and handle NULL values correctly.", "lang.sql.1.6": "Add, change and remove rows safely.", "lang.sql.2.1": "Create tables with primary keys, foreign keys and constraints.", "lang.sql.2.2": "Explain why we normalize and recognise 1NF, 2NF and 3NF.", "lang.sql.2.3": "Combine tables with INNER JOIN and LEFT JOIN and find rows with no match.", "lang.sql.2.4": "Summarise data with aggregates, GROUP BY and HAVING.", "lang.sql.2.5": "Add labels and logic to query results with CASE.", "lang.sql.2.6": "Write subqueries in WHERE, SELECT and FROM and choose between a subquery and a JOIN.", "lang.sql.2.7": "Create and remove an index and explain when an index is worth it.", "lang.sql.3.1": "Write clear queries with CTEs and a simple recursive CTE.", "lang.sql.3.2": "Rank rows, calculate running totals and compare with the previous row using window functions.", "lang.sql.3.3": "Create, use and change a view.", "lang.sql.3.4": "Write and run a stored procedure with an input in MySQL.", "lang.sql.3.5": "Use BEGIN, COMMIT and ROLLBACK and explain ACID and locking.", "lang.sql.3.6": "Create a user, grant and revoke permissions and explain how to stop SQL injection.", "lang.sql.3.7": "Read an execution plan and speed up a slow query.", "lang.sql.3.8": "Build and query a complete database from an empty file using all the course skills."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

/* CompTIA A+ course objectives */
(function () { var O = {"ap.1.1": "Name the main internal components of a smartphone or tablet and explain why most are not upgradeable.", "ap.1.2": "Describe mobile battery types, signs of failure and how storage and memory work in phones.", "ap.1.3": "Compare LCD and OLED, and explain the roles of the digitizer, cameras and microphones.", "ap.1.4": "List the wireless radios and biometric features of a mobile device and what each is used for.", "ap.1.5": "Describe safe steps and tools for repairing a mobile device.", "ap.1.6": "Identify USB-C, Micro-USB and Lightning connectors and their typical uses.", "ap.1.7": "Pair a Bluetooth device and share a phone's connection by hotspot or tethering.", "ap.1.8": "Explain what docking stations and port replicators do and name common mobile accessories.", "ap.1.9": "Compare cellular generations and explain SIM and eSIM.", "ap.1.10": "Configure Wi-Fi, Bluetooth and location permissions on a phone.", "ap.1.11": "Distinguish MDM, MAM, BYOD and corporate-owned device models.", "ap.1.12": "Set up and troubleshoot mobile sync of mail, contacts, calendar and cloud apps.", "ap.2.1": "Compare TCP and UDP and describe the three-way handshake.", "ap.2.2": "Recall the standard port numbers for common services.", "ap.2.3": "Recall more common ports: POP3, IMAP, NetBIOS, LDAP, SMB and RDP.", "ap.2.4": "Match Wi-Fi standards to bands and describe the trade-offs.", "ap.2.5": "Choose wireless channels and recognise interference sources.", "ap.2.6": "Compare Bluetooth, NFC and RFID by range and use.", "ap.2.7": "Describe the DNS, DHCP, file, print and mail server roles.", "ap.2.8": "Explain the roles of web, database, AAA, syslog and NTP servers.", "ap.2.9": "Explain proxies, load balancers, spam gateways, UTM, SCADA and IoT.", "ap.2.10": "Recognise DNS record types and the email protections SPF, DKIM and DMARC.", "ap.2.11": "Describe DHCP scopes, leases and reservations.", "ap.2.12": "Explain what VLANs and VPNs do and why.", "ap.2.13": "Distinguish routers, switches and access points.", "ap.2.14": "Explain firewalls, patch panels and PoE.", "ap.2.15": "Identify modems, ONTs, NICs and describe SDN.", "ap.2.16": "Compare the main internet connection types.", "ap.2.17": "Match network types to their scale.", "ap.2.18": "Identify IPv4 and IPv6 formats and tell public from private addresses.", "ap.2.19": "Explain static vs DHCP addressing, APIPA, subnet mask and default gateway.", "ap.2.20": "Configure a SOHO router with secure Wi-Fi and a guest network.", "ap.2.21": "Choose the right tool for each networking cabling task.", "ap.3.1": "Identify common data and power cables and connectors.", "ap.3.2": "Match video connectors to features and use adapters correctly.", "ap.3.3": "Name PC internals and choose a matching motherboard form factor.", "ap.3.4": "Identify motherboard power, data and expansion connectors.", "ap.3.5": "Choose and install RAM correctly.", "ap.3.6": "Describe CPU architectures, cores, threads and virtualization support.", "ap.3.7": "Check CPU compatibility and install a CPU safely.", "ap.3.8": "Explain BIOS/UEFI, CMOS battery, Secure Boot and TPM.", "ap.3.9": "Describe HDD technology, speeds and form factors.", "ap.3.10": "Compare SATA, M.2 and NVMe SSDs.", "ap.3.11": "Choose a RAID level and state its fault tolerance.", "ap.3.12": "Identify removable storage media and their capacities.", "ap.3.13": "Select a PSU and identify its connectors.", "ap.3.14": "Describe PC cooling methods and airflow.", "ap.3.15": "Start a PC build by preparing and populating the motherboard.", "ap.3.16": "Finish a PC build and check connections.", "ap.3.17": "Perform a first boot and a safe firmware update.", "ap.3.18": "Compare display technologies and specs.", "ap.3.19": "Name the seven steps of laser printing.", "ap.3.20": "Compare inkjet, thermal, impact and 3D printers.", "ap.3.21": "List printer consumables and maintenance tasks.", "ap.3.22": "Install, share and secure a printer.", "ap.4.1": "Explain hypervisors, VM resources and snapshots.", "ap.4.2": "Describe virtual network modes, sandboxes and containers.", "ap.4.3": "Distinguish cloud deployment and service models.", "ap.4.4": "Explain the key characteristics of the cloud.", "ap.5.1": "Apply the six-step CompTIA troubleshooting methodology.", "ap.5.2": "Diagnose POST errors, beep codes and no-boot problems.", "ap.5.3": "Troubleshoot CPU, RAM and motherboard problems.", "ap.5.4": "Diagnose power supply problems safely.", "ap.5.5": "Troubleshoot HDD, SSD and RAID failures.", "ap.5.6": "Troubleshoot display, GPU and projector problems.", "ap.5.7": "Fix common print quality problems.", "ap.5.8": "Troubleshoot jams, connectivity and print queue problems.", "ap.5.9": "Troubleshoot common mobile device problems.", "ap.5.10": "Troubleshoot IP, APIPA, DNS and DHCP problems on wired networks.", "ap.5.11": "Troubleshoot wireless, slow network, VPN, router and switch issues.", "ap.5.12": "Apply the troubleshooting method to a PC that will not boot.", "ap.5.13": "Diagnose a PC with no display.", "ap.5.14": "Diagnose and fix a slow PC.", "ap.5.15": "Troubleshoot a network outage step by step.", "ap.5.16": "Troubleshoot a printer that will not print.", "ap.6.1": "Compare the major desktop and mobile operating systems.", "ap.6.2": "Match file systems to operating systems and explain OS life cycles.", "ap.6.3": "Choose a boot method and an installation type.", "ap.6.4": "Install Windows 11 and understand GPT vs MBR.", "ap.6.5": "Plan feature updates, upgrade paths and multiboot setups.", "ap.6.6": "Compare Windows editions and Windows 11 requirements.", "ap.6.7": "Explain domain vs workgroup and which features each edition has.", "ap.6.8": "Use Task Manager to monitor and manage processes.", "ap.6.9": "Use MMC snap-ins for devices, disks, certificates and users.", "ap.6.10": "Use Event Viewer, Task Scheduler and Performance Monitor.", "ap.6.11": "Use the six core Windows utilities.", "ap.6.12": "Navigate folders and manage files in Command Prompt.", "ap.6.13": "Use core Windows network commands.", "ap.6.14": "Use disk and system maintenance commands.", "ap.6.15": "Find the right Control Panel utility for a task.", "ap.6.16": "Navigate the Windows Settings app.", "ap.6.17": "Use shares, mapped drives and domain join.", "ap.6.18": "Configure client network settings in Windows.", "ap.6.19": "Navigate macOS and use Continuity.", "ap.6.20": "Use Apple ID, iCloud, Time Machine, FileVault, Keychain, Disk Utility and Terminal.", "ap.6.21": "Move around the Linux file system and manage files.", "ap.6.22": "Manage Linux permissions, root access and packages.", "ap.6.23": "Use Linux commands for processes, disks and networks.", "ap.6.24": "Understand Linux config files, systemd, kernel and bootloader.", "ap.6.25": "Install applications safely and plan their impact.", "ap.6.26": "Describe cloud productivity services and how they are managed.", "ap.e1.1": "Check your readiness across the Core 1 (220-1201) domains with 20 exam-style questions.", "ap.e1.2": "Sit a full-length, timed A+ Core 1 (220-1201) mock exam and find the domains you still need to review.", "ap.e2.1": "Check your readiness across the Core 2 (220-1202) domains with 20 exam-style questions.", "ap.e2.2": "Sit a full-length, timed A+ Core 2 (220-1202) mock exam and find the domains you still need to review."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

(function () { var O = {"im7.9": "Write queries that choose columns, filter with WHERE, AND, OR, IN, LIKE and IS NULL, sort and limit results, and use DISTINCT and aggregates."}; Object.keys(O).forEach(function (k) { LESSON_OBJECTIVES[k] = O[k]; }); })();

/* What each module teaches in one line, and why it matters: LEVEL_WHY[id] = [in short, why you need it].
   LESSON_WHY[lessonKey] = why you need that lesson. Shown inside the Objective box. */
var LEVEL_WHY = {
"l0": [
"What IT is, which jobs exist in it and how to study it step by step.",
"You cannot choose a path you do not know. This gives you the map before you start walking, so you do not waste months on the wrong things."
],
"l1": [
"What a computer is, the parts inside it, and how it turns data into results.",
"Every IT job touches computers. If you know what is inside and how it works, problems stop looking like magic and you can explain them to users."
],
"l2": [
"What an operating system does, and how Windows, Linux and mobile systems differ.",
"Most support tickets are about the operating system. You need to move around Windows and Linux with confidence before you can fix or manage them."
],
"l3": [
"How devices connect and talk: networks, devices, IP and MAC addresses, and your first network commands.",
"Almost every problem ends with 'is it the network?'. With these basics you can answer that question yourself in minutes."
],
"l4": [
"The main cyber threats and the daily habits that stop them: strong passwords, MFA and safe behaviour.",
"IT staff hold the keys to company data. One careless click can cost a company millions, so every employer expects these habits from day one."
],
"l5": [
"How to find and get your first IT job, and what a normal working day looks like.",
"Skills alone do not get you hired. You need a good profile, the right job sites and realistic expectations of the work."
],
"l55": [
"How a support technician works: the role, a troubleshooting method, remote tools, ITSM and ticketing.",
"Help desk is the most common first IT job. This is exactly what you will do there every day, so you arrive ready instead of lost."
],
"l54": [
"The tools used to talk to users and fix their computers from far away: Slack, Zoom, RDP, Quick Assist, TeamViewer and AnyDesk.",
"Most support today is remote. If you cannot connect to a user's screen and communicate clearly, you cannot solve their problem."
],
"l52": [
"What Microsoft 365 includes and how to solve the everyday user problems in Outlook, Teams, OneDrive and accounts.",
"Most companies run on Microsoft 365. A large share of first-line tickets are about it, so this knowledge is used daily."
],
"l53": [
"How to help users with Gmail, Drive, Meet, Docs and their Google account.",
"Many companies and schools use Google Workspace instead of Microsoft 365. Knowing both doubles the jobs you can apply for."
],
"l56": [
"How to talk to users, listen, stay calm, write clearly, manage your time and work in a team.",
"People are rarely fired for weak technical skills; they are fired or passed over for poor communication. These skills get you hired and promoted."
],
"im4": [
"How data really moves: IP addressing and subnetting, ARP, DHCP, DNS, TCP and UDP, NAT and VLANs.",
"This is the base of networking, cloud and security jobs. Without it you cannot read a packet capture, design a network or understand an attack."
],
"im2": [
"How to manage Windows properly: users, permissions, services, storage, updates, PowerShell and troubleshooting tools.",
"Most company computers and many servers run Windows. Administrators who can manage them without guessing are always needed."
],
"im3": [
"How to work on the Linux command line: files, permissions, users, packages, services, logs and basic scripts.",
"Most servers, cloud systems and security tools run Linux. You cannot work in cloud, DevOps or security without it."
],
"im5": [
"How Active Directory organises a company: domains, users, groups, OUs and Group Policy.",
"Nearly every medium and large company logs in through Active Directory. Managing accounts and access in it is a daily admin task and a main target for attackers."
],
"im8": [
"How the web works: HTTP, browsers, servers, HTML basics, APIs and web security basics.",
"Almost every application is now a web application. You need this to support, host, test or secure anything that runs in a browser."
],
"im10": [
"How one computer runs many: virtual machines, hypervisors and containers.",
"Modern IT runs on virtual machines and containers. They also let you build a home lab and practise everything else for free."
],
"im7": [
"How applications store data: tables, keys, relationships, SQL queries and backups.",
"Every application has a database behind it. Being able to read and query data is useful in support, development, data and security work."
],
"im12": [
"What AI is, how it works in simple terms, and how to use it safely at work.",
"AI tools are now part of daily IT work. You need to use them well and know their risks, or you fall behind those who do."
],
"im11": [
"What the cloud is, its service models, and the main services of the big providers.",
"Companies are moving their systems to the cloud. Almost every IT job advert now asks for cloud knowledge."
],
"im9": [
"How security is done in practice: hardening, monitoring, SIEM tools and incident response basics.",
"This turns security theory into the tasks a SOC analyst or admin actually performs. It is the bridge to a cybersecurity career."
],
"adv-im4": [
"Advanced networking: switching, routing protocols, high availability, security, monitoring and design.",
"This is the level real network engineers work at. It is what you need to build and fix company networks and pass professional exams."
],
"adv-im2": [
"Advanced Windows: server roles, automation, patching and monitoring at scale.",
"Managing one server is easy; managing hundreds needs these skills. This is what separates a senior administrator from a junior one."
],
"adv-im3": [
"Advanced Linux: servers, shell scripting, networking services, security and hardening.",
"Production Linux servers must stay fast, safe and online. These are the skills employers pay for in Linux, cloud and DevOps roles."
],
"adv-im5": [
"Active Directory at scale: design, replication, trusts, security and recovery.",
"When Active Directory breaks, the whole company stops. Engineers who can design, protect and recover it are highly valued."
],
"adv-im8": [
"Advanced web: architecture, performance, security and modern APIs.",
"Fast and secure web systems are a business need. You need this depth to run, build or attack and defend real web applications."
],
"adv-im10": [
"Running virtualization and containers in production: clusters, storage, networking and orchestration.",
"This is how real data centers and cloud platforms run. It is required knowledge for infrastructure, cloud and DevOps engineers."
],
"adv-im7": [
"Advanced databases: design, performance, high availability and security.",
"Slow or lost data stops a business. These skills keep databases fast, safe and always available."
],
"adv-im12": [
"Advanced AI: how models are built, used in systems, evaluated and kept safe.",
"Companies are putting AI into their products. People who understand how it really works and where it fails are in strong demand."
],
"adv-im11": [
"Advanced cloud: architecture, networking, identity, automation and cost control.",
"Designing cloud systems that are secure, reliable and affordable is what cloud engineers and architects are hired to do."
],
"adv-im9": [
"Advanced security: detection, investigation, threat hunting and response.",
"This is the daily work of experienced SOC analysts and security engineers, and the difference between noticing an attack and stopping it."
],
"netplus-1": [
"The networking theory of the exam: OSI and TCP/IP, devices, ports, cabling, topologies and IP addressing.",
"It is 23% of the Network+ exam and the base for every other domain. Engineers use these ideas every day."
],
"netplus-2": [
"How to build networks: routing, switching, VLANs, wireless and physical installation.",
"It is the hands-on part of the job: this is what you actually configure as a network technician."
],
"netplus-3": [
"How to keep a network running: monitoring, documentation, DHCP, DNS, access and disaster recovery.",
"Networks must stay up after they are built. Operations is where most network staff spend their time."
],
"netplus-4": [
"How to protect a network: threats, attacks, hardening, access control and security devices.",
"Every network is attacked. Employers expect network staff to secure what they build."
],
"netplus-5": [
"A method and the tools to find and fix cable, wireless, addressing and service problems.",
"It is the largest skill employers test in interviews: can you find out why the network is not working?"
],
"netplus-6": [
"Your exam readiness, with a practice quiz and a full timed mock exam.",
"Practising under real conditions shows your weak domains before the real exam, which costs money to retake."
]
};
var LESSON_WHY = {
"0.1": "So you know how this site is organised and can follow it in the right order without getting lost.",
"0.2": "So you understand what the field really is before you invest time and money in it.",
"0.3": "So you can pick a direction that fits you instead of studying everything at random.",
"0.4": "So you study in a way that sticks and do not give up after a few weeks.",
"1": "Everything in IT runs on a computer. You must be able to explain it simply to users and in interviews.",
"2": "So you can name the parts when something breaks and know what to check or replace.",
"3": "So you can tell a hardware problem from a software problem, which is the first question in any ticket.",
"4": "So you understand why a computer is slow or freezes instead of guessing.",
"5": "Sizes, speeds, addresses and permissions are all written this way. Without it they are just strange numbers.",
"58": "You need binary to understand IP addresses and subnetting later; both are asked in exams and interviews.",
"6": "So you know what the operating system is responsible for when you troubleshoot a problem.",
"10": "Windows is on most work computers, so most of your first tickets will be about it.",
"11": "Linux runs most servers and security tools. Starting early makes cloud and security much easier later.",
"13": "Users bring phones, tablets and Macs to work, and you will be asked to support them too.",
"15": "So 'the network is down' becomes something you can understand and investigate.",
"n3.2": "So you know what people mean by LAN, WAN or Wi-Fi network when they describe a problem or a project.",
"16": "So you know which box does what, and which one to check when a connection fails.",
"n3.6": "So you can read a network diagram and understand how one failure affects the rest.",
"17": "Addresses are how you find and identify any device. You will read them in every network problem.",
"51": "It gives you a step-by-step way to think about network problems, and everyone in IT speaks in these layers.",
"n3.10": "These four commands solve a large share of everyday connection problems.",
"n3.11": "'No internet' is one of the most common tickets. A fixed order of checks finds the cause quickly.",
"27": "So you understand what you are protecting and why security is part of every IT job.",
"28": "You cannot stop what you cannot recognise. Knowing the attacks lets you spot them and warn users.",
"31": "Stolen passwords are the most common way attackers get in. This is the first protection you will set up for users.",
"52": "These daily habits prevent most incidents and are expected from every IT employee.",
"54": "So you apply in the right places with the right profile and get interviews sooner.",
"55": "So you know what to expect at work and can speak about it confidently in an interview.",
"linkedin.0.1": "Most IT recruiters search LinkedIn first. A good profile brings job offers to you.",
"glassdoor.0.1": "So you can check salary, reviews and interview questions before you apply or accept an offer.",
"indeed.0.1": "It is one of the largest job sites. Good searches and filters save hours and find more suitable jobs.",
"5.5.1": "So you know exactly what the job asks of you before your first day.",
"5.5.2": "A method stops you from guessing and lets you solve problems you have never seen before.",
"5.5.3": "Most users are not next to you. Remote tools let you see and fix their problem directly.",
"5.5.4": "Good notes, honesty and follow-up are what make users and managers trust you.",
"57": "Companies run support with these processes. Knowing the words lets you fit into a team quickly.",
"ss.1": "Users do not speak IT. If they do not understand you, the problem is not solved for them.",
"ss.2": "The user's first description is often incomplete. Good questions get you to the real problem faster.",
"ss.3": "Angry users are part of support. Staying calm keeps the call short and protects your reputation.",
"ss.4": "Your tickets and emails are read by colleagues and managers. Clear writing saves everyone time and shows your quality.",
"ss.5": "You will have more tickets than time. Choosing the right order keeps the important things from being late.",
"ss.6": "Nobody knows everything. Asking and escalating at the right moment solves problems faster than struggling alone.",
"ss.7": "Small daily habits are what turn a beginner into the person the team relies on."
};
function whyRows(ob, short, why) { function row(ic, t, x) { var p = document.createElement("p"); p.className = "obj-why"; var b = document.createElement("b"); b.textContent = ic + " " + t + " "; p.appendChild(b); p.appendChild(document.createTextNode(x)); ob.appendChild(p); } if (short) row("\uD83D\uDCD8", "In short:", short); if (why) row("\uD83D\uDCA1", "Why you need it:", why); }
