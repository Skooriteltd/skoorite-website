import { childServicesByCategory, type ChildService } from "./child-services.ts";

export type { ChildService };

export const company = {
  legal: "Skoorite Limited",
  name: "Skoorite",
  wordmark: "SkOORite",
  tagline: "Better systems. Better business.",
  rc: "RC1802405",
  categories: "Automation · AI systems · Product engineering",
  email: "hello@skoorite.com",
  salesEmail: "sales@skoorite.com",
  phone: "+234 814 467 6666",
  phoneRaw: "2348144676666",
  phones: ["+234 814 467 6666"],
  social: "@myskoorite",
  site: "www.skoorite.com",
  place: "Lagos, Nigeria",
  reach: "Nigeria, Africa and international markets",
  bookingUrl: "https://cal.com/skoorite/30min",
};

export function phoneTel(display: string = company.phone) {
  const digits = display.replace(/\D/g, "");
  if (digits.startsWith("234")) return `tel:+${digits}`;
  const local = digits.startsWith("0") ? digits.slice(1) : digits;
  return `tel:+234${local}`;
}

export function whatsappLink(
  message = "Hello Skoorite. I would like to discuss a project or automation workflow.",
) {
  return `https://wa.me/2348144676666?text=${encodeURIComponent(message)}`;
}

export const whatsappHref = whatsappLink();

export type ClientReference = {
  name: string;
  url: string;
  sector: string;
  summary: string;
  logo: {
    src: string;
    width: number;
    height: number;
    /** Tailwind sizing tuned so logos of different proportions sit in optical balance. */
    className: string;
  };
};

export const clientReferences: ClientReference[] = [
  {
    name: "Hanson Dredging & Marine Services",
    url: "https://hansondredginginternational.com/",
    sector: "Marine & Infrastructure",
    summary:
      "Specialist shallow-water dredging, land reclamation, channel development, and shoreline protection works.",
    logo: {
      src: "/images/clients/hanson-dredging.webp",
      width: 493,
      height: 700,
      className: "h-[9.5rem] w-auto sm:h-[11rem] lg:h-[12.5rem]",
    },
  },
  {
    name: "Earlypick Global Services Ltd",
    url: "https://earlypicksolutions.com/",
    sector: "Freight & Logistics",
    summary:
      "Ocean and air freight forwarding, customs clearance, warehousing, and domestic logistics operations.",
    logo: {
      src: "/images/clients/earlypick-global.webp",
      width: 372,
      height: 133,
      className: "h-auto w-[13.5rem] sm:w-[15rem]",
    },
  },
  {
    name: "Teams Engineering (TESCON) Ltd",
    url: "https://teamsengineering.net/",
    sector: "Oil, Gas & Industrial Engineering",
    summary:
      "Technical engineering consultancy, pipeline integrity assessment, facilities reliability, and automation & safety control systems.",
    logo: {
      src: "/images/clients/teams-engineering.webp",
      width: 824,
      height: 289,
      className: "h-auto w-[15rem] sm:w-[17rem]",
    },
  },
  {
    name: "Aedel Global Services Inc.",
    url: "https://aedelglobal.com/",
    sector: "Heavy-Haul Transport · US",
    summary:
      "Dallas-based heavy-haul transport operator moving construction materials and industrial machinery across the United States.",
    logo: {
      src: "/images/clients/aedel-global.webp",
      width: 900,
      height: 299,
      className: "h-auto w-[15rem] sm:w-[17rem]",
    },
  },
  {
    name: "Amofaks Foundation Inc.",
    url: "https://amofaks.org/",
    sector: "Humanitarian Nonprofit · 501(c)(3)",
    summary:
      "Registered not-for-profit organisation delivering scholarships, vocational training, and care for orphans and widows.",
    logo: {
      src: "/images/clients/amofaks-foundation.webp",
      width: 266,
      height: 77,
      className: "h-auto w-[13rem] sm:w-[14.5rem]",
    },
  },
];

export type Audience = {
  index: string;
  label: string;
  title: string;
  summary: string;
  examples: string[];
  ctaLabel: string;
  ctaNeed: string;
};

export const audiences: Audience[] = [
  {
    index: "01",
    label: "For businesses & organisations",
    title: "SMEs, growing teams, enterprises and nonprofits",
    summary:
      "Replace manual handoffs across operations, finance, customer follow-up, and reporting—or commission custom software built around your real workflow.",
    examples: [
      "Multi-step approval, invoicing, and reconciliation workflows",
      "WhatsApp, email, and CRM enquiry routing with tracked follow-up",
      "Management dashboards joining disconnected spreadsheets and tools",
      "Custom web applications, portals, and industry platforms",
    ],
    ctaLabel: "Scope a business project",
    ctaNeed: "business-automation",
  },
  {
    index: "02",
    label: "For individuals, founders & solo operators",
    title: "Independent professionals, consultants and solo founders",
    summary:
      "You do not need an enterprise IT budget to stop doing repetitive admin by hand. We build focused automations, lightweight web apps, and practical AI assistants for one-person and small-team workflows.",
    examples: [
      "Personal client intake, scheduling, invoicing, and follow-up automations",
      "Document drafting, inbox triage, and research assistants with clear guardrails",
      "Focused MVP web apps, booking sites, and micro-tools built to launch fast",
      "One-on-one practical AI workflow setup and hands-on training",
    ],
    ctaLabel: "Scope an individual build",
    ctaNeed: "individual-automation",
  },
];

export type EngagementModel = {
  index: string;
  title: string;
  bestFor: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  pricingBasis: string;
};

export const engagementModels: EngagementModel[] = [
  {
    index: "01",
    title: "Discovery & process review",
    bestFor: "Businesses or individuals unsure where to start",
    summary:
      "A structured working session to map one high-friction process, separate what needs rules vs. AI vs. custom code, and agree on a practical first deliverable.",
    deliverables: [
      "Written workflow map and bottleneck breakdown",
      "Recommended build approach (rules, AI, or custom software)",
      "Fixed-scope proposal with timeline and handover plan",
    ],
    timeline: "2–5 working days",
    pricingBasis: "Initial 30-minute scoping call is free; paid technical audit only when deep system discovery is required.",
  },
  {
    index: "02",
    title: "Fixed-scope automation pilot",
    bestFor: "Teams or solo operators solving one costly workflow first",
    summary:
      "Design, build, test, and deploy one complete workflow—such as approvals, enquiry routing, reporting, or an AI assistant—so you see measurable time saved before expanding.",
    deliverables: [
      "Production workflow integrated with your existing tools",
      "Exception handling, access controls, and runbook",
      "Live walkthrough and handover to your team or operator",
    ],
    timeline: "1–3 weeks",
    pricingBasis: "Fixed project fee agreed upfront based on workflow complexity and integrations.",
  },
  {
    index: "03",
    title: "Custom software & product build",
    bestFor: "Organisations or founders building an application or platform",
    summary:
      "End-to-end architecture, UI, backend, integrations, and deployment delivered in milestone slices you can test as we build.",
    deliverables: [
      "Architecture spec and staged milestone plan",
      "Production web application, APIs, and database",
      "Full source ownership, documentation, and launch support",
    ],
    timeline: "4–12 weeks",
    pricingBasis: "Milestone-based fixed scope, priced per agreed release slice.",
  },
  {
    index: "04",
    title: "Ongoing support & iteration retainer",
    bestFor: "Clients running mission-critical automations or products",
    summary:
      "Post-launch monitoring, prompt/rule tuning, minor feature additions, and priority support when external APIs or business rules change.",
    deliverables: [
      "Agreed response SLA and issue resolution",
      "Scheduled workflow health checks and updates",
      "Monthly allocation for incremental improvements",
    ],
    timeline: "Monthly or quarterly",
    pricingBasis: "Predictable monthly retainer sized to system scope—optional, never forced.",
  },
];

export type MediaAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const heroVisual: MediaAsset = {
  src: "/images/hero-systems.svg",
  alt: "Precision-crafted interlocking architectural blocks in matte cream, deep plum, frosted glass, and brushed brass representing reliable business systems",
  width: 1152,
  height: 864,
};

export type ServiceWorkflow = {
  before: string;
  after: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type Service = {
  slug: string;
  /** Specific solutions offered inside this service category. */
  children: ChildService[];
  index: string;
  nav: string;
  title: string;
  /** Process / architecture diagram shown on the service detail page. */
  image: MediaAsset;
  /** Editorial photograph used on service cards (homepage carousel and /solutions). */
  cardImage: MediaAsset;
  headline: string;
  summary: string;
  lede: string;
  whoFor: string;
  firstDeliverable: string;
  timeline: string;
  shortTimeline: string;
  points: string[];
  workflows: ServiceWorkflow[];
  deliverables: string[];
  paragraphs: string[];
  outcome: string;
  cta: string;
  faqs: ServiceFaq[];
};

const serviceCategories: Omit<Service, "children">[] = [
  {
    slug: "business-automation",
    cardImage: {
      src: "/images/service-photo-business-automation.webp",
      alt: "Operations lead reviewing a streamlined dispatch schedule on a wide monitor in a bright, glass-walled coordination office",
      width: 960,
      height: 600,
    },
    image: {
      src: "/images/service-business-automation.svg",
      alt: "Workflow automation engine diagram showing automated invoice intake, rule checks, manager approval, and accounting ledger sync",
      width: 960,
      height: 600,
    },
    index: "01",
    nav: "Business automation",
    title: "Business Process Automation",
    headline: "Spend less time running processes manually.",
    summary:
      "Reduce repetitive work and connect processes, approvals and the information teams rely on.",
    lede: "Your business should not depend on employees repeatedly moving information between applications, chasing approvals, updating spreadsheets or completing tasks that technology can handle reliably.",
    whoFor:
      "Operations managers, finance teams, SMEs, nonprofits, and solo operators spending hours each week copying data, chasing sign-offs, or generating routine documents.",
    firstDeliverable: "One live automated workflow (e.g. approvals, invoicing, or onboarding) with exception alerts.",
    timeline: "1–3 weeks for the first production workflow",
    shortTimeline: "1–3 weeks",
    points: [
      "Internal approvals and authorisation",
      "Onboarding and administration",
      "Document generation and processing",
      "Reminders and notifications",
      "Invoice and transaction reconciliation",
      "Data entry and synchronisation",
      "Management reporting",
      "Task assignment and escalation",
    ],
    workflows: [
      {
        before: "Purchase or leave requests get buried in WhatsApp chats and email threads with no audit trail.",
        after: "Requests enter one structured form, route automatically to the right approver, and escalate if overdue.",
      },
      {
        before: "Finance copies invoice rows from PDFs and bank alerts into spreadsheets every Friday.",
        after: "Incoming documents and payment notices reconcile automatically, flagging only mismatches for review.",
      },
      {
        before: "New client or staff onboarding requires six manual messages, folder creations, and checklist chases.",
        after: "One trigger provisions folders, sends welcome packs, assigns tasks, and notifies owners when steps complete.",
      },
    ],
    deliverables: [
      "Mapped current-state and target workflow specification",
      "Automated integrations across your existing email, chat, spreadsheet, or ERP tools",
      "Error alerts, audit logging, and human-in-the-loop fallback rules",
      "Plain-language operating guide and handover session",
    ],
    paragraphs: [
      "We map the existing process and identify steps that can be automated, such as reminders, document preparation and reporting. Exceptions are assigned to a responsible person.",
      "Start with one workflow that costs real hours. Extend it when that one is trusted.",
    ],
    outcome: "Routine work runs on schedule. People focus on exceptions and decisions.",
    cta: "Request an automation assessment",
    faqs: [
      {
        q: "Do we need to replace our current software to automate a workflow?",
        a: "Usually no. Most projects connect the tools you already use—spreadsheets, email, WhatsApp, accounting software, or cloud drives—so staff do not have to learn an entirely new platform.",
      },
      {
        q: "Can an individual or small team start with just one process?",
        a: "Yes. Starting with one high-friction workflow keeps scope tight, delivers measurable time savings in 1–3 weeks, and proves the value before you automate anything else.",
      },
      {
        q: "What happens if an automated step encounters an unusual case?",
        a: "We build explicit exception rules so edge cases pause and notify a named person with full context rather than failing silently or sending wrong outputs.",
      },
    ],
  },
  {
    slug: "ai-solutions",
    cardImage: {
      src: "/images/service-photo-ai-solutions.webp",
      alt: "Software engineer working at a laptop in a calm, minimalist studio lit by natural side light",
      width: 960,
      height: 600,
    },
    image: {
      src: "/images/service-ai-solutions.svg",
      alt: "AI agent workspace illustrating PDF document extraction, confidence scoring, structured JSON output, and human-in-the-loop approval",
      width: 960,
      height: 600,
    },
    index: "02",
    nav: "AI solutions",
    title: "AI Solutions & Agent Development",
    headline: "Put artificial intelligence to work.",
    summary:
      "Deploy intelligent assistants, AI-enabled workflows and purpose-built agents that perform defined business tasks.",
    lede: "Artificial intelligence creates value when it performs useful work inside a clearly defined business context—not when it is added for novelty.",
    whoFor:
      "Teams and independent operators handling high volumes of unstructured documents, enquiries, or internal knowledge lookups where fixed rules alone fall short.",
    firstDeliverable: "A scoped AI assistant or document-processing agent with strict access controls and human review.",
    timeline: "2–4 weeks for a scoped production agent",
    shortTimeline: "2–4 weeks",
    points: [
      "Custom AI agents for defined tasks",
      "AI-powered customer support",
      "Intelligent document processing",
      "Internal knowledge assistants",
      "AI-assisted business workflows",
      "Human oversight and access controls",
    ],
    workflows: [
      {
        before: "Staff read every incoming PDF, rate sheet, or enquiry email manually to extract key fields.",
        after: "An AI extraction step reads the document, validates required fields, and drafts structured records for one-click approval.",
      },
      {
        before: "Support or sales staff search across folders and old chats to answer recurring policy and product questions.",
        after: "An internal assistant answers from approved company documents with citations and refuses out-of-scope questions.",
      },
      {
        before: "Drafting routine proposals, summaries, or replies consumes hours of senior team time.",
        after: "An agent prepares grounded first drafts using your templates and records, routing final send approval to a person.",
      },
    ],
    deliverables: [
      "Task boundary, permitted data sources, and refusal/escalation policy",
      "Production AI agent or workflow integrated into your stack",
      "Evaluation test cases covering accuracy and edge-case handling",
      "Usage monitoring, cost guardrails, and human review interface",
    ],
    paragraphs: [
      "An agent is useful when the task is defined: classify a document, draft a reply from approved knowledge, route a case. We specify the data it may see, what it must refuse, and who checks the output.",
      "If a rule can do the job, we will say so. Intelligence is for the step a rule cannot finish.",
    ],
    outcome: "AI applied where interpretation changes the outcome; deterministic rules everywhere else.",
    cta: "Discuss your AI solution",
    faqs: [
      {
        q: "How do you prevent an AI agent from inventing answers or leaking data?",
        a: "We restrict the agent to approved data sources, enforce structured outputs and explicit refusal rules, log every action, and keep a human approval step for sensitive or customer-facing actions.",
      },
      {
        q: "How do we know whether we need AI or standard automation?",
        a: "During discovery we break the workflow into steps. Predictable routing, calculations, and notifications use deterministic rules; AI is used only where text, documents, or enquiries require interpretation.",
      },
      {
        q: "Will we be locked into one AI model provider?",
        a: "No. We design workflows with clean provider abstractions so models can be swapped as pricing, speed, or quality changes.",
      },
    ],
  },
  {
    slug: "customer-revenue",
    cardImage: {
      src: "/images/service-photo-customer-revenue.webp",
      alt: "Client advisor and colleague in a strategy conversation across a sunlit glass conference table with laptops and notebooks",
      width: 960,
      height: 600,
    },
    image: {
      src: "/images/service-customer-revenue.svg",
      alt: "Customer and revenue operations interface unifying WhatsApp, web form, and email enquiries into a tracked follow-up pipeline",
      width: 960,
      height: 600,
    },
    index: "03",
    nav: "Customer & revenue",
    title: "Customer & Revenue Automation",
    headline: "Turn more enquiries into opportunities.",
    summary:
      "Improve lead handling, customer communication, WhatsApp engagement, follow-ups and service delivery.",
    lede: "Every unanswered message, forgotten follow-up or delayed response is a customer you may not get back.",
    whoFor:
      "Service businesses, sales teams, clinics, logistics firms, schools, and solo consultants losing enquiries across WhatsApp, email, and web forms.",
    firstDeliverable: "Unified enquiry intake (WhatsApp + web + email) with instant routing and scheduled follow-ups.",
    timeline: "1–3 weeks",
    shortTimeline: "1–3 weeks",
    points: [
      "WhatsApp enquiry handling",
      "Lead capture and assignment",
      "Timely, personal follow-up",
      "Booking, confirmation and reminders",
      "Routine service with human escalation",
      "Retention and reactivation",
    ],
    workflows: [
      {
        before: "Leads arrive on personal WhatsApp phones, website forms, and email—with no single view of who replied.",
        after: "Every enquiry lands in one shared queue, assigns an owner automatically, and logs response times.",
      },
      {
        before: "Prospects who ask for a quote and go quiet are forgotten after two days.",
        after: "Timed, polite follow-up reminders trigger automatically until the prospect replies or is marked closed.",
      },
      {
        before: "Booking confirmations and appointment reminders are sent manually one by one.",
        after: "Confirmations, calendar invites, and pre-appointment reminders send automatically with clear human handoff.",
      },
    ],
    deliverables: [
      "Unified lead intake connected to your CRM, sheet, or inbox",
      "Automated routing, acknowledgement, and follow-up sequences",
      "Human takeover rules so complex conversations reach a person immediately",
      "Simple pipeline view showing enquiry volume, response speed, and status",
    ],
    paragraphs: [
      "WhatsApp, the website and the front desk should land in one queue. Assignment, the first reply and the follow-up are scheduled. A person takes over when the conversation leaves the script.",
      "The chat is not a second system. It writes into the record the team already uses to close the sale or the job.",
    ],
    outcome: "Fewer missed enquiries and consistent follow-up that does not depend on memory.",
    cta: "Improve your customer operations",
    faqs: [
      {
        q: "Can we automate WhatsApp follow-ups without sounding robotic?",
        a: "Yes. We use concise, plain-language templates for acknowledgements and reminders, and hand the thread directly to a team member as soon as a prospect asks a nuanced question.",
      },
      {
        q: "Do we need an expensive CRM before starting?",
        a: "No. We can wire intake into a lightweight CRM, Airtable, HubSpot, or a structured database depending on your team size and budget.",
      },
      {
        q: "Is this suitable for a solo consultant or small service business?",
        a: "Yes. Solo operators benefit immediately from automated intake, booking links, and follow-up reminders that keep leads warm while they deliver client work.",
      },
    ],
  },
  {
    slug: "data-intelligence",
    cardImage: {
      src: "/images/service-photo-data-intelligence.webp",
      alt: "Executive reviewing printed performance charts at a bright office desk, with a softly focused analytics display behind",
      width: 960,
      height: 600,
    },
    image: {
      src: "/images/service-data-intelligence.svg",
      alt: "Executive business intelligence dashboard showing gross margin, collection rate, cashflow throughput chart, and unified data sources",
      width: 960,
      height: 600,
    },
    index: "04",
    nav: "Data & intelligence",
    title: "Data & Business Intelligence",
    headline: "Decide with the information you already have.",
    summary:
      "Transform documents, operational records and disconnected data into useful business information.",
    lede: "Most businesses generate valuable information every day. The hard part is turning it into something a manager can act on.",
    whoFor:
      "Founders, finance leads, and operations managers spending hours every week compiling reports from disconnected spreadsheets, exports, and inboxes.",
    firstDeliverable: "One automated management dashboard joining your core data sources with scheduled exception alerts.",
    timeline: "2–4 weeks",
    shortTimeline: "2–4 weeks",
    points: [
      "Management dashboards and reporting",
      "Document and data extraction",
      "Cleansing and transformation",
      "Performance monitoring",
      "Joining disconnected sources",
      "Alerts and exception reporting",
    ],
    workflows: [
      {
        before: "Weekly management reporting requires downloading four CSV exports and merging spreadsheets by hand.",
        after: "Scheduled pipelines pull, clean, and join the sources automatically into one live dashboard.",
      },
      {
        before: "Overdue receivables, low stock, or stalled jobs are only noticed at month-end.",
        after: "Automated exception alerts notify the responsible manager by email or chat as soon as a threshold is breached.",
      },
      {
        before: "Operational figures sit trapped inside emailed PDFs, invoices, and delivery notes.",
        after: "Structured extraction turns recurring documents into queryable records with source links for auditability.",
      },
    ],
    deliverables: [
      "Automated data connectors and cleaning pipelines",
      "Focused executive or operational dashboard built around decisions, not vanity metrics",
      "Threshold-based exception alerts (email, Slack, or WhatsApp)",
      "Data dictionary and documentation so figures are transparent and verifiable",
    ],
    paragraphs: [
      "The numbers usually exist. They sit in exports, inboxes and half-finished sheets. We join the sources you already have and put the few figures a manager acts on in one place.",
      "Alerts fire on the exception, not on every row. The Monday report should not be a project.",
    ],
    outcome: "A clear, up-to-date view of the business without the weekly reporting scramble.",
    cta: "Discuss your intelligence needs",
    faqs: [
      {
        q: "What if our data is currently messy and spread across spreadsheets?",
        a: "That is the normal starting point. We audit the sources, define consistent rules for cleaning and matching records, and highlight missing fields so data quality improves over time.",
      },
      {
        q: "Which tools do you build dashboards with?",
        a: "We match the stack to your team—ranging from custom web dashboards to Power BI, Metabase, or Looker Studio—so you are not paying for licences you do not need.",
      },
      {
        q: "Can we receive automated weekly summaries without logging into a dashboard?",
        a: "Yes. We frequently pair dashboards with scheduled email or WhatsApp digests that highlight only key metrics and exceptions.",
      },
    ],
  },
  {
    slug: "product-engineering",
    cardImage: {
      src: "/images/service-photo-product-engineering.webp",
      alt: "Two product engineers collaborating over code on dual monitors, with interface wireframe sketches on the desk",
      width: 960,
      height: 600,
    },
    image: {
      src: "/images/service-product-engineering.svg",
      alt: "Custom software architecture view showing client web portal, API business logic, database integrations, and live deployment telemetry",
      width: 960,
      height: 600,
    },
    index: "05",
    nav: "Product engineering",
    title: "Custom Software & Product Engineering",
    headline: "Build the technology your business needs.",
    summary:
      "Design, develop, integrate and modernise business applications, digital products and industry platforms.",
    lede: "When existing software cannot support the operation or the product you have in mind, custom engineering lets you build something that fits.",
    whoFor:
      "Businesses outgrowing off-the-shelf tools, organisations needing customer/partner portals, and founders launching a focused digital product or MVP.",
    firstDeliverable: "Architecture plan plus a first working, testable application slice within weeks 2–3.",
    timeline: "4–12 weeks depending on scope",
    shortTimeline: "4–12 weeks",
    points: [
      "Business management applications",
      "Web applications and platforms",
      "Industry-specific software",
      "Customer and partner portals",
      "APIs and systems integration",
      "Modernisation of existing tools",
    ],
    workflows: [
      {
        before: "Core operations run across fragile spreadsheets and five disconnected tools with manual workarounds.",
        after: "A purpose-built web application unifies records, roles, approvals, and integrations around how you actually operate.",
      },
      {
        before: "Clients or partners email and call for status updates, documents, and invoices.",
        after: "A secure self-service portal gives them live visibility while reducing back-office support load.",
      },
      {
        before: "A founder has a validated product idea but needs a production-ready MVP without bloated agency overhead.",
        after: "We ship a clean, maintainable v1 focused on the core user workflow, ready for real customers and iteration.",
      },
    ],
    deliverables: [
      "Technical architecture, data model, and milestone plan",
      "Production frontend, backend APIs, authentication, and database",
      "Automated checks, deployment setup, and clean source repository",
      "Full code ownership transfer and post-launch support options",
    ],
    paragraphs: [
      "When the operation has outgrown the tools on the shelf, we write the application: the records, the roles, the integrations and the screen a person can finish a task on.",
      "We agree the scope and delivery stages with your team, including what support is needed after launch.",
    ],
    outcome: "Software shaped around the work, with full ownership and clear maintainability.",
    cta: "Discuss a product project",
    faqs: [
      {
        q: "Do we own the source code and intellectual property?",
        a: "Yes. For custom client builds, you receive full ownership of the codebase, repository, and deployment configuration upon completion of agreed milestones.",
      },
      {
        q: "Can you modernise or extend an existing application instead of rebuilding from scratch?",
        a: "Yes. We review the existing codebase first and recommend incremental modernisation or targeted integrations wherever a full rewrite is unnecessary.",
      },
      {
        q: "Do you work with solo founders building a first product?",
        a: "Yes. We help solo founders trim scope to the highest-value workflow so v1 launches quickly and can be validated with real users.",
      },
    ],
  },
  {
    slug: "ai-adoption",
    cardImage: {
      src: "/images/service-photo-ai-adoption.webp",
      alt: "Leadership team in a focused workshop discussion around a boardroom table in a sunlit minimalist office",
      width: 960,
      height: 600,
    },
    image: {
      src: "/images/service-ai-adoption.svg",
      alt: "AI adoption and team enablement roadmap illustrating workflow audit, role-based workshops, governance guardrails, and readiness tracking",
      width: 960,
      height: 600,
    },
    index: "06",
    nav: "AI adoption",
    title: "AI Adoption & Digital Transformation",
    headline: "Help your people use technology with confidence.",
    summary:
      "Equip technical and non-technical teams with the skills, tools and support to adopt technology successfully.",
    lede: "New tools only deliver value when your people understand them, trust them and know how to use them in real day-to-day work.",
    whoFor:
      "Leadership teams, operations departments, and individual professionals who want practical, safe AI workflows rather than generic hype sessions.",
    firstDeliverable: "Role-specific AI workflow playbook, usage guidelines, and hands-on team workshop.",
    timeline: "1–2 weeks",
    shortTimeline: "1–2 weeks",
    points: [
      "Role-specific AI training",
      "Prompt and workflow coaching",
      "AI usage guidelines and policy",
      "Tool selection and setup",
      "Change management and onboarding",
      "Ongoing adoption support",
    ],
    workflows: [
      {
        before: "Staff experiment ad-hoc with public AI tools, risking inconsistent output or sharing sensitive company data.",
        after: "Clear usage policy, approved tools, and shared prompt templates keep work consistent and safe.",
      },
      {
        before: "Leadership knows AI could save time but is unsure which departments should start first.",
        after: "A practical readiness review ranks workflows by time saved, risk, and ease of rollout.",
      },
      {
        before: "A new internal system launches, but staff quietly revert to spreadsheets within a month.",
        after: "Hands-on role training and post-launch check-ins embed the new workflow into daily habits.",
      },
    ],
    deliverables: [
      "Department or individual AI readiness and workflow audit",
      "Practical AI usage policy covering privacy, review, and data boundaries",
      "Hands-on workshop built around your real documents and daily tasks",
      "Reusable prompt library and follow-up Q&A clinic",
    ],
    paragraphs: [
      "Software fails quietly when nobody is shown how it fits Monday morning. We work with the people who will run the tool—non-technical staff as well as engineers.",
      "Training uses your actual documents and real workflows, not generic slides.",
    ],
    outcome: "Tools that get used confidently every week, with clear guardrails.",
    cta: "Plan a training or adoption session",
    faqs: [
      {
        q: "Is training only for technical teams?",
        a: "No. Most sessions are built for operations, admin, finance, sales, and leadership staff—focused on practical daily tasks without jargon.",
      },
      {
        q: "Can individuals book a one-on-one workflow and AI setup session?",
        a: "Yes. We run focused individual coaching and setup sessions for founders, consultants, and independent professionals.",
      },
      {
        q: "Can training be delivered remotely as well as in Lagos?",
        a: "Yes. We deliver both in-person sessions in Lagos and live remote workshops for teams across Africa and internationally.",
      },
    ],
  },
];

export const services: Service[] = serviceCategories.map((service) => ({
  ...service,
  children: childServicesByCategory[service.slug] ?? [],
}));

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export type ChildServiceMatch = {
  category: Service;
  child: ChildService;
};

/** Look up a child service, requiring it to belong to the given category. */
export function getChildService(categorySlug: string, childSlug: string): ChildServiceMatch | undefined {
  const category = getService(categorySlug);
  const child = category?.children.find((item) => item.slug === childSlug);
  return category && child ? { category, child } : undefined;
}

/** Find a child service by its globally unique slug, with its parent category. */
export function findChildService(childSlug: string): ChildServiceMatch | undefined {
  for (const category of services) {
    const child = category.children.find((item) => item.slug === childSlug);
    if (child) return { category, child };
  }
  return undefined;
}

export function getAllChildServices(): ChildServiceMatch[] {
  return services.flatMap((category) => category.children.map((child) => ({ category, child })));
}

export type ServiceOrChild =
  | { kind: "category"; category: Service }
  | ({ kind: "child" } & ChildServiceMatch);

/** Resolve either a category slug or a child-service slug. */
export function getServiceOrChild(slug: string): ServiceOrChild | undefined {
  const category = getService(slug);
  if (category) return { kind: "category", category };
  const match = findChildService(slug);
  return match ? { kind: "child", ...match } : undefined;
}

/** Human-readable label for an enquiry service value (category or child slug). */
export function enquiryServiceLabel(value: string): string | undefined {
  if (value === "individual-automation") return "Individual / Personal Automation Build";
  if (value === "unsure") return "General enquiry / Not sure yet";
  const match = getServiceOrChild(value);
  if (!match) return undefined;
  return match.kind === "category"
    ? match.category.title
    : `${match.category.title} — ${match.child.title}`;
}

export type Product = {
  slug: string;
  name: string;
  image: MediaAsset;
  sector: string;
  title: string;
  summary: string;
  headline: string;
  lede: string;
  audience: string;
  problem: string;
  points: string[];
  modules: { title: string; text: string }[];
  starts: { title: string; text: string }[];
  cta: string;
  question: string;
  answer: string;
  site?: string;
};

export const products: Product[] = [
  {
    slug: "schoolplex",
    image: {
      src: "/images/product-schoolplex.svg",
      alt: "Schoolplex academic console interface showing term results review, fee collection progress, and offline CBT status",
      width: 960,
      height: 540,
    },
    name: "Schoolplex",
    sector: "Education intelligence",
    title: "Schoolplex",
    summary: "Results, fees and exams for the term you are in. Priced by school size, not per student.",
    headline: "Run this term. Add the next module when the first one is trusted.",
    lede: "Schoolplex is the education intelligence platform for modern schools. Schools use it for result processing, fee tracking and CBT, without asking the staff to learn a whole system in one week.",
    audience: "Private primary and secondary schools, including schools with more than one campus.",
    problem:
      "Results week becomes a chase. Fee balances turn into arguments. Exams depend on a connection that is not there. Schoolplex starts with the one of those that is hurting this term.",
    points: [
      "Results released only after review",
      "Fees visible as they are paid",
      "CBT that can run offline",
      "One module before the next",
    ],
    modules: [
      {
        title: "Results and reports",
        text: "Teachers submit. Management approves. Parents receive the result by portal, email, or WhatsApp. Outstanding fees can hold a result until it is cleared.",
      },
      {
        title: "Fees and payments",
        text: "One fee structure, a live balance, and a receipt that matches the payment. Online collection is optional. The school sees the money without rebuilding the ledger by hand.",
      },
      {
        title: "CBT and exams",
        text: "Timed exams by subject or class, with an offline path for rooms where the network drops. Grading and the management report come back with the sitting.",
      },
      {
        title: "Built for the connection you have",
        text: "The school keeps working when the line is down and syncs when it returns. Multi-campus leadership sees each site from one place.",
      },
    ],
    starts: [
      { title: "Name the term", text: "Results, fees, or exams. Not all three." },
      { title: "Size, not headcount", text: "The core fee follows the school band. It does not rise with every new pupil." },
      { title: "Thirty days, then a decision", text: "Ask for the trial. If the term proves it, keep the module. Turn the others on later." },
    ],
    cta: "Request the 30-day trial",
    question: "Is Schoolplex school management software?",
    answer:
      "Schoolplex is Skoorite’s platform for result processing, fee tracking and CBT, including exams that can run offline. A school starts with one of those for a term. The price follows the size of the school, not the number of pupils. A 30-day trial is by request.",
  },
  {
    slug: "haulpad",
    image: {
      src: "/images/product-haulpad.svg",
      alt: "Haulpad load check interface displaying lane distance, fuel and driver cost breakdown, net contribution, and a Take Load recommendation",
      width: 960,
      height: 540,
    },
    name: "Haulpad",
    sector: "Carrier intelligence",
    title: "Haulpad",
    summary: "Freight economics for small trucking companies. Know the load before you accept it.",
    headline: "Run the operation. Know the economics. Make the next move.",
    lede: "Haulpad is load-profitability software for independent carriers, about three to ten trucks, who still run on rate confirmations, WhatsApp and a spreadsheet. The first answer is whether the load pays. It is not a forced TMS migration.",
    audience: "Small for-hire carriers in the United States who do not want a full TMS migration before they can judge a load.",
    problem:
      "A rate looks fine until deadhead, fuel and driver pay are in the number. By then the truck is already committed. Haulpad puts that sum in front of the accept button.",
    points: [
      "Load check before an account",
      "Take, negotiate, or reject",
      "WhatsApp and email as the intake",
      "No second entry after the rate confirmation",
    ],
    modules: [
      {
        title: "Free load check",
        text: "A photo, a PDF, or the pasted rate is enough. You get contribution, contribution per mile, the break-even rate, and a recommendation you can explain. No account for the first result.",
      },
      {
        title: "The same document, all the way through",
        text: "Once the rate confirmation is accepted, dispatch, the POD, the settlement and the invoice reuse it. The driver can send a POD in a few taps or by replying with a photo.",
      },
      {
        title: "Attention, not another inbox",
        text: "Missing POD, a load ready to invoice, a settlement ready, a broker payment overdue. Those sit in one list with the evidence and the next action.",
      },
      {
        title: "Estimates stay estimates",
        text: "Predicted money and reconciled money are never shown as the same figure. The product is there to reduce the steps you already take, not add a new bookkeeping ritual.",
      },
    ],
    starts: [
      { title: "Send one rate confirmation", text: "Photo, PDF, or forward. That is the first check." },
      { title: "Decide with your costs", text: "Fuel, deadhead and driver pay are in the recommendation." },
      { title: "Keep the load if you take it", text: "The check becomes the tracked load. Nothing is typed twice." },
    ],
    cta: "Check a load with us",
    question: "Do I have to leave my spreadsheet to use Haulpad?",
    answer:
      "No. Haulpad takes a rate confirmation by photo, PDF, email or WhatsApp and says whether the load pays, before an account. The spreadsheet and the chat can stay. The check becomes the tracked load only if you accept it.",
  },
  {
    slug: "virtuemint",
    image: {
      src: "/images/product-virtuemint.svg",
      alt: "Virtuemint vertical platform preview pairing a public appointment booking storefront with live trade operations",
      width: 960,
      height: 540,
    },
    name: "Virtuemint",
    sector: "Vertical business tools",
    title: "Virtuemint",
    summary: "A public presence and the operating tools for a specific trade, on one platform.",
    headline: "The tools of the trade. Not a generic suite with the industry painted on.",
    lede: "Virtuemint is vertical software. It gives one trade a site people can find, the workflow that trade actually uses, and reporting drawn from its own records. Dental, legal, hospitality, auto, realty and similar firms do not share one form with different labels.",
    audience: "Owners and operators in a defined vertical who need to be found and to run the work, without commissioning a new application for each location.",
    problem:
      "A template website does not take the booking, the case, or the reservation. A generic back office does not speak the trade. Virtuemint keeps those as separate capabilities and shares the account, the billing and the publishing underneath.",
    points: [
      "One vertical, not a blank toolkit",
      "A site that can take the next step",
      "Operations that match the trade",
      "Intelligence from your own records",
    ],
    modules: [
      {
        title: "The public site",
        text: "Domain, pages and a next step a prospect can finish: an enquiry, a booking, a visit. Publishing has a version, so a live site is not tied to someone being logged into the admin.",
      },
      {
        title: "The toolkit for that vertical",
        text: "Appointments, matters and reservations stay separate when their rules differ. A new trade is added as a governed edition, not as a copy of the whole platform.",
      },
      {
        title: "Growth",
        text: "Search, local discovery and campaigns are measured by the conversion they produce, not by a stack of disconnected reports.",
      },
      {
        title: "Intelligence with a source",
        text: "Recommendations come from authorised operating data. The platform does not invent a figure the merchant did not record.",
      },
    ],
    starts: [
      { title: "Name the trade", text: "The edition sets the vocabulary and the workflow." },
      { title: "Publish the presence", text: "The site has to earn the enquiry, not only exist." },
      { title: "Run the work on the same account", text: "Billing, messaging and access are shared. The customer list stays the merchant’s." },
    ],
    cta: "Talk about your vertical",
    question: "Which businesses is Virtuemint for?",
    answer:
      "Virtuemint is for one trade at a time: dental practices, law firms, hotels, automotive businesses, realty and similar operators. The public site and the workflow match that trade. Billing, publishing and access are shared. A new trade is an edition, not a new application.",
  },
  {
    slug: "sleet",
    image: {
      src: "/images/product-sleet.svg",
      alt: "Sleet dynamic QR studio interface showing an editable QR symbol, placement yield metrics, and privacy-safe scan tracking",
      width: 960,
      height: 540,
    },
    name: "Sleet",
    sector: "QR and scan intelligence",
    title: "Sleet",
    summary: "Print the code once. Change where it goes, and see what the physical placement actually returned.",
    headline: "Update a QR code's destination after printing.",
    lede: "Sleet is a dynamic QR platform for codes on paper, packaging and places. The printed symbol can stay in the warehouse while the destination, the campaign and the rules change. An API can mint the same objects your team creates by hand.",
    audience: "Brands, printers and operators who put codes into the world and need to know which placements earn a scan.",
    problem:
      "A code printed into a run is usually frozen. If the offer changes, the cartons are wrong. If you cannot tell a window from a flap, you cannot tell what worked. Sleet separates the ink from the destination and counts yield against what you placed.",
    points: [
      "Dynamic links after the print run",
      "Static codes when there is no network",
      "Yield against real placements",
      "An API with explicit scopes",
    ],
    modules: [
      {
        title: "Dynamic destinations",
        text: "The symbol encodes a short link. Change the URL, the campaign tags, or the device split after the cartons are already printed.",
      },
      {
        title: "Static when it must be",
        text: "Wi-Fi, a contact, or plain text can be baked into the ink. Those work with no network. They also cannot expire, and Sleet says so before you print.",
      },
      {
        title: "Offline yield",
        text: "A touchpoint is a placement: a window, a flap, a badge. Yield is unique scans divided by what you put into the world. Scan rows do not store an IP address.",
      },
      {
        title: "Rules and the pack",
        text: "Expiry, a scan cap, a start time and a password live on the link. A GS1 Digital Link can carry the GTIN, and a scan in one country can land somewhere else than a scan in another.",
      },
    ],
    starts: [
      { title: "Make one symbol", text: "A link, a static payload, or a GS1 Digital Link." },
      { title: "Place it", text: "Log the touchpoints. Yield is meaningless without the denominator." },
      { title: "Change the destination", text: "The print stays. The rules and the URL move." },
    ],
    cta: "Request a Sleet studio",
    question: "Can a printed QR code be changed later?",
    answer:
      "A Sleet dynamic QR code encodes a short link, so the destination, the campaign tags and the rules can change after the cartons are printed. A static code, for Wi-Fi or plain text, is baked into the ink. Sleet says which kind you are printing before you commit the run.",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export const steps = [
  {
    index: "01",
    title: "Discover",
    text: "We sit with the people who do the work, write down the real steps, and name the exceptions. The recommendation comes after that.",
  },
  {
    index: "02",
    title: "Build",
    text: "We agree on the first deliverable and review the work with the people who will use it.",
  },
  {
    index: "03",
    title: "Deliver",
    text: "The system goes live where the work already happens, with the checks, the notes and a named owner.",
  },
  {
    index: "04",
    title: "Monitor & refine",
    text: "We agree how the system will be supported and how improvements will be handled after delivery.",
  },
];

export const framework = [
  {
    index: "01",
    label: "Rules",
    title: "Deterministic automation",
    text: "Where consistency and precision matter. Predictable work should behave the same way every time.",
  },
  {
    index: "02",
    label: "Intelligence",
    title: "Artificial intelligence",
    text: "Where reasoning and interpretation create value — documents, enquiries, knowledge, context.",
  },
  {
    index: "03",
    label: "Engineering",
    title: "Custom product work",
    text: "Where existing tools cannot provide the capability. We build what the shelf cannot.",
  },
];

export const values = [
  {
    title: "The problem decides the tool",
    text: "Rules, AI or a new product. We choose after we understand the work.",
  },
  {
    title: "A result you can point at",
    text: "A faster approval, a same-day reply, a report that no longer takes a morning.",
  },
  {
    title: "Software the team can run",
    text: "Clear structure and a named owner. Nothing that only we can operate.",
  },
  {
    title: "A straight account of the work",
    text: "What we will build, what we will not, and which step still needs a person.",
  },
];

export const faqs = [
  {
    q: "What does Skoorite do?",
    a: "Skoorite Limited builds workflow automation, practical AI solutions, and custom software for businesses and individuals. Based in Lagos, we work across Nigeria, Africa, and international markets.",
  },
  {
    q: "Do you work with individuals as well as businesses?",
    a: "Yes. Alongside SMEs, enterprises, and nonprofits, we help solo founders, consultants, and independent operators automate repetitive admin, set up practical AI workflows, and launch focused web apps.",
  },
  {
    q: "Do you only sell AI?",
    a: "No. If a fixed rule can do the job, that is what we build. AI is used for document interpretation, classification, and grounded drafting where rules fall short. Custom engineering is for software that off-the-shelf tools cannot cover.",
  },
  {
    q: "Which industries and organisations do you serve?",
    a: "Our client work spans marine and infrastructure (Hanson Dredging), freight and logistics (Earlypick Global Services), oil, gas and industrial engineering (Teams Engineering / TESCON), US heavy-haul transport (Aedel Global Services), and humanitarian nonprofits (Amofaks Foundation). Our products serve schools (Schoolplex), small trucking carriers (Haulpad), specific trades (Virtuemint), and teams using dynamic QR codes (Sleet).",
  },
  {
    q: "How does a project start, and what happens after I enquire?",
    a: "Send a short note describing the process or product you want to build. We reply within one working day with clarifying questions or a proposed time for a free 30-minute scoping call, followed by a clear fixed-scope proposal before any commitment.",
  },
];

export const industries = [
  "Marine & Infrastructure",
  "Freight & Logistics",
  "Oil & Gas Engineering",
  "Heavy-Haul Transport",
  "Nonprofits",
  "Education",
];
