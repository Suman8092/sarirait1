// Service hierarchy: group -> service -> offerings (-> included components).
// Offerings, processes and FAQs per service come from sarirait.com (service-content.json).
// The short "what / why / value" copy summarises those pages in plain language.
import fs from 'node:fs';

const content = JSON.parse(fs.readFileSync(new URL('./service-content.json', import.meta.url), 'utf8'));

// Light clean-up of the scraped text
const fix = (s) =>
  String(s || '')
    .replace(/\s*\((?:Google, Sony, Visa|IBM, HP, HBO|Apple)\)/g, '')
    .replace(/logistics \(Twitter\/X bird, Target\), /, '')
    .replace('seasonal promotional promotions', 'seasonal promotions')
    .replace(/&rarr;/g, '→');

export const groups = [
  {
    key: 'design', name: 'Designing', label: 'Brand & creative', color: 'var(--g1)',
    line: 'Brand identity, print, packaging and video.',
    lede: 'How your business looks, everywhere it shows up.',
    what: 'Designing is our creative studio. It covers your brand identity and every place it appears: printed material, product packaging, the website and video. The aim is one consistent look that people recognise and trust.',
    why: [
      { t: 'First impressions are visual', d: 'People decide whether a business looks credible long before they read about it.' },
      { t: 'Consistency saves money', d: 'With a clear identity system, every new brochure, post or pack is faster to produce.' },
      { t: 'Physical media must be exact', d: 'Print and packaging go to a factory. The files have to be right the first time.' },
    ],
    facts: [
      { k: 'Turnaround', v: '3–7 days for individual collateral, 3–5 weeks for a full identity system' },
      { k: 'You receive', v: 'Vector masters (AI, EPS, SVG, INDD, PSD), press-ready PDFs and web-ready assets' },
      { k: 'Ownership', v: 'Full commercial intellectual property on delivery' },
    ],
    process: [
      { title: 'Brand and market discovery', desc: 'We study your market position, competitors, audience and brand architecture.' },
      { title: 'Concepts and design systems', desc: 'Insights become a modular identity system, layout grids and physical assets.' },
      { title: 'Production and prepress', desc: 'Exact colour calibration (ISO CMYK, Pantone) and assets optimised for every resolution.' },
      { title: 'Guidelines and handoff', desc: 'Brand guidelines, direct coordination with print vendors and organised master files.' },
    ],
    faqs: [
      { q: 'How do you keep visuals consistent across print and digital?', a: 'We build identity manuals and design tokens that specify typography hierarchies, RGB/CMYK/Pantone colour translations, clear-space rules and sub-brand architecture.' },
      { q: 'What deliverables are included with design projects?', a: 'Vector master source files (AI, EPS, SVG, INDD, PSD), press-ready PDF/X files with bleeds, web-optimised asset libraries and full commercial IP ownership.' },
      { q: 'Can you coordinate with our printer or packaging manufacturer?', a: 'Yes. Our production specialists work directly with offset, digital, packaging and signage vendors to approve proofs, check dielines and confirm manufacturing accuracy.' },
      { q: 'What is the standard turnaround time?', a: 'From 3–7 days for individual collateral to 3–5 weeks for a complete multi-touchpoint brand identity system.' },
    ],
  },
  {
    key: 'develop', name: 'Innovate', label: 'Websites & apps', color: 'var(--g2)',
    line: 'Websites, web applications, online stores and mobile apps.',
    lede: 'Websites and software, built to modern engineering standards.',
    what: 'Innovate is our development team. We build corporate websites, custom web applications, e-commerce stores and iOS and Android apps, choosing the stack for each project: React, Next.js, Node.js, Python/Django, PHP/WordPress/WooCommerce, Flutter, Kotlin or Swift, hosted on AWS or GCP.',
    why: [
      { t: 'Your product lives online', d: 'Customers judge your business by how fast and how clearly your site or app works.' },
      { t: 'Software should fit the business', d: 'Custom builds follow your workflow instead of forcing you into someone else’s.' },
      { t: 'Security is not optional', d: 'Every build is tested for responsiveness, SSL, OWASP hardening and Core Web Vitals.' },
    ],
    facts: [
      { k: 'Stack', v: 'React, Next.js, Node.js, Django, WordPress/WooCommerce, Flutter, Kotlin, Swift' },
      { k: 'You receive', v: 'Source code repositories, databases, documentation and IP rights' },
      { k: 'After launch', v: 'Monthly maintenance retainers: security patches, uptime monitoring, fixes and features' },
    ],
    process: [
      { title: 'Technical scoping and architecture', desc: 'System design, database schema, API contracts and choice of technology stack.' },
      { title: 'Wireframes and prototypes', desc: 'High-fidelity Figma prototypes, responsive user journeys, WCAG 2.1 accessibility and design sign-off.' },
      { title: 'Sprint-based engineering', desc: 'Modular code, unit and integration tests, automated CI/CD pipelines and security audits.' },
      { title: 'Deployment and maintenance', desc: 'Zero-downtime cloud deployment, DNS, database replication and continuous monitoring.' },
    ],
    faqs: [
      { q: 'What technology stacks do you use?', a: 'We choose per project: React, Next.js, Node.js, Python/Django, PHP/WordPress/WooCommerce, Flutter, Kotlin, Swift, and cloud infrastructure on AWS and GCP.' },
      { q: 'Are your websites and apps responsive and secure?', a: 'Yes. Every build goes through multi-device testing, SSL encryption, OWASP security hardening, rate limiting and Core Web Vitals optimisation.' },
      { q: 'Do we own the source code?', a: 'Yes. After final milestone approval, the full source code, databases, documentation and IP rights are transferred to your organisation.' },
      { q: 'Do you offer ongoing maintenance?', a: 'We offer monthly maintenance retainers covering security patching, uptime monitoring, bug fixes, feature enhancements and server administration.' },
    ],
  },
  {
    key: 'growth', name: 'Growth', label: 'Marketing', color: 'var(--g3)',
    line: 'Google Ads, social media, lead generation and email marketing.',
    lede: 'Campaigns that bring in customers, with every result tracked.',
    what: 'Growth is our performance marketing team. We plan and run campaigns on Google, Meta, LinkedIn and email, build the landing pages and funnels behind them, and track every lead back to the channel that produced it.',
    why: [
      { t: 'Great products still need demand', d: 'Without a steady flow of visitors and leads, growth depends on luck and referrals.' },
      { t: 'Budgets need accountability', d: 'Attribution shows which campaigns produce revenue and which only produce clicks.' },
      { t: 'Channels work better together', d: 'Ads, landing pages, email and CRM should hand prospects to each other without gaps.' },
    ],
    facts: [
      { k: 'Measurement', v: 'GA4, server-side conversion APIs and Looker Studio dashboards for CPA, CPL and ROAS' },
      { k: 'First results', v: 'Paid search and social typically start producing leads within 48–72 hours of launch' },
      { k: 'Ad spend', v: 'You keep direct billing with Google, Meta and LinkedIn for full transparency' },
    ],
    process: [
      { title: 'Market audit and ideal customer profile', desc: 'Search demand, competitor ads, target personas and your baseline conversion rates.' },
      { title: 'Creative and funnel build', desc: 'Landing pages, ad copy, visual assets and lead magnet workflows designed to convert.' },
      { title: 'Launch and tracking', desc: 'Pixel setup, server-side conversion tracking, bid strategy and audience segmentation.' },
      { title: 'Testing and scaling', desc: 'Systematic A/B tests, landing page optimisation, lower acquisition cost and budget scaling.' },
    ],
    faqs: [
      { q: 'How do you measure campaign performance and ROI?', a: 'We use multi-touch attribution, Google Analytics 4, server-side conversion APIs and Looker Studio dashboards showing CPA, CPL, ROAS and pipeline revenue in real time.' },
      { q: 'What is the difference between paid ads and lead generation?', a: 'Paid ads focus on media buying across Google and Meta. Lead generation is an end-to-end system with landing pages, lead magnets, automated scoring and CRM routing.' },
      { q: 'How quickly will we see results?', a: 'Paid search and social campaigns usually start bringing qualified traffic and leads within 48–72 hours, with performance improving through optimisation over 30–90 days.' },
      { q: 'Who pays the ad platforms?', a: 'You keep direct billing with Google, Meta and LinkedIn for full financial transparency. We manage strategy, execution and optimisation.' },
    ],
  },
  {
    key: 'systems', name: 'Applications & Systems', label: 'Business software', color: 'var(--g4)',
    line: 'CRM, ERP, billing, school management, real estate and B2B platforms.',
    lede: 'The software that runs your business day to day.',
    what: 'Applications & Systems is where we build operational software: CRMs, ERPs, billing engines, school management systems, real estate platforms and B2B portals. Each one is adapted to your own workflows, approval chains and reports.',
    why: [
      { t: 'Spreadsheets stop scaling', d: 'When work lives in sheets and chat threads, errors and delays multiply with every new hire.' },
      { t: 'Departments need shared data', d: 'Sales, accounts, stores and management should see the same numbers at the same time.' },
      { t: 'Your process is your edge', d: 'Custom fields, approval hierarchies and dashboards match the way you already work.' },
    ],
    facts: [
      { k: 'Security', v: 'AES-256 at rest, TLS 1.3 in transit, role-based access, 2FA, daily encrypted backups, audit logs' },
      { k: 'Integrations', v: 'REST/GraphQL APIs, payment gateways, QuickBooks, Xero, Tally, Zapier, Twilio, WhatsApp Business' },
      { k: 'Training', v: 'Role-specific video modules, illustrated manuals, sandbox environments and live Q&A' },
    ],
    process: [
      { title: 'Process mapping and gap analysis', desc: 'Stakeholder workshops to map current workflows, data, pain points and integration needs.' },
      { title: 'Architecture and customisation', desc: 'Custom data schemas, role-based access, approval matrices and third-party API hooks.' },
      { title: 'Migration, integration and testing', desc: 'Legacy records cleaned and migrated, workflows configured and validated with key users.' },
      { title: 'Rollout, training and support', desc: 'Department-by-department go-live, video SOPs, admin training and post-launch support.' },
    ],
    faqs: [
      { q: 'Can the software match our exact workflows?', a: 'Yes. Our business systems are custom or purpose-built modular platforms. We adapt data models, approval hierarchies, custom fields and dashboards to your standard operating procedures.' },
      { q: 'How is our data kept secure?', a: 'AES-256 encryption at rest, TLS 1.3 in transit, role-based access control, two-factor authentication, automated daily encrypted backups and audit logging.' },
      { q: 'Can it integrate with our existing tools?', a: 'Yes. Our systems provide REST/GraphQL APIs and connectors for payment gateways, QuickBooks, Xero, Tally, Zapier, Twilio, WhatsApp Business and legacy databases.' },
      { q: 'What training do our staff get?', a: 'Role-specific video training, illustrated admin manuals, interactive sandbox environments and live Q&A sessions for department heads.' },
    ],
  },
];

const S = (slug, group, o) => ({ slug, group, ...o });

export const services = [
  S('website-design', 'develop', {
    name: 'Website Design & Development', short: 'Website Design', also: 'design',
    tags: ['UI/UX research', 'Figma prototypes', 'Custom CMS', 'SEO-ready'],
    lede: 'Websites that load fast, read clearly and turn visitors into enquiries.',
    what: 'We plan, design and build websites, from a single campaign landing page to a multi-page corporate site with a CMS your team can edit. Design and code come from the same team, so what you approve in Figma is what goes live.',
    why: [
      { t: 'Your website is the first meeting', d: 'Most clients visit your site before they contact you. It has to explain what you do in seconds.' },
      { t: 'Speed affects sales', d: 'Slow pages lose visitors on mobile networks and rank lower in search results.' },
      { t: 'Your team should be able to update it', d: 'A modular CMS lets marketing publish pages and posts without touching code.' },
    ],
    value: ['A structure built around what your customers look for', 'Layouts tested on real phones, tablets and desktops', 'On-page SEO foundations from day one', 'Forms connected to your CRM or inbox', '30 days of post-launch warranty support'],
  }),
  S('logo-branding', 'design', {
    name: 'Logo & Branding', short: 'Logo & Branding',
    tags: ['Vector marks', 'Brand guidelines', 'Typography'],
    lede: 'A mark people recognise, and the rules that keep it consistent everywhere.',
    what: 'Branding is your logo and everything around it: colours, typography, icon style and the guidelines that tell any designer or printer how to use them. We design the mark, test it from favicon to billboard size, and hand over a complete asset kit.',
    why: [
      { t: 'Recognition takes repetition', d: 'Customers remember brands that look the same everywhere they meet them.' },
      { t: 'Trust is visual', d: 'A professional identity signals that the business behind it is reliable.' },
      { t: 'Teams need rules', d: 'Guidelines stop every new designer, printer or agency from reinventing your look.' },
    ],
    value: ['Three distinct design directions to choose from', 'A mark tested from 16px favicon to billboard', 'Master files in AI, EPS, SVG, PDF and PNG', 'A brand guideline handbook', 'Full IP ownership'],
  }),
  S('print-design', 'design', {
    name: 'Print Design', short: 'Print Design',
    tags: ['Brochures', 'Event banners', 'Press-ready'],
    lede: 'Brochures, stationery and signage, prepared properly for the press.',
    what: 'Print design is everything your brand puts on paper and fabric: business cards, brochures, catalogues, banners, letterheads and invitations. We design the layout and prepare files the printer can run without surprises: correct bleed, colour profile and resolution.',
    why: [
      { t: 'Print is permanent', d: 'A mistake on a 5,000-copy run is expensive. Files must be checked before they reach the press.' },
      { t: 'People keep what they can hold', d: 'A well-made brochure or card stays on the desk long after an email is deleted.' },
      { t: 'Colour shifts from screen to paper', d: 'Brand colours need CMYK and Pantone matching to look right in print.' },
    ],
    value: ['Press-ready PDF/X files with bleeds and crop marks', 'CMYK and Pantone colour matching', 'Paper stock and finishing advice', 'Proof approval directly with your printer'],
  }),
  S('packaging-product-design', 'design', {
    name: 'Packaging & Product Design', short: 'Packaging Design',
    tags: ['Retail packaging', 'Dielines', '3D mockups'],
    lede: 'Packaging that survives shipping and still stands out on the shelf.',
    what: 'We design boxes, labels, pouches, bottles and display units, from the structural dieline to the artwork on every panel. Before anything is manufactured, you see photorealistic 3D renders of the finished pack.',
    why: [
      { t: 'The shelf is a five-second decision', d: 'Packaging has to be recognised and understood at a glance.' },
      { t: 'Structure matters as much as graphics', d: 'A pack has to fit the product, protect it and fold correctly on the factory line.' },
      { t: 'Labels carry legal weight', d: 'Regulatory panels, barcodes and nutrition tables follow the rules of each market.' },
    ],
    value: ['Custom dielines, or artwork built to your manufacturer’s dieline', 'Photorealistic 3D renders for your store and pitch decks', 'Labelling layouts for FSSAI, FDA, EU and UK rules', 'Separated foil, emboss and varnish layers'],
  }),
  S('video-production', 'design', {
    name: 'Video Production', short: 'Video Production',
    tags: ['Motion graphics', 'Brand films', 'Social reels'],
    lede: 'Brand films, explainers and reels, from script to final export.',
    what: 'We produce live-action and animated video: brand films, ads, product demos, explainer animations, customer testimonials and short-form social content. Our team handles the script, storyboard, filming or animation, edit, colour and sound.',
    why: [
      { t: 'Video explains faster', d: 'A 60-second explainer can do the work of a page of text.' },
      { t: 'Social platforms favour video', d: 'Reels, Shorts and vertical video reach more people than static posts.' },
      { t: 'One production, many uses', d: 'A single shoot can be cut for your website, your ads and every social format.' },
    ],
    value: ['Scripts and storyboards approved before production', 'Exports in 16:9, 9:16 and 1:1', 'Professional voiceover and licensed music', 'Full copyright of the final masters'],
  }),
  S('web-applications', 'develop', {
    name: 'Web Applications', short: 'Web Applications',
    tags: ['React / Node', 'SaaS architecture', 'Cloud scalable'],
    lede: 'Portals, dashboards and SaaS products that run in the browser.',
    what: 'A web application does work rather than just showing information. Client portals, admin panels, booking systems, analytics dashboards and multi-tenant SaaS platforms are all web applications. We design the data model, build the interface and APIs, and deploy to the cloud.',
    why: [
      { t: 'Spreadsheets stop scaling', d: 'When a process lives in email threads and sheets, errors and delays multiply.' },
      { t: 'Off-the-shelf tools rarely fit', d: 'Custom software follows your workflow instead of the other way round.' },
      { t: 'Customers expect self-service', d: 'Portals let clients check status, download invoices and raise tickets on their own.' },
    ],
    value: ['Secure login, role-based access and audit trails', 'APIs that connect to your CRM or ERP', 'Automated testing and CI/CD deployment', 'Full source code and IP handed over'],
  }),
  S('ecommerce-development', 'develop', {
    name: 'E-commerce Development', short: 'E-commerce',
    tags: ['WooCommerce', 'Payment gateways', 'Fast checkout'],
    lede: 'Online stores with a quick checkout, from D2C brands to B2B wholesale.',
    what: 'We build online stores on WooCommerce, Shopify or a custom stack: catalogue, cart, checkout, payment gateways, shipping rules and inventory sync. We also build marketplaces, subscription stores and stores that sell digital downloads.',
    why: [
      { t: 'Customers buy where it is easy', d: 'Every extra step at checkout loses buyers, especially on mobile.' },
      { t: 'Your store never closes', d: 'An online shop sells to customers in every city and time zone.' },
      { t: 'Operations need to connect', d: 'Orders, stock and invoices should flow into your other systems without retyping.' },
    ],
    value: ['A mobile-first storefront and checkout', 'Payment gateways and digital wallets', 'Abandoned-cart recovery flows', 'Migration of products, customers and orders'],
  }),
  S('mobile-apps', 'develop', {
    name: 'Mobile App Development', short: 'Mobile Apps',
    tags: ['Flutter / native', 'Cross-platform', 'Offline sync'],
    lede: 'iOS and Android apps that feel smooth and keep working offline.',
    what: 'We design and develop apps for iPhone and Android, natively in Swift and Kotlin or cross-platform with Flutter and React Native. We also build the backend, handle App Store and Play Store submission, and monitor the app after launch.',
    why: [
      { t: 'Your customers live on their phones', d: 'An app keeps your service one tap away.' },
      { t: 'Notifications bring people back', d: 'Apps can remind, alert and re-engage in ways a website cannot.' },
      { t: 'Field teams need tools', d: 'Staff can scan, sign and report from the app, even without a connection.' },
    ],
    value: ['Native or cross-platform, matched to your goals', 'Offline mode with data sync', 'App Store and Google Play submission', 'Post-launch crash and usage monitoring'],
  }),
  S('google-ads', 'growth', {
    name: 'Google Ads', short: 'Google Ads',
    tags: ['Search & PMax', 'Keyword bidding', 'ROAS tracking'],
    lede: 'Search, Shopping, YouTube and app campaigns that reach people ready to buy.',
    what: 'Google Ads puts your business in front of people at the moment they search for what you sell. We set up and manage Search, Display, Shopping, Performance Max, YouTube and app campaigns, with conversion tracking that shows what each campaign returns.',
    why: [
      { t: 'The intent is already there', d: 'Someone searching for your service is already looking to buy.' },
      { t: 'Wasted spend adds up', d: 'Without negative keywords and bid control, budgets drain on irrelevant clicks.' },
      { t: 'You need proof', d: 'Proper tracking ties clicks to leads and sales, not just impressions.' },
    ],
    value: ['Keyword research and campaign structure', 'Ad copy and dedicated landing pages', 'Server-side conversion tracking', 'Weekly search-term pruning and bid optimisation', 'Direct billing between you and Google'],
  }),
  S('social-media-marketing', 'growth', {
    name: 'Social Media Marketing', short: 'Social Media',
    tags: ['Meta & LinkedIn', 'Content strategy', 'Community'],
    lede: 'Content, community and paid campaigns across Meta, LinkedIn and YouTube.',
    what: 'We plan, design and publish your social content, manage comments and messages, and run paid campaigns on Facebook, Instagram, LinkedIn, YouTube and other platforms. Reports connect that activity to leads and sales, not just likes.',
    why: [
      { t: 'Your customers scroll every day', d: 'Social media is where many buyers first discover a brand.' },
      { t: 'Consistency builds trust', d: 'An active, well-designed profile shows the business is alive and responsive.' },
      { t: 'Paid social targets precisely', d: 'Ads can reach people by role, interest or behaviour, on a budget you control.' },
    ],
    value: ['A monthly content calendar for your approval', 'Reels, carousels and motion graphics', 'Daily comment and DM monitoring', 'Dashboards tracking leads and acquisition cost'],
  }),
  S('lead-generation', 'growth', {
    name: 'Lead Generation', short: 'Lead Generation',
    tags: ['B2B funnels', 'Landing pages', 'Lead scoring'],
    lede: 'Funnels that bring in enquiries, qualify them and hand them to sales.',
    what: 'Lead generation is a system, not a single campaign. We build the landing pages, lead magnets, outreach sequences and scoring rules that turn traffic into qualified enquiries, then route each one to the right person in your CRM.',
    why: [
      { t: 'Sales needs a steady pipeline', d: 'Relying on referrals alone makes growth unpredictable.' },
      { t: 'Not every lead is ready', d: 'Scoring separates people who want a demo from people who are just browsing.' },
      { t: 'Speed wins deals', d: 'Instant alerts mean a new enquiry is answered while interest is high.' },
    ],
    value: ['Fast-loading landing pages', 'Lead magnets such as calculators and assessments', 'Scoring, enrichment and CRM routing', 'Instant alerts to your sales team'],
  }),
  S('email-marketing', 'growth', {
    name: 'Email Marketing', short: 'Email Marketing',
    tags: ['Automated drips', 'Segmentation', 'Deliverability'],
    lede: 'Automated emails that welcome, nurture and bring customers back.',
    what: 'We design and automate your email programme: welcome sequences, newsletters, B2B nurture drips, abandoned-cart flows and transactional emails. We also fix the technical side, so your emails land in the inbox instead of spam.',
    why: [
      { t: 'You own your list', d: 'Unlike social followers, your email list is not controlled by an algorithm.' },
      { t: 'Automation works around the clock', d: 'A good flow sends the right message at the right moment, every time.' },
      { t: 'Deliverability decides everything', d: 'The best email is worthless if it lands in spam.' },
    ],
    value: ['Customer journey mapping and segmentation', 'Responsive templates tested across email clients', 'Domain authentication and list hygiene', 'A/B tests on subject lines and content'],
  }),
  S('crm-solutions', 'systems', {
    name: 'CRM Solutions', short: 'CRM',
    tags: ['Sales pipeline', 'Activity tracking', 'Customer profiles'],
    lede: 'One place for every lead, deal and customer conversation.',
    what: 'A CRM keeps track of every prospect and customer: who they are, what they bought, what was said and what happens next. We build custom CRMs or tailor existing platforms, with pipelines, automated follow-ups, helpdesk ticketing and sales reports.',
    why: [
      { t: 'Leads fall through the cracks', d: 'Without a shared system, follow-ups depend on memory and sticky notes.' },
      { t: 'Managers need visibility', d: 'A pipeline view shows which deals are moving and which have stalled.' },
      { t: 'Customers expect to be remembered', d: 'Everyone sees the full history before they pick up the phone.' },
    ],
    value: ['Pipelines that match your sales stages', 'Automated reminders, email, WhatsApp and SMS alerts', 'Migration of old spreadsheets and notes', 'Role-based access, on desktop and mobile'],
  }),
  S('erp-solutions', 'systems', {
    name: 'ERP Solutions', short: 'ERP',
    tags: ['Inventory control', 'Multi-branch', 'Audit trails'],
    lede: 'Finance, inventory, purchasing, production and HR in one connected system.',
    what: 'An ERP replaces separate tools for each department with one platform that shares the same data. We map your processes, then build or configure modules for accounting, inventory, procurement, manufacturing, payroll and reporting.',
    why: [
      { t: 'Data lives in silos', d: 'When stores, accounts and production use different tools, the numbers never match.' },
      { t: 'Growth adds complexity', d: 'More branches, warehouses and staff make manual coordination impossible.' },
      { t: 'Decisions need live numbers', d: 'Leadership needs today’s stock and cash position, not last month’s report.' },
    ],
    value: ['Modules configured around your real workflow', 'Multi-branch and multi-warehouse tracking', 'Migration from legacy systems', 'Staff training with video SOPs'],
  }),
  S('billing-systems', 'systems', {
    name: 'Billing Systems', short: 'Billing',
    tags: ['Recurring invoicing', 'GST compliant', 'Auto reconciliation'],
    lede: 'Invoicing, subscriptions, taxes and collections, automated.',
    what: 'A billing system creates invoices, charges customers, calculates tax and follows up on unpaid bills. We build billing engines for subscriptions, usage-based charges, quotations and GST-compliant e-invoicing, connected to payment gateways and accounting software.',
    why: [
      { t: 'Manual invoicing leaks revenue', d: 'Missed invoices and late follow-ups cost real money.' },
      { t: 'Tax rules are strict', d: 'GST and e-invoicing requirements must be applied correctly on every invoice.' },
      { t: 'Cash flow needs predictability', d: 'Recurring billing and automatic reminders keep payments on schedule.' },
    ],
    value: ['Recurring, usage-based and one-time billing', 'GST, VAT and sales-tax calculation', 'Automated payment reminders', 'Sync with QuickBooks, Xero or Tally'],
  }),
  S('school-management', 'systems', {
    name: 'School Management', short: 'School Management',
    tags: ['Student portals', 'Fee automation', 'Academic records'],
    lede: 'Admissions, attendance, fees, exams and parent communication in one system.',
    what: 'School management software runs the daily operations of an institution. We build modules for admissions, student records, attendance, fees, exams and report cards, timetables, parent apps, transport tracking and the library.',
    why: [
      { t: 'Paperwork takes time from teaching', d: 'Registers, mark sheets and fee receipts can all be automated.' },
      { t: 'Parents expect updates', d: 'Instant notices, homework and results build trust with families.' },
      { t: 'Fees need tracking', d: 'Online payments and automatic reminders reduce pending dues.' },
    ],
    value: ['Online admissions with document upload', 'Attendance with instant SMS alerts to parents', 'Online fee payment with automatic late fees', 'Report cards generated in batches'],
  }),
  S('real-estate-apps', 'systems', {
    name: 'Real Estate Apps', short: 'Real Estate',
    tags: ['Property search', 'Agent portals', 'Interactive maps'],
    lede: 'Property portals, map search, agent CRMs and online rent collection.',
    what: 'We build web and mobile platforms for real estate: listing portals, interactive map search, virtual tours, instant lead routing to agents, broker transaction portals and tenancy management with online rent collection.',
    why: [
      { t: 'Buyers search online first', d: 'Property hunting starts on a phone, with filters, maps and photos.' },
      { t: 'Fast replies sell property', d: 'Enquiries routed to the right agent instantly are less likely to go cold.' },
      { t: 'Rentals need administration', d: 'Leases, rent and maintenance requests are easier to manage digitally.' },
    ],
    value: ['Listing management and map search', 'Virtual tours and interactive floor plans', 'Automatic lead routing to agents', 'Digital leases and online rent collection'],
  }),
  S('b2b-applications', 'systems', {
    name: 'B2B Applications', short: 'B2B Applications',
    tags: ['Partner portals', 'Vendor networks', 'Role-based access'],
    lede: 'Ordering portals and partner networks for distributors, dealers and vendors.',
    what: 'B2B applications handle trade between businesses: wholesale ordering, dealer management, vendor bidding, contract pricing, credit limits and approvals. We build portals that apply each account’s prices and terms automatically and sync with your ERP.',
    why: [
      { t: 'Orders by phone and chat are slow', d: 'Bulk orders retyped from messages invite errors.' },
      { t: 'Every account is different', d: 'Each distributor has its own prices, credit limit and payment terms.' },
      { t: 'Partners want self-service', d: 'Dealers can check stock, reorder and download invoices without calling you.' },
    ],
    value: ['Bulk ordering by SKU table or CSV upload', 'Account-specific pricing and discounts', 'Credit limits and multi-level approvals', 'ERP and warehouse integration'],
  }),
].map((s) => {
  const c = content[s.slug];
  return {
    ...s,
    offerings: c.offerings.map((o) => ({ name: fix(o.name), desc: fix(o.desc), includes: fix(o.includes), bestFor: fix(o.bestFor) })),
    process: c.process.map((p) => ({ title: fix(p.title), desc: fix(p.desc) })),
    processTitle: fix(c.processTitle).replace(/^Our /, ''),
    faqs: c.faqs.map((f) => ({ q: fix(f.q), a: fix(f.a) })),
  };
});

export const groupOf = (key) => groups.find((g) => g.key === key);
export const servicesIn = (key) => services.filter((s) => s.group === key || s.also === key);
export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);
