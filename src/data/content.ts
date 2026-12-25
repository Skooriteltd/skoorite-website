export const company = {
  legal: "Skoorite Limited",
  name: "Skoorite",
  wordmark: "SkOORite",
  tagline: "Better systems. Better business.",
  rc: "RC1802405",
  categories: "Business automation · AI solutions · Product engineering",
  email: "hello@skoorite.com",
  salesEmail: "sales@skoorite.com",
  phones: ["0814 467 6666", "0815 596 9820"],
  social: "@myskoorite",
  site: "www.skoorite.com",
  place: "Lagos, Nigeria",
  reach: "Nigeria, Africa and international markets",
};

export function phoneTel(display: string) {
  const digits = display.replace(/\D/g, "");
  const local = digits.startsWith("0") ? digits.slice(1) : digits;
  return `tel:+234${local}`;
}

export const whatsappHref = `https://wa.me/2348144676666?text=${encodeURIComponent("Hello Skoorite. I want to talk about a process or one of your products.")}`;

export const problems = [
  { index: "01", label: "Repetitive tasks" },
  { index: "02", label: "Missed enquiries" },
  { index: "03", label: "Disconnected applications" },
  { index: "04", label: "Delayed approvals" },
  { index: "05", label: "Scattered information" },
];

export type Service = {
  slug: string;
  index: string;
  nav: string;
  title: string;
  headline: string;
  summary: string;
  lede: string;
  points: string[];
  paragraphs: string[];
  outcome: string;
  cta: string;
};

export const services: Service[] = [
  {
    slug: "business-automation",
    index: "01",
    nav: "Business automation",
    title: "Business Process Automation",
    headline: "Spend less time running processes manually.",
    summary:
      "Reduce repetitive work and connect processes, approvals and the information teams rely on.",
    lede: "Your business should not depend on employees repeatedly moving information between applications, chasing approvals, updating spreadsheets or completing tasks that technology can handle reliably.",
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
    paragraphs: [
      "We map the existing process and identify steps that can be automated, such as reminders, document preparation and reporting. Exceptions can be assigned to a responsible person.",
      "Start with one workflow that costs real hours. Extend it when that one is trusted.",
    ],
    outcome: "Routine work becomes easier to manage. People stay on the exceptions.",
    cta: "Request an automation assessment",
  },
  {
    slug: "ai-solutions",
    index: "02",
    nav: "AI solutions",
    title: "AI Solutions & Agent Development",
    headline: "Put artificial intelligence to work.",
    summary:
      "Deploy intelligent assistants, AI-enabled workflows and purpose-built agents that perform defined business tasks.",
    lede: "Artificial intelligence creates value when it performs useful work inside a clearly defined business context — not when it is added because it is available.",
    points: [
      "Custom AI agents for defined tasks",
      "AI-powered customer support",
      "Intelligent document processing",
      "Internal knowledge assistants",
      "AI-assisted business workflows",
      "Human oversight and access controls",
    ],
    paragraphs: [
      "An agent is useful when the task is defined: classify a document, draft a reply from approved knowledge, route a case. We specify the data it may see, what it must refuse, and who checks the output.",
      "If a rule can do the job, we will say so. Intelligence is for the step a rule cannot finish.",
    ],
    outcome: "Intelligence where it changes the outcome. Rules where it does not.",
    cta: "Discuss your AI solution",
  },
  {
    slug: "customer-revenue",
    index: "03",
    nav: "Customer & revenue",
    title: "Customer & Revenue Automation",
    headline: "Turn more enquiries into opportunities.",
    summary:
      "Improve lead handling, customer communication, WhatsApp engagement, follow-ups and service delivery.",
    lede: "Every unanswered message, forgotten follow-up or delayed response is a customer you may not get back.",
    points: [
      "WhatsApp enquiry handling",
      "Lead capture and assignment",
      "Timely, personal follow-up",
      "Booking, confirmation and reminders",
      "Routine service with human escalation",
      "Retention and reactivation",
    ],
    paragraphs: [
      "WhatsApp, the website and the front desk should land in one queue. Assignment, the first reply and the follow-up are scheduled. A person takes over when the conversation leaves the script.",
      "The chat is not a second system. It writes into the record the team already uses to close the sale or the job.",
    ],
    outcome: "Fewer missed enquiries. Follow-up that does not depend on memory.",
    cta: "Improve your customer operations",
  },
  {
    slug: "data-intelligence",
    index: "04",
    nav: "Data & intelligence",
    title: "Data & Business Intelligence",
    headline: "Decide with the information you already have.",
    summary:
      "Transform documents, operational records and disconnected data into useful business information.",
    lede: "Most businesses generate valuable information every day. The hard part is turning it into something a manager can act on.",
    points: [
      "Management dashboards and reporting",
      "Document and data extraction",
      "Cleansing and transformation",
      "Performance monitoring",
      "Joining disconnected sources",
      "Alerts and exception reporting",
    ],
    paragraphs: [
      "The numbers usually exist. They sit in exports, inboxes and half-finished sheets. We join the sources you already have and put the few figures a manager acts on in one place.",
      "Alerts fire on the exception, not on every row. The Monday report should not be a project.",
    ],
    outcome: "A clearer view of the business, without another reporting scramble.",
    cta: "Discuss your intelligence needs",
  },
  {
    slug: "product-engineering",
    index: "05",
    nav: "Product engineering",
    title: "Custom Software & Product Engineering",
    headline: "Build the technology your business needs.",
    summary:
      "Design, develop, integrate and modernise business applications, digital products and industry platforms.",
    lede: "When existing software cannot support the operation or the product you have in mind, custom engineering lets you build something that fits.",
    points: [
      "Business management applications",
      "Web applications and platforms",
      "Industry-specific software",
      "Customer and partner portals",
      "APIs and systems integration",
      "Modernisation of existing tools",
    ],
    paragraphs: [
      "When the operation has outgrown the tools on the shelf, we write the application: the records, the roles, the integrations and the screen a person can finish a task on.",
      "We agree the scope and delivery stages with your team, including what support is needed after launch.",
    ],
    outcome: "Software shaped around the work, not the other way around.",
    cta: "Discuss a product project",
  },
  {
    slug: "ai-adoption",
    index: "06",
    nav: "AI adoption",
    title: "AI Adoption & Digital Transformation",
    headline: "Help your people use technology with confidence.",
    summary:
      "Equip technical and non-technical teams with the skills, tools and support to adopt technology successfully.",
    lede: "Tools do not change a business if the people who run it are left to experiment alone.",
    points: [
      "Practical workshops, not tool tours",
      "Use-case selection with the team",
      "Responsible use and data care",
      "Workflows that survive the training room",
      "Support for technical and non-technical staff",
      "A path from pilot to everyday use",
    ],
    paragraphs: [
      "A workshop that ends in a slide deck does not change Tuesday. We pick one process with the people who run it, put a tool on that process, and agree who owns the result.",
      "Technical and non-technical staff get the same rule: what the system may do, what it must not, and when to stop and ask.",
    ],
    outcome: "A team that can run the new way of working after we leave the room.",
    cta: "Plan an adoption programme",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export type Product = {
  slug: string;
  name: string;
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
    site: "https://virtuemint.com",
  },
  {
    slug: "sleet",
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

export const outcomes = [
  {
    title: "Approvals leave the chat thread",
    text: "The request moves. A person steps in only when the rule says they must.",
  },
  {
    title: "Follow-up has a time, not a memory",
    text: "Enquiries can be brought into a shared queue, assigned to the right person and tracked through follow-up.",
  },
  {
    title: "AI is a step, not a pitch",
    text: "Predictable work stays on rules. Intelligence is added only where it changes the result.",
  },
  {
    title: "Schoolplex starts with one term",
    text: "Results, fees or exams. One module, priced by the size of the school, not by the pupil.",
  },
];

export const faqs = [
  {
    q: "What does Skoorite do?",
    a: "Skoorite Limited automates repeatable business work, applies AI where a defined task needs interpretation, and builds custom software when a packaged tool will not fit. We are based in Lagos and work across Nigeria, Africa and international markets.",
  },
  {
    q: "Do you only sell AI?",
    a: "No. If a rule can do the job, that is what we build. AI is for classification, drafting from approved knowledge, and other steps a fixed rule cannot finish. Custom engineering is for the product the shelf does not have.",
  },
  {
    q: "Which industries do you build for?",
    a: "The products are Schoolplex for schools, Haulpad for small trucking companies, Virtuemint for a specific trade, and Sleet for printed codes. Client work covers the operation that does not fit one of those.",
  },
  {
    q: "How does a project start?",
    a: "Tell us about the process you want to improve. We can discuss the workflow, who is involved and what a practical first step might look like. Use the contact form or write to sales@skoorite.com.",
  },
];

export const industries = ["Schoolplex", "Haulpad", "Virtuemint", "Sleet"];
