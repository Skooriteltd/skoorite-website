# Skoorite website launch-readiness backlog

Reviewed: 24 December 2026. Scope: the website in this repository and its intended production deployment.

This is an implementation and verification backlog, not evidence that a fix has been made. All items are open. **Confirmed** means observed in repository source; **verify** means a risk or condition that requires runtime, production or business confirmation. Rankings, leads and accessibility cannot be guaranteed.

### Implementation progress — 24 December 2026

- **Resend and cPanel update:** The contact form now calls a server-only Resend adapter and offers email/WhatsApp fallbacks on failure. Validation, guarded origins, a honeypot, a per-process burst ceiling, fixed recipient, retry idempotency and mocked provider responses are tested. A standalone Node build starts locally and passes the 16-page checks. Live delivery, independent host/edge abuse controls and cPanel deployment remain blocked; see `docs/cpanel-resend-deployment.md`. A cPanel shell check returned `node: command not found`, and no Node binaries were found at the standard cPanel paths; provider-specific runtime support is unconfirmed.
- **Latest QA:** The standalone Node production build, typecheck and lint pass without lint warnings. The full test command passes: 196 script tests passed and five optional template-fixture checks were skipped; 66 application tests passed. The standalone Node preview passed the 16-page status, canonical, metadata and 404 checks. The build has reported a large initial JavaScript chunk; no field-performance claim is made.
- **LR-11, fixed locally:** Production middleware had replaced route-specific Open Graph metadata with the generic site name. The website now retains its own page metadata, with regression coverage and a check against the production preview. Broken inherited install-manifest and touch-icon links were removed. Share previews on the actual production domain remain untested.
- **LR-03/LR-04, partial browser QA:** The homepage was inspected at 320×568, 375×667, 768×1024, 1024×768 and a 1280×720 desktop viewport. The desktop hero was adjusted so its main action is visible at 1280×720. Mobile menu navigation, product-to-contact context and empty-form validation were checked in the local browser. Real devices, screen readers, zoom, other page layouts and successful submission remain unverified.
- **Deployment target:** The user selected the existing cPanel host. The build now uses Nitro's standalone Node preset, but the host's Node runtime and application manager remain unconfirmed. Complete hosting setup and post-deployment checks before marking cPanel compatibility complete.
- **LR-03, partial:** Service cards no longer stick or consume a full viewport on mobile or short screens. Rendered cross-device verification is still required.
- **LR-04, partial:** Contact fields now expose required and invalid states, associate errors with fields and focus the first invalid field. Keyboard and assistive-technology testing remain open.
- **LR-07, partial:** The service choice defaults to “Not sure yet”, shorter messages are accepted, and changing product/service context remounts the enquiry form. The email-app dependency remains; LR-02 is not complete.
- **LR-06, partial:** Removed an unverified blanket monitoring promise and an unverified assertion that all products are already in market. All other business claims still require owner verification.
- **LR-02, blocked:** An approved email delivery provider, verified sending identity and operational configuration are still needed. The existing form continues to disclose that it opens the visitor's email app; it must not be treated as a delivered enquiry.
- **LR-03, partial:** Primary navigation now links directly to the dedicated solutions, products and approach pages; the mobile menu can scroll on short screens. Browser verification remains open.
- **LR-10 and LR-13, partial:** Removed illustrative product-interface panels and revised selected homepage and service copy to use more specific language and avoid absolute promises. Product availability and capability claims remain subject to LR-06; a rendered editorial review remains open.
- **LR-05, partial:** A dependency-free test verifies sitemap entries against the service and product data, unique slugs, and the format of telephone and WhatsApp links. This does not verify a deployed site or channel ownership.
- **LR-01, update:** `npm ci` subsequently completed and installed the lockfile dependencies, including Vite 8.4.4. `npm ls --depth=0`, typecheck, lint, production build and the full available test suite have since run; the five skipped fixture checks and deployment verification remain open as described above.
- **LR-05, additional verification:** `npm run check:pages -- <origin>` now checks the sitemap URLs for HTTP status, HTML, titles, descriptions, canonical URLs, H1s and `noindex`, plus an unknown route for a 404. Its tests pass with simulated responses. It has not been run against a running deployment and is not a replacement for a browser, crawler, schema validator or Search Console review. Use an intentionally indexable production-equivalent environment; a correctly protected staging environment may report `noindex`.
- **LR-07, correction:** Product enquiries retain the selected product without automatically classifying the visitor as a custom product-engineering lead. End-to-end contact testing remains open.
- **LR-02, partial:** The user selected Resend and `sales@skoorite.com`. The server-side integration is implemented but has not been configured with real credentials or tested for external delivery; fallback links remain available.
- **Browser QA:** The in-app browser opened local development and production previews. The limited viewport and journey checks above do not replace real-device or full end-to-end testing; an earlier attempt to load the public domain reported an HTTP response error.
- **Hosting review:** A subsequent read-only cPanel review confirms that `sales@skoorite.com` is now listed as an unrestricted mailbox. The earlier observation that the mailbox was absent is superseded. External delivery and monitoring have not been tested.

## Priorities and launch decision

- **P0 — launch gate:** complete or explicitly accept a documented business risk before launch.
- **P1 — high:** complete before launch where practical; otherwise assign an owner and dated follow-up.
- **P2 — ongoing:** improve after launch using evidence.

Work in dependency order: LR-01 and LR-02 first; LR-03 through LR-09 before the launch decision; LR-10 through LR-14 alongside them. Do not publish invented claims or personal details. Assign an owner, record evidence and date every completed item.

## Design and copy constraints — apply to all work

These constraints apply to new and revised pages, components, metadata, forms and supporting assets. They supplement the acceptance criteria for every backlog item.

### Design

- Begin with the visitor's task and the information needed to complete it. Give each section a distinct purpose: explain an offer, demonstrate capability, answer a buying question or support an action. Remove sections that merely repeat a promise.
- Preserve a coherent Skoorite identity across pages. Use the existing brand palette and typography deliberately; do not add decorative gradients, glows, blobs, excessive shadows, floating elements or animation to make a page appear modern.
- Use cards, badges, icons and statistics only when they improve comprehension or navigation. Avoid repetitive grids of identical cards, filler metrics, generic logo strips and decorative dashboards.
- Use authentic, approved product imagery, project material or diagrams when they clarify the offer. Do not present fabricated interfaces, stock images as client work, invented logos or decorative AI-generated imagery as evidence.
- Make the layout readable and usable on small screens, with appropriate type scale, spacing, contrast, touch targets and clear focus states. Decorative effects must not obscure content, delay access or impair reduced-motion preferences.
- Each page must have a clear hierarchy and a primary next step appropriate to the visitor's intent. Avoid multiple competing calls to action and long sections that make visitors work to discover the offer.

### Copy

- Write as a knowledgeable person speaking to a prospective client: clear, direct, specific and appropriate to Skoorite's actual audience. Prefer concrete examples and plain language to abstract claims.
- Remove generic technology marketing and filler, including phrases such as “unlock your potential,” “revolutionize your business,” “seamless solutions,” “cutting-edge,” “leverage AI” and “in today's fast-paced world.” Do not substitute similar empty claims.
- Avoid repetitive sentence patterns, lists of three written for rhythm, unnecessary rhetorical questions, exaggerated promises, forced enthusiasm and copy that describes the design rather than the service.
- State what the service or product does, who it helps, what the visitor can expect and what happens next wherever relevant. Use industry terms only when useful, and explain unfamiliar terms.
- Every claim, capability, product status, result, testimonial, client name, statistic and commitment must be supportable and approved under LR-06. Do not invent proof or imply experience that has not been established.
- Write unique, useful titles and descriptions for each page. Include buyer language naturally; do not stuff keywords or create near-duplicate content for search or answer engines.
- Human review must assess accuracy, clarity, tone and usefulness. Do not use an AI-content detector score or claims of “100% human” as an acceptance test.

**Acceptance:** A reviewer can identify the purpose and primary action of each page and section; the design uses no decorative or evidentiary elements prohibited above; copy passes a line-by-line review for specificity, repetition and unsupported claims. Record observed issues and their resolution in the LR-13 review. These checks apply equally to mobile and desktop.

## P0 — launch gates

### LR-01 — Establish a reproducible production build

**Status:** Partially verified. The locked dependencies are installed; development and production previews start; build, typecheck and lint pass. Five optional template-fixture tests were skipped, and the production hosting environment remains unverified.

**Work:** Install dependencies using the lockfile in an appropriate development environment. Run type checking, lint, existing tests and the production build. Check the intended deployment's Node version and install/build commands, including `vercel.json` and the build's database migration step. Avoid running migrations against a production database as part of an unreviewed local test.

**Acceptance:** Clean installation and relevant checks pass; any existing failures are fixed or documented with owner and impact. A production-equivalent deployment starts successfully, serves all intended pages and records its configuration and validation results. Confirm whether the host's `npm install --omit=dev` supports its actual build process rather than assuming it does.

**Evidence:** `package.json`, `vercel.json`; command output and deployment log.

### LR-02 — Deliver enquiries reliably

**Status:** Partially implemented. The form submits to a server-side Resend adapter; a verified sender, private API key, host anti-abuse controls and a real delivery test are still required. A failure offers email and WhatsApp alternatives.

**Work:** Implement a server-side enquiry flow using an approved delivery provider and destination. Preserve product/service context, use server-side validation, protect against abuse, handle timeouts and provider failures, and avoid logging message content or personal details unnecessarily. Keep direct email, call and WhatsApp alternatives available. Provide accurate success and failure messages; success must reflect the provider's accepted submission, not an assumption that an email arrived. Define retention and operational ownership before storing data.

**Acceptance:** Valid test enquiries reach the designated inbox and retain the correct context; invalid submissions are rejected accessibly; delivery failure gives a usable recovery path without a false success message. Verify mobile and desktop, repeated submission handling, provider configuration and a realistic abuse scenario. Confirm the inbox is monitored and escalation ownership is assigned. Document any delivery limitations.

**Dependencies:** Approved inbox/provider and configuration; LR-01. **Evidence:** `src/routes/contact.tsx` and end-to-end delivery logs or test records without personal data.

### LR-03 — Verify responsive design and key journeys

**Status:** Partially verified. Homepage viewport checks and one mobile product-to-enquiry journey were completed as noted above. Full responsive, real-device and end-to-end testing remain open.

**Work:** Inspect home, solutions, a service page, products, a product page, about, approach and contact at 320, 375, 768, 1024 and a wide desktop width, including a short-height viewport. Test navigation, service jumps, product/service-to-contact context and the complete enquiry journey. Check touch targets, overflow, overlapping content, text wrapping and visibility of primary actions. Test zoom and increased text size. Replace or simplify the sticky service stack at affected breakpoints if it obstructs content or causes excessive navigation effort.

**Acceptance:** No clipped or inaccessible content, unintended horizontal page scrolling, obstructed controls or dead ends at tested sizes; all main actions and form feedback remain usable. Record viewport, browser and result, and include real-device checks on representative iOS and Android browsers where available. Do not claim universal device compatibility from a finite test matrix.

**Dependencies:** LR-01; LR-02 for the full enquiry journey. **Evidence:** `src/components/home/home-page.tsx`, `src/styles.css`, browser test record and screenshots.

### LR-04 — Complete accessibility checks and correct form errors

**Status:** Partially implemented / verify. Invalid controls now expose `aria-describedby` and `aria-invalid`; full accessibility has not been tested.

**Work:** Associate errors with their controls and expose invalid and required states. Provide a useful error summary or focus management and announce submission outcomes. Audit keyboard navigation, focus visibility, mobile dialog focus/close behavior, semantic landmarks, heading order, color contrast, zoom and reduced motion. Use automated scans as a supplement to manual and screen-reader checks.

**Acceptance:** A keyboard and screen-reader user can navigate, identify and correct each invalid field, submit and understand the result; focus remains visible and is not trapped unexpectedly. Document the tested browsers and assistive technology, automated findings and resolution or justified exceptions.

**Dependencies:** LR-02, LR-03. **Evidence:** `src/routes/contact.tsx`, `src/components/site/chrome.tsx`, accessibility test record.

### LR-05 — Verify the production domain, crawlability and indexing setup

**Status:** Verify. Canonicals, robots directives and sitemap use `https://www.skoorite.com`; the actual production domain, redirects and indexing are unverified.

**Work:** Confirm the canonical host with the business. Verify HTTPS and redirects from alternate hosts and HTTP without loops. On the production-equivalent deployment, crawl every sitemap URL and representative unknown URLs; inspect HTTP status, server-delivered content, unique title/description, self-consistent canonical, indexability, internal links and sitemap inclusion. Check that unknown routes return a real 404. Prevent staging and preview environments from being indexed without blocking resources required to render production pages. Verify the correct Search Console property and submit the sitemap after production launch.

**Acceptance:** Intended canonical URLs resolve and render correctly; alternate URLs redirect appropriately; sitemap contains only intended canonical, indexable pages; 404s and preview indexing behave as intended. Save a crawl report and Search Console verification/submission record. Indexing and ranking remain subject to search engines.

**Dependencies:** LR-01 and approved domain; Search Console access for submission. **Evidence:** `src/lib/seo.ts`, `public/robots.txt`, `public/sitemap.xml`, deployment checks.

### LR-06 — Verify contact channels and public claims

**Status:** Verify. Contact details and product/service claims are present in the repository; their current operational and commercial accuracy has not been independently confirmed.

**Work:** Confirm the mailbox, both telephone numbers, WhatsApp ownership and monitoring, legal name and registration, service area, product status and contact escalation. Have the responsible owner verify every consequential promise, including monitoring terms, Schoolplex trial, pricing basis and offline CBT, and product capabilities. Correct or qualify unsupported claims across visible pages, metadata, structured data and `llms.txt`.

**Acceptance:** Each channel has been tested by an authorized operator; every material claim has an accountable approver or supporting source and is consistent across site surfaces. Record approval dates and corrections. Do not add unverified clients, results, addresses, testimonials or guarantees.

**Evidence:** `src/data/content.ts`, `src/components/home/home-page.tsx`, `src/lib/seo.ts`, `public/llms.txt`.

## P1 — conversion, trust and search quality

### LR-07 — Reduce enquiry friction

**Status:** Partially implemented / verify. The form defaults the service choice to “Not sure yet” and accepts shorter messages; the effect on abandonment has not been measured.

**Work:** Review required fields against the minimum needed to follow up. Make the primary action and what happens next clear; add a response expectation only if the team can meet it. Preserve relevant product and service context without forcing visitors to classify their need incorrectly. Check that context updates correctly during client-side navigation, not just on initial page load.

**Acceptance:** A visitor can enquire with only necessary information, understand the next step and submit successfully from each service and product route. Product/service attribution remains accurate on direct load, navigation and retry. Field requirements and success language match the implemented process.

**Dependencies:** LR-02. **Evidence:** `src/routes/contact.tsx`, service and product CTA journey tests.

### LR-08 — Add substantiated evidence of capability

**Status:** Confirmed content gap. The reviewed company and service content provides limited visible project evidence, verifiable client references or team credentials.

**Work:** Collect approved examples and create concise project/product stories stating the problem, Skoorite's actual role, solution and verified outcome. Add relevant team experience and product screenshots or demonstrations where appropriate. Seek permission before naming clients or quoting testimonials. If client examples are unavailable, present product work accurately and avoid implying that it is client work.

**Acceptance:** Priority landing pages link to relevant, independently supportable proof; names, figures, permissions and ownership are documented. No fabricated outcomes or implied endorsements.

**Dependencies:** Business-approved source material and permissions. **Evidence:** `src/routes/about.tsx`, service/product pages and approvals.

### LR-09 — Establish conversion measurement and privacy disclosures

**Status:** Verify. No analytics or conversion-event implementation was found in reviewed site source; host-level tooling may exist.

**Work:** Inventory existing deployment analytics, agree on a measurement provider and event definitions, and instrument page journeys, enquiry submissions, confirmed provider acceptance, WhatsApp, telephone and product/service enquiries as appropriate. Exclude message contents and other personal data from event payloads. Assess required privacy disclosures, consent and retention with the business for actual tools and operating jurisdictions; publish accurate information as needed.

**Acceptance:** Test events appear once with correct source/context and no personal data; failed submissions are distinguishable from accepted enquiries; definitions and dashboard ownership are documented. Confirm consent and disclosure behavior against the selected implementation. Do not infer real leads or delivered emails solely from a click.

**Dependencies:** LR-02 and selected provider. **Evidence:** event specification, test results and published disclosures where applicable.

### LR-10 — Improve buyer-focused service and product pages

**Status:** Verify / improvement. Dedicated pages exist, but competitiveness and buyer-language coverage have not been researched or validated.

**Work:** Research intended audiences, commercial search intent and competitors for priority services and products. Improve each page with a specific offer, suitable customer, problem, scope, realistic example, delivery/implementation expectations, relevant evidence and a clear next action. Explain what is available now versus by request. Link related services, products and proof where helpful. Use natural language; avoid manufacturing separate near-duplicate pages for keyword variations.

**Acceptance:** Each priority page answers the buyer's main questions and has a distinct purpose and CTA. Claims are approved under LR-06; useful research and content decisions are recorded. Review first-screen clarity at the LR-03 viewport sizes.

**Dependencies:** LR-06 and LR-08. **Evidence:** `src/data/content.ts`, `src/routes/solutions/`, `src/routes/products_.$slug.tsx` and research notes.

**Initial market review, 24 December 2026:** [GDI System Solutions](https://www.gdisystemsolutionsltd.com/our-services/business-process-automation/) lists workflow examples such as HR, approvals and customer enquiries. [Orbs Technologies](https://www.orbstechs.com/) presents sector-specific examples and answers common cost questions. [Evotekra](https://www.evotekra.com/) presents a portfolio alongside its services. These pages illustrate useful buyer-facing approaches, not independent evidence of the companies' results. For Skoorite, prioritize concrete workflow examples, credible product evidence and a clear project starting point; validate search demand and competition with Search Console or a keyword research source before making volume or ranking claims. Do not copy competitors' content or claims.

### LR-11 — Validate structured data and social previews

**Status:** Partially verified. Production-preview metadata is preserved and passes local route checks. Structured-data validation and public share previews remain open.

**Work:** Inspect server-rendered JSON-LD on representative pages and validate supported rich-result types with Google's tools and general schema syntax separately. Align every claim and URL with visible, approved content. Check page titles, descriptions, Open Graph image dimensions and share previews. Consider distinct, accurate product share images when assets exist. Do not add unsupported ratings, prices, addresses or schema solely to seek rich results.

**Acceptance:** No material markup errors or misleading claims on tested pages; share previews render correctly with the intended canonical URL and image. Record any unsupported schema or rich-result eligibility limits. FAQ markup does not guarantee an FAQ rich result.

**Dependencies:** LR-05 and LR-06. **Evidence:** `src/lib/seo.ts`, route JSON-LD, rendered HTML and validation results.

### LR-12 — Set a performance baseline

**Status:** Verify. No lab or field performance measurements were collected. External Google Fonts and client-side dependencies merit measurement, not an assumed failure.

**Work:** Run reproducible mobile and desktop Lighthouse/PageSpeed tests on representative production-equivalent pages and examine network and bundle costs. Measure actual Core Web Vitals in field data when enough eligible traffic exists. Investigate slow rendering, font behavior, layout shifts, JavaScript and network costs; prioritize measured problems on realistic connections and devices.

**Acceptance:** Record URLs, conditions, dates and before/after measurements; resolve material regressions and assign remaining issues. Evaluate field LCP, INP and CLS at the 75th percentile when sufficient data exists. Do not present lab results as field performance or promise rankings based on a score.

**Dependencies:** LR-01 and a production-equivalent deployment. **Evidence:** `src/routes/__root.tsx`, test reports and field-data source.

### LR-13 — Review visual hierarchy and copy in the rendered site

**Status:** Verify. The code defines a visual direction, but actual layout, quality and readability were not reviewed in a browser.

**Work:** Evaluate the first screen, brand consistency, hierarchy, spacing, contrast and visual rhythm across the LR-03 matrix. Check that a buyer can understand the offer and find the next action quickly. Remove redundant or vague language; make the offer, intended audience and next step concrete. Retain brand character and use genuine product or project imagery only where it adds information.

**Acceptance:** Reviewed desktop and mobile screenshots and interaction notes show a coherent, readable experience; every page and section meets the design and copy constraints above; priority copy is accurate, specific and consistent with approved claims. Record and resolve observed defects rather than relying on source-code assumptions.

**Dependencies:** LR-03 and LR-06. **Evidence:** screenshots and annotated review.

### LR-14 — Establish launch ownership and release evidence

**Status:** Verify. No launch sign-off or operational monitoring was established in this review.

**Work:** Assign accountable owners for website deployment, enquiries, content approval, monitoring and search reporting. Confirm support access and rollback procedure. Keep a release checklist and record outstanding risks with an owner, mitigation and target date.

**Acceptance:** LR-01 through LR-06 have passed or received explicit documented business risk acceptance. Owners approve the production release based on current evidence; test the deployed site again after release. No P0 is silently marked complete when evidence or access is missing.

**Dependencies:** LR-01 through LR-06; LR-07 through LR-13 assessed. **Evidence:** release checklist, approvals and post-deployment smoke test.

## P2 — ongoing improvement

### LR-15 — Review search and conversion performance

**Status:** Open. Baselines are unavailable until measurement and production access are in place.

**Work:** Regularly review indexing, search queries, landing-page engagement, verified enquiries and Core Web Vitals. Investigate high-intent pages with weak results and prioritize changes using evidence. Maintain the sitemap and content as offerings evolve.

**Acceptance:** An owner reviews a dated baseline and subsequent trends, records actions and outcomes, and distinguishes enquiries from clicks. Do not promise search position or AI citations.

**Dependencies:** LR-05, LR-09 and LR-12.

## Search and answer-engine guardrails

- Useful, original, verifiable content and a crawlable site take precedence over speculative AI-search tactics.
- `llms.txt` is optional; Google states that it does not use the file for Google Search or its generative features. Maintain it only if useful and accurate for other consumers.
- Structured data must reflect visible content and does not guarantee rich results or citations. Google limits FAQ rich results to eligible authoritative government and health sites.
- References: [Google AI features and your website](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [FAQ rich result changes](https://developers.google.com/search/blog/2023/08/howto-faq-changes), [Core Web Vitals](https://web.dev/articles/defining-core-web-vitals-thresholds).

## Review boundaries

No browser, actual device, live deployment, inbox delivery, analytics, Search Console, ranking or field-performance verification was completed in the original review. The earlier `docs/seo-aeo-review.md` contains historical findings and a subsequent status table; do not reopen items it marks fixed without checking the current implementation. This backlog tracks the remaining issues and verification work.
