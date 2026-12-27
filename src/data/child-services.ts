/**
 * Child services: the specific solutions offered inside each of Skoorite's six
 * service categories. Attached to each category as `children` in content.ts.
 * Child slugs are globally unique so /contact?service=<child-slug> resolves
 * without needing the category.
 */

export type ChildService = {
  slug: string;
  title: string;
  /** Two or three crisp words for restrained category-card highlights. */
  shortLabel: string;
  summary: string;
  problem: string;
  outcome: string;
  deliverables: string[];
  idealFor: string;
  timeline: string;
  deliveryMode: string;
  seoTitle: string;
  seoDescription: string;
};

export const childServicesByCategory: Record<string, ChildService[]> = {
  "business-automation": [
    {
      slug: "workflow-approval-automation",
      title: "Workflow & Approval Automation",
      shortLabel: "Workflows & Approvals",
      summary:
        "Structured request forms, automatic routing to the right approver, and reminders or escalation when a decision is overdue.",
      problem:
        "Purchase requests, leave applications, expense claims, and sign-offs sit in WhatsApp chats and email threads. Nobody can see who is holding a request, deadlines slip, and there is no reliable record of who approved what.",
      outcome:
        "Every request follows one visible path from submission to decision, approvers act from a single notification, and managers can see pending items and turnaround times at a glance.",
      deliverables: [
        "Mapped approval matrix covering roles, limits, and escalation rules",
        "Request forms with validation, attachments, and status tracking",
        "Automatic routing, reminders, and overdue escalation to the next approver",
        "Audit log of every decision, with a plain-language operating guide",
      ],
      idealFor:
        "Operations, HR, and finance managers in SMEs, NGOs, and growing teams where approvals depend on chasing individuals.",
      timeline: "1–3 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Workflow & Approval Automation Services — Skoorite",
      seoDescription:
        "Automate purchase, leave, expense, and sign-off approvals with structured forms, smart routing, reminders, and a full audit trail. Built by Skoorite in Lagos.",
    },
    {
      slug: "finance-invoicing-reconciliation",
      title: "Finance, Invoicing & Reconciliation Automation",
      shortLabel: "Finance & Invoicing",
      summary:
        "Invoices generated and sent on schedule, payments matched against bank records, and only genuine mismatches flagged for review.",
      problem:
        "Finance staff retype invoice details from PDFs, chase unpaid clients by hand, and spend days each month matching bank statements against ledgers in spreadsheets.",
      outcome:
        "Invoices go out on time, payment reminders run automatically, and month-end reconciliation shrinks from days to a short review of exceptions.",
      deliverables: [
        "Automated invoice generation from orders, timesheets, or contracts",
        "Scheduled payment reminders and overdue follow-up sequences",
        "Bank statement and ledger matching with exception reports",
        "Reconciliation dashboard and handover documentation for the finance team",
      ],
      idealFor:
        "Finance leads, accountants, and business owners handling recurring invoices, supplier payments, or high transaction volumes.",
      timeline: "2–4 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Finance, Invoicing & Reconciliation Automation — Skoorite",
      seoDescription:
        "Automate invoice generation, payment reminders, and bank reconciliation so finance teams review exceptions instead of retyping transactions. Skoorite, Lagos.",
    },
    {
      slug: "document-processing-erp",
      title: "Document Processing & ERP Integration",
      shortLabel: "Documents & ERP",
      summary:
        "Incoming documents captured, classified, and entered into your ERP or accounting system without repeated manual keying.",
      problem:
        "Purchase orders, delivery notes, receipts, and supplier invoices arrive as PDFs, scans, and photos. Staff key the same details into the ERP by hand, introducing delays and transcription errors.",
      outcome:
        "Documents are read, checked against business rules, and posted to the right ERP records, while staff review only the items that fail validation.",
      deliverables: [
        "Document intake from email, uploads, or shared folders",
        "Extraction and validation rules for key fields such as amounts, dates, and references",
        "Integration that posts validated records into your ERP or accounting software",
        "Exception queue for documents that need human review",
      ],
      idealFor:
        "Procurement, logistics, and finance teams processing large volumes of paperwork across an ERP such as SAP, Odoo, Sage, or QuickBooks.",
      timeline: "3–6 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Document Processing & ERP Integration — Skoorite",
      seoDescription:
        "Capture, validate, and post purchase orders, invoices, and delivery notes into your ERP automatically, with an exception queue for human review. By Skoorite.",
    },
    {
      slug: "back-office-systems-integration",
      title: "Back-Office & Systems Integration",
      shortLabel: "Systems Integration",
      summary:
        "Connect the spreadsheets, email, accounting, HR, and operations tools your back office already uses so data moves between them automatically.",
      problem:
        "Customer, staff, and transaction records live in separate tools. Back-office staff copy the same information between them, and reports disagree because each system holds a different version.",
      outcome:
        "Records stay consistent across systems, duplicate entry disappears, and the back office spends its time on exceptions rather than re-keying.",
      deliverables: [
        "Integration map of current systems, data owners, and sync points",
        "Automated data synchronisation between core back-office tools",
        "Duplicate detection, validation, and error alerts",
        "Monitoring, documentation, and handover to your administrators",
      ],
      idealFor:
        "Growing organisations whose back office runs on a mix of spreadsheets, SaaS tools, and legacy systems that do not talk to each other.",
      timeline: "2–5 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Back-Office & Systems Integration Services — Skoorite",
      seoDescription:
        "Connect spreadsheets, accounting, HR, and operations tools so back-office data syncs automatically and duplicate entry disappears. Integration by Skoorite.",
    },
  ],
  "ai-solutions": [
    {
      slug: "custom-ai-agents",
      title: "Custom AI Agents & Autonomous Workflows",
      shortLabel: "Custom AI Agents",
      summary:
        "AI agents scoped to a defined business task, working through multi-step processes and handing over to a person when judgement is needed.",
      problem:
        "Teams spend hours on repetitive multi-step tasks such as gathering information, drafting responses, updating records, and following up, yet generic chatbots cannot act inside their systems.",
      outcome:
        "An agent completes the routine steps reliably within agreed limits, logs what it did, and routes uncertain cases to staff for approval.",
      deliverables: [
        "Task definition, boundaries, and human-approval checkpoints",
        "Agent connected to the tools and data it needs to act",
        "Evaluation set and test runs against real historical cases",
        "Activity logging, fallback rules, and operating guide",
      ],
      idealFor:
        "Operations and service teams with well-defined, high-volume tasks that follow a repeatable pattern but currently need a person at every step.",
      timeline: "3–6 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Custom AI Agents & Autonomous Workflows — Skoorite",
      seoDescription:
        "Scoped AI agents that carry out defined multi-step business tasks, log their actions, and hand uncertain cases to your team. Designed and built by Skoorite.",
    },
    {
      slug: "internal-knowledge-assistants",
      title: "Internal Knowledge Assistants & Document Search",
      shortLabel: "Knowledge Assistants",
      summary:
        "A searchable assistant that answers staff questions from your own policies, manuals, contracts, and procedures, with citations to the source.",
      problem:
        "Institutional knowledge is scattered across shared drives, PDFs, and the heads of long-serving staff. People interrupt colleagues or guess answers because finding the right document takes too long.",
      outcome:
        "Staff get accurate, sourced answers in seconds, onboarding is faster, and experienced colleagues are interrupted less often.",
      deliverables: [
        "Document ingestion from drives, wikis, and shared folders",
        "Assistant with source citations and access controls by role",
        "Answer-quality testing against real staff questions",
        "Usage guidance and a process for keeping content current",
      ],
      idealFor:
        "Organisations with large procedure libraries, compliance requirements, or frequent staff turnover, including engineering firms, NGOs, and professional services.",
      timeline: "2–4 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Internal Knowledge Assistants & Document Search — Skoorite",
      seoDescription:
        "Give staff instant, cited answers from your policies, manuals, and procedures with a secure internal AI knowledge assistant built by Skoorite.",
    },
    {
      slug: "ai-document-extraction-triage",
      title: "AI Document Extraction & Triage",
      shortLabel: "Document Extraction",
      summary:
        "AI reads unstructured emails, forms, and attachments, extracts the key details, and routes each item to the right team or queue.",
      problem:
        "Shared inboxes and intake forms receive mixed requests in free text. Staff read every message, copy out details, and decide where it should go before any real work begins.",
      outcome:
        "Incoming items are classified, summarised, and assigned automatically, so teams start from organised queues instead of an unsorted inbox.",
      deliverables: [
        "Classification scheme for incoming request types and priorities",
        "Extraction of key fields from emails, PDFs, scans, and images",
        "Automatic routing to teams, queues, or records with confidence thresholds",
        "Review queue for low-confidence items and accuracy reporting",
      ],
      idealFor:
        "Customer service, claims, admissions, procurement, and compliance teams handling high volumes of unstructured correspondence.",
      timeline: "2–4 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "AI Document Extraction & Triage Services — Skoorite",
      seoDescription:
        "Use AI to read, classify, and route unstructured emails, forms, and attachments into organised queues, with human review for uncertain items. By Skoorite.",
    },
    {
      slug: "whatsapp-multichannel-ai",
      title: "WhatsApp & Multi-Channel AI Assistants",
      shortLabel: "WhatsApp Assistants",
      summary:
        "AI assistants on WhatsApp, web chat, and social channels that answer common questions, collect details, and pass conversations to staff when needed.",
      problem:
        "Customers message on WhatsApp and social media at all hours. Replies are slow, answers vary between staff, and enquiries are lost when nobody is available.",
      outcome:
        "Customers receive consistent answers within seconds, qualified details are captured automatically, and staff step in only for conversations that need them.",
      deliverables: [
        "Conversation design for common questions, qualification, and handover",
        "Assistant connected to WhatsApp Business and your other channels",
        "Integration with your CRM or enquiry log",
        "Human handover rules, conversation logs, and performance review",
      ],
      idealFor:
        "Businesses whose customers prefer WhatsApp, including logistics, education, retail, professional services, and nonprofits.",
      timeline: "2–4 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "WhatsApp & Multi-Channel AI Assistants — Skoorite",
      seoDescription:
        "Answer customer questions on WhatsApp, web chat, and social channels around the clock, capture qualified details, and hand over to staff when needed. Skoorite.",
    },
  ],
  "customer-revenue": [
    {
      slug: "crm-setup-automation",
      title: "CRM Setup, Migration & Automation",
      shortLabel: "CRM Setup",
      summary:
        "A CRM configured around how you actually sell and serve clients, with clean migrated data and automated updates that keep records current.",
      problem:
        "Client details are spread across phones, spreadsheets, and inboxes. Existing CRMs are half-configured, poorly adopted, or full of duplicates, so nobody trusts the pipeline.",
      outcome:
        "One reliable client record, a pipeline that reflects reality, and automated updates that remove manual data entry after calls, meetings, and emails.",
      deliverables: [
        "CRM selection guidance or audit of your current setup",
        "Pipeline stages, fields, and permissions configured to your process",
        "Data cleaning and migration from spreadsheets or a previous CRM",
        "Automated record updates, task creation, and team training",
      ],
      idealFor:
        "Sales, account management, and founder-led teams that need a dependable view of clients and opportunities.",
      timeline: "2–4 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "CRM Setup, Migration & Automation Services — Skoorite",
      seoDescription:
        "Set up, migrate, and automate your CRM around your real sales process, with clean data, reliable pipelines, and less manual entry. Configured by Skoorite.",
    },
    {
      slug: "lead-capture-routing",
      title: "Lead Capture, Routing & Follow-Up Systems",
      shortLabel: "Lead Routing",
      summary:
        "Enquiries from WhatsApp, web forms, email, and social channels captured in one place, assigned to the right person, and followed up on time.",
      problem:
        "Leads arrive across several channels and sit unanswered for hours or days. Follow-up depends on memory, and promising opportunities go cold without anyone noticing.",
      outcome:
        "Every lead is captured, assigned, and acknowledged quickly, with scheduled follow-ups and alerts when a lead has not been contacted.",
      deliverables: [
        "Unified lead capture across WhatsApp, forms, email, and social channels",
        "Routing rules by service, location, value, or team availability",
        "Instant acknowledgement and scheduled follow-up sequences",
        "Response-time tracking and missed-lead alerts for managers",
      ],
      idealFor:
        "Businesses that generate enquiries from several channels and lose revenue when responses are slow or inconsistent.",
      timeline: "1–3 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Lead Capture, Routing & Follow-Up Systems — Skoorite",
      seoDescription:
        "Capture leads from WhatsApp, web forms, email, and social channels, route them to the right person, and automate timely follow-up. Built by Skoorite.",
    },
    {
      slug: "customer-support-ticketing",
      title: "Customer Support & Ticketing Automation",
      shortLabel: "Support Ticketing",
      summary:
        "Support requests turned into tracked tickets, prioritised and assigned automatically, with updates sent to customers as issues progress.",
      problem:
        "Support requests arrive by phone, WhatsApp, and email and are tracked informally. Issues are forgotten, customers chase for updates, and managers cannot see response or resolution times.",
      outcome:
        "Every request becomes a ticket with an owner and status, urgent issues are escalated, and customers receive clear updates without chasing.",
      deliverables: [
        "Ticket intake from email, WhatsApp, web forms, and phone logs",
        "Priority, assignment, and escalation rules",
        "Automatic customer acknowledgements and status updates",
        "Support dashboard covering volumes, response times, and overdue tickets",
      ],
      idealFor:
        "Service, operations, and customer success teams that handle recurring support requests across multiple channels.",
      timeline: "2–4 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Customer Support & Ticketing Automation — Skoorite",
      seoDescription:
        "Turn support requests from email, WhatsApp, and forms into tracked tickets with automatic assignment, escalation, and customer updates. By Skoorite.",
    },
    {
      slug: "onboarding-quote-to-cash",
      title: "Client Onboarding & Quote-to-Cash Pipelines",
      shortLabel: "Quote-to-Cash",
      summary:
        "Quotes, approvals, contracts, onboarding steps, and invoicing joined into one pipeline that moves each new client forward without manual chasing.",
      problem:
        "After a deal is agreed, quotes are prepared by hand, contracts wait for signatures, onboarding tasks are missed, and the first invoice is delayed.",
      outcome:
        "New clients move from quote to signed agreement, onboarding, and first invoice through a consistent, visible process with fewer delays.",
      deliverables: [
        "Quote templates with approval rules and e-signature integration",
        "Automated onboarding checklist, welcome messages, and task assignment",
        "Invoice trigger when onboarding or delivery milestones are reached",
        "Pipeline view showing where each client is and what is outstanding",
      ],
      idealFor:
        "Professional services, agencies, logistics, and B2B teams with multi-step onboarding and recurring proposals.",
      timeline: "2–5 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Client Onboarding & Quote-to-Cash Pipelines — Skoorite",
      seoDescription:
        "Join quotes, approvals, contracts, onboarding, and invoicing into one automated pipeline so new clients start faster and get billed on time. Skoorite.",
    },
  ],
  "data-intelligence": [
    {
      slug: "executive-kpi-dashboards",
      title: "Executive KPI & Operations Dashboards",
      shortLabel: "KPI Dashboards",
      summary:
        "Live dashboards that bring the key performance and operations figures leadership needs into one clear, regularly refreshed view.",
      problem:
        "Leaders wait for manually compiled reports, and different departments present different numbers. Decisions are delayed or based on figures that are already out of date.",
      outcome:
        "Leadership sees agreed KPIs updated automatically, can drill into the underlying detail, and spends meetings discussing actions rather than reconciling numbers.",
      deliverables: [
        "KPI definition workshop agreeing measures, owners, and targets",
        "Dashboard connected to operational, sales, and finance sources",
        "Drill-down views by department, project, or period",
        "Access controls, refresh schedule, and user guide",
      ],
      idealFor:
        "Managing directors, executives, and operations leads who need a single trusted view of performance.",
      timeline: "2–4 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Executive KPI & Operations Dashboards — Skoorite",
      seoDescription:
        "Live executive and operations dashboards that bring agreed KPIs from across your systems into one trusted, automatically refreshed view. Built by Skoorite.",
    },
    {
      slug: "automated-management-reporting",
      title: "Automated Financial & Management Reporting",
      shortLabel: "Management Reports",
      summary:
        "Weekly and monthly financial and management reports generated and distributed automatically from your accounting and operational data.",
      problem:
        "Finance and operations staff spend days each month exporting data, copying figures into templates, and formatting reports that are out of date by the time they are shared.",
      outcome:
        "Reports are produced on schedule in a consistent format, delivered to the right people automatically, and prepared in hours rather than days.",
      deliverables: [
        "Report templates agreed with finance and management",
        "Automated data extraction from accounting, payroll, and operational systems",
        "Scheduled generation and distribution by email or shared workspace",
        "Validation checks that flag missing or unusual figures",
      ],
      idealFor:
        "Finance managers, accountants, and leadership teams producing recurring board, management, donor, or investor reports.",
      timeline: "2–4 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Automated Financial & Management Reporting — Skoorite",
      seoDescription:
        "Generate and distribute weekly and monthly financial and management reports automatically from your accounting and operational data. Reporting by Skoorite.",
    },
    {
      slug: "data-pipelines-consolidation",
      title: "Data Pipelines & System Consolidation",
      shortLabel: "Data Pipelines",
      summary:
        "Automated pipelines that collect, clean, and combine data from spreadsheets, databases, and business applications into one reliable source.",
      problem:
        "Data sits in separate systems and spreadsheets with inconsistent formats. Analysts rebuild the same combined dataset by hand before any analysis can start.",
      outcome:
        "A single, clean, regularly updated dataset that dashboards, reports, and analysis can rely on without manual preparation.",
      deliverables: [
        "Source inventory and data-quality assessment",
        "Automated extraction, cleaning, and transformation pipelines",
        "Central data store or warehouse sized to your needs",
        "Monitoring, failure alerts, and documentation",
      ],
      idealFor:
        "Organisations with data spread across several tools that want dependable reporting and analytics without manual consolidation.",
      timeline: "3–6 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Data Pipelines & System Consolidation — Skoorite",
      seoDescription:
        "Automated data pipelines that collect, clean, and combine spreadsheets, databases, and business applications into one reliable source. Built by Skoorite.",
    },
    {
      slug: "commercial-operational-analytics",
      title: "Commercial & Operational Analytics",
      shortLabel: "Operational Analytics",
      summary:
        "Analysis of sales, margins, costs, and operational performance that shows where revenue is earned, where money is lost, and what to change.",
      problem:
        "Businesses collect plenty of transaction and operations data but rarely analyse it beyond totals, so unprofitable clients, products, routes, or processes go unnoticed.",
      outcome:
        "Clear insight into profitability and performance by client, product, project, or route, with practical recommendations the team can act on.",
      deliverables: [
        "Analysis questions agreed with commercial and operations leads",
        "Profitability and performance analysis across key segments",
        "Interactive analytics views and exception highlights",
        "Findings summary with prioritised recommendations",
      ],
      idealFor:
        "Commercial, finance, and operations leaders in trading, logistics, services, and project-based businesses.",
      timeline: "2–5 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Commercial & Operational Analytics Services — Skoorite",
      seoDescription:
        "Analyse sales, margins, costs, and operations by client, product, project, or route to find where revenue is earned and money is lost. Analytics by Skoorite.",
    },
  ],
  "product-engineering": [
    {
      slug: "web-application-development",
      title: "Web Application Development",
      shortLabel: "Web Apps",
      summary:
        "Custom web applications, portals, and platforms designed around your workflow, accessible securely from any browser.",
      problem:
        "Off-the-shelf software forces awkward workarounds, and critical processes end up in spreadsheets that are hard to share, secure, or scale.",
      outcome:
        "A reliable web application that fits how your team and customers work, with clear roles, secure access, and room to grow.",
      deliverables: [
        "Discovery, user flows, and interface design",
        "Responsive web application with role-based access",
        "Database, admin tools, and integrations with existing systems",
        "Testing, deployment, documentation, and handover",
      ],
      idealFor:
        "Businesses and founders building customer portals, internal platforms, booking systems, or SaaS products.",
      timeline: "4–10 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Web Application Development Company in Lagos — Skoorite",
      seoDescription:
        "Custom web application development for portals, internal platforms, booking systems, and SaaS products, designed around your workflow. Skoorite, Lagos.",
    },
    {
      slug: "mobile-app-development",
      title: "Mobile App Development (iOS & Android)",
      shortLabel: "iOS & Android",
      summary:
        "Native and cross-platform mobile apps for iOS and Android, built for field teams, customers, and staff who work away from a desk.",
      problem:
        "Field staff and customers rely on paper forms, phone calls, or desktop systems they cannot reach on the move, so updates arrive late and information is lost.",
      outcome:
        "A dependable mobile app that lets users capture data, receive updates, and complete tasks from their phones, online or offline where needed.",
      deliverables: [
        "Mobile UX design and platform strategy (native or cross-platform)",
        "iOS and Android app development with secure sign-in",
        "Offline support, notifications, and backend API integration",
        "App Store and Google Play submission support, testing, and handover",
      ],
      idealFor:
        "Logistics, field service, education, healthcare, and consumer businesses whose users work primarily on mobile devices.",
      timeline: "6–12 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Mobile App Development for iOS & Android — Skoorite",
      seoDescription:
        "iOS and Android mobile app development for field teams, customers, and staff, with offline support, notifications, and backend integration. Built by Skoorite.",
    },
    {
      slug: "desktop-internal-software",
      title: "Desktop & Internal Operations Software",
      shortLabel: "Desktop Tools",
      summary:
        "Desktop applications and internal operations tools for teams that need fast, reliable software on office or site machines, including offline environments.",
      problem:
        "Some operations run on local machines, site networks with poor connectivity, or specialised hardware that browser-based tools handle badly.",
      outcome:
        "Purpose-built desktop or internal software that runs reliably in your environment and replaces fragile spreadsheets and legacy tools.",
      deliverables: [
        "Requirements review covering hardware, network, and offline needs",
        "Desktop or internal tool development for Windows, macOS, or Linux",
        "Local data storage with synchronisation when connectivity returns",
        "Installation package, documentation, and support handover",
      ],
      idealFor:
        "Operations, engineering, warehouse, and site teams working with local files, equipment, or limited internet access.",
      timeline: "4–10 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Desktop & Internal Operations Software Development — Skoorite",
      seoDescription:
        "Desktop applications and internal operations tools for teams working offline, on site, or with specialised hardware, replacing fragile spreadsheets. Skoorite.",
    },
    {
      slug: "api-third-party-integrations",
      title: "API Development & Third-Party Integrations",
      shortLabel: "APIs",
      summary:
        "Secure APIs and integrations that connect your software with payment providers, ERPs, CRMs, messaging platforms, and partner systems.",
      problem:
        "Systems that cannot exchange data force staff to re-enter information, and products cannot offer the connected features customers expect.",
      outcome:
        "Your systems share data reliably and securely, enabling automated processes and connected product features.",
      deliverables: [
        "API design, authentication, and documentation",
        "Integrations with payment, messaging, ERP, CRM, or partner services",
        "Webhooks, retries, and error handling for reliable data exchange",
        "Monitoring, security review, and handover",
      ],
      idealFor:
        "Product teams and businesses that need their software to exchange data with other platforms or partners.",
      timeline: "2–6 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "API Development & Third-Party Integrations — Skoorite",
      seoDescription:
        "Secure API development and third-party integrations with payment providers, ERPs, CRMs, and messaging platforms for reliable data exchange. By Skoorite.",
    },
  ],
  "ai-adoption": [
    {
      slug: "automation-audits-roadmaps",
      title: "Automation Audits & Systems Roadmaps",
      shortLabel: "Automation Audits",
      summary:
        "A structured review of your processes and systems that identifies where automation will save the most time and sets out a prioritised roadmap.",
      problem:
        "Leaders know manual work is slowing the business but are unsure which processes to automate first, which tools to use, or what it will cost.",
      outcome:
        "A clear, prioritised plan ranking opportunities by time saved, cost, and risk, so investment goes to the changes that matter most.",
      deliverables: [
        "Interviews and process mapping across key departments",
        "Assessment of current tools, data, and integration gaps",
        "Prioritised opportunity list with estimated effort and impact",
        "Phased roadmap and recommendations presented to leadership",
      ],
      idealFor:
        "Owners, executives, and operations leaders planning automation or digital transformation and wanting an independent assessment first.",
      timeline: "1–2 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Automation Audits & Systems Roadmaps — Skoorite",
      seoDescription:
        "A structured automation audit that maps your processes and systems, ranks opportunities by impact, and delivers a prioritised roadmap. By Skoorite, Lagos.",
    },
    {
      slug: "team-ai-training-enablement",
      title: "Practical Team AI Training & Enablement",
      shortLabel: "Team AI Training",
      summary:
        "Hands-on training that helps staff use AI tools confidently and safely in their daily work, built around your real documents and tasks.",
      problem:
        "Staff experiment with AI tools inconsistently, produce unreliable results, or avoid them altogether because nobody has shown how they fit real work.",
      outcome:
        "Teams use AI tools productively for everyday tasks, check outputs properly, and share effective practices across the organisation.",
      deliverables: [
        "Training needs assessment by role and department",
        "Hands-on workshops using your real documents and workflows",
        "Role-specific prompt library and practical guides",
        "Follow-up Q&A clinic and adoption check-in",
      ],
      idealFor:
        "Operations, admin, finance, sales, and leadership teams, as well as individual professionals, who want practical AI skills without jargon.",
      timeline: "1–2 weeks",
      deliveryMode: "In person in Lagos or live remote",
      seoTitle: "Practical Team AI Training & Enablement — Skoorite",
      seoDescription:
        "Hands-on AI training for teams and individuals, built around your real documents and daily tasks, with prompt libraries and follow-up support. By Skoorite.",
    },
    {
      slug: "ai-governance-security-policies",
      title: "AI Governance, Security & Usage Policies",
      shortLabel: "AI Governance",
      summary:
        "Clear AI usage policies, data-handling rules, and review controls that let staff use AI confidently without exposing sensitive information.",
      problem:
        "Employees use AI tools without guidance, sometimes pasting confidential client, financial, or personal data into services the organisation has not approved.",
      outcome:
        "Staff know which tools are approved, what data may be used, and when human review is required, reducing security and compliance risk.",
      deliverables: [
        "Review of current AI tool usage and data risks",
        "AI usage policy covering approved tools, data boundaries, and review",
        "Security and privacy guidance aligned with your obligations",
        "Staff briefing session and policy rollout support",
      ],
      idealFor:
        "Leadership, compliance, and IT teams in organisations handling sensitive client, financial, or personal data.",
      timeline: "1–3 weeks",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "AI Governance, Security & Usage Policies — Skoorite",
      seoDescription:
        "Practical AI governance: usage policies, approved tools, data-handling rules, and review controls so staff use AI safely and confidently. By Skoorite.",
    },
    {
      slug: "fractional-automation-advisory",
      title: "Fractional Automation & Systems Advisory",
      shortLabel: "Fractional Advisory",
      summary:
        "Ongoing senior automation and systems guidance on a part-time basis, helping leadership plan, prioritise, and oversee technology decisions.",
      problem:
        "Growing organisations need experienced guidance on automation and systems but cannot justify a full-time technology leader.",
      outcome:
        "Leadership gets regular, practical advice on priorities, vendors, and implementation, keeping technology decisions aligned with business goals.",
      deliverables: [
        "Regular advisory sessions with leadership and operations leads",
        "Review of automation initiatives, vendors, and proposals",
        "Prioritisation and progress tracking against the roadmap",
        "Monthly summary of decisions, risks, and next steps",
      ],
      idealFor:
        "SMEs, nonprofits, and founder-led businesses that need senior systems expertise without a full-time hire.",
      timeline: "Monthly retainer",
      deliveryMode: "Remote or on-site in Lagos",
      seoTitle: "Fractional Automation & Systems Advisory — Skoorite",
      seoDescription:
        "Part-time senior automation and systems advisory for leadership teams: priorities, vendor reviews, and oversight of technology decisions. By Skoorite.",
    },
  ],
};
