/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* ------------------------------------------------------------
   COURSES & TOOLS DATA  -  edit this file to change the ITIL 4 course
   and the tool pages (levels, certifications, lessons).

   Lesson keys are made automatically:  "itil.2.3"  = ITIL, level 2, lesson 3
                                        "servicenow.1.4" = ServiceNow, level 1, lesson 4
   To add a video to one of these lessons, add its key to VIDEOS in roadmap.js.
   ------------------------------------------------------------ */

/* ITIL Foundation course (opens from the ITIL node under Level 5) */
const ITIL_COURSE = {
  id: "itil", name: "ITIL Foundation", vendor: "PeopleCert", badge: "ITIL", color: "#4ade80",
  desc: "The world's most used framework for IT service management. Learn it level by level, then pass the ITIL Foundation exam.",
  note: "ITIL (Version 5) launched in January 2026 and runs alongside ITIL 4. An ITIL 4 Foundation certificate stays valid and counts as the starting point for every higher ITIL level.",
  /* ITIL (Version 5) certification roadmap. Every box is a module with lessons; "foundation" opens the course above. */
  modules: {
    foundation: { code: "Foundation", title: "ITIL Foundation", color: "#38bdf8", desc: "For beginners and IT professionals learning IT Service Management.", foundation: true },
    transformation: { code: "Transformation", title: "ITIL Transformation", color: "#a78bfa", exam: true, desc: "For professionals leading organizational change and digital transformation. Shared requirement for all three designations: complete it once.",
      lessons: ["What ITIL Transformation Covers", "Leading Organisational Change", "Digital Transformation Basics", "Building a Transformation Roadmap", "Measuring Transformation Success"] },
    msf: { code: "MSF", title: "Monitor, Support and Fulfil", color: "#34d399", exam: true, desc: "For service desk, support and incident management professionals.",
      lessons: ["Monitor, Support and Fulfil Overview", "Monitoring and Event Management", "Incident Management in Practice", "Service Desk Operations", "Service Request Fulfilment"] },
    pic: { code: "PIC", title: "Plan, Implement and Control", color: "#34d399", exam: true, desc: "For change, deployment, release and asset management professionals.",
      lessons: ["Plan, Implement and Control Overview", "Change Enablement", "Release and Deployment", "IT Asset and Configuration Management", "Planning and Control in Practice"] },
    cai: { code: "CAI", title: "Collaborate, Assure and Improve", color: "#34d399", exam: true, desc: "For supplier, relationship and continual improvement professionals.",
      lessons: ["Collaborate, Assure and Improve Overview", "Supplier Management", "Relationship Management", "Service Assurance", "Continual Improvement in Practice"] },
    product: { code: "Product", title: "ITIL Product", color: "#38bdf8", exam: true, desc: "For digital product managers.",
      lessons: ["What ITIL Product Covers", "The Digital Product Lifecycle", "Product Ownership and Roadmaps", "Measuring Product Value"] },
    service: { code: "Service", title: "ITIL Service", color: "#38bdf8", exam: true, desc: "For IT service managers.",
      lessons: ["What ITIL Service Covers", "Designing and Running Services", "Service Levels and Performance", "Service Value Streams"] },
    experience: { code: "Experience", title: "ITIL Experience", color: "#38bdf8", exam: true, desc: "For customer and user experience professionals.",
      lessons: ["What ITIL Experience Covers", "Customer and User Journeys", "Designing Great Experiences", "Measuring Experience"] },
    strategy: { code: "Strategy", title: "ITIL Strategy", color: "#f472b6", exam: true, desc: "For professionals responsible for digital strategy and business alignment.",
      lessons: ["What ITIL Strategy Covers", "Digital Strategy and Business Alignment", "Portfolio and Investment Decisions", "Governance and Risk", "Communicating Strategy"] },
    master: { code: "Master", title: "ITIL Master", color: "#fbbf24", desc: "For experienced professionals who achieve all three designations. No separate exam.",
      lessons: ["What ITIL Master Means", "Holding PM, MP and SL Together", "Planning Your Route to Master"] },
    aigov: { code: "AI Gov", title: "ITIL AI Governance", color: "#94a3b8", exam: true, desc: "Optional extension for professionals responsible for AI governance, risk and responsible AI adoption.",
      lessons: ["What ITIL AI Governance Covers", "AI Risk and Responsible AI", "Policies and Controls for AI", "AI Governance in Practice"] }
  },
  /* the three designations (each needs Foundation + Transformation + its modules) */
  designations: [
    { id: "pm", name: "Practice Manager", color: "#34d399", desc: "For IT operations managers and practice owners.", rule: "Choose ONE", modules: ["msf", "pic", "cai"] },
    { id: "mp", name: "Managing Professional", color: "#38bdf8", desc: "For professionals managing digital products and services.", rule: "ALL THREE required", modules: ["product", "service", "experience"] },
    { id: "sl", name: "Strategic Leader", color: "#f472b6", desc: "For IT directors and senior decision-makers.", rule: "ONE required", modules: ["strategy"] }
  ],
  levels: [
    { title: "Getting Started", lessons: ["What Is IT Service Management", "What Is ITIL", "Why Companies Use ITIL", "ITIL Evolution"] },
    { title: "Key Concepts", lessons: ["Products and Services", "Service Offerings", "Value and Value Co-Creation", "Service Consumers and Stakeholders", "Outcomes, Outputs, Costs and Risks", "Utility and Warranty", "Service Relationships", "Key ITIL Terminology Review"] },
    { title: "The Four Dimensions", lessons: ["Introduction to the Four Dimensions", "Organizations and People", "Information and Technology", "Partners and Suppliers", "Value Streams and Processes"] },
    { title: "Product and Service Lifecycle", lessons: ["Understanding the Product and Service Lifecycle", "Discover", "Design", "Acquire and Build", "Transition", "Operate, Deliver and Support"] },
    { title: "Value System and Guiding Principles", lessons: ["Introduction to the ITIL Value System", "The Seven Guiding Principles", "Focus on Value", "Start Where You Are", "Progress Iteratively with Feedback", "Collaborate and Promote Visibility", "Think and Work Holistically", "Keep It Simple and Practical", "Optimize and Automate", "Governance", "The Service Value Chain", "Management Practices and Continual Improvement"] },
    { title: "Value Streams", lessons: ["What Is a Value Stream", "Value Stream Mapping", "Identifying Waste and Bottlenecks", "Improving Value Streams"] },
    { title: "AI in ITSM", lessons: ["Introduction to AI in IT Service Management", "AI in the Product and Service Lifecycle", "AI in the ITIL Value Chain", "AI Governance"] },
    { title: "ITIL with Other Frameworks", lessons: ["Understanding DevOps", "ITIL and DevOps Together", "Understanding PRINCE2", "ITIL and PRINCE2 Together"] },
    { title: "Exam Preparation", exam: true, lbl: "3.E", lessons: [["itil.e.1", "Understanding the ITIL Exam"], ["itil.e.2", "Official Exam Objectives Checklist"], ["itil.e.3", "Key Terms and Definitions Revision"], ["itil.e.4", "Understanding ITIL Exam Questions"], ["itil.e.5", "Exam Strategy and Time Management"], ["itil.e.6", "Topic-Based Practice Questions"], ["itil.e.7", "Full Mock Exam (40 Questions)"], ["itil.e.8", "Mock Exam Review and Booking"]] }
  ]
};

/* Tools. Each tool has levels from 0 (basics) up to expert.
   cert: [code, full name, vendor]  (leave out when the level has no official exam)
   role: what you can do / are at this level (shown on the right of the pyramid)  */
const TOOL_GROUPS = [
  { id: "jobs", name: "Job-Search Platforms", emoji: "🧰" },
  { id: "ticketing", name: "Ticketing Systems", emoji: "🎫" },
  { id: "collab", name: "IT Communication, Collaboration & Remote Access", emoji: "🖥️" },
  { id: "network", name: "Networking Tools", emoji: "🦈" },
  { id: "webserver", name: "Web Servers", emoji: "🌐" },
  { id: "virtual", name: "Virtualization Tools", emoji: "🖥️" },
  { id: "containers", name: "Containers", emoji: "🐳" },
  { id: "wintools", name: "Windows Admin Tools", emoji: "🪟" },
  { id: "apitools", name: "Developer & API Tools", emoji: "🔌" },
  { id: "dbtools", name: "Database Tools", emoji: "🗄️" },
  { id: "sectools", name: "Security Tools", emoji: "🔍" },
  { id: "endpoint", name: "Device Management", emoji: "💻" },
  { id: "automation", name: "Automation Tools", emoji: "⚙️" },
  { id: "analytics", name: "Data & Analytics Tools", emoji: "📊" },
  { id: "siem", name: "SIEM Tools", emoji: "🛡️" },
  { id: "editors", name: "Code & Text Editors", emoji: "📝" },
  { id: "everyday", name: "Everyday Security Tools", emoji: "🔑" }
];

const TOOLS = [
  { id: "linkedin", name: "LinkedIn", group: "jobs", color: "#0a66c2", tags: ["Jobs", "Networking", "Profile"],
    desc: "The biggest professional network. Recruiters search it every day for IT support people.",
    note: "There is no official exam. Your profile and your network are your certificate.",
    single: true,
    levels: [
      { title: "LinkedIn for IT Jobs", role: "One lesson", color: "#0a66c2", lessons: ["LinkedIn for IT Jobs: Build Your Profile & Find Entry-Level IT Work"] }
    ]},
  { id: "glassdoor", name: "Glassdoor", group: "jobs", color: "#0caa41", tags: ["Jobs", "Salaries", "Reviews"],
    desc: "Job listings plus company reviews, salaries and real interview questions.",
    note: "There is no official exam. Use it to research companies before you apply.",
    single: true,
    levels: [
      { title: "Glassdoor for Beginners", role: "One lesson", color: "#0caa41", lessons: ["Glassdoor for Beginners: Research Companies Before You Apply"] }
    ]},
  { id: "indeed", name: "Indeed", group: "jobs", color: "#2557a7", tags: ["Jobs", "CV", "Applications"],
    desc: "One of the largest job boards. Great for entry-level help desk and IT support roles.",
    note: "There is no official exam. Indeed offers optional skill tests you can show on your profile.",
    single: true,
    levels: [
      { title: "Indeed for IT Jobs", role: "One lesson", color: "#2557a7", lessons: ["How to Use Indeed to Find Your First IT Job (Search, Filter & Apply)"] }
    ]},

  { id: "servicenow", name: "ServiceNow", group: "ticketing", color: "#62d84e", tags: ["ITSM", "Tickets", "ITIL"],
    desc: "The leading enterprise IT service management platform. Most big companies run their service desk on it.",
    note: "ServiceNow certifications build on each other like a pyramid: CSA first, then CAD, then CIS, Suite and finally the expert architect exams.",
    levels: [
      { title: "ServiceNow Basics for the Service Desk", role: "Fulfiller / Agent", color: "#60a5fa", lessons: ["What Is ServiceNow? Beginner Introduction for IT Support", "ServiceNow for Beginners: Incidents vs Service Requests (Create, Update, Resolve)", "ServiceNow Knowledge Base + Free Developer Instance (PDI) Lab"] },
      { title: "Certified System Administrator", role: "Systems Administrator", color: "#34d399", cert: ["CSA", "ServiceNow Certified System Administrator", "ServiceNow"],
        groups: [["Domain 1: Platform Overview and Navigation — 7%", 1], ["Domain 2: Instance Configuration — 10%", 2], ["Domain 3: Configuring Applications for Collaboration — 20%", 5], ["Domain 4: Self-Service and Automation — 20%", 3], ["Domain 5: Database Management and Platform Security — 30%", 4], ["Domain 6: Data Migration and Integration — 13%", 2]],
        lessons: ["ServiceNow Platform Overview and Capabilities", "Applications, Plugins and Instance Configuration", "Personalization, Customization and User Interfaces", "Lists, Filters, Tags and Forms", "Form Configuration, Templates and Advanced Configuration", "Task Management and Visual Task Boards", "Reports, Dashboards and Platform Analytics", "Notifications", "Knowledge Management", "Service Catalog and Catalog Items", "Workflow Studio and Virtual Agent", "Tables, Fields and Data Schema", "Users, Groups, Roles and Access Control", "Importing Data, CMDB and CSDM", "Security Center and Shared Responsibility Model", "UI Policies and Business Rules", "Update Sets and Scripting Fundamentals"],
        exam: ["Understanding the CSA Exam", "Complete CSA Exam Objectives Checklist", "CSA Practice Questions", "Full CSA Mock Exam and Review"] },
      { title: "Certified Application Developer", role: "Application Developer", color: "#22d3ee", cert: ["CAD", "ServiceNow Certified Application Developer", "ServiceNow"],
        lessons: ["Application Design, Scope & Modules", "Data Models, Tables & Relationships", "Forms, Lists, UI Actions & Record Producers", "Client Scripts, g_form & g_user Explained", "Business Rules & GlideRecord for Beginners", "Application Security & Access Control Lists (ACLs)", "Scope, Cross-Scope Access & GlideSystem", "Flow Designer & Workflow Automation", "Application Properties, Events & Scheduled Jobs", "Script Includes & Reusable Utilities", "Sending & Receiving Email", "Importing CSV & Excel Data", "REST APIs & External Integrations", "Testing, Debugging & Troubleshooting", "Managing, Reviewing & Delivering Applications"],
        exam: ["CAD Exam Explained: Domains, Format & How to Prepare", "CAD Exam Objectives Checklist (All 6 Domains)", "CAD Practice Questions", "CAD Full Mock Exam and Review", "CAD Exam: Booking & Exam Day Tips"] },
      { title: "Certified Implementation Specialist (ITSM)", role: "Implementation Specialist", color: "#a78bfa", cert: ["CIS-ITSM", "Certified Implementation Specialist – IT Service Management", "ServiceNow"],
        lessons: ["Incident Management Setup", "Problem Management Setup", "Change Management Setup", "Service Catalog and Request Fulfillment", "Knowledge Management", "CMDB and CSDM Basics", "SLAs and Workflows", "CIS-ITSM Exam Preparation"] },
      { title: "Suite Certification", role: "Application Specialist", color: "#fb7185", cert: ["SUITE", "ServiceNow Suite Certification (e.g. ITSM Professional)", "ServiceNow"],
        lessons: ["What Suite Certifications Are", "Choosing Your Suite (ITSM, CSM, HR...)", "Micro-certifications and Accreditations", "Advanced ITSM Features", "Suite Exam Preparation"] },
      { title: "Certified Technical Architect", role: "Technical Architect", color: "#fbbf24", cert: ["CTA", "ServiceNow Certified Technical Architect", "ServiceNow"],
        lessons: ["ServiceNow Platform Architecture", "Integration Architecture", "Security and Governance", "Architecture Design Scenarios"],
        exam: ["CTA Exam Preparation"] },
      { title: "Certified Master Architect", role: "Master Architect", color: "#f97316", cert: ["CMA", "ServiceNow Certified Master Architect", "ServiceNow"],
        lessons: ["Enterprise Architecture Strategy", "Business and Technology Alignment", "Enterprise Transformation", "Architecture Governance", "Portfolio and Platform Strategy", "Leadership and Decision-Making"],
        exam: ["CMA Assessment Preparation"] }
    ]},
  { id: "jira", name: "Jira Service Management", group: "ticketing", color: "#1868db", tags: ["Helpdesk", "Tickets", "Atlassian"],
    desc: "Atlassian's service desk tool, used by many tech companies and start-ups.",
    note: "Atlassian certifications: Foundation (ACH-815), Jira User (ACA-900), Service Desk Agent (ACA-925), Project Administrator (ACP-420) and Administrator (ACP-120). ACP-620 is not included: it retires in January 2027 and its content moves into the new ACP-120.",
    levels: [
      { title: "Jira Service Management Foundation", role: "Foundation", color: "#8aa4c8", beginner: 4, cert: ["ACH-815", "Jira Service Management with AI Fundamentals", "Atlassian"],
        lessons: ["What Is Jira Service Management?", "Service Projects, Queues and Requests", "Getting a Free Jira Cloud Site", "Handling Your First Request",
          "ITSM Practices in JSM", "Incident, Problem and Change in JSM", "Assets and the CMDB", "AI Features in JSM"] },
      { title: "Jira Essentials", role: "Jira User", color: "#7aa7ff", cert: ["ACA-900", "Jira Essentials", "Atlassian"],
        lessons: ["Jira Essentials: Projects, Work Items and Boards", "Searching with Filters and JQL", "Working with Workflows and Statuses", "Dashboards and Reports for Users"] },
      { title: "JSM Agent Essentials", role: "Service Desk Agent", color: "#4c9aff", cert: ["ACA-925", "Jira Service Management Agent Essentials", "Atlassian"],
        lessons: ["Working Requests in Queues", "Comments, Internal Notes and Customers", "SLAs for Agents", "Linking Knowledge Articles"] },
      { title: "Managing Jira Service Projects", role: "Project Administrator", color: "#1868db", cert: ["ACP-420", "Managing Jira Service Projects for Cloud", "Atlassian"],
        lessons: ["Request Types and Portal", "Workflows and Automation", "SLA Configuration", "Permissions and Customer Access", "Reports"] },
      { title: "Jira Administration", role: "Administrator", color: "#0c3b8a", cert: ["ACP-120", "Jira Administration for Cloud", "Atlassian"],
        lessons: ["Global Settings and Schemes", "Users, Groups and Product Access", "Custom Fields and Screens", "Advanced Automation"] }
    ]},

  { id: "microsoft365", name: "Microsoft 365", group: "collab", color: "#d83b01", tags: ["Outlook", "Teams", "OneDrive", "SharePoint", "Copilot"],
    desc: "Outlook, Teams, OneDrive, SharePoint and more: the productivity ecosystem most offices use every day.",
    note: "Levels 3, 4 and 5 are separate specializations: take the one that matches your job, in any order. Microsoft changes its exams often. MS-900 retired on 31 March 2026 (replaced by AB-900). MS-102 is retiring and is replaced by AB-650. Always check Microsoft Learn before you book.",
    levels: [
      { title: "Microsoft 365 for IT Support", role: "Beginner", desc: "Outlook, Teams, OneDrive, SharePoint, accounts, licensing basics and troubleshooting.", color: "#f2a07b", lessons: ["What Is Microsoft 365?", "Outlook: Mail, Calendar and Common Problems", "Teams: Chat, Meetings and Calls", "OneDrive: Sync and Sharing", "SharePoint: Sites and Libraries", "Fixing the Top 10 User Issues"] },
      { title: "Microsoft 365 Fundamentals", role: "Fundamentals", color: "#ff8c4c", cert: ["AB-900", "Microsoft 365 Copilot and Agent Administration Fundamentals", "Microsoft"],
        exam: [["microsoft365.1.x1", "AB-900 Practice Questions"], ["microsoft365.1.x2", "AB-900 Full Mock Exam"]],
        desc: "Microsoft 365 admin centers, licences, security, Purview data protection, and Copilot and agents. 26 short lessons for the AB-900 exam.",
        lessons: ["What Is Microsoft 365 Copilot?", "Microsoft 365 Licenses: Who Gets Which Feature", "Microsoft 365 Admin Center: Domains and Org Settings", "Exchange Admin Center: Mailboxes and Groups", "SharePoint Admin Center: Sites and Permissions", "Teams Admin Center: Teams, Channels and Policies", "Zero Trust, Sign-in and Permissions", "Threat Protection and Microsoft Defender XDR", "Microsoft Entra ID: Users, Groups, SSO and Apps", "Conditional Access and Sign-in Problems", "Secure Score, Audit Logs and PIM", "Microsoft Purview: The Big Picture", "Sensitivity Labels and Data Classification", "DLP, Retention and Data Lifecycle", "How Microsoft 365 Copilot Uses Your Data", "Compliance Manager, Data Explorer and Activity Explorer", "Insider Risk, DLP Alerts and Communication Compliance", "DSPM for AI and eDiscovery Search", "Stopping Oversharing in SharePoint Before Copilot", "Copilot, Agents, Researcher and Analyst", "Copilot Licenses vs Pay-as-you-go Billing", "Assigning Copilot Licenses and Turning Features On or Off", "Copilot Usage Reports, Adoption and Prompts", "Creating Your First Copilot Agent", "Agent Access, Approval and Monitoring", "AB-900 Exam Guide: Format, Domains and Study Plan"] },
      { title: "Endpoint Administrator Associate", role: "Endpoint specialization", color: "#f59e0b", cert: ["MD-102", "Endpoint Administrator Associate", "Microsoft"],
        desc: "Intune, Windows deployment, device management, compliance and endpoint security.",
        lessons: ["Deploying Windows with Autopilot", "Managing Devices with Intune", "Compliance and Configuration Policies", "Managing Apps", "Protecting Devices"] },
      { title: "Teams Administrator Associate", role: "Collaboration specialization", color: "#8b5cf6", cert: ["MS-700", "Teams Administrator Associate", "Microsoft"],
        desc: "Teams administration, meetings, calling, policies and collaboration.",
        lessons: ["Planning Teams Deployment", "Teams Policies", "Meetings, Calling and Rooms", "Governance and Lifecycle"] },
      { title: "Collaboration Communications Systems Engineer Associate", role: "Voice and meeting rooms specialization", color: "#38bdf8", cert: ["MS-721", "Collaboration Communications Systems Engineer Associate", "Microsoft"],
        desc: "Teams Phone, calling plans, meeting rooms and voice quality.",
        lessons: ["Planning Teams Phone", "Phone Numbers and Calling Plans", "Call Queues and Auto Attendants", "Teams Rooms and Devices", "Troubleshooting Call Quality"] },
      { title: "Microsoft 365 and AI Services Administrator Associate", role: "Advanced administration", color: "#e11d48", cert: ["AB-650", "Microsoft 365 and AI Services Administrator Associate", "Microsoft"],
        desc: "Tenant administration, Entra ID, Defender, Purview, Copilot, AI agents and governance.",
        lessons: ["Microsoft 365 Tenant Administration", "Identity and Access with Entra ID", "Security with Microsoft Defender", "Compliance and Data Protection with Purview", "Managing Microsoft 365 Copilot", "Administering AI Agents", "Governance and Best Practices"] }
    ]},
  { id: "googleworkspace", name: "Google Workspace", group: "collab", color: "#4285f4", tags: ["Gmail", "Drive", "Meet", "Admin"],
    desc: "Google Workspace covers Gmail, Drive, Meet, Docs, Sheets, Calendar and the Admin Console. Learn to support users, administer organizations and manage advanced enterprise environments.",
    note: "L1 Beginner: no certification · L2 Intermediate: Associate certification · L3 Advanced: professional training, no current equivalent certification.",
    levels: [
      { title: "Google Workspace for Everyday Support", role: "1st Line Support", color: "#9cbcf7",
        lessons: ["Introduction to Google Workspace", "Gmail Support", "Google Drive Support", "Google Meet & Chat", "Docs, Sheets & Slides", "Account & Password Support", "Common Problems & Fixes", "Real Support Scenarios"] },
      { title: "Google Workspace Administration", role: "Workspace Administrator", color: "#4285f4", cert: ["Associate", "Associate Google Workspace Administrator", "Google"],
        lessons: ["Understanding the Google Admin Console", "Managing Users, Groups and Organizational Units", "Licences, Subscriptions and Billing", "Gmail Administration", "Drive and Sharing Administration", "Calendar, Meet and Chat Administration", "Security Settings and 2-Step Verification", "Managing Devices and Endpoints", "Reports, Audit Logs and Monitoring", "Troubleshooting Google Workspace Services"],
        exam: ["Understanding the Associate Exam", "Associate Exam Objectives Checklist", "Associate Practice Questions", "Associate Full Mock Exam and Review", "Booking the Exam and Exam Day Tips"] },
      { title: "Advanced Google Workspace Administration", role: "Senior Workspace Administrator", color: "#1a56c4",
        lessons: ["Advanced Identity, SSO and Directory Synchronization", "Advanced Security and Data Protection", "Gmail Routing, Email Security and Compliance", "Google Vault, Retention and eDiscovery", "Data Loss Prevention (DLP)", "Context-Aware Access and Advanced Access Control", "Advanced Endpoint and Device Management", "Google Workspace APIs and Admin SDK", "Google Apps Script and Administration Automation", "Enterprise Migrations and Advanced Troubleshooting"],
        assess: ["Enterprise Administration Scenario", "Advanced Security Configuration Lab", "Workspace Migration Practical Lab", "Troubleshooting and Incident Response Lab", "Final Enterprise Administration Project"] }
    ]},
  { id: "slack", name: "Slack", group: "collab", color: "#611f69", tags: ["Chat", "Channels", "Salesforce"], paths: true,
    desc: "Team chat organised in channels, popular in tech companies. Owned by Salesforce.",
    note: "Slack certifications are run by Salesforce on Trailhead. Administrator, Consultant and Developer are three separate career paths: you do not need one before another.",
    levels: [
      { title: "Slack Fundamentals", role: "Beginner", color: "#36c5f0", lessons: ["What Is Slack? Understanding the Digital Workplace", "Workspaces, Organizations and Channels", "Public Channels, Private Channels and Threads", "Direct Messages, Group Messages and Mentions", "Slack Huddles, Calls and Screen Sharing", "Sharing Files, Links and Documents", "Search, Bookmarks and Saved Items", "Notifications, Preferences and Productivity Tips"] },
      { title: "Slack Administration", role: "Administrator", color: "#2eb67d", cert: ["Admin", "Salesforce Certified Slack Administrator", "Salesforce"],
        examNote: "Exam domains: Fundamentals 18% · User Lifecycle Management 13% · Workspace and Org Management 17% · Apps, AI and Automations 20% · Governance, Security and Compliance 22% · Analytics and Adoption 10%.",
        lessons: ["Slack Administration: Roles and Responsibilities", "Workspace and Organization Settings", "Managing Users, Guests and User Groups", "User Provisioning and Deactivation", "Authentication, SSO and SCIM", "Channel Administration and Governance", "Slack Connect Administration", "Apps, Integrations and Permissions", "Workflow Builder and Automation", "Slack AI Administration", "Security, Compliance and Data Governance", "Enterprise Grid Administration", "Analytics, Reporting and User Adoption", "Troubleshooting and Administration Scenarios"],
        exam: ["Understanding the Slack Administrator Exam", "Exam Objectives Checklist", "Fundamentals and User Lifecycle Management", "Workspace and Organization Management", "App, AI and Automation Administration", "Governance, Security and Compliance", "Analytics and Adoption", "Practice Questions", "Full Mock Exam and Review", "Booking the Exam and Exam Day Tips"] },
      { title: "Slack Consulting", role: "Consultant", color: "#ecb22e", cert: ["Consultant", "Salesforce Certified Slack Consultant", "Salesforce"],
        examNote: "Check Salesforce's latest Slack Consultant exam guide before you study: the published guide may refer to an older release.",
        lessons: ["Understanding Slack Consulting and Implementation", "Client Discovery and Business Requirements", "Designing a Slack Workspace Architecture", "Planning Workspace and Enterprise Grid Deployment", "Slack Migration Planning and Execution", "Security, Governance and Policy Design", "Change Management and User Adoption", "Training, Enablement and Communication Plans", "Measuring Success and ROI", "Managing Client Projects and Deliverables", "Real-World Slack Implementation Case Study"] },
      { title: "Slack Development", role: "Developer", color: "#e01e5a", cert: ["Developer", "Salesforce Certified Slack Developer", "Salesforce"],
        lessons: ["Slack Platform and App Development Overview", "Creating Slack Apps and App Manifests", "Understanding OAuth, Scopes and Permissions", "Slack API Fundamentals", "Designing Interfaces with Block Kit", "Events API and Event Subscriptions", "Socket Mode and HTTP Endpoints", "Building Apps with Bolt Framework", "Slack Commands, Interactivity and Modals", "Workflow Builder and Custom Functions", "Bots, AI Agents and Automation", "App Security and Request Verification", "Testing, Deployment and Hosting", "Publishing and Managing Slack Apps"] }
    ]},
  { id: "zoom", name: "Zoom", group: "collab", color: "#0b5cff", tags: ["Meetings", "Webinars", "Rooms"],
    desc: "Video meetings and webinars. IT support often troubleshoots meetings, microphones, cameras, connectivity and conference rooms.",
    note: "Zoom has no general professional certification for IT staff. This path is skills-based: from everyday user, to supporting users, to administrator.",
    levels: [
      { title: "Zoom Fundamentals", role: "Everyday user", color: "#7dd3fc", lessons: ["What Is Zoom? Meetings, Webinars and Zoom Workplace", "Installing and Updating Zoom Workplace", "Joining and Scheduling Meetings", "Hosting and Managing Meetings", "Microphone, Speaker and Camera Settings", "Screen Sharing, Chat and Meeting Controls", "Zoom Calendar and Outlook Integration", "Meeting Recording and Cloud Storage Basics"] },
      { title: "Supporting Zoom Users", role: "1st Line Support", color: "#3b82f6", lessons: ["Zoom Troubleshooting Methodology", "Microphone and Speaker Problems", "Camera and Video Problems", "Network Connectivity and Meeting Quality", "Screen Sharing and Recording Issues", "Zoom Installation, Updates and Application Errors", "Login, Authentication and Account Problems", "Meeting Access, Waiting Rooms and Passcodes", "Zoom on Phones and Tablets", "Webinars and Large Meetings", "Supporting Zoom Rooms and Conference Rooms"],
        assess: ["Lab: Diagnose a Microphone That Isn't Detected", "Lab: Troubleshoot Poor Meeting Quality", "Lab: Fix a Camera That Shows a Black Screen", "Lab: Resolve a User Who Cannot Join a Meeting"], assessTitle: "Practical Labs · Troubleshooting", assessText: "Hands-on support scenarios: find the cause, fix it and explain it to the user." },
      { title: "Zoom Administration", role: "Zoom Administrator", color: "#818cf8", lessons: ["Zoom Admin Portal Overview", "Account Management and Licensing", "User Management, Groups and Roles", "Meeting Policies and Account Settings", "Security, Passcodes and Waiting Rooms", "Single Sign-On (SSO) and Authentication", "User Provisioning and SCIM", "Zoom Rooms Administration", "Webinar Administration", "Reports, Dashboards and Usage Analytics", "Integrations, APIs and Third-Party Applications", "Monitoring, Troubleshooting and Administration Best Practices"] }
    ]},
  { id: "rdp", name: "Microsoft Remote Desktop (RDP)", group: "collab", color: "#0078d4", tags: ["Windows", "Built-in", "Protocol"],
    desc: "Remote Desktop Protocol: Windows' built-in way to connect to and fix PCs and servers from far away.",
    note: "There is no exam just for RDP. At expert level, AZ-140 covers Azure Virtual Desktop, built on the same ideas.",
    levels: [
      { title: "Remote Desktop Basics", role: "1st Line Support", color: "#80bbe9", lessons: ["What Is RDP?", "Turning On Remote Desktop", "Connecting with the Remote Desktop App", "Common RDP Errors and Fixes"] },
      { title: "RDP in a Company Network", role: "2nd Line Support", color: "#3a98e0", lessons: ["Network Level Authentication", "RDP Through VPN and Gateways", "Securing RDP", "Remote Desktop Services on Windows Server"] },
      { title: "Azure Virtual Desktop", role: "Virtual Desktop Specialist", color: "#0078d4", cert: ["AZ-140", "Microsoft Certified: Azure Virtual Desktop Specialty", "Microsoft"],
        lessons: ["What Is Azure Virtual Desktop?", "Host Pools and Session Hosts", "User Profiles with FSLogix", "Monitoring and Scaling", "AZ-140 Exam Preparation"] }
    ]},
  { id: "teamviewer", name: "TeamViewer", group: "collab", color: "#0e8ee9", tags: ["Remote Support", "Cross-platform"],
    desc: "Cross-platform remote access and support for Windows, Mac, Linux, iOS and Android.",
    note: "TeamViewer has free product training but no widely used exam for IT support staff.",
    levels: [
      { title: "TeamViewer Basics", role: "1st Line Support", color: "#86c6f4", lessons: ["What Is TeamViewer?", "Starting a Remote Session", "Chat, File Transfer and Reboot"] },
      { title: "TeamViewer for IT Teams", role: "Support Team", color: "#0e8ee9", lessons: ["Unattended Access", "Groups and Device Management", "Security Best Practices", "Session Reports"] }
    ]},
  { id: "anydesk", name: "AnyDesk", group: "collab", color: "#ef443b", tags: ["Remote Support", "Lightweight"],
    desc: "A light and fast remote desktop tool, common in smaller companies.",
    note: "AnyDesk has no official certification. Learn it through the levels below.",
    levels: [
      { title: "AnyDesk Basics", role: "1st Line Support", color: "#f5938e", lessons: ["What Is AnyDesk?", "Connecting to a User's Computer", "Permissions and Session Controls"] },
      { title: "AnyDesk for IT Teams", role: "Support Team", color: "#ef443b", lessons: ["Unattended Access and Address Book", "Spotting Remote Support Scams", "Security Settings"] }
    ]},
  { id: "quickassist", name: "Quick Assist", group: "collab", color: "#0078d4", tags: ["Windows", "Built-in", "Remote Support"],
    desc: "The free remote help tool built into Windows 10 and 11. A helper sees or controls a user's screen with a 6-digit code. One short lesson.",
    note: "Quick Assist has no certification. It is a fast first tool for family, friends and 1st line support.",
    levels: [
      { title: "Quick Assist", role: "1st Line Support", color: "#0078d4", lessons: ["Quick Assist Tutorial for Beginners: Free Remote Help in Windows 11"] }
    ]},
  { id: "notepadpp", name: "Notepad and Notepad++", group: "editors", color: "#5aa13c", tags: ["Windows", "Free", "Text Editor"],
    desc: "Notepad is the text editor built into Windows; Notepad++ is the free, stronger one for logs, config files and scripts. One short lesson covers both.",
    note: "No certification. One lesson is all you need to start using them.",
    levels: [
      { title: "Notepad and Notepad++", role: "Everyday user", color: "#5aa13c", lessons: ["Notepad and Notepad++ for Beginners"] }
    ]},
  { id: "vscode", name: "Visual Studio Code", group: "editors", color: "#007acc", tags: ["Free", "Code Editor", "Scripting"],
    desc: "The most popular free code editor. 13 short lessons from installing VS Code to Git, debugging, remote work and a final project.",
    note: "VS Code has no certification. Learn it once and use it for every language on this site.",
    levels: [
      { title: "VS Code Basics", role: "Beginner", color: "#5bb6ea", lessons: ["What Is VS Code and Why Everyone Uses It", "Install VS Code on Windows and Take the Tour", "Files, Folders and the Explorer", "Editing Like a Pro"] },
      { title: "Working Faster", role: "Intermediate", color: "#2a95d8", lessons: ["Extensions", "Settings, Themes and Profiles", "The Built-in Terminal", "Search, Replace and Navigating Code"] },
      { title: "Pro Workflows", role: "Advanced", color: "#007acc", lessons: ["Git and GitHub Inside VS Code", "Debugging Step by Step", "Remote Work, SSH, WSL and Dev Containers", "AI Help, Snippets and Tasks", "Final Project: Build and Publish a Small Website"] }
    ]},
  { id: "obsidian", name: "Obsidian", group: "editors", color: "#7c3aed", tags: ["Free", "Notes", "Markdown"],
    desc: "A free note-taking app that keeps your notes as plain Markdown files on your own computer. Build your own IT knowledge base and runbooks. One lesson.",
    note: "Obsidian has no certification. Use it to keep your fixes, commands and study notes in one place.",
    levels: [
      { title: "Obsidian", role: "Everyday user", color: "#7c3aed", lessons: ["Obsidian Tutorial for Beginners: Notes, Links, Graph, Canvas and Bases"] }
    ]},
  { id: "bitwarden", name: "Bitwarden", group: "everyday", color: "#175ddc", tags: ["Passwords", "Free", "Security"],
    desc: "A free, open-source password manager. Create strong, different passwords for every account and fill them in safely. One short lesson.",
    note: "Bitwarden has no certification. It is the practical answer to the password lessons in Module 5.",
    levels: [
      { title: "Bitwarden", role: "Everyday user", color: "#175ddc", lessons: ["Bitwarden Tutorial for Beginners: Free Password Manager Step by Step"] }
    ]},
  { id: "onepassword", name: "1Password", group: "everyday", color: "#0572ec", tags: ["Passwords", "Paid", "Security"],
    desc: "A popular paid password manager used by many companies. Store logins safely and fill them in with one click. One short lesson.",
    note: "1Password has no certification. It is an alternative to Bitwarden for the password lessons in Module 5.",
    levels: [
      { title: "1Password", role: "Everyday user", color: "#0572ec", lessons: ["1Password Tutorial for Beginners: Secret Key, Watchtower and Travel Mode"] }
    ]},
  { id: "packettracer", name: "Cisco Packet Tracer", group: "network", color: "#049fd9", tags: ["Network Simulator", "Free", "CCNA Practice"],
    desc: "Cisco's free network simulator. Build networks with routers, switches and PCs, configure them and test them, all on your laptop.",
    note: "Packet Tracer is free with a Cisco Networking Academy account. It has no exam of its own, but it is the main practice tool for Cisco CCNA.",
    levels: [
      { title: "Packet Tracer Basics", role: "Getting started", color: "#5fc4ec", lessons: ["What Is Cisco Packet Tracer? Free Download and Install", "Packet Tracer Interface Tour: Every Area Explained", "Your First Network: Connect Two PCs and Ping", "Build a Small Office LAN with a Switch", "Simulation Mode: Watch Your Packets Move (ARP and ICMP)", "Add Wi-Fi: Wireless Router, WPA2 and Laptops", "Configure Your First DNS Server", "Host a Website with a Web Server (HTTP + DNS)"] },
      { title: "Cisco CLI and Building Networks", role: "Network Support", color: "#049fd9", lessons: ["Meet the Cisco Command Line (CLI): Modes and First Commands", "Configure and Secure a Cisco Switch (Passwords, Banner, SVI)", "Connect Two Networks with a Router (Default Gateway)", "Configure DHCP on a Cisco Router", "Split Your Network with VLANs", "Static Routing: Connect Three Offices (ip route)", "Configure SSH on a Cisco Switch"] },
      { title: "Advanced Labs and Final Project", role: "Junior Network Engineer", color: "#036c94", lessons: ["Router-on-a-Stick: Inter-VLAN Routing", "Dynamic Routing with OSPF (Single Area)", "Control Traffic with ACLs (Standard and Extended)", "NAT and PAT: Share One Public IP", "Troubleshoot a Broken Network (Step-by-Step Method)", "Final Project, Part 1: Build a Company Network (VLANs, DHCP, DNS)", "Final Project, Part 2: Secure and Test (PAT, ACL, SSH)"] }
    ]},
  { id: "wireshark", name: "Wireshark", group: "network", color: "#1679a7", tags: ["Packet Analysis", "Troubleshooting", "Security"],
    desc: "The standard free tool for capturing and reading network traffic. Used by network engineers and SOC analysts every day.",
    note: "Wireshark Certified Analyst (WCA) is the official certification. Practise on sample capture files, never on networks you do not own or have permission to test.",
    levels: [
      { title: "Wireshark Basics", role: "Getting started", color: "#5eb8e0", lessons: ["What Is Wireshark and Why Use It?", "Installing Wireshark and Choosing an Interface", "Your First Packet Capture", "The Wireshark Window: Packet List, Details and Bytes", "Saving, Opening and Sharing Capture Files"] },
      { title: "Filtering and Reading Traffic", role: "Network Support", color: "#1679a7", lessons: ["Capture Filters vs Display Filters", "Display Filters for IP, Ports and Protocols", "Following TCP and UDP Streams", "Colouring Rules and Columns", "Reading DNS, DHCP and ARP Traffic", "Reading HTTP and TLS Traffic"] },
      { title: "Troubleshooting with Wireshark", role: "Network and SOC Analyst", color: "#0e4f73", cert: ["WCA", "Wireshark Certified Analyst", "Wireshark Foundation"],
        lessons: [["wireshark.2.w1", "Where to Capture: Network Taps, SPAN Ports and Wi-Fi Monitor Mode"], ["wireshark.2.1", "The TCP Handshake and Connection Problems"], ["wireshark.2.2", "Retransmissions, Resets and Slow Networks"], ["wireshark.2.3", "Expert Information and Statistics"], ["wireshark.2.4", "Finding Suspicious Traffic and Exporting Objects"], ["wireshark.2.5", "Decrypting TLS and Working with Large Captures"], ["wireshark.2.6", "A Packet Analysis Workflow"]] }
    ]},
  { id: "virtualbox", name: "Oracle VirtualBox", group: "virtual", color: "#2f61b4", tags: ["Virtual Machines", "Free", "Home Lab"],
    desc: "Free software that runs other operating systems as virtual machines on your own computer. The easiest way to build a home lab. 8 short lessons from your first VM to snapshots, networking and troubleshooting.",
    note: "VirtualBox has no certification. It is the tool you use to practise Windows, Linux, Active Directory and security labs safely.",
    levels: [
      { title: "VirtualBox Basics", role: "Getting started", color: "#6d93d6", lessons: ["What Is VirtualBox and Why Use VMs?", "Install VirtualBox (and Turn On Virtualization in BIOS)", "Create Your First VM: Ubuntu", "Guest Additions: Full Screen, Clipboard, Shared Folders"] },
      { title: "Building a Home Lab", role: "IT Support and Admin", color: "#2f61b4", lessons: ["A Windows VM for Practice", "Networking Modes: NAT, Bridged, Host-only, Internal", "Snapshots and Clones", "Export/Import (OVA) and Fixing Common Errors"] }
    ]},
  { id: "sysinternals", name: "Sysinternals Suite", group: "wintools", color: "#0078d4", tags: ["Windows", "Troubleshooting", "Security", "Free"],
    desc: "Free Microsoft tools that show what really happens inside Windows: processes, startup programs, files, memory, disks, network connections and security logs.",
    note: "Sysinternals has no certification. It is a daily tool for Windows admins, support engineers and security analysts.",
    levels: [
      { title: "Sysinternals Basics", role: "IT Support", color: "#4aa3ea", lessons: [["sysinternals.0.1","What Is Sysinternals?"],["sysinternals.0.2","Downloading and Running the Tools"],["sysinternals.0.3","Process Explorer: A Better Task Manager"],["sysinternals.0.4","Finding What Is Slowing Your PC"],["sysinternals.0.5","Autoruns: What Starts with Windows"],["sysinternals.0.6","TCPView: Who Is Connected to the Network"],["sysinternals.0.7","BgInfo and ZoomIt: Handy Everyday Tools"]] },
      { title: "Advanced Troubleshooting & Administration", role: "Windows Admin", color: "#0078d4", lessons: [["sysinternals.1.1","Process Monitor: Watching Files and Registry"],["sysinternals.1.2","Process Monitor Filters: Finding the Problem"],["sysinternals.1.3","Handle and ListDLLs: Who Is Using That File"],["sysinternals.1.4","PsExec and PsTools for Remote Work"],["sysinternals.1.5","RAMMap: Understanding Memory Usage"],["sysinternals.1.6","VMMap: Memory Inside One Program"],["sysinternals.1.7","ProcDump: Capturing Crashes and Hangs"],["sysinternals.1.8","Disk Tools: Du, DiskView, Contig and SDelete"],["sysinternals.1.9","Disk2vhd and WinObj: Virtual Disks and Windows Objects"]] },
      { title: "Security & Malware Investigation", role: "SOC and Security", color: "#0b4f8a", lessons: [["sysinternals.2.1","Sysmon: Better Logs for Security"],["sysinternals.2.2","Sigcheck: Checking Files and Digital Signatures"],["sysinternals.2.3","AccessChk and AccessEnum: Checking Permissions"],["sysinternals.2.4","Finding Malware with Sysinternals"],["sysinternals.2.5","A Real Troubleshooting Workflow"]] }
    ]},
  { id: "docker", name: "Docker", group: "containers", color: "#1d63ed", tags: ["Containers", "DevOps", "Linux"],
    desc: "Package an application with everything it needs and run it the same way on any computer or server. 13 short lessons from your first container to Compose, debugging and security.",
    note: "Docker has no current entry certification. Practise on your own computer; Kubernetes (CKA) is the next step.",
    levels: [
      { title: "Docker Basics", role: "Beginner", color: "#7ba6f7", lessons: ["What Is Docker?", "Install Docker Desktop", "Your First Container: docker run", "Images, Containers and Docker Hub"] },
      { title: "Building and Connecting", role: "Intermediate", color: "#4a83f2", lessons: ["Ports, Names and Environment Variables", "Write Your First Dockerfile", "Volumes: Keep Your Data", "Networks: Containers Talking to Each Other", "Docker Compose: a Whole App in One File"] },
      { title: "Docker Like a Pro", role: "Advanced", color: "#1d63ed", lessons: ["Logs, exec and Debugging Containers", "Smaller, Faster Images", "Push Your Image to Docker Hub", "Security Basics and Cleaning Up"] }
    ]},
  { id: "composer", name: "Composer", group: "apitools", color: "#885630", tags: ["Free", "PHP", "Packages"],
    desc: "The package manager for PHP. Install ready-made libraries from Packagist, load them automatically, keep them updated and start new projects. 4 short lessons.",
    note: "Composer has no certification. Every modern PHP project and framework uses it.",
    levels: [
      { title: "Composer from Zero to Hero", role: "Getting started", color: "#885630", lessons: ["What Is Composer?", "Install Composer and Add Your First Package", "composer.json, composer.lock and Autoloading", "Update, Remove, Scripts and Starting a Project"] }
    ]},
  { id: "postman", name: "Postman", group: "apitools", color: "#ff6c37", tags: ["APIs", "REST", "Testing"],
    desc: "The popular tool to send requests to APIs, read the answers and test that web services work. 8 short lessons from your first request to automated tests.",
    note: "Postman offers free learning badges. It is used by developers, testers and support engineers who work with APIs.",
    levels: [
      { title: "Postman Basics", role: "Getting started", color: "#ff9a73", lessons: ["What Is an API? What Is Postman? Explained Simply for Beginners", "How to Install Postman and Send Your First API Request", "HTTP Methods and Status Codes in Postman: GET, POST, PUT, PATCH, DELETE", "Postman Params, Headers and Request Bodies for Beginners"] },
      { title: "Working Like a Pro", role: "Support and Developer", color: "#ff6c37", lessons: ["Postman Collections and Folders: Organise Your API Requests", "Postman Variables and Environments Explained", "Postman Authorization: API Keys, Bearer Tokens and Basic Auth", "Postman Tests, Collection Runner and Sharing for Beginners"] }
    ]},
  { id: "phpmyadmin", name: "phpMyAdmin", group: "dbtools", color: "#6c78af", tags: ["Free", "MySQL", "Web Based"],
    desc: "A free web tool to manage MySQL and MariaDB databases in the browser: create databases and tables, add and search data, run SQL, back up and manage users. It comes with XAMPP. 5 short lessons.",
    note: "phpMyAdmin has no certification. It is a common tool on web hosting and in small companies.",
    levels: [
      { title: "phpMyAdmin for Beginners", role: "Getting started", color: "#6c78af", lessons: ["What Is phpMyAdmin? Log In and Take the Tour", "Create a Database and Tables", "Insert, Browse, Edit and Search Data", "The SQL Tab, Run Your Own Queries", "Import, Export, Backups and User Accounts"] }
    ]},
  { id: "mysqlworkbench", name: "MySQL Workbench", group: "dbtools", color: "#00758f", tags: ["Databases", "SQL", "Free"],
    desc: "A free visual tool to connect to MySQL databases, design tables, run SQL, back up, secure and tune a database. 8 short lessons in 2 levels.",
    note: "MySQL Workbench has no certification. Oracle offers MySQL certifications if you want to go further.",
    levels: [
      { title: "Workbench Basics", role: "Getting started", color: "#3aa7bf", lessons: ["What Is MySQL Workbench? Install and Connect", "Tour: Navigator, SQL Editor, Results", "Create a Schema and Tables Without Code", "Write and Run Queries, Edit Results"] },
      { title: "Working with Databases", role: "Database Support", color: "#00758f", lessons: ["EER Diagrams and Reverse Engineering", "Import and Export Data: CSV, Dump, Restore", "Users, Roles and Privileges", "Server Status, Performance and Query Plans"] }
    ]},
  { id: "nmap", name: "Nmap", group: "sectools", color: "#4b5563", tags: ["Scanning", "Security", "Free"],
    desc: "The classic free network scanner. Find devices on a network, see which ports are open and which services run on them. 20 lessons from your first scan to a full home network audit.",
    note: "Only scan networks you own or have written permission to test. scanme.nmap.org is the practice host the Nmap project allows. Nmap has no certification of its own; it appears in Security+, CySA+, PenTest+ and CEH.",
    levels: [
      { title: "Nmap Basics", role: "Getting started", color: "#9ca3af", lessons: ["What Is Nmap? Nmap Explained for Beginners", "How to Install Nmap and Zenmap on Windows and Linux", "Your First Nmap Scan: Step by Step for Beginners", "Nmap Port States Explained: Open, Closed and Filtered", "Zenmap Tutorial for Beginners: Nmap with a Graphical Interface", "Nmap Host Discovery: Find Live Hosts with a Ping Scan", "Nmap Targets and Ports: Choose What to Scan"] },
      { title: "Deeper Scanning", role: "IT and Security", color: "#6b7280", lessons: ["Nmap Scan Types: SYN vs Connect vs UDP Scan", "Nmap Version Detection: Find Services and Versions with -sV", "Nmap OS Detection and the Aggressive Scan (-O and -A)", "Nmap Timing and Speed: T0 to T5 Templates Explained", "Save and Compare Nmap Scans: Output Formats and Ndiff", "Nmap Scripting Engine (NSE) for Beginners", "Find Vulnerabilities with Nmap NSE Scripts (vuln and vulners)"] },
      { title: "Nmap for Security Work", role: "Security Analyst / Pentester", color: "#4b5563", lessons: ["Nmap and Firewalls: Filtered Ports Explained", "Zenmap Topology and Profiles: Map Your Network Visually", "Nmap for the Blue Team: Audit Your Own Network", "Nmap in Penetration Testing: Workflow for Beginners", "Nmap Exam Questions: Security+ and CEH Practice", "Nmap Lab: Audit Your Home Network Step by Step"] }
    ]},
  { id: "intune", name: "Microsoft Intune", group: "endpoint", color: "#0078d4", tags: ["Devices", "Cloud", "Security"],
    desc: "Microsoft's cloud tool to manage and secure company laptops and phones: apps, updates, policies and compliance.",
    note: "Intune is covered by the MD-102 Endpoint Administrator certification.",
    levels: [
      { title: "Intune Basics", role: "Endpoint Support", color: "#4aa3ea", lessons: ["What Is Microsoft Intune?", "Enrolling Windows Devices", "Device Configuration Profiles", "Deploying Apps with Intune"] },
      { title: "Managing and Securing Devices", role: "Endpoint Administrator", color: "#0078d4", lessons: ["Compliance Policies and Conditional Access", "Windows Update Rings", "Autopilot: Setting Up New Laptops", "Managing Phones (iOS and Android)", "Troubleshooting Intune"] }
    ]},
  { id: "ansible", name: "Ansible", group: "automation", color: "#ee0000", tags: ["Automation", "Linux", "DevOps"],
    desc: "Free automation tool to configure many servers at once with simple YAML playbooks, without installing agents.",
    note: "Red Hat offers the RHCE certification, which is built around Ansible. Learn RHCSA first.",
    levels: [
      { title: "Ansible Basics", role: "Linux Admin", color: "#f87171", lessons: ["What Is Ansible?", "Installing Ansible and Your Inventory", "Ad-Hoc Commands", "Your First Playbook"] },
      { title: "Automating Servers", role: "Automation Engineer", color: "#ee0000", lessons: ["Variables and Facts", "Handlers and Templates", "Roles and Ansible Galaxy", "Ansible Vault for Secrets", "Automating a Web Server Setup"] }
    ]},
  { id: "nginx", name: "Nginx", group: "webserver", color: "#009639", tags: ["Web Server", "Reverse Proxy", "Linux"],
    desc: "Fast web server used by many of the biggest websites, often as a reverse proxy and load balancer in front of apps.",
    note: "Nginx has no common entry certification. Practise on a Linux virtual machine.",
    levels: [
      { title: "Nginx Basics", role: "Web and Linux Admin", color: "#4cc27a", lessons: ["What Is Nginx?", "Installing Nginx on Linux", "Server Blocks: Hosting Websites", "HTTPS with TLS Certificates"] },
      { title: "Advanced Nginx", role: "Senior Admin", color: "#009639", lessons: ["Nginx as a Reverse Proxy", "Load Balancing", "Caching and Performance", "Securing Nginx", "Reading Nginx Logs"] }
    ]},
  { id: "iis", name: "IIS", group: "webserver", color: "#0078d4", tags: ["Web Server", "Windows", "HTTPS"],
    desc: "Microsoft's web server built into Windows. Admins use it to host websites and web apps, secure them with HTTPS and read the logs.",
    note: "IIS has no official certification. Practise on Windows 11 or a Windows Server virtual machine.",
    levels: [
      { title: "IIS Basics", role: "Getting started", color: "#38bdf8", lessons: ["What Is a Web Server? Meet IIS", "Install IIS on Windows 11 and Windows Server", "Serving Your First Website", "IIS Manager: Sites, Bindings and Default Documents", "Start, Stop, Restart and Check IIS"] },
      { title: "IIS Administration", role: "Windows Admin", color: "#0078d4", lessons: ["Host Many Websites on One Server", "Application Pools", "Logs and Troubleshooting Common Errors", "HTTPS Certificates and Basic Hardening"] }
    ]},
  { id: "kubernetes", name: "Kubernetes", group: "containers", color: "#326ce5", tags: ["Containers", "Orchestration", "DevOps"],
    desc: "The system that runs and manages many containers across many servers: it starts, scales and heals your applications.",
    note: "The Certified Kubernetes Administrator (CKA) exam tests these skills. Learn Docker first.",
    levels: [
      { title: "Kubernetes Basics", role: "Getting started", color: "#6f97ec", lessons: ["What Is Kubernetes?", "Clusters, Nodes and Pods", "Running Kubernetes on Your Computer (minikube)", "kubectl: Your First Commands", "Deployments and ReplicaSets"] },
      { title: "Running Apps on Kubernetes", role: "Kubernetes Administrator", color: "#326ce5", lessons: ["Services and Networking", "ConfigMaps and Secrets", "Storage: Volumes and PersistentVolumes", "Scaling and Rolling Updates", "Troubleshooting Pods", "CKA Exam Tips"] }
    ]},
  { id: "powerbi", name: "Power BI", group: "analytics", color: "#f2c811", tags: ["Reports", "Dashboards", "Data"],
    desc: "Microsoft's tool to turn data into reports and dashboards that anyone can read.",
    note: "Microsoft's PL-300 Power BI Data Analyst certification tests these skills.",
    levels: [
      { title: "Power BI Basics", role: "Getting started", color: "#f7dc5c", lessons: ["What Is Power BI?", "Getting Data from Excel and Databases", "Cleaning Data with Power Query", "Your First Report"] },
      { title: "Reports and Dashboards", role: "Data Analyst", color: "#d4a900", lessons: ["Data Models and Relationships", "DAX Basics", "Building a Dashboard", "Sharing Reports Safely"] }
    ]},
  { id: "sentinel", name: "Microsoft Sentinel", group: "siem", color: "#0078d4", tags: ["SIEM", "KQL", "SOC"],
    desc: "Microsoft's cloud SIEM: it collects logs, finds threats with KQL rules and helps the SOC investigate and respond.",
    note: "Covered by the Microsoft SC-200 Security Operations Analyst certification.",
    levels: [
      { title: "Sentinel Basics", role: "SOC Analyst", color: "#4aa3ea", lessons: ["What Is a SIEM and Microsoft Sentinel?", "Connecting Data Sources", "Searching Logs with KQL", "Workbooks and Dashboards"] },
      { title: "Detection and Response", role: "Senior SOC Analyst", color: "#0078d4", lessons: ["Analytics Rules: Finding Threats", "Incidents and Investigation", "Threat Hunting", "Automation with Playbooks", "Tuning Rules to Reduce False Positives"] }
    ]},
  { id: "splunk", name: "Splunk", group: "siem", color: "#65a637", tags: ["SIEM", "SPL", "Logs"],
    desc: "Popular platform to search, analyse and alert on log data, used by many SOC teams.",
    note: "Splunk offers its own certifications, starting with Splunk Core Certified User.",
    levels: [
      { title: "Splunk Basics", role: "SOC Analyst", color: "#8fc56a", lessons: ["What Is Splunk?", "Adding Data to Splunk", "Searching with SPL", "Fields, Filters and Time Ranges"] },
      { title: "Security with Splunk", role: "Senior SOC Analyst", color: "#65a637", lessons: ["Reports and Dashboards", "Alerts", "Investigating a Security Incident", "Splunk for Threat Hunting"] }
    ]},
  { id: "qradar", name: "IBM QRadar", group: "siem", color: "#0f62fe", tags: ["SIEM", "AQL", "SOC"],
    desc: "IBM's SIEM used by many large companies and SOC teams to collect logs, correlate events and raise offenses.",
    note: "IBM offers QRadar certifications. Always check IBM's training site for the current exams before you book.",
    levels: [
      { title: "QRadar Basics", role: "SOC Analyst", color: "#78a9ff", lessons: ["What Is IBM QRadar?", "Log Sources and Data Collection", "Log Activity and Network Activity", "Searching with Filters and AQL"] },
      { title: "Security with QRadar", role: "Senior SOC Analyst", color: "#0f62fe", lessons: ["Offenses: Investigating and Closing", "Rules and Building Blocks", "Reports and Dashboards", "Investigating a Security Incident"] }
    ]},
  { id: "kali", name: "Kali Linux", group: "sectools", color: "#367bf0", tags: ["Penetration Testing", "Linux", "Ethical Hacking"],
    desc: "A Linux system full of security testing tools, used by penetration testers and security students.",
    note: "Use Kali only on your own lab or with written permission. OffSec's OSCP is the best-known exam built on it.",
    levels: [
      { title: "Kali Basics", role: "Getting started", color: "#6fa2f4", lessons: ["What Is Kali Linux and Is It Legal?", "Installing Kali in a Virtual Machine", "The Kali Desktop and Terminal", "Building a Safe Practice Lab"] },
      { title: "Testing a Lab", role: "Penetration Tester", color: "#367bf0", lessons: ["Information Gathering", "Vulnerability Scanning", "Password Attacks in a Lab", "Exploiting a Practice Machine", "Writing a Penetration Test Report"] }
    ]},
  { id: "virustotal", name: "VirusTotal", group: "sectools", color: "#397bff", tags: ["Free", "Malware", "Phishing"],
    desc: "A free online service that checks a file, a link, an IP address or a domain with many antivirus engines. Learn to check before you open. One lesson.",
    note: "VirusTotal has no certification. SOC analysts use it every day to check hashes, links and addresses.",
    levels: [
      { title: "VirusTotal", role: "Everyday user and SOC analyst", color: "#397bff", lessons: ["VirusTotal Explained: Check a File or a Link Before You Open It"] }
    ]},
  { id: "linpeas", name: "LinPEAS", group: "sectools", color: "#4ade80", tags: ["Free", "Linux", "Privilege Escalation"],
    desc: "A free script that finds ways to become root on a Linux system: sudo rules, SUID files, cron jobs, capabilities and more. Read the results and fix them. One lesson.",
    note: "For education only. Run LinPEAS only on your own machine or with written permission. Used by penetration testers and by defenders to harden servers.",
    levels: [
      { title: "LinPEAS", role: "Penetration tester and defender", color: "#4ade80", lessons: ["LinPEAS Explained: Linux Privilege Escalation for Beginners"] }
    ]},
  { id: "burp", name: "Burp Suite", group: "sectools", color: "#ff6633", tags: ["Web Security", "Testing", "Proxy"],
    desc: "The standard tool to test the security of websites: it sits between your browser and the site so you can see and change requests.",
    note: "Use it only on sites you own or have permission to test. PortSwigger offers the Burp Suite Certified Practitioner exam.",
    levels: [
      { title: "Burp Basics", role: "Getting started", color: "#ff9473", lessons: ["What Is Burp Suite?", "Setting Up the Proxy and Browser", "Reading Requests and Responses", "Repeater: Changing Requests"] },
      { title: "Testing Web Apps", role: "Web Security Tester", color: "#ff6633", lessons: ["Finding SQL Injection in a Lab", "Finding Cross-Site Scripting (XSS)", "Intruder and Automated Tests", "Writing Up a Web Vulnerability"] }
    ]},
  { id: "xampp", name: "XAMPP", group: "webserver", color: "#fb7a24", tags: ["Free", "Local Server", "PHP"],
    desc: "A free package that installs Apache, PHP, MariaDB/MySQL and phpMyAdmin on your own PC, so you can build and test websites locally. 5 short lessons on Windows.",
    note: "XAMPP has no certification. It is the easiest way to get a local web server for practice.",
    levels: [
      { title: "XAMPP for Beginners", role: "Getting started", color: "#fb7a24", lessons: ["What Is XAMPP and Why Use a Local Server?", "Install XAMPP and Use the Control Panel", "Your First Local Website", "PHP and MySQL in XAMPP", "Fixing Common XAMPP Problems and Staying Safe"] }
    ]},
  { id: "apache", name: "Apache HTTP Server", group: "webserver", color: "#d22128", tags: ["Web Server", "Linux", "HTTPS"],
    desc: "One of the most used web servers in the world. Admins install it, host websites on it, secure it with HTTPS and read its logs. 9 short lessons on Windows and Ubuntu.",
    note: "Apache has no official certification. It is a hands-on skill: practise on your own Linux virtual machine. Linux certifications such as Linux+ and RHCSA cover parts of it.",
    levels: [
      { title: "Apache Basics", role: "Getting started", color: "#f87171", lessons: ["What Is a Web Server? Meet Apache", "Install Apache on Windows and Ubuntu Linux", "DocumentRoot: Serving Your First Website", "httpd.conf: Reading the Main Config File", "Start, Stop, Restart and Check Apache"] },
      { title: "Apache Administration", role: "Web and Linux Admin", color: "#d22128", lessons: ["Virtual Hosts: Many Websites on One Server", "Logs: access.log and error.log", "Modules, .htaccess and URL Rewriting", "HTTPS with SSL Certificates and Basic Hardening"] }
    ]}
];

/* ---- build lesson keys, labels and "pseudo-levels" so lesson.html can open every lesson ---- */
const COURSE_LEVELS = [];
(function () {
  ITIL_COURSE.levels.forEach(function (lv, i) {
    lv.lessons = lv.lessons.map(function (t, k) { return Array.isArray(t) ? t : ["itil." + i + "." + (k + 1), t]; });
    lv.lessons.forEach(function (r, k) { LBL[r[0]] = (lv.lbl || (i + 1) + ".") + (k + 1); });   // exam lessons: 2.E1, 2.E2 ... (as in the videos)
    COURSE_LEVELS.push({ id: "itil-" + i, name: lv.exam ? "ITIL Exam Preparation" : "ITIL Level " + (i + 1), title: lv.title, color: ITIL_COURSE.color, lessons: lv.lessons,
      href: "course.html?c=itil#lv" + i, group: "itil", crumbs: [["Road map", "index.html#map"], ["ITIL Foundation", "course.html?c=itil"]] });
  });
  /* every level with a certification gets an Exam Preparation section (lessons x1, x2 ...) */
  function examPrep(code) {
    return ["How the " + code + " Exam Works", code + " Exam Objectives Checklist", code + " Practice Questions", code + " Full Mock Exam and Review", "Booking the Exam and Exam Day Tips"];
  }
  Object.keys(ITIL_COURSE.modules).forEach(function (id) {
    var t = ITIL_COURSE.modules[id], tag = t.code.replace(/\s+/g, "");
    if (t.foundation) return;
    t.lessons = t.lessons.map(function (x, k) { return Array.isArray(x) ? x : ["itilp." + id + "." + (k + 1), x]; });
    t.lessons.forEach(function (r, k) { LBL[r[0]] = tag + "." + (k + 1); });
    t.examLessons = !t.exam ? [] : ["How the " + t.title + " Exam Works", "Exam Objectives Checklist", "Practice Questions", "Full Mock Exam and Review", "Booking the Exam and Exam Day Tips"]
      .map(function (x, k) { return ["itilp." + id + ".x" + (k + 1), x]; });
    t.examLessons.forEach(function (r, k) { LBL[r[0]] = tag + ".E" + (k + 1); });
    COURSE_LEVELS.push({ id: "itilp-" + id, name: "ITIL", title: t.title, color: t.color, lessons: t.lessons.concat(t.examLessons),
      href: "course.html?c=itil&m=" + id, group: "itilp", crumbs: [["Road map", "index.html#map"], ["ITIL", "course.html?c=itil"]] });
  });
  TOOLS.forEach(function (tool) {
    tool.levels.forEach(function (lv, i) {
      lv.lessons = lv.lessons.filter(function (t) { return Array.isArray(t) || !/Exam Preparation$/.test(t); })
        .map(function (t, k) { return Array.isArray(t) ? t : [tool.id + "." + i + "." + (k + 1), t]; });
      lv.lessons.forEach(function (r, k) { LBL[r[0]] = tool.single ? String(k + 1) : (i + 1) + "." + (k + 1); });
      lv.exam = !lv.cert ? [] : (lv.exam || examPrep(lv.cert[0].split(" ")[0])).map(function (t, k) { return Array.isArray(t) ? t : [tool.id + "." + i + ".x" + (k + 1), t]; });
      lv.exam.forEach(function (r, k) { LBL[r[0]] = (i + 1) + ".E" + (k + 1); });
      if (!lv.cert && lv.assess) { lv.exam = lv.assess.map(function (t, k) { return [tool.id + "." + i + ".p" + (k + 1), t]; }); lv.exam.forEach(function (r, k) { LBL[r[0]] = (i + 1) + ".P" + (k + 1); }); }
      COURSE_LEVELS.push({ id: tool.id + "-" + i, name: tool.single ? tool.name : tool.name + " · Level " + (i + 1), title: lv.cert ? lv.cert[0] + " · " + lv.title : lv.title, color: lv.color, lessons: lv.lessons.concat(lv.exam),
        href: "tool.html?t=" + tool.id + "&l=" + i, group: "tool-" + tool.id, crumbs: [["Tools", "tools.html"], [tool.name, "tool.html?t=" + tool.id]] });
    });
  });
})();

/* ---- ITIL recommendation boxes shown at the end of the Intermediate and Advanced trees ---- */
const ITIL_RECS = {
  itilpath: { badge: "foundation", title: "ITIL & IT Service Management Pathway", sub: "Recommended certifications · Foundation to ITIL Master", color: "#a78bfa", href: "course.html?c=itil", groups: [] },
  agile: { title: "Agile & Project Management Pathway", sub: "Recommended certifications · PSM, PSPO, PRINCE2, PMP and more", color: "#f59e0b", href: "path.html?p=agile", groups: [], agile: true },
  advanced: { badge: "mp", title: "ITIL Managing Professional & Strategic Leader", sub: "Recommended certifications", color: "#38bdf8", groups: [
    { name: "ITIL Managing Professional", items: ["product", "service", "experience", "transformation"], note: "Transformation is the shared requirement" },
    { name: "ITIL Strategic Leader", items: ["strategy", "transformation"], note: "Transformation is the shared requirement" }
  ]},
  further: { badge: "master", title: "Further achievements and specialization", sub: "Optional", color: "#fbbf24", groups: [
    { name: "ITIL Master", items: ["master"], note: "requires all three designations" },
    { name: "ITIL AI Governance", items: ["aigov"], note: "optional extension certification" }
  ]}
};
function itilRecCard(key) {
  var r = ITIL_RECS[key], M = ITIL_COURSE.modules;
  var card = document.createElement("div"); card.className = "itil-rec-card"; card.style.setProperty("--c", r.color);
  var h = '<a class="itil-rec-head" href="' + (r.href || "course.html?c=itil") + '">' + (r.agile ? '<div class="cx-badge" style="--vc:' + r.color + '"><small>Agile</small><b>PM</b></div>' : r.badge ? itilBadgeImg(r.badge, 72) : '<div class="cx-badge" style="--vc:' + r.color + '"><small>PeopleCert</small><b>ITIL</b></div>') + '<div><b class="irc-t"></b><span class="irc-s"></span></div></a><div class="itil-rec-groups"></div>';
  card.innerHTML = h;
  card.querySelector(".irc-t").textContent = r.title;
  card.querySelector(".irc-s").textContent = r.sub + (r.groups.length ? " · click a module" : "");
  var box = card.querySelector(".itil-rec-groups");
  if (!r.groups.length) box.remove();
  r.groups.forEach(function (g) {
    var d = document.createElement("div"); d.className = "itil-rec-group";
    d.innerHTML = '<div class="itil-rec-gt"></div><div class="itil-rec-chips"></div>';
    d.querySelector(".itil-rec-gt").textContent = g.name + (g.note ? "  (" + g.note + ")" : "");
    g.items.forEach(function (id) {
      var t = M[id], a = document.createElement("a"); a.className = "itil-chip"; a.href = "course.html?c=itil&m=" + id; a.style.setProperty("--mc", t.color);
      a.innerHTML = itilBadgeImg(id, 22, "itil-chip-ico") + "<span></span>";
      a.querySelector("span").textContent = t.title + (["msf", "pic", "cai"].indexOf(id) >= 0 ? " (" + t.code + ")" : ""); d.querySelector(".itil-rec-chips").appendChild(a);
    });
    box.appendChild(d);
  });
  return card;
}

/* official-style ITIL badge images (assets/itil-badges/<id>.png) */
const ITIL_BADGES = ["foundation", "transformation", "pm", "mp", "sl", "master", "msf", "pic", "cai", "product", "service", "experience", "strategy", "aigov"];
function itilBadgeImg(id, size, cls) {
  if (ITIL_BADGES.indexOf(id) < 0) return "";
  return '<img class="itil-badge ' + (cls || "") + '" src="assets/itil-badges/' + id + '.png" alt="" width="' + size + '" height="' + size + '">';
}

/* ---- Agile & Project Management pathway (page: path.html?p=agile) ----
   tracks = columns on the page; certs inside a track go from entry to expert. */
const AGILE_PATH = {
  id: "agile", name: "Agile & Project Management Pathway", color: "#f59e0b",
  desc: "Run projects and agile teams: Scrum Master and Product Owner certifications, plus PRINCE2 and PMP for project management.",
  note: "Exams change over time: the PMP exam was updated on 9 July 2026 and PRINCE2 is now version 7. Check the official site before you book.",
  tracks: [
    { name: "Scrum Master (Scrum.org)", color: "#38bdf8", certs: [
      { id: "psm1", code: "PSM I", title: "Professional Scrum Master I", vendor: "Scrum.org", desc: "The Scrum Guide, Scrum roles, events and artifacts. No course required.",
        lessons: ["What Scrum Is and Why Teams Use It", "The Scrum Team: Scrum Master, Product Owner, Developers", "Scrum Events: Sprint, Planning, Daily, Review, Retrospective", "Scrum Artifacts and Commitments", "The Scrum Master as Servant Leader"] },
      { id: "psm2", code: "PSM II", title: "Professional Scrum Master II", vendor: "Scrum.org", desc: "Advanced Scrum Master skills: coaching, facilitation and removing impediments.",
        lessons: ["Coaching and Facilitation", "Helping the Product Owner", "Dealing with Impediments", "Scaling Scrum to More Teams", "Real Scrum Master Scenarios"] },
      { id: "psm3", code: "PSM III", title: "Professional Scrum Master III", vendor: "Scrum.org", desc: "Expert level: written essay answers on complex real situations.",
        lessons: ["Scrum in Complex Organisations", "Changing Organisational Culture", "Leading Agile Transformation", "Writing Strong Essay Answers"] }
    ]},
    { name: "Product Owner (Scrum.org)", color: "#a78bfa", certs: [
      { id: "pspo1", code: "PSPO I", title: "Professional Scrum Product Owner I", vendor: "Scrum.org", desc: "Product value, the Product Backlog and the Product Owner role.",
        lessons: ["What a Product Owner Does", "Product Vision and Product Goal", "Managing the Product Backlog", "Maximising Value", "Working with Stakeholders"] },
      { id: "pspo2", code: "PSPO II", title: "Professional Scrum Product Owner II", vendor: "Scrum.org", desc: "Advanced product ownership: strategy, value metrics and stakeholders.",
        lessons: ["Product Strategy", "Measuring Value with Evidence", "Release Planning and Forecasting", "Product Owner Scenarios"] },
      { id: "pspo3", code: "PSPO III", title: "Professional Scrum Product Owner III", vendor: "Scrum.org", desc: "Expert product ownership in complex organisations.",
        lessons: ["Product Ownership at Scale", "Business Agility", "Leading Product Decisions", "Writing Strong Essay Answers"] }
    ]},
    { name: "Scrum Master (Scrum Alliance & SAFe)", color: "#fb923c", certs: [
      { id: "csm", code: "CSM", title: "Certified ScrumMaster", vendor: "Scrum Alliance", desc: "Two-day course with a certified trainer, then a short online exam.",
        lessons: ["Scrum Basics for the CSM", "Running Scrum Events", "Supporting the Team", "What to Expect in the CSM Course"] },
      { id: "acsm", code: "A-CSM", title: "Advanced Certified ScrumMaster", vendor: "Scrum Alliance", desc: "For Scrum Masters with at least one year of experience.",
        lessons: ["Facilitation Techniques", "Coaching Teams", "Handling Conflict", "Working with Several Teams"] },
      { id: "cspsm", code: "CSP-SM", title: "Certified Scrum Professional – ScrumMaster", vendor: "Scrum Alliance", desc: "Top Scrum Alliance Scrum Master level, needs A-CSM and experience.",
        lessons: ["Systems Thinking", "Organisational Coaching", "Agile Leadership", "Building Your CSP Portfolio"] },
      { id: "ssm", alt: true, code: "SSM", title: "SAFe Scrum Master", vendor: "Scaled Agile", desc: "Scrum Master role inside the Scaled Agile Framework (SAFe) for big companies.",
        lessons: ["What SAFe Is", "Agile Release Trains", "PI Planning", "The SAFe Scrum Master Role"] }
    ]},
    { name: "Project Management", color: "#f472b6", certs: [
      { id: "capm", code: "CAPM", title: "Certified Associate in Project Management", vendor: "PMI", desc: "Entry-level PMI certificate, a good first step before PMP.",
        lessons: ["Project Management Basics", "Predictive vs Agile Projects", "Business Analysis Basics", "The Project Lifecycle"] },
      { id: "prince2f", code: "PRINCE2 F", title: "PRINCE2 7 Foundation", vendor: "PeopleCert", desc: "The PRINCE2 method: principles, practices and processes.",
        lessons: ["What PRINCE2 Is", "The 7 Principles", "The 7 Practices", "The 7 Processes", "People and Project Context"] },
      { id: "prince2p", code: "PRINCE2 P", title: "PRINCE2 7 Practitioner", vendor: "PeopleCert", desc: "Apply PRINCE2 to real project scenarios. Needs Foundation (or another accepted cert).",
        lessons: ["Tailoring PRINCE2 to a Project", "Business Case and Plans", "Risk, Issues and Change", "Scenario Practice"] },
      { id: "pmiacp", code: "PMI-ACP", title: "PMI Agile Certified Practitioner", vendor: "PMI", desc: "Agile methods across Scrum, Kanban, Lean and more.",
        lessons: ["Agile Mindset and Principles", "Scrum, Kanban and Lean", "Agile Planning and Estimation", "Team Performance"] },
      { id: "pmp", code: "PMP", title: "Project Management Professional", vendor: "PMI", desc: "The best-known project management certification. Needs project experience.",
        lessons: ["PMP Eligibility and Application", "People Domain", "Process Domain", "Business Environment Domain", "Agile and Hybrid Projects"] }
    ]}
  ]
};
(function () {
  AGILE_PATH.tracks.forEach(function (tr) {
    tr.certs.forEach(function (c) {
      c.color = tr.color;
      c.lessons = c.lessons.map(function (x, k) { return Array.isArray(x) ? x : ["agile." + c.id + "." + (k + 1), x]; });
      var tag = c.code.replace(/\s+/g, "");
      c.lessons.forEach(function (r, k) { LBL[r[0]] = tag + "." + (k + 1); });
      c.examLessons = ["How the " + c.code + " Exam Works", "Exam Objectives Checklist", "Practice Questions", "Full Mock Exam and Review", "Booking the Exam and Exam Day Tips"]
        .map(function (x, k) { return ["agile." + c.id + ".x" + (k + 1), x]; });
      c.examLessons.forEach(function (r, k) { LBL[r[0]] = tag + ".E" + (k + 1); });
      COURSE_LEVELS.push({ id: "agile-" + c.id, name: c.code, title: c.title, color: c.color, lessons: c.lessons.concat(c.examLessons),
        href: "path.html?p=agile&c=" + c.id, group: "agile", crumbs: [["Intermediate", "intermediate.html"], ["Agile & Project Management", "path.html?p=agile"]] });
    });
  });
})();

/* ---- "About this certification": what it is, who it is for, what jobs it helps with ----
   keys: ITIL module ids, Agile cert ids, and "<toolId>-<level>" for tool certifications */
const CERT_INFO = {
  /* ITIL */
  foundation: ["The basics of ITIL: how IT teams deliver services and keep users happy.", "Beginners, service desk staff and anyone working in an IT team.", "Service desk agent, IT support, junior ITSM analyst."],
  transformation: ["How to lead change when a company modernises its IT and ways of working.", "People who already know ITIL Foundation and help their company change.", "Team lead, change lead, transformation or improvement manager."],
  msf: ["Running day-to-day IT operations: monitoring, incidents, service desk and requests.", "Service desk and support people who want to lead or own a practice.", "Service desk lead, incident manager, support team manager."],
  pic: ["Planning and controlling change: releases, deployments, assets and configuration.", "People who handle changes, releases or IT assets.", "Change manager, release manager, IT asset or CMDB manager."],
  cai: ["Working with suppliers and customers, and making services better over time.", "People who manage vendors, relationships or improvement work.", "Supplier manager, relationship manager, continual improvement lead."],
  product: ["Managing digital products from idea to retirement.", "People who own or shape digital products.", "Product manager, product owner, digital product lead."],
  service: ["Designing, running and measuring IT services.", "IT service managers and people responsible for a service.", "IT service manager, service owner, service delivery manager."],
  experience: ["Designing great experiences for customers and users of IT services.", "People working on user journeys, customer experience or UX.", "CX/UX lead, customer experience manager, service designer."],
  strategy: ["Setting digital strategy and making sure IT supports business goals.", "Senior people who make big decisions about IT.", "IT director, head of IT, CIO, digital strategy lead."],
  master: ["The top ITIL level: you prove you can use ITIL in real work at a high level.", "Very experienced ITIL professionals who already hold all three designations.", "Senior IT leader, ITSM consultant, CIO."],
  aigov: ["How to use AI safely: rules, risks and responsible adoption in IT.", "Anyone responsible for AI use, risk or compliance in a company.", "AI governance lead, risk and compliance manager, IT manager."],
  /* Agile & Project Management */
  psm1: ["Proves you understand Scrum: the roles, events and rules from the Scrum Guide.", "Beginners in agile, new Scrum Masters, developers and team members.", "Scrum Master, agile team member, junior project coordinator."],
  psm2: ["Shows you can really act as a Scrum Master: coaching, facilitation and fixing team problems.", "Scrum Masters with some real experience.", "Scrum Master, agile coach (junior), delivery lead."],
  psm3: ["The expert Scrum Master level, with essay-style answers on hard real situations.", "Senior Scrum Masters and agile coaches.", "Senior Scrum Master, agile coach, agile transformation lead."],
  pspo1: ["Proves you understand the Product Owner role: value, backlog and stakeholders.", "New Product Owners, business analysts and product people.", "Product Owner, business analyst, junior product manager."],
  pspo2: ["Advanced product ownership: strategy, measuring value and planning releases.", "Product Owners with real experience.", "Product Owner, product manager."],
  pspo3: ["Expert product ownership in big, complex organisations.", "Senior Product Owners and product leaders.", "Senior product manager, head of product, product coach."],
  csm: ["A beginner Scrum Master certificate: a 2-day course with a trainer, then a short exam.", "People who like learning in a live class.", "Scrum Master, agile team member."],
  acsm: ["The next step after CSM: better facilitation, coaching and handling conflict.", "Scrum Masters with about a year of experience.", "Scrum Master, team coach."],
  cspsm: ["Scrum Alliance's top Scrum Master level: leading change across teams.", "Experienced Scrum Masters who hold A-CSM.", "Senior Scrum Master, agile coach."],
  ssm: ["The Scrum Master role inside SAFe, the framework big companies use to scale agile.", "Scrum Masters in large companies that use SAFe.", "SAFe Scrum Master, team coach in large organisations."],
  capm: ["An entry-level project management certificate from PMI, the people behind PMP.", "Beginners with little or no project experience.", "Project coordinator, project assistant, junior PM."],
  prince2f: ["The basics of PRINCE2, a structured project method used a lot in Europe and the UK.", "Anyone working on or around projects.", "Project coordinator, project support officer, junior PM."],
  prince2p: ["Using PRINCE2 on real projects: tailoring the method, plans, risks and changes.", "People who manage projects or want to.", "Project manager, PMO analyst."],
  pmiacp: ["Agile methods across the board: Scrum, Kanban, Lean and more.", "People working on agile projects who want a broad agile certificate.", "Agile project manager, Scrum Master, delivery lead."],
  pmp: ["The best-known project management certificate in the world. Needs real project experience.", "Project managers with a few years of experience.", "Project manager, senior PM, program manager, PMO lead."],
  /* Tool certifications */
  "servicenow-1": ["Proves you can set up and look after a ServiceNow system: users, forms, lists and reports.", "Beginners in ServiceNow and admins of the platform.", "ServiceNow administrator, ITSM analyst."],
  "servicenow-2": ["Proves you can build your own apps on ServiceNow with scripts and flows.", "ServiceNow admins who want to code.", "ServiceNow developer."],
  "servicenow-3": ["Proves you can set up ServiceNow ITSM for a company: incidents, problems, changes and requests.", "ServiceNow admins and consultants working on ITSM.", "ServiceNow consultant, implementation specialist."],
  "servicenow-4": ["A bundle certificate for one ServiceNow area, like ITSM, with extra micro-certificates.", "Experienced ServiceNow consultants.", "Senior ServiceNow consultant, application specialist."],
  "servicenow-5": ["Proves you can design large, secure ServiceNow platforms and their integrations.", "Very experienced ServiceNow developers and consultants.", "ServiceNow technical architect, platform architect."],
  "servicenow-6": ["The highest ServiceNow level: leading enterprise architecture, strategy and transformation on ServiceNow.", "Senior architects who already work at CTA level.", "ServiceNow master architect, enterprise architect."],
  "jira-0": ["Proves you understand ITSM practices and AI features in Jira Service Management.", "Beginners and agents starting with JSM.", "Service desk agent, ITSM analyst."],
  "jira-1": ["Proves you can work in Jira: projects, work items, boards, filters and JQL.", "Anyone who uses Jira every day.", "Team member, IT support, junior admin."],
  "jira-2": ["Proves you can work requests as an agent in Jira Service Management.", "Service desk agents using Jira.", "Service desk agent, IT support."],
  "jira-3": ["Proves you can set up and manage service projects: request types, workflows, SLAs.", "People who configure JSM for their team.", "JSM project admin, ITSM tools specialist."],
  "jira-4": ["Proves you can administer a whole Jira Cloud site.", "Jira administrators.", "Jira administrator, Atlassian admin."],
  "microsoft365-1": ["The basics of Microsoft 365: cloud, productivity, security and AI (replaced MS-900).", "Beginners and anyone supporting Microsoft 365 users.", "IT support, M365 support technician."],
  "microsoft365-2": ["Proves you can manage company devices with Intune and Windows Autopilot.", "Desktop support and endpoint admins.", "Endpoint administrator, desktop engineer, 2nd line support."],
  "microsoft365-3": ["Proves you can set up and manage Microsoft Teams for a company.", "People who run Teams, meetings and calling.", "Teams administrator, collaboration engineer."],
  "microsoft365-4": ["Proves you can design and run Teams Phone, meeting rooms and voice systems.", "Teams admins who move into calling and meeting rooms.", "Voice engineer, collaboration engineer, Teams Rooms specialist."],
  "microsoft365-5": ["Proves you can run a Microsoft 365 tenant with its AI services: Entra ID, Defender, Purview, Copilot and agents (replaces MS-102).", "Experienced Microsoft 365 admins.", "Microsoft 365 administrator, M365 and AI services engineer."],
  "googleworkspace-1": ["Proves you can manage Google Workspace: users, groups and basic settings.", "IT support staff in companies or schools using Google.", "Workspace admin, IT support."],
  "slack-1": ["Proves you can manage a Slack workspace: users, channels, apps and security.", "People who run Slack for their company.", "Slack administrator, collaboration admin."],
  "slack-2": ["Proves you can plan and roll out Slack for a whole organisation.", "Consultants and project leads.", "Slack consultant, collaboration consultant."],
  "slack-3": ["Proves you can build Slack apps, bots and automations.", "Developers.", "Slack developer, integration developer."],
  "rdp-2": ["Proves you can build and run virtual desktops in Azure (Azure Virtual Desktop).", "Admins who manage remote desktops at scale.", "Virtual desktop engineer, cloud desktop admin."]
};
function certAbout(key) {
  var i = CERT_INFO[key]; if (!i) return null;
  var d = document.createElement("div"); d.className = "cert-about";
  [["📘", "What it is"], ["👤", "Who it's for"], ["💼", "Jobs it helps with"]].forEach(function (h, k) {
    var b = document.createElement("div"); b.className = "ca-item";
    b.innerHTML = '<span class="ca-ico"></span><div><b></b><p></p></div>';
    b.querySelector(".ca-ico").textContent = h[0]; b.querySelector("b").textContent = h[1]; b.querySelector("p").textContent = i[k];
    d.appendChild(b);
  });
  return d;
}

/* ---- "done" helpers: a tool / level / certification counts as done when every one of its lessons is marked done ---- */
function rowsDone(rows) {
  var d = {}; try { d = JSON.parse(localStorage.getItem("itroadmap-v2-done") || "{}"); } catch (e) { d = {}; }
  return !!rows && rows.length > 0 && rows.every(function (r) { return d[r[0]]; });
}
function toolRows(t) { var a = []; t.levels.forEach(function (l) { a = a.concat(l.lessons, l.exam || []); }); return a; }

/* ---- ServiceNow CSA quizzes (1.E3 practice questions, 1.E4 full mock) ---- */
QUIZZES["servicenow.1.x3"] = { type: "mcq", color: "#62d84e", title: "CSA practice questions", items: [{"q": "A user can open the incident list but cannot see a particular module in the application navigator. What should an administrator check first?", "o": ["The user's monitor resolution.", "The user's roles and access to the application or module.", "The incident number format.", "The browser download folder."], "a": 1, "e": "Navigation visibility can depend on roles, application access, and configuration."}, {"q": "What is the main purpose of a reference field?", "o": ["To store a long paragraph.", "To link to a record in another table.", "To create a chart.", "To encrypt every field in a form."], "a": 1, "e": "A reference field points to a record in another table."}, {"q": "A team wants to show incidents grouped by assignment group. Which feature is most appropriate?", "o": ["A report.", "A user password.", "A plugin dependency.", "A form annotation."], "a": 0, "e": "Reports summarize and visualize records based on selected data and conditions."}, {"q": "What is the main purpose of a catalog item?", "o": ["To record an unplanned service outage.", "To let users request a defined service or item.", "To replace all access controls.", "To store a database backup."], "a": 1, "e": "Catalog items provide structured request experiences."}, {"q": "What is an import set commonly used for?", "o": ["Staging incoming data before transformation.", "Sending a notification to every user.", "Hiding a form field.", "Creating a Visual Task Board."], "a": 0, "e": "Import sets stage source data before it is mapped to target tables."}, {"q": "Which statement about a UI Policy is correct?", "o": ["It is always a server-side security control.", "It can control field behavior on a form.", "It replaces the CMDB.", "It is used only to import records."], "a": 1, "e": "UI Policies can make fields visible, mandatory, or read-only based on conditions."}, {"q": "What is the purpose of an Update Set?", "o": ["To capture supported configuration changes for transfer between instances.", "To export every record in every table as a full backup.", "To assign incidents to users.", "To publish knowledge articles."], "a": 0, "e": "Update Sets capture supported configuration records, not a complete instance backup."}, {"q": "Which domain has the highest weighting in the January 2026 CSA blueprint?", "o": ["Platform Overview and Navigation.", "Instance Configuration.", "Database Management and Platform Security.", "Data Migration and Integration."], "a": 2, "e": "This domain represents 30 percent."}, {"q": "A user can see a field on a form, but should not be allowed to read its value. What should control this?", "o": ["A list sort.", "An appropriate access control.", "A dashboard color.", "A tag."], "a": 1, "e": "Hiding or showing fields in the interface is not a substitute for access control."}, {"q": "What does CSDM provide?", "o": ["A standard framework for organizing service-related data.", "A way to change a user's password.", "A notification template.", "A form color theme."], "a": 0, "e": "CSDM guides consistent service data modeling."}] };
QUIZZES["servicenow.1.x4"] = { type: "mcq", color: "#62d84e", title: "CSA full mock exam (60 questions)", items: [{"q": "What is a ServiceNow instance?", "o": ["To help users access platform applications and functions.", "A table stores records; an application groups related capabilities.", "A customer's environment on the ServiceNow platform.", "Role, application access, licensing, or configuration restrictions."], "a": 2, "e": "Answer: A customer's environment on the ServiceNow platform."}, {"q": "What is a module?", "o": ["A navigation entry that opens a specific function, list, form, or page.", "To test changes safely before they affect live work.", "Role, application access, licensing, or configuration restrictions.", "A customer's environment on the ServiceNow platform."], "a": 0, "e": "Answer: A navigation entry that opens a specific function, list, form, or page."}, {"q": "What is the purpose of unified navigation?", "o": ["A customer's environment on the ServiceNow platform.", "To help users access platform applications and functions.", "A table stores records; an application groups related capabilities.", "To test changes safely before they affect live work."], "a": 1, "e": "Answer: To help users access platform applications and functions."}, {"q": "Why may a module be unavailable to a user?", "o": ["Role, application access, licensing, or configuration restrictions.", "To test changes safely before they affect live work.", "A table stores records; an application groups related capabilities.", "A customer's environment on the ServiceNow platform."], "a": 0, "e": "Answer: Role, application access, licensing, or configuration restrictions."}, {"q": "What is the difference between a table and an application?", "o": ["A customer's environment on the ServiceNow platform.", "To test changes safely before they affect live work.", "A table stores records; an application groups related capabilities.", "A navigation entry that opens a specific function, list, form, or page."], "a": 2, "e": "Answer: A table stores records; an application groups related capabilities."}, {"q": "Why distinguish development and production?", "o": ["A customer's environment on the ServiceNow platform.", "A navigation entry that opens a specific function, list, form, or page.", "To test changes safely before they affect live work.", "To help users access platform applications and functions."], "a": 2, "e": "Answer: To test changes safely before they affect live work."}, {"q": "What does a plugin do?", "o": ["A user-specific change to their experience.", "Enables platform functionality.", "To identify unexpected effects before production.", "The feature may require other components or configuration."], "a": 1, "e": "Answer: Enables platform functionality."}, {"q": "Why review plugin dependencies?", "o": ["Business need, entitlement, dependencies, and impact.", "A change to platform configuration or behavior for an organization.", "The feature may require other components or configuration.", "Enables platform functionality."], "a": 2, "e": "Answer: The feature may require other components or configuration."}, {"q": "What is personalization?", "o": ["A change to platform configuration or behavior for an organization.", "Business need, entitlement, dependencies, and impact.", "To identify unexpected effects before production.", "A user-specific change to their experience."], "a": 3, "e": "Answer: A user-specific change to their experience."}, {"q": "What is customization?", "o": ["A user-specific change to their experience.", "A change to platform configuration or behavior for an organization.", "The feature may require other components or configuration.", "Business need, entitlement, dependencies, and impact."], "a": 1, "e": "Answer: A change to platform configuration or behavior for an organization."}, {"q": "Why test configuration changes?", "o": ["The feature may require other components or configuration.", "Business need, entitlement, dependencies, and impact.", "A change to platform configuration or behavior for an organization.", "To identify unexpected effects before production."], "a": 3, "e": "Answer: To identify unexpected effects before production."}, {"q": "What should be checked before installing an application?", "o": ["Business need, entitlement, dependencies, and impact.", "A change to platform configuration or behavior for an organization.", "Enables platform functionality.", "To identify unexpected effects before production."], "a": 0, "e": "Answer: Business need, entitlement, dependencies, and impact."}, {"q": "What is a list?", "o": ["A view of multiple records from a table.", "Field, operator, and value.", "It may update the underlying record.", "A clear question and the audience's information needs."], "a": 0, "e": "Answer: A view of multiple records from a table."}, {"q": "What is a form?", "o": ["It may update the underlying record.", "A presentation or summary of data from records.", "A visual way to organize task records as cards and columns.", "A view of one record and its fields."], "a": 3, "e": "Answer: A view of one record and its fields."}, {"q": "What are the parts of a filter condition?", "o": ["They create noise and reduce trust.", "All grouped conditions must be true.", "A display of records related to the current record.", "Field, operator, and value."], "a": 3, "e": "Answer: Field, operator, and value."}, {"q": "What does AND mean in a filter?", "o": ["A view of one record and its fields.", "It may update the underlying record.", "A visual way to organize task records as cards and columns.", "All grouped conditions must be true."], "a": 3, "e": "Answer: All grouped conditions must be true."}, {"q": "What does OR mean?", "o": ["A view of multiple records from a table.", "At least one condition in the group must be true.", "A presentation or summary of data from records.", "A record representing work that needs to be managed."], "a": 1, "e": "Answer: At least one condition in the group must be true."}, {"q": "What is a related list?", "o": ["A view of one record and its fields.", "A display of records related to the current record.", "To prevent messages going to the wrong people.", "All grouped conditions must be true."], "a": 1, "e": "Answer: A display of records related to the current record."}, {"q": "What is a form template?", "o": ["They create noise and reduce trust.", "Trigger or condition, recipients, and message content.", "A page that brings together reports and other components.", "A reusable set of predefined field values."], "a": 3, "e": "Answer: A reusable set of predefined field values."}, {"q": "Why review a template before saving?", "o": ["It may populate values that are not correct for the current record.", "A page that brings together reports and other components.", "Trigger or condition, recipients, and message content.", "The team responsible versus the individual handling the task."], "a": 0, "e": "Answer: It may populate values that are not correct for the current record."}, {"q": "What is a task record?", "o": ["A clear question and the audience's information needs.", "A display of records related to the current record.", "The team responsible versus the individual handling the task.", "A record representing work that needs to be managed."], "a": 3, "e": "Answer: A record representing work that needs to be managed."}, {"q": "What is the difference between assignment group and assigned to?", "o": ["The team responsible versus the individual handling the task.", "Field, operator, and value.", "They create noise and reduce trust.", "A display of records related to the current record."], "a": 0, "e": "Answer: The team responsible versus the individual handling the task."}, {"q": "What is a Visual Task Board?", "o": ["A view of multiple records from a table.", "A clear question and the audience's information needs.", "A visual way to organize task records as cards and columns.", "To prevent messages going to the wrong people."], "a": 2, "e": "Answer: A visual way to organize task records as cards and columns."}, {"q": "Why can moving a card matter?", "o": ["A view of multiple records from a table.", "At least one condition in the group must be true.", "It may update the underlying record.", "A reusable set of predefined field values."], "a": 2, "e": "Answer: It may update the underlying record."}, {"q": "What is a report?", "o": ["At least one condition in the group must be true.", "It may populate values that are not correct for the current record.", "A view of one record and its fields.", "A presentation or summary of data from records."], "a": 3, "e": "Answer: A presentation or summary of data from records."}, {"q": "What is a dashboard?", "o": ["All grouped conditions must be true.", "It may populate values that are not correct for the current record.", "A presentation or summary of data from records.", "A page that brings together reports and other components."], "a": 3, "e": "Answer: A page that brings together reports and other components."}, {"q": "What should guide report design?", "o": ["It may populate values that are not correct for the current record.", "A clear question and the audience's information needs.", "Field, operator, and value.", "A reusable set of predefined field values."], "a": 1, "e": "Answer: A clear question and the audience's information needs."}, {"q": "What are the main parts of a notification?", "o": ["Trigger or condition, recipients, and message content.", "A view of one record and its fields.", "A view of multiple records from a table.", "All grouped conditions must be true."], "a": 0, "e": "Answer: Trigger or condition, recipients, and message content."}, {"q": "Why test notification recipients?", "o": ["It may update the underlying record.", "To prevent messages going to the wrong people.", "A view of one record and its fields.", "A view of multiple records from a table."], "a": 1, "e": "Answer: To prevent messages going to the wrong people."}, {"q": "Why avoid duplicate notifications?", "o": ["They create noise and reduce trust.", "At least one condition in the group must be true.", "A record representing work that needs to be managed.", "A display of records related to the current record."], "a": 0, "e": "Answer: They create noise and reduce trust."}, {"q": "What is a knowledge base?", "o": ["A defined service or item that a user can request.", "A conversational interface for supported information and tasks.", "To confirm the process handles alternate outcomes correctly.", "A collection of reusable information articles."], "a": 3, "e": "Answer: A collection of reusable information articles."}, {"q": "How is an article different from a ticket?", "o": ["A defined service or item that a user can request.", "Questions or fields that collect request information.", "An article is reusable guidance; a ticket tracks a specific case.", "Provide a suitable escalation or human-support path."], "a": 2, "e": "Answer: An article is reusable guidance; a ticket tracks a specific case."}, {"q": "What is a catalog item?", "o": ["To confirm the process handles alternate outcomes correctly.", "A defined service or item that a user can request.", "A collection of reusable information articles.", "Questions or fields that collect request information."], "a": 1, "e": "Answer: A defined service or item that a user can request."}, {"q": "What are catalog variables?", "o": ["A conversational interface for supported information and tasks.", "A defined service or item that a user can request.", "Questions or fields that collect request information.", "A collection of reusable information articles."], "a": 2, "e": "Answer: Questions or fields that collect request information."}, {"q": "What is the purpose of an approval?", "o": ["The event or condition that starts a flow.", "The work required to deliver the requested service.", "To obtain an authorized decision before fulfillment.", "A conversational interface for supported information and tasks."], "a": 2, "e": "Answer: To obtain an authorized decision before fulfillment."}, {"q": "What is fulfillment?", "o": ["The work required to deliver the requested service.", "A conversational interface for supported information and tasks.", "The event or condition that starts a flow.", "Provide a suitable escalation or human-support path."], "a": 0, "e": "Answer: The work required to deliver the requested service."}, {"q": "What is a flow trigger?", "o": ["Questions or fields that collect request information.", "The event or condition that starts a flow.", "Provide a suitable escalation or human-support path.", "Create a task, update a record, or send a notification."], "a": 1, "e": "Answer: The event or condition that starts a flow."}, {"q": "Give an example of a flow action.", "o": ["The work required to deliver the requested service.", "Create a task, update a record, or send a notification.", "A collection of reusable information articles.", "A conversational interface for supported information and tasks."], "a": 1, "e": "Answer: Create a task, update a record, or send a notification."}, {"q": "Why test rejected approvals?", "o": ["To confirm the process handles alternate outcomes correctly.", "Questions or fields that collect request information.", "The work required to deliver the requested service.", "Create a task, update a record, or send a notification."], "a": 0, "e": "Answer: To confirm the process handles alternate outcomes correctly."}, {"q": "What is Virtual Agent?", "o": ["Provide a suitable escalation or human-support path.", "An article is reusable guidance; a ticket tracks a specific case.", "Questions or fields that collect request information.", "A conversational interface for supported information and tasks."], "a": 3, "e": "Answer: A conversational interface for supported information and tasks."}, {"q": "What should Virtual Agent do when it cannot help?", "o": ["Questions or fields that collect request information.", "Create a task, update a record, or send a notification.", "A collection of reusable information articles.", "Provide a suitable escalation or human-support path."], "a": 3, "e": "Answer: Provide a suitable escalation or human-support path."}, {"q": "What is a table?", "o": ["A child table inherits fields and behavior from a parent table.", "A structured collection of records.", "A component managed because it supports or contributes to a service.", "A standard model for organizing service-related data."], "a": 1, "e": "Answer: A structured collection of records."}, {"q": "What is a field?", "o": ["A data element in a record.", "A field that points to a record in another table.", "A staging area for incoming data.", "The data may still be accessible through other interfaces or routes."], "a": 0, "e": "Answer: A data element in a record."}, {"q": "What is table extension?", "o": ["The data may still be accessible through other interfaces or routes.", "A child table inherits fields and behavior from a parent table.", "A database of configuration items and their relationships.", "A staging area for incoming data."], "a": 1, "e": "Answer: A child table inherits fields and behavior from a parent table."}, {"q": "What is a reference field?", "o": ["A child table inherits fields and behavior from a parent table.", "A field that points to a record in another table.", "A structured collection of records.", "Provider and customer each have defined security responsibilities."], "a": 1, "e": "Answer: A field that points to a record in another table."}, {"q": "What is the data dictionary?", "o": ["A standard model for organizing service-related data.", "A component managed because it supports or contributes to a service.", "A child table inherits fields and behavior from a parent table.", "Metadata describing tables and fields."], "a": 3, "e": "Answer: Metadata describing tables and fields."}, {"q": "What does an ACL control?", "o": ["Access to data or operations such as read, write, create, and delete.", "A standard model for organizing service-related data.", "A child table inherits fields and behavior from a parent table.", "Maps staged source data to target table fields."], "a": 0, "e": "Answer: Access to data or operations such as read, write, create, and delete."}, {"q": "What is least privilege?", "o": ["A database of configuration items and their relationships.", "Granting only the access needed for a user's responsibilities.", "A component managed because it supports or contributes to a service.", "A standard model for organizing service-related data."], "a": 1, "e": "Answer: Granting only the access needed for a user's responsibilities."}, {"q": "Why is hiding a field not sufficient security?", "o": ["A standard model for organizing service-related data.", "The data may still be accessible through other interfaces or routes.", "A field that points to a record in another table.", "Granting only the access needed for a user's responsibilities."], "a": 1, "e": "Answer: The data may still be accessible through other interfaces or routes."}, {"q": "What is an import set?", "o": ["Metadata describing tables and fields.", "A staging area for incoming data.", "Maps staged source data to target table fields.", "A field that points to a record in another table."], "a": 1, "e": "Answer: A staging area for incoming data."}, {"q": "What does a transform map do?", "o": ["Provider and customer each have defined security responsibilities.", "Maps staged source data to target table fields.", "A child table inherits fields and behavior from a parent table.", "A structured collection of records."], "a": 1, "e": "Answer: Maps staged source data to target table fields."}, {"q": "What does coalesce help determine?", "o": ["Whether an incoming row matches an existing target record.", "Provider and customer each have defined security responsibilities.", "A child table inherits fields and behavior from a parent table.", "A staging area for incoming data."], "a": 0, "e": "Answer: Whether an incoming row matches an existing target record."}, {"q": "What is a configuration item?", "o": ["The data may still be accessible through other interfaces or routes.", "A child table inherits fields and behavior from a parent table.", "A component managed because it supports or contributes to a service.", "Provider and customer each have defined security responsibilities."], "a": 2, "e": "Answer: A component managed because it supports or contributes to a service."}, {"q": "What is the CMDB?", "o": ["The data may still be accessible through other interfaces or routes.", "A database of configuration items and their relationships.", "Maps staged source data to target table fields.", "A child table inherits fields and behavior from a parent table."], "a": 1, "e": "Answer: A database of configuration items and their relationships."}, {"q": "What does CSDM provide?", "o": ["Whether an incoming row matches an existing target record.", "A staging area for incoming data.", "Access to data or operations such as read, write, create, and delete.", "A standard model for organizing service-related data."], "a": 3, "e": "Answer: A standard model for organizing service-related data."}, {"q": "What does shared responsibility mean?", "o": ["Metadata describing tables and fields.", "A standard model for organizing service-related data.", "Provider and customer each have defined security responsibilities.", "A field that points to a record in another table."], "a": 2, "e": "Answer: Provider and customer each have defined security responsibilities."}, {"q": "What does a UI Policy control?", "o": ["Supported configuration changes for transfer between instances.", "JavaScript.", "On the server during record processing, according to its configuration.", "Form behavior such as visibility, mandatory state, and read-only state."], "a": 3, "e": "Answer: Form behavior such as visibility, mandatory state, and read-only state."}, {"q": "Where does a Business Rule run?", "o": ["Supported configuration changes for transfer between instances.", "JavaScript.", "Form behavior such as visibility, mandatory state, and read-only state.", "On the server during record processing, according to its configuration."], "a": 3, "e": "Answer: On the server during record processing, according to its configuration."}, {"q": "What does an Update Set capture?", "o": ["Form behavior such as visibility, mandatory state, and read-only state.", "On the server during record processing, according to its configuration.", "JavaScript.", "Supported configuration changes for transfer between instances."], "a": 3, "e": "Answer: Supported configuration changes for transfer between instances."}, {"q": "Which language is commonly used for ServiceNow scripting?", "o": ["On the server during record processing, according to its configuration.", "JavaScript.", "Form behavior such as visibility, mandatory state, and read-only state.", "Supported configuration changes for transfer between instances."], "a": 1, "e": "Answer: JavaScript."}] };

/* tags shown on a lesson card in the lists: video lesson, quiz-only (quiz + locked lab), or coming soon */
/* realLab: the lesson has a lab (video or page) that opens in its Lab tab.
   hasLab: the lesson shows the Lab tag in lists (every real lab, plus the lessons listed below). */
function realLab(key) { return !!((typeof PRACTICE_FILES !== "undefined" && PRACTICE_FILES[key]) || (typeof LABS !== "undefined" && LABS[key] && LABS[key].video) || (typeof LAB_PAGES !== "undefined" && LAB_PAGES[key])); }
var LAB_LESSONS = ["servicenow.0.3", "jira.0.3", "im4.lab", "im2.lab", "im3.lab", "im5.lab", "im8.lab", "im10.lab", "im7.lab", "im11.lab", "im12.lab", "im9.lab"];   // the practical lab at the end of each Intermediate module
function hasLab(key) { return LAB_LESSONS.indexOf(key) >= 0 || realLab(key); }   // every lesson with a working lab shows the Lab tag
function lessonTags(key) {
  var t = [];
  if (VIDEOS[key] || LESSON_PAGES[key]) t.push(["Lesson", "t-les"]);
  if (QUIZZES[key]) t.push(["Quiz", "t-quiz"]);
  if (hasLab(key)) t.push(["Lab", "t-lab"]);
  return t.length ? t : [["Coming soon", "t-soon"]];
}

/* ---- Level 5.2: Communication & Remote Support Tools (lessons are added below from the Slack, Zoom, RDP, TeamViewer and AnyDesk tools) ---- */
var LEVEL54 = { id: "l54", name: "Module 8", title: "Communication & Remote Support Tools", desc: "Talk to users and fix their computers from far away.", color: "#8b5cf6", lessons: [] };

/* ---- Level 5.3: Microsoft 365 for Everyday Support (the same lessons stay as Level 0 of the Microsoft 365 tool) ---- */
var LEVEL52 = (function () {
  var m = TOOLS.filter(function (t) { return t.id === "microsoft365"; })[0];
  return { id: "l52", name: "Module 9", title: "Microsoft 365 for Everyday Support", desc: "1st Line Support: the skills you need on the job.", color: m.color,
    lessons: m.levels[0].lessons.map(function (r) { return [r[0], r[1], 0, 1]; }), lbl: function (k) { return "B.M9." + (k + 1); } };
})();
/* tools shown under a level (they also stay in the Tools section) */
var LEVEL_TOOLS = { "l2": ["notepadpp"], "l4": ["bitwarden", "onepassword"], "im4": ["packettracer"], "im2": ["wintools"], "im8": ["apache", "xampp", "postman", "composer", "vscode"], "im10": ["virtual", "docker"], "im7": ["dbtools"], "im9": ["nmap"],
  "adv-im4": ["wireshark"], "adv-im2": ["intune"], "adv-im3": ["ansible"], "adv-im8": ["apache", "nginx", "iis"], "adv-im10": ["kubernetes"], "adv-im7": ["powerbi"], "adv-im9": ["kali", "virustotal"], "adv-dev": ["vscode", "ansible", "docker"],
  "spec-analyst": ["sentinel", "splunk", "qradar", "virustotal"], "spec-pentester": ["burp", "linpeas"] };
/* practice labs that fit a module: shown on the module page */
var LEVEL_LABS = { "l2": [["cmd-basics", "Windows Command Prompt Basics"], ["linux-basics", "Linux Command Line Basics"]], "l4": [["phishing-inbox", "Phishing Inbox: Report or Keep?"]], "im2": [["windows-tools", "Windows Tools: Task Manager, Services, Event Viewer"], ["ps-basics", "PowerShell Basics"], ["cmd-basics", "Windows Command Prompt Basics"]], "im5": [["ad-users", "Active Directory: Users and Groups"]], "l3": [["dnd-osi", "Build the OSI Model"], ["dnd-ports", "Match the Ports to the Services"]],
  "l5": [["helpdesk-queue", "Help Desk: Work the Ticket Queue"]], "l55": [["helpdesk-queue", "Help Desk: Work the Ticket Queue"], ["net-troubleshoot", "Network Troubleshooting: No Internet"], ["windows-tools", "Windows Tools: Task Manager, Services, Event Viewer"]],
  "im3": [["linux-basics", "Linux Command Line Basics"], ["linux-perms", "Linux Users and Permissions"], ["bash-logs", "Bash Log Hunting: Find the Attacker"]], "adv-dev": [["git-basics", "Git Basics: Commit, Branch and Merge"], ["docker-basics", "Docker Basics: Run a Web Server"]], "im7": [["sql-queries", "SQL Queries: Ask the Database"]], "im10": [["docker-basics", "Docker Basics: Run a Web Server"]], "im4": [["net-troubleshoot", "Network Troubleshooting: No Internet"], ["switch-cli", "Switch Console: Hostname, VLANs and Ports"], ["dnd-ports", "Match the Ports to the Services"], ["dnd-osi", "Build the OSI Model"]],
  "im9": [["soc-triage", "SOC Alert Triage in a SIEM"], ["nmap-scan", "Nmap: Scan a Small Network"], ["firewall-rules", "Firewall Rules: Allow Only What Is Needed"], ["bash-logs", "Bash Log Hunting: Find the Attacker"]], "im11": [["dnd-cloud", "Sort the Cloud Service Models"]],
  "spec-analyst": [["soc-triage", "SOC Alert Triage in a SIEM"]] };
function levelLabsBox(levelId) {
  var labs = LEVEL_LABS[levelId]; if (!labs) return null;
  var box = document.createElement("div"); box.className = "node-tools"; box.innerHTML = '<div class="tools-group"><div class="tools-chips"></div></div>';
  labs.forEach(function (l) {
    var a = document.createElement("a"); a.className = "tool-chip lab-chip"; a.href = "labs.html?lab=" + l[0]; a.style.setProperty("--tc", "#a3e635");
    a.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6l-5.2 9a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7.5 15h9"/></svg><span></span>'; a.querySelector("span").textContent = l[1];
    a.addEventListener("click", function (e) { e.stopPropagation(); });
    box.querySelector(".tools-chips").appendChild(a);
  });
  return box;
}
function levelToolsBox(levelId) {
  var ids = LEVEL_TOOLS[levelId]; if (!ids) return null;
  var box = document.createElement("div"); box.className = "node-tools";
  ids.forEach(function (gid) {
    var one = TOOLS.filter(function (x) { return x.id === gid; })[0];   // a single tool id (not a whole group)
    var g = TOOL_GROUPS.filter(function (x) { return x.id === (one ? one.group : gid); })[0]; if (!g) return;
    var grp = box.querySelector('.tools-group[data-g="' + g.id + '"]'), isNew = !grp;   // tools of the same group share one row
    if (isNew) { grp = document.createElement("div"); grp.className = "tools-group"; grp.setAttribute("data-g", g.id);
      grp.innerHTML = '<div class="tools-group-title"></div><div class="tools-chips"></div>';
      grp.querySelector(".tools-group-title").textContent = g.emoji + " " + g.name; }
    TOOLS.forEach(function (t) {
      if (one ? t !== one : t.group !== gid) return;
      var a = document.createElement("a"); a.className = "tool-chip"; a.href = "tool.html?t=" + t.id; a.style.setProperty("--tc", t.color);
      a.innerHTML = '<img src="assets/tool-icons/' + t.id + '.png" alt="" width="18" height="18"><span></span>'; a.querySelector("span").textContent = t.name;
      a.addEventListener("click", function (e) { e.stopPropagation(); });
      if (typeof toolReady === "function" && !toolReady(t)) markSoonOpen(a);
      grp.querySelector(".tools-chips").appendChild(a);
    });
    if (isNew) box.appendChild(grp);
  });
  return box;
}

/* ---- CompTIA Network+ (N10-009) complete course: 88 videos in the 5 official exam domains (shown on comptia.html under the Network+ card) ----
   Each lesson row: [key, title, YouTube video id]. Keys np.D.N = domain D, lesson N. */
const NETPLUS_COURSE = {
  id: "netplus", name: "CompTIA Network+ (N10-009)", color: "#e8253f",
  desc: "The complete Network+ course: every exam objective in short videos, grouped by the five official exam domains.",
  note: "Exam N10-009 · up to 90 questions · 90 minutes · passing score 720 (on a 100–900 scale). The percentage on each domain is its weight in the exam.",
  domains: [
    { code: "1.0", title: "Networking Concepts", weight: "23%", color: "#38bdf8", desc: "OSI and TCP/IP models, network devices, cloud networking, ports and protocols, cabling, topologies, IPv4 and IPv6 addressing and modern network designs.",
      lessons: [
        ["np.1.1", "Computer Networks and the OSI Model", "S64iq3cGYxo"],
        ["np.1.2", "OSI Layers One to Three", "Tc7_FVYKnLA"],
        ["np.1.3", "OSI Layers Four to Seven", "9D9zGgFQV40"],
        ["np.1.4", "The TCP/IP Model and Encapsulation", "OyO97mzi3xY"],
        ["np.1.5", "Routers and Switches", "B61z7Nw1JCo"],
        ["np.1.6", "Firewalls, IDS and IPS", "6VCIbdKpuYQ"],
        ["np.1.7", "Load Balancers, Proxies, NAS and SAN", "AgNVTlPbqSc"],
        ["np.1.8", "Wireless APs, CDN, VPN, QoS and TTL", "Rt2Q153VXOQ"],
        ["np.1.9", "Cloud Networking Basics", "rFznRhZU3PQ"],
        ["np.1.10", "VPC, NFV and Cloud Gateways", "pkTMzr2x6og"],
        ["np.1.11", "Cloud Security and Connectivity", "EmQG-gahZD8"],
        ["np.1.12", "Ports, TCP vs UDP and the Handshake", "-b7QjIxk0CU"],
        ["np.1.13", "Common Ports, Part 1", "tqS0JZYLpX8"],
        ["np.1.14", "Common Ports, Part 2", "vD9s-Gu3HwQ"],
        ["np.1.15", "IP Protocols and Traffic Types", "xDR7Oo5htrE"],
        ["np.1.16", "Copper Cabling", "QYs5IbfcsOU"],
        ["np.1.17", "Fiber Optics and Connectors", "3xZTw_u-2XU"],
        ["np.1.18", "Transceivers and Transmission Media", "844AkSdf6zE"],
        ["np.1.19", "Network Topologies", "U31Mcz6woQA"],
        ["np.1.20", "Network Architectures", "u5FxHi7IPNk"],
        ["np.1.21", "IPv4 Addresses and Binary", "9JJrDITCTP4"],
        ["np.1.22", "Subnet Masks and CIDR", "F5r3PkdixIY"],
        ["np.1.23", "Public, Private and Special Addresses", "TCIU_d_CbXE"],
        ["np.1.24", "Subnetting Step by Step", "tSvJEn498Co"],
        ["np.1.25", "VLSM and Address Planning", "vexNmeyCp4A"],
        ["np.1.26", "SDN, SD-WAN and VXLAN", "v_K8MvxdHEg"],
        ["np.1.27", "Zero Trust, SASE and IaC", "a8Pv2N5CokU"],
        ["np.1.28", "IPv6 Addressing", "pOUiALyvF0M"],
        ["np.1.29", "IPv6 Transition", "6yhRJbEwNco"]
      ]},
    { code: "2.0", title: "Network Implementation", weight: "20%", color: "#4ade80", desc: "Routing, switching and VLANs, wireless networks, and the physical installation: rooms, racks, power and cooling.",
      lessons: [
        ["np.2.1", "How Routing Works", "1WpHZHyhF9g"],
        ["np.2.2", "Static, Default and Dynamic Routes", "HW2C4uC-p-4"],
        ["np.2.3", "Routing Protocols: OSPF, EIGRP and BGP", "ZP-Uskx6zJk"],
        ["np.2.4", "Route Selection", "69V1vB_P2Lo"],
        ["np.2.5", "NAT, PAT, FHRP and Subinterfaces", "jrMCPoA0Yo4"],
        ["np.2.6", "Ethernet Switching and MAC Tables", "SvpIjwhZHZg"],
        ["np.2.7", "VLANs and 802.1Q Trunks", "LN0QaOjo640"],
        ["np.2.8", "SVIs and Inter-VLAN Routing", "kExkvGCfC2c"],
        ["np.2.9", "Spanning Tree Protocol", "eZ4SeRmlzJE"],
        ["np.2.10", "Link Aggregation, Duplex and MTU", "dcZA1bUv3FU"],
        ["np.2.11", "Wi-Fi Standards and Bands", "ZNd8UStCOKg"],
        ["np.2.12", "Channels, SSIDs and Wireless Network Types", "TFJvFF2GjtI"],
        ["np.2.13", "Wireless Security", "3n6ow5s1gW4"],
        ["np.2.14", "Antennas, AP Types and Site Surveys", "vXxwOTK0Wv8"],
        ["np.2.15", "Network Rooms and Racks", "B8A3A14531o"],
        ["np.2.16", "Power: PoE, UPS and PDU", "PmQ4VwZKU1k"],
        ["np.2.17", "Cooling and Fire Suppression", "2RLte-lNCm8"]
      ]},
    { code: "3.0", title: "Network Operations", weight: "19%", color: "#fbbf24", desc: "Documentation, life-cycle and change management, monitoring, disaster recovery, and network services like DHCP, DNS, time and VPNs.",
      lessons: [
        ["np.3.1", "Network Documentation and Diagrams", "E4WJiKAHhr4"],
        ["np.3.2", "IPAM, Inventory and Assets", "X3QCKqyQ3gg"],
        ["np.3.3", "Lifecycle, Change and Configuration Management", "JFJshP-sFXI"],
        ["np.3.4", "Network Monitoring and SNMP", "lPyWH_ljQiU"],
        ["np.3.5", "Flows, Packet Capture, SPAN and Taps", "OIkWAsXTFak"],
        ["np.3.6", "Syslog, Baselines and SIEM", "Imh4iiBC8Z8"],
        ["np.3.7", "RTO, RPO, MTTR, MTBF and Availability", "kcRKwTo-QtA"],
        ["np.3.8", "DR Sites and High Availability", "vCr7r4e66UA"],
        ["np.3.9", "DHCP and DORA", "n_zAfc0YMEs"],
        ["np.3.10", "DHCP Relay and IPv6 SLAAC", "lZgweRlZsPc"],
        ["np.3.11", "DNS and Record Types", "yewEXnXbaPA"],
        ["np.3.12", "DNS Zones and Servers", "pSo0kY3Yij0"],
        ["np.3.13", "Secure DNS and Time Protocols", "C0ruH0RBctk"],
        ["np.3.14", "VPN Types", "p79o4sOqFMU"],
        ["np.3.15", "Managing Network Devices", "8R0pfHynRB0"]
      ]},
    { code: "4.0", title: "Network Security", weight: "14%", color: "#f87171", desc: "Security basics, encryption and PKI, identity and access, common attacks, hardening, NAC, ACLs and security zones.",
      lessons: [
        ["np.4.1", "Security Basics: CIA and Risk", "rPn007l-aBk"],
        ["np.4.2", "Encryption, PKI and Certificates", "SmNvPpBFKCY"],
        ["np.4.3", "Identity and Access", "Cm7sbbpbK-I"],
        ["np.4.4", "Physical Security, Deception and Segmentation", "e6SjJFonpHg"],
        ["np.4.5", "Security Compliance", "P6stcc5hx04"],
        ["np.4.6", "DoS and Layer 2 Attacks", "09VLMHHjqes"],
        ["np.4.7", "Rogue Devices and On-Path Attacks", "nFeiOhuMhXA"],
        ["np.4.8", "Social Engineering and Malware", "r7_vC_2Hd2U"],
        ["np.4.9", "Device Hardening and Secure Protocols", "xf62uhsdD2g"],
        ["np.4.10", "NAC, 802.1X and Port Security", "gdru_JD33BM"],
        ["np.4.11", "ACLs and Firewall Rules", "76PM6Qt7Npg"],
        ["np.4.12", "Security Zones and Screened Subnets", "YWOJ75HO81o"]
      ]},
    { code: "5.0", title: "Network Troubleshooting", weight: "24%", color: "#a78bfa", desc: "The troubleshooting method, cable, interface, switching, routing and service problems, performance and wireless issues, and the tools and commands to fix them.",
      lessons: [
        ["np.5.1", "The Troubleshooting Method", "dxbgKQ6NePQ"],
        ["np.5.2", "The Method in Practice", "GDccuHYT3-c"],
        ["np.5.3", "Cable Problems", "gnACMLMTyXk"],
        ["np.5.4", "Interface Errors and Counters", "wVReBIorv1I"],
        ["np.5.5", "PoE and Transceiver Problems", "M9Qj5lqjju8"],
        ["np.5.6", "Switching and VLAN Problems", "WFVhJytN8s4"],
        ["np.5.7", "Routing and IP Addressing Problems", "j2_aZHaeRLE"],
        ["np.5.8", "DHCP, DNS, NAT and Firewall Problems", "c7ZiU0Jnx8E"],
        ["np.5.9", "Latency, Jitter and Packet Loss", "Yb_TcxlH-Gc"],
        ["np.5.10", "Wireless Troubleshooting", "om3-Dk4Pqbs"],
        ["np.5.11", "Hardware Tools", "Kd6V8HX3l30"],
        ["np.5.12", "Software Tools and Wireshark", "teJoyGz0v_I"],
        ["np.5.13", "Windows and Linux Commands", "VuS5LhGmfkY"],
        ["np.5.14", "Cisco Device Commands", "lKv2I2NoJHo"],
        ["np.5.15", "Practical Troubleshooting Lab", "Pwhnvkom2l4"]
      ]},
    { code: "Exam", title: "Exam Assessment", weight: "", color: "#e8253f", exam: true, desc: "Test yourself: a 20-question practice quiz, then a full mock exam with the real number of questions (90) and the real time (90 minutes).",
      lessons: [
        ["np.6.1", "Practice Quiz: 20 Exam-Style Questions"],
        ["np.6.2", "Full Mock Exam: 90 Questions in 90 Minutes"]
      ]}
  ]
};
(function () {
  NETPLUS_COURSE.domains.forEach(function (d, i) {
    d.lessons.forEach(function (r) { if (r[2]) VIDEOS[r[0]] = r[2]; LBL[r[0]] = d.exam ? "E" + r[0].slice(5) : r[0].slice(3); });
    COURSE_LEVELS.push({ id: "netplus-" + (i + 1), name: d.exam ? "Network+" : "Network+ · Domain " + d.code, title: d.title, color: d.color, lessons: d.lessons.map(function (r) { return [r[0], r[1]]; }),
      href: "comptia.html?d=" + (i + 1) + "#network", group: "netplus", crumbs: [["Certifications", "certs.html"], ["CompTIA Network+", "comptia.html#network"]] });
  });
})();

/* ---- CompTIA A+ (220-1201 and 220-1202): lessons without a video id stay "coming soon" ---- */
const APLUS_COURSE = {
  id: "aplus", name: "CompTIA A+ (220-1201 and 220-1202)", color: "#e8253f",
  desc: "The complete A+ course: both exams, Core 1 and Core 2, in short videos grouped by the official exam domains, with a practice quiz and a full mock exam for each core.",
  note: "Two exams: Core 1 (220-1201) and Core 2 (220-1202). Each has up to 90 questions in 90 minutes. The passing score is 675 for Core 1 and 700 for Core 2 (on a 100–900 scale). The percentage on each domain is its weight in that exam.",
  parts: ["", "Core 1 · 220-1201", "Core 2 · 220-1202"],
  domains: [
    { core: 1, code: "1.0", title: "Mobile Devices", weight: "13%", color: "#38bdf8", desc: "Smartphone and tablet hardware, ports and accessories, cellular and wireless setup, device management and syncing.",
      lessons: [
        ["ap.1.1", "Smartphone and Tablet Components", "tOsPiratAF0"],
        ["ap.1.2", "Mobile Batteries, Power, Memory and Storage", "_iKksUPcLLo"],
        ["ap.1.3", "Mobile Displays, Digitizers, Cameras and Microphones", "TGDpNm8Ez-M"],
        ["ap.1.4", "Wireless Cards, Antennas, Biometrics and NFC", "cTnxklibJtE"],
        ["ap.1.5", "Mobile Hardware Replacement and Repair", "BxBtJyln-4U"],
        ["ap.1.6", "Mobile Ports: USB-C, Micro USB and Lightning", "4nDmRibeFfU"],
        ["ap.1.7", "Bluetooth Pairing, NFC, Hotspots and Tethering", "wc4H3FfDtow"],
        ["ap.1.8", "Docking Stations, Port Replicators and Accessories", "VsKdcOqT8Fo"],
        ["ap.1.9", "Cellular Networks: 3G, 4G, 5G, SIM and eSIM", "a9Od9H_0byA"],
        ["ap.1.10", "Configuring Wi-Fi, Bluetooth and Location Services", "llMueV80poA"],
        ["ap.1.11", "MDM, MAM, BYOD and Corporate-Owned Devices", "5P_HzI1zxPE"],
        ["ap.1.12", "Mobile Sync: Email, Contacts, Calendar and Cloud Apps", "AT3x4wXJbXM"]
      ]},
    { core: 1, code: "2.0", title: "Networking", weight: "23%", color: "#a78bfa", desc: "Ports and protocols, Wi-Fi standards, server roles, DNS and DHCP, network devices, internet and network types, IP addressing, SOHO setup and tools.",
      lessons: [
        ["ap.2.1", "Ports, TCP vs UDP and the Handshake", "cHNhfpfp7aQ"],
        ["ap.2.2", "Common Ports, Part 1", "qIotfbcwLbw"],
        ["ap.2.3", "Common Ports, Part 2: POP3, IMAP, NetBIOS, LDAP, SMB and RDP", "5ABOTtPNktk"],
        ["ap.2.4", "Wi-Fi Standards and the 2.4, 5 and 6 GHz Bands", "nw8PrpV5cgg"],
        ["ap.2.5", "Wireless Channels, Interference and Regulations", "aqEM3gezJYQ"],
        ["ap.2.6", "Bluetooth, NFC and RFID", "3-bmhB89vsw"],
        ["ap.2.7", "Server Roles: DNS, DHCP, File, Print and Mail", "qWXf2ZdLuII"],
        ["ap.2.8", "Web, Database, AAA, Syslog and NTP Servers", "zrHwfBcRynU"],
        ["ap.2.9", "Proxies, Load Balancers, Spam Gateways, UTM, SCADA and IoT", "KHcu6VR-qzI"],
        ["ap.2.10", "DNS Records and Email Protection", "iVIw-2erqVA"],
        ["ap.2.11", "DHCP Scopes, Leases and Reservations", "vzJKibjzzb8"],
        ["ap.2.12", "VLANs and VPNs", "rNJLjNf6u_8"],
        ["ap.2.13", "Routers, Switches and Access Points", "r-oKB80xHfU"],
        ["ap.2.14", "Firewalls, Patch Panels and Power over Ethernet", "MAW5n5EvJwM"],
        ["ap.2.15", "Cable and DSL Modems, Fiber ONTs, NICs and SDN", "FUn2BPzlkn4"],
        ["ap.2.16", "Internet Connection Types", "x3vqPf0K4SI"],
        ["ap.2.17", "Network Types", "iBil2Prgl5E"],
        ["ap.2.18", "IPv4, IPv6, Public and Private Addresses", "XTpvsABWcuU"],
        ["ap.2.19", "Static vs DHCP, APIPA, Subnet Mask and Default Gateway", "IvTHataDMk0"],
        ["ap.2.20", "Lab: Configuring a SOHO Router, Wi-Fi and a Guest Network", "FwOrbeYUrjc"],
        ["ap.2.21", "Networking Tools", "TNHSzlWBq0c"]
      ]},
    { core: 1, code: "3.0", title: "Hardware", weight: "25%", color: "#f59e0b", desc: "Cables, motherboards, RAM, CPUs, BIOS and UEFI, storage and RAID, power, cooling, a full PC build, displays and printers.",
      lessons: [
        ["ap.3.1", "Cables and Connectors", "5rFqujlT1MM"],
        ["ap.3.2", "Video Cables: HDMI, DisplayPort, USB-C, DVI and VGA", "QnaR2KO6010"],
        ["ap.3.3", "Inside a Computer and Motherboard Form Factors", "uZXc90qr2yo"],
        ["ap.3.4", "Motherboard Connectors, Headers and PCIe Cards", "bOANy8hspgE"],
        ["ap.3.5", "RAM Technologies and Installing RAM", "V6o5i7rqZGc"],
        ["ap.3.6", "CPU Architecture: x64, ARM, Cores and Threads", "0iIepO3vrTc"],
        ["ap.3.7", "CPU Sockets, Compatibility and Installing a CPU", "AwAC_1hmYDc"],
        ["ap.3.8", "BIOS, UEFI, CMOS Battery, Secure Boot and TPM", "rEPz7_R9PwA"],
        ["ap.3.9", "Hard Drives: Technology, Speeds and Form Factors", "t8gxYG7oLxA"],
        ["ap.3.10", "SATA, M.2 and NVMe SSDs", "nGfhYcbgJsE"],
        ["ap.3.11", "RAID 0, 1, 5, 6 and 10", "WgOtx4hrW_Y"],
        ["ap.3.12", "Flash Drives, Memory Cards and Optical Drives", "t4HHLGT5wII"],
        ["ap.3.13", "Power Supplies", "adrgT1Q8hfc"],
        ["ap.3.14", "Cooling", "-Ug84jRF7UE"],
        ["ap.3.15", "PC Build, Part One", "NznZC4UOLnA"],
        ["ap.3.16", "PC Build, Part Two", "-3tPYy2cZL8"],
        ["ap.3.17", "First Boot, POST and Firmware Updates", "_f7wZBKX8Vs"],
        ["ap.3.18", "Display Technology", "zRduxckVqCs"],
        ["ap.3.19", "Laser Printers and the Imaging Process", "am0omxaiwK0"],
        ["ap.3.20", "Inkjet, Thermal, Impact and 3D Printers", "YFGfOGFPnQY"],
        ["ap.3.21", "Printer Consumables and Maintenance", "wkssfi_Y-Os"],
        ["ap.3.22", "Installing, Sharing and Securing Printers", "os7S7HkXnrc"]
      ]},
    { core: 1, code: "4.0", title: "Virtualization and Cloud Computing", weight: "11%", color: "#22c55e", desc: "Hypervisors, virtual machines, containers, cloud models and cloud characteristics.",
      lessons: [
        ["ap.4.1", "Virtualization, Hypervisors, Resources and Snapshots", "4RRV3U7oI-U"],
        ["ap.4.2", "Virtual Networks, Sandboxes, Legacy Apps and Containers", "lDHBpyyLn10"],
        ["ap.4.3", "Cloud Models and IaaS, PaaS, SaaS", "EyEoKmOf9P0"],
        ["ap.4.4", "Elasticity, Metered Use, High Availability and Shared Responsibility", "KUWCFSRq_1I"]
      ]},
    { core: 1, code: "5.0", title: "Hardware and Network Troubleshooting", weight: "28%", color: "#ef4444", desc: "The troubleshooting methodology, then boot, power, drive, display, printer, mobile and network problems, with five hands-on labs.",
      lessons: [
        ["ap.5.1", "The CompTIA Troubleshooting Methodology", "-qIoPzcsuP8"],
        ["ap.5.2", "POST Errors, Beep Codes and No-Boot Problems", "EaTSwOR8MGM"],
        ["ap.5.3", "CPU, Overheating, RAM and Motherboard Problems", "WFcW0kTpy9w"],
        ["ap.5.4", "Power Supply Problems", "7ZO1j6GWh4Q"],
        ["ap.5.5", "HDD, SSD and RAID Failures", "hiQ69wDv-J0"],
        ["ap.5.6", "Display, GPU and Projector Problems", "2V2FFHoYr_Q"],
        ["ap.5.7", "Printer Problems, Part 1: Print Quality", "7VPyZSu-kEg"],
        ["ap.5.8", "Printer Problems, Part 2: Jams, Connectivity and the Print Queue", "_Q3Ey-1-vTM"],
        ["ap.5.9", "Mobile Device Problems", "2oBhyWQrlDg"],
        ["ap.5.10", "Wired Network Problems: IP, APIPA, DNS and DHCP", "TO7r8W9ninI"],
        ["ap.5.11", "Wireless, Slow Network, VPN, Router and Switch Problems", "js7LwT6Hxws"],
        ["ap.5.12", "Troubleshooting Lab: The PC That Will Not Boot", "-E1dB1f9DSI"],
        ["ap.5.13", "Troubleshooting Lab: No Display", "wW8mfqCUcpU"],
        ["ap.5.14", "Troubleshooting Lab: The Slow PC", "l_zlVo_vLpc"],
        ["ap.5.15", "Troubleshooting Lab: Network Down", "KliUK3_wJuY"],
        ["ap.5.16", "Troubleshooting Lab: Printer Down", "Imdnio3wFgc"]
      ]},
    { core: 1, code: "Exam", title: "Core 1 Exam Assessment", weight: "", color: "#e8253f", desc: "Test yourself: a 20-question practice quiz, then a full mock exam with the real number of questions (90) and the real time (90 minutes).", exam: true,
      lessons: [
        ["ap.e1.1", "Practice Quiz: 20 Exam-Style Questions", null, "20 questions · about 20 min"],
        ["ap.e1.2", "Full Mock Exam: 90 Questions in 90 Minutes", null, "90 questions · 90 min"]
      ]},
    { core: 2, code: "1.0", title: "Operating Systems", weight: "28%", color: "#38bdf8", desc: "Windows, macOS and Linux: installing, upgrading, tools, command line, settings, networking and applications.",
      lessons: [
        ["ap.6.1", "Operating Systems: Windows, Linux, macOS, ChromeOS, iOS, iPadOS and Android", "HlVwy8wA1C0"],
        ["ap.6.2", "File Systems and Operating System Life Cycles", "fODRoB77eWA"],
        ["ap.6.3", "Boot Methods and Installation Types", "Q-kEFyYyf1w"],
        ["ap.6.4", "GPT and MBR, Drivers, and Installing Windows 11 Step by Step", "aV44wi9vBLo"],
        ["ap.6.5", "Feature Updates, Upgrade Paths and Multiboot", "0fLJxQporA4"],
        ["ap.6.6", "Windows Editions, TPM and UEFI", "PoT967qHuic"],
        ["ap.6.7", "Domain and Workgroup, BitLocker, Group Policy and Remote Desktop by Edition", "V8yJaVK3V2o"],
        ["ap.6.8", "Task Manager", "306KJQKtDT0"],
        ["ap.6.9", "MMC Snap-ins: Device Manager, Disk Management and More", "KX7aHzld_Io"],
        ["ap.6.10", "Event Viewer, Task Scheduler and Performance Monitor", "KeTTBwqEJUM"],
        ["ap.6.11", "Six Windows Utilities", "E3KL_xa4FLg"],
        ["ap.6.12", "Command Prompt: Navigation and File Management", "CpCkNwhreMk"],
        ["ap.6.13", "Windows Network Commands", "jDa9hxRNab4"],
        ["ap.6.14", "Disk and System Commands", "r1CI_AuxF2A"],
        ["ap.6.15", "Control Panel Utilities", "JXYOAwR3gBA"],
        ["ap.6.16", "The Windows Settings App", "7znBPtUzcCU"],
        ["ap.6.17", "Shares, Mapped Drives and Domain Join", "XkJ2wmvPCHg"],
        ["ap.6.18", "Windows Client Network Settings", "alM1J5i1BQE"],
        ["ap.6.19", "macOS Apps, Finder, Dock, Mission Control, Spotlight and Continuity", "NrGAK6h8FUA"],
        ["ap.6.20", "macOS Apple ID, iCloud, Time Machine, FileVault, Keychain, Disk Utility and Terminal", "gXFVhI1dYXE"],
        ["ap.6.21", "Linux Desktop, File System and File Commands", "Kew2dAb4HeI"],
        ["ap.6.22", "Linux Permissions, Root, sudo and Packages", "JIo4JoGJ0zY"],
        ["ap.6.23", "Linux Processes, Disks and Network Commands", "Oaxn80zp21o"],
        ["ap.6.24", "Linux Config Files, systemd, the Kernel and the Bootloader", "TsHJif8hC_U"],
        ["ap.6.25", "Installing Applications", "cKuVaiqneL8"],
        ["ap.6.26", "Cloud Productivity Tools", "BEquFVCX-h0"]
      ]},
    { core: 2, code: "2.0", title: "Security", weight: "28%", color: "#a78bfa", desc: "Threats, social engineering, malware, authentication, permissions, encryption, hardening and data destruction.",
      lessons: [
        ["ap.7.1", "Security Basics: the CIA Triad, Threats, Vulnerabilities and Exploits", "izF5FQoE_QE"],
        ["ap.7.2", "Physical Security: Bollards, Badges, Cameras and Locks", "I-LWoDBWUNc"],
        ["ap.7.3", "Social Engineering: Phishing, Vishing, Smishing, Whaling and Tailgating", "07uxBpjvaS4"],
        ["ap.7.4", "Attacks and Vulnerabilities: DoS, Evil Twin, Zero-Day, On-Path, SQL Injection and XSS", "dpznkqNw0Lo"],
        ["ap.7.5", "Malware Types: from Viruses to Fileless Malware and Stalkerware", "HKwor-10Y_w"],
        ["ap.7.6", "Anti-Malware Tools: Antivirus, EDR, MDR, XDR and Recovery Mode", "OM7OSD6dGGQ"],
        ["ap.7.7", "Authentication: Passwords, PIN, Windows Hello, Biometrics, SSO and MFA", "SL4oKXIezWc"],
        ["ap.7.8", "Users, Groups, UAC and NTFS versus Share Permissions", "9RghCdPU5fk"],
        ["ap.7.9", "Active Directory for Technicians", "eOo1-tTTOmo"],
        ["ap.7.10", "Microsoft Defender Antivirus, Windows Firewall, BitLocker and EFS", "qyY1FWruXm0"],
        ["ap.7.11", "Wireless Security: WPA2, WPA3, AES, TKIP, RADIUS, TACACS+ and Kerberos", "tctYiww98WY"],
        ["ap.7.12", "Securing a SOHO Router and Network", "M5BEVmTl-6Y"],
        ["ap.7.13", "Workstation Hardening: Passwords, BIOS Passwords, Lockouts and AutoRun", "iL3BkG8_vcY"],
        ["ap.7.14", "Securing Mobile Devices: Encryption, Screen Locks, Remote Wipe and Locator Apps", "XjHn-RqZ9eg"],
        ["ap.7.15", "Encryption, Hashing and Certificates", "hbjJVEVK0h0"],
        ["ap.7.16", "Data Destruction: Shredding, Degaussing, Wiping and Certificates", "MHxWB65lfeU"],
        ["ap.7.17", "Browser Security: Trusted Downloads, Extensions, Password Managers and Pop-Ups", "pS5Hv4uniAM"]
      ]},
    { core: 2, code: "3.0", title: "Software Troubleshooting", weight: "23%", color: "#ef4444", desc: "Malware removal, Windows and mobile problems, security symptoms and the fixes that solve them.",
      lessons: [
        ["ap.8.1", "The Malware Removal Procedure, Step by Step", "d33RL4pOsqI"],
        ["ap.8.2", "Windows Problems: Blue Screens, Boot Failures and Frequent Shutdowns", "yZhBX0WLaNA"],
        ["ap.8.3", "Windows Problems: Slow Systems, Services, App Crashes, Low Memory and Time Drift", "wpP5aDRznRg"],
        ["ap.8.4", "Windows Fixes: SFC, System Restore, Roll Back, Repair, Reimage and Rebuild a Profile", "nWBdAg6YaMU"],
        ["ap.8.5", "Mobile OS and App Problems", "S_4kefXDca4"],
        ["ap.8.6", "Mobile Security Problems: Sideloading, Root, Jailbreak and Fake Warnings", "MRXkxmIuMiE"],
        ["ap.8.7", "PC Security Problems: Pop-Ups, Redirects, Certificate Warnings and Altered Files", "9IhExWc8BNM"],
        ["ap.8.8", "Network Sharing, VPN, Linux and macOS Problems", "xpFo2lxReB4"]
      ]},
    { core: 2, code: "4.0", title: "Operational Procedures", weight: "21%", color: "#22c55e", desc: "Tickets and documentation, assets, change management, backups, safety, environment, privacy, communication, scripting, remote access and AI.",
      lessons: [
        ["ap.9.1", "Ticketing Systems and Documentation: SOPs, Knowledge Base, Onboarding and SLA", "dYMmdMfhYV4"],
        ["ap.9.2", "Asset Management: CMDB, Procurement, Warranty and Licensing", "lkFtUgjlHIU"],
        ["ap.9.3", "Change Management", "wAiLJc-7BWg"],
        ["ap.9.4", "Backups: Full, Incremental, Differential, GFS and the 3-2-1 Rule", "KQ6ykOWW2vA"],
        ["ap.9.5", "Safety: ESD, Grounding, Electrical Safety, Lifting, PPE and Fire", "_CmOa3xahRM"],
        ["ap.9.6", "Environment: SDS, Temperature, Humidity, UPS and Surge Protection", "MXrywPb_heg"],
        ["ap.9.7", "Incident Response, Chain of Custody, Licensing, PII, PCI, GDPR and PHI", "ySiaHa8a57o"],
        ["ap.9.8", "Communication and Professionalism", "bcKw0Y4jSNE"],
        ["ap.9.9", "Scripting Basics: Batch, PowerShell, VBScript, Shell, JavaScript and Python", "ouybiPpWCoE"],
        ["ap.9.10", "Remote Access: RDP, VPN, VNC, SSH, RMM and Other Remote Tools", "bTorZjNs2Jc"],
        ["ap.9.11", "AI Basics: Appropriate Use, Bias, Hallucinations, Private and Public AI", "fzssH6D-VIM"]
      ]},
    { core: 2, code: "Exam", title: "Core 2 Exam Assessment", weight: "", color: "#e8253f", desc: "Test yourself: a 20-question practice quiz, then a full mock exam with the real number of questions (90) and the real time (90 minutes).", exam: true,
      lessons: [
        ["ap.e2.0", "The CompTIA A+ Exam: Domains, Questions, Booking and Study Plan", "iErkJLYJWd8", "video · 8 min"],
        ["ap.e2.1", "Practice Quiz: 20 Exam-Style Questions", null, "20 questions · about 20 min"],
        ["ap.e2.2", "Full Mock Exam: 90 Questions in 90 Minutes", null, "90 questions · 90 min"]
      ]}
  ]
};
(function () {
  var di = { 1: 0, 2: 0 };
  APLUS_COURSE.domains.forEach(function (d, i) {
    if (!d.exam) { di[d.core]++; d.n = di[d.core]; }
    d.lessons.forEach(function (r, j) { if (r[2]) VIDEOS[r[0]] = r[2]; LBL[r[0]] = d.exam ? "E" + r[0].slice(4, 5) + "." + (j + 1) : d.core + "." + d.n + "." + (j + 1); });
    COURSE_LEVELS.push({ id: "aplus-" + (i + 1), name: d.exam ? "A+ Core " + d.core : "A+ Core " + d.core + " · Domain " + d.code, title: d.title, color: d.color, lessons: d.lessons.map(function (r) { return [r[0], r[1]]; }),
      href: "comptia.html?d=" + (i + 1) + "#a", group: "aplus", crumbs: [["Certifications", "certs.html"], ["CompTIA A+", "comptia.html#a"]] });
  });
})();

/* ---- CompTIA Tech+ (FC0-U71) ---- */
const TECHPLUS_COURSE = {
 "id": "techplus",
 "name": "CompTIA Tech+ (FC0-U71)",
 "color": "#e8253f",
 "desc": "The complete Tech+ course: every exam objective in short videos, grouped by the six official exam domains, with a quiz on every lesson, a domain quiz after each domain, practice exams and a full mock exam.",
 "note": "Exam FC0-U71 \u00b7 up to 70 questions \u00b7 60 minutes \u00b7 passing score 650 (on a 100\u2013900 scale). The percentage on each domain is its weight in the exam.",
 "examNote": "2 practice exams + 20-question quiz + 70-question mock",
 "domains": [
  {
   "code": "1.0",
   "title": "IT Concepts and Terminology",
   "weight": "13%",
   "color": "#38bdf8",
   "desc": "Computing basics, notational systems (binary, hex, octal), units of measure and the troubleshooting methodology.",
   "lessons": [
    [
     "tp.1.1",
     "What Is Information Technology?",
     "U1CuXNvzLro"
    ],
    [
     "tp.1.2",
     "How Computers Work",
     "-x_WpS135sw"
    ],
    [
     "tp.1.3",
     "Understanding Computer Systems",
     "h8DSGTl3c3U"
    ],
    [
     "tp.1.4",
     "Number Systems and Binary",
     "S9jd7zOkkJU"
    ],
    [
     "tp.1.5",
     "Decimal, Hexadecimal and Octal",
     "P3Gweu_4iHE"
    ],
    [
     "tp.1.6",
     "Converting Between Number Systems",
     "rRsf5CFJHEU"
    ],
    [
     "tp.1.7",
     "Bits, Bytes and Storage Units",
     "x3CccDc8FvQ"
    ],
    [
     "tp.1.8",
     "Speed Units",
     "M1Dlu_yUuLc"
    ],
    [
     "tp.1.9",
     "The Troubleshooting Methodology",
     "DJpnIvNEk-k"
    ],
    [
     "tp.1.10",
     "Troubleshooting in Practice",
     "u4EJ3MoO4yY"
    ],
    [
     "tp.1.q",
     "Domain Quiz: IT Concepts and Terminology",
     "eZ_GfQcRe5g",
     "10 exam-style questions"
    ]
   ]
  },
  {
   "code": "2.0",
   "title": "Infrastructure",
   "weight": "24%",
   "color": "#a78bfa",
   "desc": "Computing devices, internal components, storage, peripherals and interfaces, virtualization and cloud, internet types, networking and wireless.",
   "lessons": [
    [
     "tp.2.1",
     "Types of Computing Devices",
     "RGaA22OAZBg"
    ],
    [
     "tp.2.2",
     "Desktops, Workstations, Laptops and Mobile Devices",
     "kAEmdw6vsrA"
    ],
    [
     "tp.2.3",
     "Servers and Data Centers",
     "a1KFZV8KYzo"
    ],
    [
     "tp.2.4",
     "IoT, Smart Homes, Wearables, Consoles, VR and AR",
     "4zhrUyXWqlA"
    ],
    [
     "tp.2.5",
     "Inside a Computer: Components and Motherboards",
     "SCnIRuEkHPg"
    ],
    [
     "tp.2.6",
     "CPUs and Processing",
     "SFaLtkY3XmI"
    ],
    [
     "tp.2.7",
     "RAM and Computer Memory",
     "9DYhDBojX3A"
    ],
    [
     "tp.2.8",
     "GPUs and Network Interface Cards",
     "6vdj_TK1eMg"
    ],
    [
     "tp.2.9",
     "BIOS, UEFI and Firmware",
     "243uMI8WB7U"
    ],
    [
     "tp.2.10",
     "HDD vs SSD, SATA vs NVMe",
     "Zgv_ZsjDfdY"
    ],
    [
     "tp.2.11",
     "RAM vs ROM, Volatile vs Non-Volatile",
     "TbBdzUC4F8E"
    ],
    [
     "tp.2.12",
     "Local, Network and Cloud Storage",
     "dB1oyW_s6y0"
    ],
    [
     "tp.2.13",
     "Peripherals: Monitors, Printers, Scanners and Input Devices",
     "w33LYgjEwy8"
    ],
    [
     "tp.2.14",
     "Wired Interfaces: USB, HDMI, DisplayPort and Thunderbolt",
     "Y3cDitG3_uU"
    ],
    [
     "tp.2.15",
     "Wireless Interfaces and Installing Peripherals",
     "7O-YYoe6CSw"
    ],
    [
     "tp.2.16",
     "Virtualization, Virtual Machines and Hypervisors",
     "9qCUfnnE-Hs"
    ],
    [
     "tp.2.17",
     "Cloud Computing: Service and Deployment Models",
     "rkpILsLftg0"
    ],
    [
     "tp.2.18",
     "Computer Networks: LAN, WAN, WLAN, PAN, IP and MAC",
     "_QzPR8ILptU"
    ],
    [
     "tp.2.19",
     "Routers, Switches, Firewalls, Modems and Internet Access",
     "dSgtEAcPSt0"
    ],
    [
     "tp.2.20",
     "Wi-Fi Standards, Bands, Interference and Signal",
     "_epaXGJwrN0"
    ],
    [
     "tp.2.q",
     "Domain Quiz: Infrastructure",
     "3EzcCxCE1Pg",
     "10 exam-style questions"
    ]
   ]
  },
  {
   "code": "3.0",
   "title": "Applications and Software",
   "weight": "18%",
   "color": "#f59e0b",
   "desc": "Operating systems, file systems, drivers and services, the command line, application software and licensing, browsers and AI.",
   "lessons": [
    [
     "tp.3.1",
     "What Is an Operating System and How It Works",
     "EPgBBvB1on4"
    ],
    [
     "tp.3.2",
     "Windows, macOS and Linux",
     "szcSKyYhcW0"
    ],
    [
     "tp.3.3",
     "Mobile, Server and Embedded Operating Systems",
     "8MYVpdnyttI"
    ],
    [
     "tp.3.4",
     "File Systems: NTFS, FAT32 and exFAT",
     "xKQb24beYP0"
    ],
    [
     "tp.3.5",
     "Files, Folders and Permissions",
     "-IjzNzi7EaA"
    ],
    [
     "tp.3.6",
     "Drivers, Services and Processes",
     "MGuoC5hvvgk"
    ],
    [
     "tp.3.7",
     "GUI versus Command Line",
     "WnjSKpELDyg"
    ],
    [
     "tp.3.8",
     "Application Software, Installing and Licensing",
     "muMj_0U3hWA"
    ],
    [
     "tp.3.9",
     "Productivity Software",
     "w-aTASAPPn4"
    ],
    [
     "tp.3.10",
     "Collaboration: Email, Messaging and Video Calls",
     "ntLBGl4Xdio"
    ],
    [
     "tp.3.11",
     "Web Browsers, Extensions, Cache and Private Mode",
     "dT7NSZJnxm4"
    ],
    [
     "tp.3.12",
     "Browser Security, Password Managers, Sync and Certificates",
     "8obYMSCBivk"
    ],
    [
     "tp.3.13",
     "Introduction to AI, Chatbots and Virtual Assistants",
     "33fWNdZrcn0"
    ],
    [
     "tp.3.14",
     "Generative AI and AI-Generated Code",
     "8VUcLiJhRyM"
    ],
    [
     "tp.3.15",
     "AI Predictions, Recommendations and Responsible Use",
     "RoR9Dkx-TCg"
    ],
    [
     "tp.3.q",
     "Domain Quiz: Applications and Software",
     "hs4EH1rKi0s",
     "10 exam-style questions"
    ]
   ]
  },
  {
   "code": "4.0",
   "title": "Software Development Concepts",
   "weight": "13%",
   "color": "#22c55e",
   "desc": "Programming language categories, data types, variables and arrays, functions and objects, pseudocode, flowcharts, branching and loops.",
   "lessons": [
    [
     "tp.4.1",
     "Introduction to Software Development",
     "MfkotnqL218"
    ],
    [
     "tp.4.2",
     "Programming Languages: Compiled vs Interpreted",
     "gQVkwfAz69g"
    ],
    [
     "tp.4.3",
     "Scripting, Markup, Query and Assembly Languages",
     "GRocjAFkpeQ"
    ],
    [
     "tp.4.4",
     "Data Types: Characters, Strings, Numbers and Boolean",
     "0DVThugqIBM"
    ],
    [
     "tp.4.5",
     "Variables, Constants and Arrays",
     "KauHNbh3BEA"
    ],
    [
     "tp.4.6",
     "Functions, Objects, Properties and Methods",
     "nM7WVj2IeMM"
    ],
    [
     "tp.4.7",
     "Pseudocode, Flowcharts, Sequence and Comments",
     "5au1T0OrNBw"
    ],
    [
     "tp.4.8",
     "Conditional Statements and Branching",
     "VqT7uE_d56Y"
    ],
    [
     "tp.4.9",
     "Loops and Repetition",
     "APL6aPJyngo"
    ],
    [
     "tp.4.q",
     "Domain Quiz: Software Development Concepts",
     "lO_OsLlUm2c",
     "10 exam-style questions"
    ]
   ]
  },
  {
   "code": "5.0",
   "title": "Data and Database Fundamentals",
   "weight": "13%",
   "color": "#ec4899",
   "desc": "The value of data, structured and unstructured data, databases, relational tables and keys, SQL, NoSQL, warehouses, lakes and backups.",
   "lessons": [
    [
     "tp.5.1",
     "What Is Data? Data versus Information and Its Value",
     "aOrtE_2S64M"
    ],
    [
     "tp.5.2",
     "Collecting and Processing Data, Structured versus Unstructured",
     "yswEuheqnfE"
    ],
    [
     "tp.5.3",
     "Databases and Database Management Systems",
     "tnOvnSt-gC4"
    ],
    [
     "tp.5.4",
     "Relational Databases, Tables, Rows, Columns and Keys",
     "ezlq38-Gz-A"
    ],
    [
     "tp.5.5",
     "SQL and Database Queries",
     "NpQNsFfi9mk"
    ],
    [
     "tp.5.6",
     "Non-Relational Databases",
     "zudRo_CRWVc"
    ],
    [
     "tp.5.7",
     "Data Warehouses and Data Lakes",
     "IiHbKpp4RVE"
    ],
    [
     "tp.5.8",
     "Reports, Dashboards and Data Visualization",
     "eJoMzoHtj00"
    ],
    [
     "tp.5.9",
     "Database Storage, Scalability, Backup and Recovery",
     "7X78R2zKKAo"
    ],
    ["tp.5.q", "Domain Quiz: Data and Database Fundamentals", "rEHxBGR1nH4",
     "10 exam-style questions"]
   ]
  },
  {
   "code": "6.0",
   "title": "Security",
   "weight": "19%",
   "color": "#ef4444",
   "desc": "The CIA triad, threats and risk, authentication and authorization, device security, patching, passwords, MFA, encryption, HTTPS, phishing and Wi-Fi security.",
   "lessons": [
    [
     "tp.6.1",
     "Introduction to Cybersecurity and the CIA Triad",
     "-kEhXku_3C0"
    ],
    [
     "tp.6.2",
     "Threats, Vulnerabilities and Risks",
     "qbsVaRKfH9c"
    ],
    [
     "tp.6.3",
     "Authentication versus Authorization, Physical versus Logical Security",
     "zAfPKxQNvbw"
    ],
    [
     "tp.6.4",
     "Securing Devices, Antivirus, Endpoint Protection and Firewalls",
     "MAxwA46Oawc"
    ],
    [
     "tp.6.5",
     "Updates, Patching and Device Encryption",
     "4bojdCqQvBI"
    ],
    [
     "tp.6.6",
     "Password Security and Password Managers",
     "I-naccH4G0A"
    ],
    [
     "tp.6.7",
     "Multifactor Authentication and Biometrics",
     "VuZZo174PKg"
    ],
    [
     "tp.6.8",
     "Encryption, Symmetric versus Asymmetric",
     "b0D6dnryPVk"
    ],
    [
     "tp.6.9",
     "HTTPS and Digital Certificates",
     "e9U7KcmwEIY"
    ],
    [
     "tp.6.10",
     "Safe Browsing, Phishing, Malware and Social Engineering",
     "npi9e3Vb3Fw"
    ],
    [
     "tp.6.11",
     "Securing a Home Wi-Fi Network",
     "ZilhIlnP638"
    ],
    ["tp.6.q", "Domain Quiz: Security", "NhNWaP9NQt4",
     "10 exam-style questions"]
   ]
  },
  {
   "code": "Exam",
   "title": "Exam Assessment",
   "weight": "",
   "color": "#e8253f",
   "desc": "Revision, two practice exams from the course, a 20-question practice quiz and a full 70-question mock exam in 60 minutes.",
   "exam": true,
   "lessons": [
    ["tp.e.1", "Course Revision: All Six Domains", "CjZqrD-QQ2E", "video · revision of all six domains"],
    [
     "tp.e.2",
     "Practice Exam 1",
     null,
     "16 questions \u00b7 all six domains"
    ],
    ["tp.e.3", "Practice Exam 2", "H-YJEVkUpEw", "video + 16 questions · all six domains"],
    ["tp.e.4", "Final Exam Preparation", "HzrororFt4o", "video · exam day tips"],
    [
     "tp.e.5",
     "Practice Quiz: 20 Exam-Style Questions",
     null,
     "20 questions \u00b7 about 20 min"
    ],
    [
     "tp.e.6",
     "Full Mock Exam: 70 Questions in 60 Minutes",
     null,
     "70 questions \u00b7 60 min"
    ]
   ]
  }
 ]
};
(function () {
  TECHPLUS_COURSE.domains.forEach(function (d, i) {
    d.lessons.forEach(function (r, j) { if (r[2]) VIDEOS[r[0]] = r[2]; LBL[r[0]] = d.exam ? "E." + (j + 1) : (i + 1) + "." + (j + 1); });
    COURSE_LEVELS.push({ id: "techplus-" + (i + 1), name: d.exam ? "Tech+" : "Tech+ · Domain " + d.code, title: d.title, color: d.color, lessons: d.lessons.map(function (r) { return [r[0], r[1]]; }),
      href: "comptia.html?d=" + (i + 1) + "#tech", group: "techplus", crumbs: [["Certifications", "certs.html"], ["CompTIA Tech+", "comptia.html#tech"]] });
  });
})();

/* ---- CompTIA Cloud+ (CV0-004) ---- */
const CLOUDPLUS_COURSE = {
 "id": "cloudplus",
 "name": "CompTIA Cloud+ (CV0-004)",
 "color": "#e8253f",
 "desc": "The complete Cloud+ course: every exam objective in short videos, grouped by the six official exam domains, with a quiz on every lesson, a domain quiz after each domain, PBQ walkthroughs, practice exams and a full mock exam.",
 "note": "Exam CV0-004 \u00b7 up to 90 questions (multiple choice and performance-based) \u00b7 90 minutes \u00b7 passing score 750 (on a 100\u2013900 scale). The percentage on each domain is its weight in the exam.",
 "examNote": "4 PBQs + 2 practice exams + 20-question quiz + 90-question mock",
 "domains": [
  {
   "code": "1.0",
   "title": "Cloud Architecture",
   "weight": "23%",
   "color": "#38bdf8",
   "desc": "Cloud and service models, shared responsibility, regions and zones, DR, networking, storage, cloud-native design, containers, Kubernetes, virtualization, costs, databases, compute and AI.",
   "lessons": [
    [
     "cp.1.1",
     "Welcome to CompTIA Cloud+ (CV0-004)",
     "Urj-Ou1rEpQ"
    ],
    [
     "cp.1.2",
     "What Is Cloud Computing?",
     "fn1e-89Vez4"
    ],
    [
     "cp.1.3",
     "Cloud Service Models",
     "oC68D6cIUnM"
    ],
    [
     "cp.1.4",
     "The Shared Responsibility Model",
     "oQAArGw7kv8"
    ],
    [
     "cp.1.5",
     "Regions, Availability Zones and Edge",
     "nVIDWcIQGiw"
    ],
    [
     "cp.1.6",
     "Cloud Bursting, Multicloud and Tenancy",
     "oXyAWGYzx_A"
    ],
    [
     "cp.1.7",
     "Disaster Recovery: RTO, RPO and Sites",
     "Wt15_M_1I3k"
    ],
    [
     "cp.1.8",
     "Connecting to the Cloud: VPNs and Dedicated Links",
     "DgDvAw0wVMA"
    ],
    [
     "cp.1.9",
     "Cloud Networks: VPCs, Subnets and Peering",
     "OXKD9teF28E"
    ],
    [
     "cp.1.10",
     "Load Balancers, CDNs and Cloud Firewalls",
     "CsrX_lDrpeg"
    ],
    [
     "cp.1.11",
     "VLAN, VXLAN, SDN, Routing and BGP",
     "yO8nSnnRDcQ"
    ],
    [
     "cp.1.12",
     "Cloud Storage: Object, Block and File",
     "dbct7pNdyXU"
    ],
    [
     "cp.1.13",
     "Storage Tiers, SSD vs HDD, Performance and Cost",
     "orBcthUV_7Y"
    ],
    [
     "cp.1.14",
     "Cloud-Native Design: Microservices and Managed Services",
     "qzTqljWEEcY"
    ],
    [
     "cp.1.15",
     "Containers in the Cloud",
     "ADuVAkha9l0"
    ],
    [
     "cp.1.16",
     "Kubernetes and Container Orchestration",
     "OBwzgnJYPAI"
    ],
    [
     "cp.1.17",
     "Virtualization: Clusters, Templates and Pass-through",
     "ARy6jmuNUNQ"
    ],
    [
     "cp.1.18",
     "Cloud Costs: Billing Models, CapEx vs OpEx and TCO",
     "ZFmSoqTJIOs"
    ],
    [
     "cp.1.19",
     "Metering, Tagging and Rightsizing",
     "gU-KX46faLI"
    ],
    [
     "cp.1.20",
     "Cloud Databases: Relational, NoSQL, Managed or Self-run",
     "AY8rE4EoZa4"
    ],
    [
     "cp.1.21",
     "Choosing Compute: VMs, Containers or Serverless",
     "lhPTt6BSCtQ"
    ],
    [
     "cp.1.22",
     "AI, Generative AI and IoT in the Cloud",
     "7LVUZhYjsDk"
    ],
    [
     "cp.1.q",
     "Cloud Architecture Quiz",
     "weNraXYIyCY",
     "10 exam-style questions"
    ]
   ]
  },
  {
   "code": "2.0",
   "title": "Deployment",
   "weight": "19%",
   "color": "#a78bfa",
   "desc": "Deployment models and strategies, migration types and the seven R's, infrastructure as code, configuration as code and provisioning.",
   "lessons": [
    [
     "cp.2.1",
     "Deployment Models: Public, Private, Hybrid and Community",
     "-aJLEHTirtQ"
    ],
    [
     "cp.2.2",
     "Deployment Strategies: Rolling, Blue-Green and Canary",
     "jeOY-fZkM5w"
    ],
    [
     "cp.2.3",
     "Cloud Migration Types and Considerations",
     "DM7jK2Cw9-E"
    ],
    [
     "cp.2.4",
     "Migration Strategies: The Seven R's",
     "2mj8wambT5A"
    ],
    [
     "cp.2.5",
     "Infrastructure as Code with Terraform",
     "Hn45sWmgcGM"
    ],
    [
     "cp.2.6",
     "Configuration as Code, JSON, YAML and Drift",
     "WE4EykxRZeU"
    ],
    [
     "cp.2.7",
     "Provisioning Resources to Meet Requirements",
     "8OYowZdVP6Y"
    ],
    [
     "cp.2.q",
     "Deployment Quiz",
     "3RMiqVduimM",
     "8 exam-style questions"
    ]
   ]
  },
  {
   "code": "3.0",
   "title": "Operations",
   "weight": "17%",
   "color": "#22c55e",
   "desc": "Observability, alerting and incident response, scaling, backups, replication and recovery testing, and the resource life cycle.",
   "lessons": [
    [
     "cp.3.1",
     "Observability: Logs, Metrics and Traces",
     "uNn7OvxTZgM"
    ],
    [
     "cp.3.2",
     "Alerting, Triage and Incident Response",
     "439F5WAPACM"
    ],
    [
     "cp.3.3",
     "Scaling: Vertical, Horizontal and Triggers",
     "mOG0O_O-5hA"
    ],
    [
     "cp.3.4",
     "Backups: Full, Incremental, Differential",
     "VHdwx4mw4BQ"
    ],
    [
     "cp.3.5",
     "Replication and Recovery Testing",
     "wW2mIBt6PYk"
    ],
    [
     "cp.3.6",
     "Life Cycle: Patching, Upgrades and Decommissioning",
     "R6lXuUYWDWs"
    ],
    [
     "cp.3.q",
     "Operations Quiz",
     "XKR06sAHv5o",
     "8 exam-style questions"
    ]
   ]
  },
  {
   "code": "4.0",
   "title": "Security",
   "weight": "19%",
   "color": "#ef4444",
   "desc": "Vulnerability management, compliance, authentication, authorization, Zero Trust and encryption, network and data controls, and cloud attacks.",
   "lessons": [
    [
     "cp.4.1",
     "Vulnerability Management: CVEs, Scanning and Remediation",
     "2V_fZN-SUxE"
    ],
    [
     "cp.4.2",
     "Compliance: Data Sovereignty, SOC 2, PCI DSS and ISO 27001",
     "CTCzC6duxJg"
    ],
    [
     "cp.4.3",
     "Authentication: MFA, SSO, Federation, SAML and OIDC",
     "zI4uNVRAq_U"
    ],
    [
     "cp.4.4",
     "Authorization: Least Privilege, RBAC, Bastions and Audit Trails",
     "EREj4xx8xQc"
    ],
    [
     "cp.4.5",
     "Cloud Security Best Practices: Zero Trust, Hardening, Encryption, Secrets",
     "0ZLKUI2pLs4"
    ],
    [
     "cp.4.6",
     "Network and Data Security Controls",
     "uHXjzb79lxU"
    ],
    [
     "cp.4.7",
     "Recognizing Cloud Attacks",
     "Q0_Waaet5OI"
    ],
    [
     "cp.4.q",
     "Security Quiz",
     "sxfx9sLkk6g",
     "8 exam-style questions"
    ]
   ]
  },
  {
   "code": "5.0",
   "title": "DevOps Fundamentals",
   "weight": "10%",
   "color": "#f59e0b",
   "desc": "Source control with Git, CI/CD pipelines, APIs and integration, and popular DevOps tools.",
   "lessons": [
    [
     "cp.5.1",
     "Source Control with Git",
     "T2hNU-RrBI4"
    ],
    [
     "cp.5.2",
     "CI/CD Pipelines",
     "z6uDEBRt-1s"
    ],
    [
     "cp.5.3",
     "APIs and Integration",
     "tAmy97LqlyU"
    ],
    [
     "cp.5.4",
     "Popular DevOps Tools",
     "ro4LlJbdi7k"
    ],
    [
     "cp.5.q",
     "DevOps Fundamentals Quiz",
     "CnpQPMiH3wc",
     "8 exam-style questions"
    ]
   ]
  },
  {
   "code": "6.0",
   "title": "Troubleshooting",
   "weight": "12%",
   "color": "#ec4899",
   "desc": "Troubleshooting deployments, cloud networks and cloud security.",
   "lessons": [
    [
     "cp.6.1",
     "Troubleshooting Deployments",
     "zigQ4RSnxlM"
    ],
    [
     "cp.6.2",
     "Troubleshooting Cloud Networks",
     "tkGKIZj02n8"
    ],
    [
     "cp.6.3",
     "Troubleshooting Cloud Security",
     "MS-wPFlu7N0"
    ],
    [
     "cp.6.q",
     "Troubleshooting Quiz",
     "EXNV-WxsLm4",
     "8 exam-style questions"
    ]
   ]
  },
  {
   "code": "Exam",
   "title": "Exam Assessment",
   "weight": "",
   "color": "#e8253f",
   "desc": "Four performance-based walkthroughs, two practice exams, a 20-question practice quiz, a full 90-question mock exam and exam day tips.",
   "exam": true,
   "lessons": [
    [
     "cp.e.1",
     "PBQ: Match Service Models",
     "e69Lc_bLoes",
     "performance-based walkthrough"
    ],
    [
     "cp.e.2",
     "PBQ: Fix the Route Tables",
     "1EFgxddFeFA",
     "performance-based walkthrough"
    ],
    [
     "cp.e.3",
     "PBQ: Choose the Deployment Strategy",
     "jRMdh3pVd-E",
     "performance-based walkthrough"
    ],
    [
     "cp.e.4",
     "PBQ: Investigate a Cloud Bill Spike",
     "rvc5bkLG9G4",
     "performance-based walkthrough"
    ],
    [
     "cp.e.5",
     "Practice Exam 1",
     "2AeFGKp0UaE",
     "video + 20 questions"
    ],
    [
     "cp.e.6",
     "Practice Exam 2",
     "EngInn0FIHU",
     "video + 20 questions"
    ],
    [
     "cp.e.7",
     "Practice Quiz: 20 Exam-Style Questions",
     null,
     "20 questions \u00b7 about 20 min"
    ],
    [
     "cp.e.8",
     "Full Mock Exam: 90 Questions in 90 Minutes",
     null,
     "90 questions \u00b7 90 min"
    ],
    [
     "cp.e.9",
     "Exam Day: Book, Prepare and Pass",
     "h098432ACGM",
     "video \u00b7 exam day tips"
    ]
   ]
  }
 ]
};
(function () {
  CLOUDPLUS_COURSE.domains.forEach(function (d, i) {
    d.lessons.forEach(function (r, j) { if (r[2]) VIDEOS[r[0]] = r[2]; LBL[r[0]] = d.exam ? "E." + (j + 1) : (i + 1) + "." + (j + 1); });
    COURSE_LEVELS.push({ id: "cloudplus-" + (i + 1), name: d.exam ? "Cloud+" : "Cloud+ · Domain " + d.code, title: d.title, color: d.color, lessons: d.lessons.map(function (r) { return [r[0], r[1]]; }),
      href: "comptia.html?d=" + (i + 1) + "#cloud", group: "cloudplus", crumbs: [["Certifications", "certs.html"], ["CompTIA Cloud+", "comptia.html#cloud"]] });
  });
})();

/* ---- tool lessons shown as lessons inside the beginner levels (they also stay in the Tools section) ----
   Level 5:   Job-Search Platforms  (LinkedIn, Glassdoor, Indeed)
   Level 5.1: Ticketing Systems     (ServiceNow, Jira Service Management: their beginner lessons)
   A row's 4th value (1) means "tool lesson": it gets a number tile instead of a picture. */
(function () {
  function level0(id) { var t = TOOLS.filter(function (x) { return x.id === id; })[0], L = t.levels[0]; return L.lessons.slice(0, L.beginner || L.lessons.length).map(function (r) { return [r[0], r[1], 0, 1]; }); }
  ["linkedin", "glassdoor", "indeed"].forEach(function (id) { level0(id).forEach(function (r) { LEVELS[5].lessons.push(r); }); });
  LEVELS[5].lbl = function (k) { return "B.M6." + (k + 1); };
  var rst = LEVEL55.lessons.filter(function (r) { return r[0] === "5.5.3"; })[0];   // Remote Support Tools moves to Level 5.2 (first lesson)
  LEVEL55.lessons = LEVEL55.lessons.filter(function (r) { return r[0] !== "5.5.3"; });
  LEVEL55.lessons.push(["57", "Understanding ITSM and ITIL", 0]);   // ITSM/ITIL basics before the ticketing tools
  ["servicenow", "jira"].forEach(function (id) { level0(id).forEach(function (r) { LEVEL55.lessons.push(r); }); });
  if (rst) LEVEL54.lessons.push(rst);
  /* communication and remote-support tools: each tool's first lesson, with a short title (Level 5.2) */
  [["slack", "Slack"], ["zoom", "Zoom Meetings"], ["rdp", "Microsoft Remote Desktop (RDP)"], ["quickassist", "Quick Assist"], ["teamviewer", "TeamViewer"], ["anydesk", "AnyDesk"]].forEach(function (x) {
    var r = level0(x[0])[0]; LEVEL54.lessons.push([r[0], x[1], 0, 1]);
  });
  LEVEL54.lbl = function (k) { return "B.M8." + (k + 1); };
  LEVEL55.lbl = function (k) { return "B.M7." + (k + 1); };
  LEVEL55.lessons.forEach(function (r, k) { if (!/\./.test(r[0]) || /^5\.5\./.test(r[0])) LBL[r[0]] = "B.M7." + (k + 1); });
  LEVEL54.lessons.forEach(function (r, k) { if (/^5\.5\./.test(r[0])) LBL[r[0]] = "B.M8." + (k + 1); });
})();

/* ---- Level 5.4: Google Workspace for Everyday Support (same lessons as Level 0 of the Google Workspace tool) ---- */
var LEVEL53 = (function () {
  var g = TOOLS.filter(function (t) { return t.id === "googleworkspace"; })[0];
  return { id: "l53", name: "Module 10", title: "Google Workspace for Everyday Support", desc: "1st Line Support: help users with Gmail, Drive, Meet and their Google account.", color: g.color,
    lessons: g.levels[0].lessons.map(function (r) { return [r[0], r[1], 0, 1]; }), lbl: function (k) { return "B.M10." + (k + 1); } };
})();

/* ---- certification badge pictures for tool levels (assets/cert-badges/<tool>-<level>.png) ---- */
var TOOL_BADGES = { microsoft365: [0, 1, 2, 3, 4, 5], servicenow: [0, 1, 2, 3, 4, 5, 6], jira: [3, 4], wireshark: [2] };
function toolBadgeSrc(toolId, i) { var l = TOOL_BADGES[toolId]; return l && l.indexOf(i) >= 0 ? "assets/cert-badges/" + toolId + "-" + i + ".png?v=5" : null; }

/* ---- specialization paths that have lessons (so lesson pages can open them) ---- */
(function () {
  if (typeof SPEC_LESSONS === "undefined") return;
  Object.keys(SPEC_LESSONS).forEach(function (name) {
    var s = SPEC_LESSONS[name], pi = -1; PATHS.forEach(function (p, i) { if (p.name === s.path) pi = i; });
    var P = PATHS[pi] || { color: "#f472b6" };
    COURSE_LEVELS.push({ id: "spec-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name: s.path, title: name, color: P.color, lessons: s.lessons,
      href: "spec.html?s=" + pi, group: "spec-" + name, crumbs: [["Specializations", "level.html?l=l6"], [s.path, "spec.html?s=" + pi]] });
  });
})();
