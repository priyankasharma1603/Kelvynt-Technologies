import type {
  CareerReadinessModuleSpec,
  InsightArticleDTO,
  PortfolioProjectDTO,
  ProgramDTO,
  ProgramStageSpec,
  ServiceDTO,
  SitePageDTO,
  SiteSettingsDTO,
  StudentPricingTierSpec,
  TechnicalTrackSpec,
} from '@/types';

export const CAREER_PROGRAM_STAGES: ProgramStageSpec[] = [
  {
    step: '01',
    stage: 'Orientation & Career Mapping',
    focus: 'Career awareness and goal setting',
    experience: 'Explore roles, skills, interests and define a realistic personal learning goal.',
  },
  {
    step: '02',
    stage: 'Technical Foundations',
    focus: 'Core concepts in selected track',
    experience: 'Understand industry tools, core terminology and practical engineering fundamentals.',
  },
  {
    step: '03',
    stage: 'Guided Practical Labs',
    focus: 'Hands-on technical practice',
    experience: 'Complete small structured exercises and guided tasks with instructor doubt-clearing.',
  },
  {
    step: '04',
    stage: 'Mini Project / Capstone',
    focus: 'Apply technical learning',
    experience: 'Build a demonstrable practical project with clear scope and documentation.',
  },
  {
    step: '05',
    stage: 'Portfolio & Professional Profile',
    focus: 'Showcase real work',
    experience: 'Prepare clean project summaries, GitHub/portfolio links and entry-level resume updates.',
  },
  {
    step: '06',
    stage: 'Career Readiness',
    focus: 'Communication and interview preparation',
    experience: 'Practice explaining projects, common technical/HR questions and clear communication.',
  },
  {
    step: '07',
    stage: 'Review & Next-Step Roadmap',
    focus: 'Reflect and plan further learning',
    experience: 'Receive structured feedback and a practical next-step learning roadmap.',
  },
];

export const TECHNICAL_LEARNING_TRACKS: TechnicalTrackSpec[] = [
  {
    id: 'web-dev',
    track: 'Web Development',
    coreTopics:
      'HTML, CSS, responsive design, JavaScript fundamentals, React basics, Next.js introduction, APIs, Git/GitHub and deployment basics.',
    practicalOutcome: 'Responsive multi-page website or small web application deployed cleanly.',
    tools: ['HTML/CSS', 'JavaScript', 'React', 'Next.js', 'REST APIs', 'Git/GitHub'],
  },
  {
    id: 'python-data',
    track: 'Python & Data Foundations',
    coreTopics:
      'Python syntax, data structures, files, libraries introduction, data cleaning, spreadsheet/CSV handling and basic visualization.',
    practicalOutcome: 'Small data analysis notebook and structured findings report.',
    tools: ['Python', 'CSV/Spreadsheets', 'Data Cleaning', 'Visualization'],
  },
  {
    id: 'ai-automation',
    track: 'AI & Automation Foundations',
    coreTopics:
      'AI concepts, prompt design, responsible AI use, workflow automation concepts, API basics and simple AI-assisted prototype.',
    practicalOutcome: 'A small workflow automation or AI-assisted prototype demo.',
    tools: ['AI Concepts', 'Prompt Design', 'APIs', 'Workflow Automation'],
  },
  {
    id: 'cybersecurity',
    track: 'Cybersecurity Foundations',
    coreTopics:
      'Security principles, networking basics, web safety, authentication concepts, common risks and ethical security practice.',
    practicalOutcome: 'Security-awareness checklist and safe hands-on lab exercise.',
    tools: ['Networking', 'Web Safety', 'Auth Basics', 'Risk Checklists'],
  },
  {
    id: 'ui-ux',
    track: 'UI/UX Design',
    coreTopics:
      'User research basics, personas, user flows, wireframes, visual hierarchy, Figma prototyping and usability feedback.',
    practicalOutcome: 'Clickable Figma prototype and clear UX case-study summary.',
    tools: ['User Flows', 'Wireframing', 'Figma', 'Usability Review'],
  },
  {
    id: 'qa-testing',
    track: 'QA & Software Testing',
    coreTopics:
      'Testing concepts, test cases, bug reporting, browser testing, API testing introduction and team quality workflows.',
    practicalOutcome: 'Structured test plan, test cases and bug report for a sample app.',
    tools: ['Test Plans', 'Bug Reporting', 'Browser QA', 'API Testing'],
  },
];

export const CAREER_READINESS_MODULES: CareerReadinessModuleSpec[] = [
  {
    module: 'Career Exploration',
    coverage: 'Technology and business role overview; daily responsibilities and required skills.',
    expectedOutput: 'Shortlisted roles and realistic interest areas.',
  },
  {
    module: 'Problem Solving',
    coverage: 'Breaking down tasks, logical thinking, research and structured problem solving.',
    expectedOutput: 'Documented solution to a small scoped task.',
  },
  {
    module: 'Communication',
    coverage: 'Professional email, clear speaking, asking questions and explaining technical work.',
    expectedOutput: 'Short project explanation and mock discussion.',
  },
  {
    module: 'Teamwork & Collaboration',
    coverage: 'Task planning, peer feedback, version-control collaboration concepts and accountability.',
    expectedOutput: 'Contribution to a structured group exercise.',
  },
  {
    module: 'Resume & LinkedIn',
    coverage: 'Entry-level resume structure, profile summary, skills and honest project descriptions.',
    expectedOutput: 'Draft entry-level resume and improved LinkedIn profile.',
  },
  {
    module: 'Portfolio & GitHub',
    coverage: 'Project README, screenshots, clean code organization and walkthrough presentation.',
    expectedOutput: 'One or more presentable project entries.',
  },
  {
    module: 'Interview Preparation',
    coverage: 'Common technical/HR questions, project walkthrough and mock interview practice.',
    expectedOutput: 'Practice feedback and targeted improvement checklist.',
  },
  {
    module: 'Professional Practices',
    coverage: 'Time management, learning habits, workplace conduct and ethical use of technology.',
    expectedOutput: 'Personal development action plan.',
  },
];

export const STUDENT_PRICING_TIERS: StudentPricingTierSpec[] = [
  {
    slug: 'career-discovery-workshop',
    offer: 'Career Discovery Workshop',
    suggestedFee: '₹299 – ₹499',
    structure: 'One short workshop / career orientation session',
    bestSuitedFor: 'Students exploring realistic career options before committing.',
  },
  {
    slug: 'starter-technical-track',
    offer: 'Starter Track',
    suggestedFee: '₹999 – ₹1,499',
    pilotHighlight: 'Proposed pilot: ₹1,499 (4-week Starter Track)',
    structure: '2–4 weeks; foundational concepts & guided practical exercises',
    bestSuitedFor: 'Students who want to test one technical track hands-on.',
  },
  {
    slug: 'core-career-development-program',
    offer: 'Core Career Development Program',
    suggestedFee: '₹1,999 – ₹2,999',
    pilotHighlight: 'Proposed pilot: ₹2,499 (6–8 week Core cohort)',
    structure: '6–8 weeks; one technical track, mini project & career-readiness modules',
    bestSuitedFor: 'Students & fresh graduates seeking structured practical exposure.',
  },
  {
    slug: 'college-group-cohort',
    offer: 'College Group Cohort',
    suggestedFee: '₹499 – ₹1,499 / student',
    structure: 'Institution-sponsored group batch; pricing scales by cohort size and delivery mode',
    bestSuitedFor: 'Colleges arranging a structured department cohort or campus workshop.',
  },
];

export const initialSettings: SiteSettingsDTO = {
  companyName: 'KELVYNT Technologies',
  tagline: 'Engineering Tomorrow. Empowering People.',
  brandNarrative:
    'KELVYNT brings intelligent ideas and practical technology together to help businesses move forward and help people prepare for changing industries.',
  navigationLinks: [
    { label: 'Home', href: '/', enabled: true },
    { label: 'About Us', href: '/about', enabled: true },
    { label: 'Tech Solutions', href: '/services', enabled: true },
    { label: 'Portfolio', href: '/portfolio', enabled: true },
    { label: 'Career Development', href: '/career-development', enabled: true },
    { label: 'Programs', href: '/programs', enabled: true },
    { label: 'For Colleges', href: '/for-colleges', enabled: true },
    { label: 'Insights', href: '/insights', enabled: true },
    { label: 'Contact Us', href: '/contact', enabled: true },
  ],
  footerQuickLinks: [
    { label: 'About Us', href: '/about', enabled: true },
    { label: 'Tech Solutions', href: '/services', enabled: true },
    { label: 'Career Development', href: '/career-development', enabled: true },
    { label: 'For Colleges', href: '/for-colleges', enabled: true },
    { label: 'Insights', href: '/insights', enabled: true },
    { label: 'Contact Us', href: '/contact', enabled: true },
  ],
  contactInfo: {
    // SRS §4.6 & §13.4: Publish only verified email, phone/WhatsApp, address, and social links supplied by the company.
    publicEmail: 'kelvynt.official@gmail.com',
    publicPhone: '+91 6396869609',
    publicWhatsApp: '',
    businessAddress: '',
    serviceArea: '',
    operatingHours: '',
    socialLinks: [
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/company/kelvynt-technology/',
      },
      {
        label: 'Instagram',
        url: 'https://www.instagram.com/we_are_kelvynt?jplx=MTc2aXZtcHdpYjJkdw==',
      },
    ],
  },
  formOptions: {
    serviceTypes: [
      'Web Development',
      'E-commerce Development',
      'Software Development',
      'Mobile Applications',
      'AI & Automation',
      'UI/UX Design',
      'Digital Growth',
      'Maintenance & Support',
    ],
    budgetRanges: [
      'Discovery / Advisory Scope',
      'Starter Build',
      'Mid-Scale Delivery',
      'Enterprise / Multi-Phase Engagement',
      'To Be Scoped After Discovery',
    ],
    expectedTimelines: [
      'Immediate (2–4 weeks)',
      'Standard (1–2 months)',
      'Structured Rollout (2–4 months)',
      'Long-Term Roadmap (4+ months)',
      'Flexible / Exploring Options',
    ],
    collaborationTypes: [
      'Career Discovery Workshop',
      'College Group Cohort (Technical + Career Readiness)',
      'Departmental Technical Seminar',
      'Industry Practitioner Interaction Session',
      'Custom Institutional Collaboration Proposal',
    ],
    requirePhoneOnProjectForm: false,
    requirePhoneOnProgramForm: false,
    notificationRecipients: [],
    futureStudentPortalUrl: '',
  },
  seoDefaults: {
    siteTitleSuffix: 'KELVYNT Technologies',
    defaultDescription:
      'KELVYNT Technologies builds modern web, software, mobile, AI automation & UI/UX solutions for businesses while empowering students through structured Career Development programs.',
    ogImageUrl: '/opengraph-image',
  },
};

export const initialServices: ServiceDTO[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    category: 'Web Development',
    shortSummary:
      'Corporate websites, landing pages, portals and custom web applications built with Next.js and TypeScript.',
    valueProposition:
      'Establish a fast, credible digital presence engineered around clean architecture, responsive layouts, and measurable conversions.',
    customerProblem:
      'Growing businesses outgrow slow templates that hurt search visibility, lack structured enquiry flows, and break across mobile breakpoints.',
    solutionApproach:
      'We build modular Next.js and React platforms backed by validated APIs, accessible semantics, and maintainable design systems.',
    whatWeDeliver: [
      'Corporate websites and multi-page brand architectures',
      'Conversion-focused product and service landing pages',
      'Custom React and Next.js web applications and portals',
      'Structured content management and validated enquiry workflows',
      'Technical SEO foundations, schema markup, and responsive QA',
    ],
    outsideScope: [
      'Bloated unverified third-party theme marketplaces',
      'Legacy server administration outside agreed hosting boundaries',
      'Paid media ad spend management unless scoped separately',
    ],
    deliveryStages: [
      { stage: '1. Understand', description: 'Clarify audience, business goals, sitemap, and scope.' },
      { stage: '2. Plan & Design', description: 'Define architecture, wireframes, tokens, and responsive flows.' },
      { stage: '3. Build', description: 'Implement Next.js App Router pages, APIs, and validation.' },
      { stage: '4. Test & Support', description: 'Verify accessibility, speed, SEO, and launch cleanly.' },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    deliverables: [
      'Production-ready Next.js repository and documented codebase',
      'Reusable component library and design system tokens',
      'Validated enquiry and CMS integrations',
      'Sitemap, SEO metadata, and deployment handover checklist',
    ],
    clientInputsRequired: [
      'Approved brand guidelines, logo assets, and copy direction',
      'Domain registrar and hosting account access',
      'Designated stakeholder for milestone reviews and sign-off',
    ],
    faqs: [
      {
        question: 'Can authorized staff update website content without editing code?',
        answer:
          'Yes. We provide either structured content files, a lightweight headless CMS, or our protected corporate admin panel depending on your update frequency.',
      },
      {
        question: 'Are enquiry forms validated and protected against spam?',
        answer:
          'Every form validates inputs both in the browser and on the server, applying rate limiting, anti-spam checks, and clear user feedback.',
      },
    ],
    relatedCaseStudySlugs: ['corporate-digital-platform-blueprint'],
    displayOrder: 1,
    featured: true,
    status: 'published',
    seoTitle: 'Web Development Services | KELVYNT Technologies',
    metaDescription:
      'Corporate websites, landing pages, portals, and custom Next.js web applications built for speed, SEO, and business conversion.',
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    category: 'E-commerce Development',
    shortSummary:
      'Shopify, WooCommerce and custom commerce solutions covering product catalogues, checkouts, and integrations.',
    valueProposition:
      'Launch reliable storefronts with intuitive catalogue discovery, smooth mobile checkouts, and dependable order/inventory sync.',
    customerProblem:
      'Online stores lose buyers when filtering lags on mobile devices, checkout steps feel confusing, or orders fail to sync with inventory.',
    solutionApproach:
      'We match platform complexity to your business model—implementing Shopify, WooCommerce, or custom Next.js commerce flows with clean webhooks.',
    whatWeDeliver: [
      'Custom storefronts on Shopify, WooCommerce, or headless Next.js',
      'Structured product catalogues, search, filtering, and variants',
      'Payment gateway, shipping, tax, and order notification integrations',
      'Checkout performance optimization and analytics instrumentation',
    ],
    outsideScope: [
      'Physical warehouse logistics or fulfillment staffing',
      'Merchant banking underwriting or tax compliance filings',
    ],
    deliveryStages: [
      { stage: '1. Understand', description: 'Audit SKU structure, payment providers, and operational sync.' },
      { stage: '2. Plan & Design', description: 'Design mobile-first collection, product, and checkout screens.' },
      { stage: '3. Build', description: 'Configure catalogue schemas, payment webhooks, and inventory hooks.' },
      { stage: '4. Test & Support', description: 'Execute end-to-end test orders, speed QA, and launch.' },
    ],
    technologies: ['Next.js', 'Shopify', 'WooCommerce', 'TypeScript', 'Node.js', 'REST / GraphQL APIs'],
    deliverables: [
      'Configured responsive storefront templates',
      'Tested payment, tax, and shipping integrations',
      'Store operations handover documentation',
    ],
    clientInputsRequired: [
      'Verified SKU catalogue, product photography, and pricing rules',
      'Merchant payment gateway and shipping partner credentials',
      'Approved store privacy, shipping, and refund policies',
    ],
    faqs: [
      {
        question: 'Can you connect our online store with existing accounting or inventory tools?',
        answer:
          'Yes, where your existing software provides supported APIs, webhooks, or structured CSV synchronization.',
      },
    ],
    relatedCaseStudySlugs: ['modular-commerce-architecture-blueprint'],
    displayOrder: 2,
    featured: true,
    status: 'published',
    seoTitle: 'E-commerce Development | KELVYNT Technologies',
    metaDescription:
      'Shopify, WooCommerce, and custom e-commerce storefronts engineered for clean product discovery, reliable checkout, and system integrations.',
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    category: 'Software Development',
    shortSummary:
      'Custom software, internal tools, workflow systems and CRM/ERP integrations tailored to real business processes.',
    valueProposition:
      'Eliminate manual spreadsheet bottlenecks with dependable internal software, role-based workflows, and connected APIs.',
    customerProblem:
      'Operations slow down when teams re-enter data across disconnected spreadsheets, email threads, and legacy systems.',
    solutionApproach:
      'We design clean REST APIs, role-protected operational dashboards, and reliable CRM/ERP connectors built in TypeScript and Node.js.',
    whatWeDeliver: [
      'Custom web-based business software and internal operations tools',
      'Workflow automation engines with role-based permissions and audit trails',
      'CRM / ERP API integrations and synchronization pipelines',
      'Structured MongoDB and relational data modeling',
    ],
    outsideScope: [
      'On-premise hardware procurement or desktop IT repair',
      'Unauthorized reverse-engineering of closed third-party software',
    ],
    deliveryStages: [
      { stage: '1. Understand', description: 'Map existing workflows, user roles, edge cases, and data boundaries.' },
      { stage: '2. Plan & Design', description: 'Define API contracts, security controls, and database schemas.' },
      { stage: '3. Build', description: 'Deliver modular software increments with clear milestone demos.' },
      { stage: '4. Test & Support', description: 'Run automated integration tests, backups, and handover.' },
    ],
    technologies: ['TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Next.js', 'PostgreSQL', 'REST APIs'],
    deliverables: [
      'Custom software codebase with role-based access control',
      'Unit and integration test coverage for core business logic',
      'API documentation and deployment runbook',
    ],
    clientInputsRequired: [
      'Workflow walkthroughs with operational stakeholders',
      'API specs or sandbox credentials for existing CRM/ERP tools',
      'Security, access, and retention requirements',
    ],
    faqs: [
      {
        question: 'Can we start with one focused internal workflow before expanding?',
        answer:
          'Yes. Launching a lean high-value first phase lets your team validate real usage before investing in additional modules.',
      },
    ],
    relatedCaseStudySlugs: ['corporate-digital-platform-blueprint'],
    displayOrder: 3,
    featured: true,
    status: 'published',
    seoTitle: 'Custom Software Development | KELVYNT Technologies',
    metaDescription:
      'Custom business software, internal operational tools, workflow systems, and CRM/ERP integrations built with TypeScript and Node.js.',
  },
  {
    slug: 'mobile-applications',
    title: 'Mobile Applications',
    category: 'Mobile Applications',
    shortSummary:
      'Android and iOS application design and development built for smooth usability and reliable backend sync.',
    valueProposition:
      'Deliver intuitive mobile apps for customers or field teams across Android and iOS with dependable API performance.',
    customerProblem:
      'Mobile apps lose retention when screens stutter, onboarding feels overwhelming, or unreliable networks break data syncing.',
    solutionApproach:
      'We pair clean mobile UI/UX design with disciplined cross-platform or native engineering and resilient backend APIs.',
    whatWeDeliver: [
      'Android and iOS mobile app UI/UX and engineering',
      'Cross-platform React Native or platform-specific builds',
      'Secure token auth, notifications, and REST API integration',
      'Google Play and Apple App Store release readiness',
    ],
    outsideScope: [
      'Apple or Google developer account registration fees',
      'Custom hardware embedded firmware outside mobile OS APIs',
    ],
    deliveryStages: [
      { stage: '1. Understand', description: 'Define target devices, offline constraints, and core user journeys.' },
      { stage: '2. Plan & Design', description: 'Validate tap targets, navigation, and prototypes early.' },
      { stage: '3. Build', description: 'Engineer screens, state sync, and secure API integration.' },
      { stage: '4. Test & Support', description: 'Execute device QA and prepare store submission assets.' },
    ],
    technologies: ['React Native', 'TypeScript', 'Android', 'iOS', 'Node.js', 'Express.js', 'REST APIs'],
    deliverables: [
      'Mobile app codebase targeting Android and iOS',
      'Backend API integration and environment docs',
      'Store listing checklist and release guide',
    ],
    clientInputsRequired: [
      'Organization Apple Developer and Google Play Console accounts',
      'Brand assets, privacy/terms URLs, and test accounts',
    ],
    faqs: [
      {
        question: 'Can one shared codebase target both Android and iOS?',
        answer:
          'Yes. For most business and consumer applications, cross-platform engineering reduces time-to-launch while keeping native performance.',
      },
    ],
    relatedCaseStudySlugs: [],
    displayOrder: 4,
    featured: false,
    status: 'published',
    seoTitle: 'Mobile Applications | KELVYNT Technologies',
    metaDescription:
      'Android and iOS mobile application design and development engineered for smooth UX, reliable sync, and maintainability.',
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    category: 'AI & Automation',
    shortSummary:
      'AI integrations, workflow automation and business process automation grounded in practical guardrails.',
    valueProposition:
      'Automate repetitive triage, routing, and document workflows with deterministic fallbacks and human review.',
    customerProblem:
      'Unguarded AI experiments create unpredictable output, privacy leakage, or brittle scripts instead of reliable operational time savings.',
    solutionApproach:
      'We wrap targeted AI capabilities inside schema-validated Node.js pipelines with deterministic rules, audit logging, and human approval checkpoints.',
    whatWeDeliver: [
      'AI-assisted classification, summarization, and retrieval workflows',
      'Automated enquiry triage, webhook orchestration, and approval chains',
      'Schema validation, deterministic fallbacks, and observability logs',
      'Integrations across email, CRM, forms, and internal tools',
    ],
    outsideScope: [
      'Pre-training custom foundation models from scratch',
      'Fully autonomous high-risk decision systems without human accountability',
    ],
    deliveryStages: [
      { stage: '1. Understand', description: 'Audit workflow bottlenecks, error tolerance, and data sensitivity.' },
      { stage: '2. Plan & Design', description: 'Design prompt guardrails, schemas, and fallback paths.' },
      { stage: '3. Build', description: 'Implement webhook pipelines, validation, and audit logs.' },
      { stage: '4. Test & Support', description: 'Measure output accuracy, latency, and cost controls.' },
    ],
    technologies: ['Node.js', 'TypeScript', 'Python', 'LLM APIs', 'Webhooks', 'MongoDB'],
    deliverables: [
      'Production workflow automation services with logging',
      'Evaluation, prompt, and fallback configuration docs',
      'Usage alerts and cost guardrail settings',
    ],
    clientInputsRequired: [
      'Representative anonymized workflow samples and review criteria',
      'Approved AI vendor accounts and data privacy rules',
    ],
    faqs: [
      {
        question: 'How do you keep AI workflows safe and predictable?',
        answer:
          'We enforce strict output schema validation, deterministic fallback routing, and human-in-the-loop approval before external client communication.',
      },
    ],
    relatedCaseStudySlugs: ['ai-enquiry-triage-automation-blueprint'],
    displayOrder: 5,
    featured: true,
    status: 'published',
    seoTitle: 'AI & Automation Solutions | KELVYNT Technologies',
    metaDescription:
      'Practical AI integrations, workflow automation, and business process automation with human review and deterministic fallbacks.',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'UI/UX Design',
    shortSummary:
      'User research, information architecture, wireframes, prototypes and scalable design systems.',
    valueProposition:
      'Transform complex business offerings and student journeys into clean, high-contrast digital interfaces that earn immediate trust.',
    customerProblem:
      'Crowded layouts, weak typography hierarchy, and confusing forms drive visitors away before they understand your value.',
    solutionApproach:
      'We map user intent first, test structural wireframes, and deliver consistent Figma prototypes and accessible Tailwind/CSS design tokens.',
    whatWeDeliver: [
      'User flow mapping and information architecture',
      'Responsive wireframes and interactive Figma prototypes',
      'Accessible design systems (typography, colour contrast, component states)',
      'Usability reviews for forms, navigation, and mobile breakpoints',
    ],
    outsideScope: [
      'Physical print packaging or signage manufacturing',
    ],
    deliveryStages: [
      { stage: '1. Understand', description: 'Identify primary visitor tasks, friction points, and goals.' },
      { stage: '2. Plan & Design', description: 'Construct sitemaps, wireframes, and grid layouts.' },
      { stage: '3. Build Prototypes', description: 'Apply brand tokens, motion rules, and interactive states.' },
      { stage: '4. Test & Handover', description: 'Document specs and accessibility guidelines for developers.' },
    ],
    technologies: ['Figma', 'Design Tokens', 'WCAG Contrast', 'Responsive Grids', 'Framer Motion Specs'],
    deliverables: [
      'Annotated wireframes and interactive prototypes',
      'Reusable UI design tokens and component library',
      'Developer-ready responsive and accessibility specs',
    ],
    clientInputsRequired: [
      'Brand guidelines, audience priorities, and key conversion goals',
      'Timely stakeholder review at wireframe and prototype milestones',
    ],
    faqs: [
      {
        question: 'Do you design systems ready for our engineering team to build in Next.js?',
        answer:
          'Yes. All prototypes map directly to clean spacing scales, colour tokens, and reusable React component states.',
      },
    ],
    relatedCaseStudySlugs: ['corporate-digital-platform-blueprint'],
    displayOrder: 6,
    featured: false,
    status: 'published',
    seoTitle: 'UI/UX Design & Systems | KELVYNT Technologies',
    metaDescription:
      'User research, information architecture, wireframes, interactive prototypes, and accessible design systems.',
  },
  {
    slug: 'digital-growth',
    title: 'Digital Growth',
    category: 'Digital Growth',
    shortSummary:
      'SEO foundations, analytics, conversion improvements and Core Web Vitals performance optimization.',
    valueProposition:
      'Improve organic search discoverability, page speed, and enquiry conversion through disciplined technical engineering.',
    customerProblem:
      'Websites often launch with duplicate metadata, missing canonical tags, heavy client bundles, or untracked enquiry funnels.',
    solutionApproach:
      'We implement clean Next.js metadata APIs, structured Schema.org data, XML sitemaps, Core Web Vitals tuning, and privacy-respecting analytics.',
    whatWeDeliver: [
      'Technical SEO setup (titles, meta descriptions, canonicals, sitemaps, robots.txt)',
      'Schema.org JSON-LD markup (Organization, WebSite, Service, Article, Breadcrumbs)',
      'Core Web Vitals optimization (image formats, font loading, JS reduction)',
      'Conversion path clarity and consent-aware analytics setup',
    ],
    outsideScope: [
      'Guaranteed #1 search rankings or manipulative link schemes',
      'Paid media ad spend budgets',
    ],
    deliveryStages: [
      { stage: '1. Understand', description: 'Audit crawlability, heading hierarchy, speed, and conversion drop-offs.' },
      { stage: '2. Plan', description: 'Prioritize high-impact technical SEO and UX fixes.' },
      { stage: '3. Build', description: 'Ship metadata, schema markup, asset optimization, and tracking.' },
      { stage: '4. Test & Support', description: 'Validate Search Console readiness and Core Web Vitals.' },
    ],
    technologies: ['Next.js Metadata', 'Schema.org JSON-LD', 'Core Web Vitals', 'Search Console', 'Analytics'],
    deliverables: [
      'Technical SEO and performance audit checklist',
      'Implemented metadata, sitemap, and structured data upgrades',
      'Analytics and conversion tracking configuration',
    ],
    clientInputsRequired: [
      'Domain verification for Search Console and analytics accounts',
      'Approved priority service and program keywords',
    ],
    faqs: [
      {
        question: 'Do you guarantee top Google rankings?',
        answer:
          'No credible partner guarantees search rankings. We build clean technical foundations, fast performance, and helpful content structure.',
      },
    ],
    relatedCaseStudySlugs: [],
    displayOrder: 7,
    featured: false,
    status: 'published',
    seoTitle: 'Digital Growth & Technical SEO | KELVYNT Technologies',
    metaDescription:
      'Technical SEO foundations, structured data, analytics configuration, conversion clarity, and Core Web Vitals performance optimization.',
  },
  {
    slug: 'maintenance-support',
    title: 'Maintenance & Support',
    category: 'Maintenance & Support',
    shortSummary:
      'Updates, security patching, uptime monitoring, troubleshooting and dependable technical support.',
    valueProposition:
      'Keep websites and custom applications secure, fast, and reliable long after initial launch.',
    customerProblem:
      'Without ongoing stewardship, packages fall out of date, silent API errors accumulate, and minor issues disrupt customer trust.',
    solutionApproach:
      'We run scheduled dependency updates, security reviews, uptime monitoring, backup checks, and responsive issue resolution.',
    whatWeDeliver: [
      'Scheduled dependency, security, and framework updates',
      'Error monitoring, uptime checks, and log diagnostics',
      'Backup verification and recovery readiness checks',
      'Bug fixes and scoped incremental improvements',
    ],
    outsideScope: [
      'Ground-up rebuilds outside agreed support retainer scope',
      'Office desktop hardware or local network IT support',
    ],
    deliveryStages: [
      { stage: '1. Understand', description: 'Review codebase health, secrets hygiene, backups, and alerts.' },
      { stage: '2. Stabilize', description: 'Resolve immediate security advisories or monitoring gaps.' },
      { stage: '3. Maintain', description: 'Execute regular patch cycles and incident resolution.' },
      { stage: '4. Report', description: 'Deliver concise monthly summaries of updates and system status.' },
    ],
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Monitoring', 'Automated Backups', 'CI Checks'],
    deliverables: [
      'Onboarding system health and security baseline',
      'Active uptime and error alerting setup',
      'Monthly update log and support tracking',
    ],
    clientInputsRequired: [
      'Repository, hosting, and monitoring access credentials',
      'Designated escalation contact for critical approvals',
    ],
    faqs: [
      {
        question: 'Can KELVYNT maintain an existing Next.js or MERN codebase built elsewhere?',
        answer:
          'Yes, following a brief onboarding audit to confirm repository structure, dependencies, and deployment setup.',
      },
    ],
    relatedCaseStudySlugs: [],
    displayOrder: 8,
    featured: false,
    status: 'published',
    seoTitle: 'Maintenance & Technical Support | KELVYNT Technologies',
    metaDescription:
      'Ongoing website and application updates, security patching, monitoring, troubleshooting, and technical support.',
  },
];

export const initialPortfolioProjects: PortfolioProjectDTO[] = [
  {
    slug: 'corporate-digital-platform-blueprint',
    title: 'Dual-Vertical Startup Platform & Enquiry Architecture',
    category: 'Web Development',
    industry: 'Technology & Education',
    shortSummary:
      'Reference engineering blueprint demonstrating how KELVYNT unifies B2B Technology Services and student-friendly Career Development cleanly on Next.js + MongoDB.',
    challenge:
      'Dual-audience startups often blur client software pitches with student course catalogues or inadvertently collect private student records in marketing databases.',
    objectives: [
      'Present Technology Services and Career Development cleanly in a 60% light / 40% dark design system',
      'Provide validated Project, General, College, and Program enquiry workflows',
      'Enforce strict data boundaries with zero student dashboards or portal PII in the corporate store',
    ],
    solution:
      'Engineered a Next.js App Router frontend with Framer Motion dark-hero choreography paired with an Express.js + MongoDB backend featuring rate limiting, Zod validation, and RBAC administration.',
    deliveredScope: [
      'Dark carbon hero with interactive node canvas & flowing citrine-teal ribbons',
      '60% Off-White / 40% Charcoal & Carbon responsive 12-column component library',
      'Role-protected corporate Admin CMS (Super Admin, Content Editor, Enquiry Manager)',
      'Dynamic XML sitemap, robots.txt, canonical metadata, and Schema.org markup',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Express.js', 'MongoDB'],
    projectStatus: 'Reference Architecture Blueprint',
    completionDate: '2026-12',
    entryType: 'capability_blueprint',
    clientPermissionVerified: false,
    liveWebsiteAuthorized: false,
    screenshots: [
      {
        url: '/images/blueprint-corporate-platform.svg',
        alt: 'Diagram illustrating the dual-vertical Next.js and Express MongoDB architecture',
        caption: 'Reference Architecture — Dual-Vertical Corporate Platform & Data Boundaries',
      },
    ],
    measurableOutcomes: [
      'Blueprint only — real client project metrics are published strictly after engagement completion and client permission.',
    ],
    outcomesVerified: false,
    featured: true,
    status: 'published',
    seoTitle: 'Dual-Vertical Platform Architecture Blueprint | KELVYNT Portfolio',
    metaDescription:
      'Reference architecture blueprint showing a dual-vertical Next.js and MERN corporate web platform with dark/light theme rhythm.',
  },
  {
    slug: 'modular-commerce-architecture-blueprint',
    title: 'Modular Storefront & Inventory Sync Blueprint',
    category: 'E-commerce Development',
    industry: 'Retail & Digital Commerce',
    shortSummary:
      'Reference commerce architecture for fast mobile product browsing, structured variants, and reliable webhook order synchronization.',
    challenge:
      'Online retailers experience cart drop-off when mobile catalogues stall or checkout webhooks fail silently without retry logs.',
    objectives: [
      'Server-rendered product pages with clean URLs and Schema.org product metadata',
      'Idempotent payment and inventory synchronization webhooks',
      'Accessible mobile checkout validation states',
    ],
    solution:
      'Designed a modular commerce pattern separating cached catalogue discovery from transactional APIs and explicit retry queues.',
    deliveredScope: [
      'Faceted category and SKU attribute filtering pattern',
      'Image optimization pipeline and semantic product markup',
      'Webhook verification and order audit logging',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'REST Webhooks'],
    projectStatus: 'Reference Architecture Blueprint',
    completionDate: '2026-11',
    entryType: 'capability_blueprint',
    clientPermissionVerified: false,
    liveWebsiteAuthorized: false,
    screenshots: [
      {
        url: '/images/blueprint-commerce.svg',
        alt: 'Diagram of modular commerce storefront and webhook synchronization layers',
        caption: 'Reference Architecture — Modular Commerce & Inventory Sync',
      },
    ],
    measurableOutcomes: [
      'Blueprint only — verified client conversion metrics are published exclusively with client sign-off.',
    ],
    outcomesVerified: false,
    featured: true,
    status: 'published',
    seoTitle: 'Modular Storefront Blueprint | KELVYNT Portfolio',
    metaDescription:
      'Reference e-commerce architecture showing server-rendered catalogues, accessible checkout flows, and inventory webhook sync.',
  },
  {
    slug: 'ai-enquiry-triage-automation-blueprint',
    title: 'Guardrailed AI Triage & Workflow Automation Blueprint',
    category: 'AI & Automation',
    industry: 'Operations & Service Teams',
    shortSummary:
      'Reference automation workflow combining schema-validated intake, AI classification, deterministic fallbacks, and human review gates.',
    challenge:
      'Service teams spend hours triaging incoming enquiries and briefs manually, while unguarded AI tools risk hallucinating commitments.',
    objectives: [
      'Categorize inbound briefs cleanly while preserving human control over external responses',
      'Maintain a full audit trail of automated triage notes and staff edits',
      'Fall back deterministically if an external AI provider times out',
    ],
    solution:
      'Built a structured Zod intake + queue layer that enriches enquiries internally while keeping staff firmly in charge of client communication.',
    deliveredScope: [
      'Validated intake pipeline with private attachment verification',
      'Rule-based deterministic routing fallback',
      'Staff review dashboard with status transitions and audit history',
    ],
    technologies: ['TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Zod', 'Webhooks'],
    projectStatus: 'Reference Architecture Blueprint',
    completionDate: '2026-12',
    entryType: 'capability_blueprint',
    clientPermissionVerified: false,
    liveWebsiteAuthorized: false,
    screenshots: [
      {
        url: '/images/blueprint-ai-automation.svg',
        alt: 'Workflow diagram showing validated intake, AI triage, and human approval gate',
        caption: 'Reference Architecture — Guardrailed AI & Workflow Automation',
      },
    ],
    measurableOutcomes: [
      'Blueprint only — client efficiency results are published solely from verified engagements.',
    ],
    outcomesVerified: false,
    featured: true,
    status: 'published',
    seoTitle: 'Guardrailed AI Automation Blueprint | KELVYNT Portfolio',
    metaDescription:
      'Reference workflow automation pattern combining validated intake, AI classification, deterministic fallbacks, and human review.',
  },
];

export const initialPrograms: ProgramDTO[] = [
  {
    slug: 'core-career-development-program',
    title: 'Core Career Development Program',
    programKind: 'course',
    tagline:
      '6–8 weeks combining one core technical learning track, a hands-on mini project, and 8 career-readiness modules.',
    overview:
      'KELVYNT’s flagship student-friendly offering designed for college students and fresh graduates who want clarity on technology roles, practical hands-on fundamentals, a demonstrable mini project, and structured career preparation.',
    objectives: [
      'Understand realistic entry-level technology roles and workplace expectations',
      'Build foundational practical skills inside one selected technical learning track',
      'Complete a documented mini project/capstone suitable for GitHub and portfolio presentation',
      'Strengthen resume structure, LinkedIn profile, communication, and interview confidence',
    ],
    suitableAudience: [
      'Second-, third-, and final-year college students seeking structured technical clarity',
      'Fresh graduates preparing to present practical projects in interviews',
      'Learners preferring live instructor-led guidance paired with realistic college-friendly pacing',
    ],
    careerDomains: [
      {
        group: 'Technology',
        domains: [
          'Web Development',
          'Python & Data Foundations',
          'AI & Automation Foundations',
          'Cybersecurity Foundations',
          'UI/UX Design',
          'QA & Software Testing',
        ],
      },
    ],
    duration: '6–8 weeks (cohort schedule announced per batch)',
    deliveryFormat: 'Live instructor-led sessions (online or in-person per confirmed cohort) + guided labs',
    schedule: 'College-friendly weekly sessions with realistic assignment pacing',
    cohortDates: 'Upcoming pilot cohort dates shared upon enquiry once confirmed',
    sessionPlan: CAREER_PROGRAM_STAGES.map((s) => ({
      title: `${s.step}. ${s.stage}`,
      focus: `${s.focus} — ${s.experience}`,
    })),
    activities: [
      'Concept explanations followed by live guided practical labs and doubt-clearing',
      'Capstone mini-project build with README, screenshots, and clean documentation',
      'Resume, LinkedIn, GitHub portfolio review, and mock interview explanation practice',
    ],
    expertInteractionNote:
      'Mentor or industry practitioner sessions are scheduled where confirmed; unconfirmed external speakers are never advertised in advance.',
    sampleExercise:
      'Sample mini-project: Depending on your selected track, build and document a responsive multi-page web app, a CSV data analysis report, an AI-assisted workflow demo, a security checklist, a Figma prototype, or a structured QA test plan & bug report.',
    inclusions: [
      'Live instructor-led sessions and guided practical exercises',
      'Project feedback across your selected technical track mini-project',
      'All 8 career-readiness support modules (Resume, LinkedIn, GitHub, Mock Interview feedback)',
      'Participation record / certificate issued only when cohort attendance and completion criteria are genuinely met',
    ],
    prerequisites: 'Basic computer familiarity and willingness to practice consistently; no prior mastery assumed.',
    eligibility: 'College students across years 1–4 and fresh graduates.',
    capacity: 'Limited cohort size to preserve practical lab and feedback quality.',
    enquirySteps: [
      'Submit the Enquire Now form selecting your preferred technical track.',
      'Receive upcoming cohort dates, confirmed fee breakdown, and refund policy.',
      'Complete registration only once separate batch confirmation details are issued.',
    ],
    commercials: {
      feeDisplay:
        'Proposed introductory range: ₹1,999 – ₹2,999 (Recommended pilot launch offer: ₹2,499 for a 6–8 week cohort — proposed pilot pricing subject to final confirmation before launch).',
      exclusionsNote:
        'Excludes paid third-party software subscriptions, external certification exam fees, or optional services not listed in cohort inclusions.',
      taxesNote: 'Any applicable taxes are disclosed clearly alongside final approved fee details.',
      paymentSchedule:
        'Accepted payment methods and any split-payment eligibility are shared clearly prior to registration.',
      scholarshipsNote:
        'Early-bird pilot discount (10–15% with a defined end date) and limited need-based fee support may apply per approved cohort policy.',
      refundPolicy: 'Clear written cancellation and refund terms are published before accepting any payments.',
      approvedForPublic: false,
    },
    faqs: [
      {
        question: 'Does this program guarantee a job, internship, or salary package?',
        answer:
          'No. KELVYNT describes the program honestly as practical learning and career preparation. We never promise guaranteed jobs, internships, placements, salaries, or guaranteed career matches.',
      },
      {
        question: 'Does submitting an enquiry create a student portal login?',
        answer:
          'No. Submitting a form records an enquiry for our team to share cohort information. The full Student Portal belongs to a separately scoped future phase.',
      },
    ],
    responsibleDisclaimer:
      'Important Promise: This program offers practical technical learning and career preparation. It does not guarantee jobs, internships, placements, salary outcomes, or a guaranteed career match. Certificates or participation records are issued strictly upon genuine completion.',
    featured: true,
    status: 'published',
    seoTitle: 'Core Career Development Program | KELVYNT Technologies',
    metaDescription:
      '6–8 week Career Development Program combining 6 technical learning tracks, a hands-on mini project, and 8 career-readiness modules at transparent student-friendly pricing.',
  },
  {
    slug: 'starter-technical-track',
    title: 'Starter Technical Track',
    programKind: 'course',
    tagline:
      '2–4 weeks of focused foundational concepts and guided hands-on exercises to test a technical field before diving deeper.',
    overview:
      'Ideal for students who want to explore one technical track—Web Development, Python & Data, AI & Automation, Cybersecurity, UI/UX Design, or QA Testing—with practical tasks in a compact timeframe.',
    objectives: [
      'Test a technical discipline through real tools and terminology rather than passive videos',
      'Complete structured guided labs and one small demonstrable output',
      'Identify whether to pursue deeper learning in that domain next',
    ],
    suitableAudience: [
      'First- and second-year students exploring technical domains for the first time',
      'Learners balancing tight semester schedules who prefer a 2–4 week sprint',
    ],
    careerDomains: [
      {
        group: 'Technology',
        domains: [
          'Web Development',
          'Python & Data Foundations',
          'AI & Automation Foundations',
          'Cybersecurity Foundations',
          'UI/UX Design',
          'QA & Software Testing',
        ],
      },
    ],
    duration: '2–4 weeks (compact foundational cohort)',
    deliveryFormat: 'Live instructor-led sessions + guided practical exercises',
    schedule: 'College-friendly weekly timings announced per batch',
    cohortDates: 'Next cohort schedule shared on request via Enquire Now',
    sessionPlan: [
      { title: 'Week 1: Core Concepts & Tooling', focus: 'Understand track terminology, workflow setup, and foundational principles.' },
      { title: 'Week 2: Guided Practical Labs', focus: 'Solve structured hands-on exercises with live instructor feedback.' },
      { title: 'Weeks 3–4: Applied Output & Next Steps', focus: 'Assemble a small track artifact and clarify next learning paths.' },
    ],
    activities: [
      'Live concept breakdowns and guided practice tasks',
      'Doubt-clearing checkpoints and structured feedback',
    ],
    expertInteractionNote:
      'Guided by track instructors; confirmed schedules and facilitator details are shared per batch.',
    sampleExercise:
      'Sample task: Build a responsive landing layout, run a structured data-cleaning notebook, or write a formal bug-report checklist depending on your chosen track.',
    inclusions: [
      'Live sessions and guided practice exercises',
      'Feedback on track tasks and suggested next-step roadmap',
    ],
    prerequisites: 'Open to beginners; curiosity and steady attendance required.',
    eligibility: 'Undergraduate students and recent graduates.',
    capacity: 'Batch capacity capped for effective doubt-clearing.',
    enquirySteps: [
      'Submit a Program Enquiry indicating which technical track interests you.',
      'Receive upcoming cohort dates and confirmed pilot fee schedule.',
    ],
    commercials: {
      feeDisplay:
        'Proposed introductory range: ₹999 – ₹1,499 (Recommended pilot launch offer: ₹1,499 for a 4-week Starter Track — proposed pilot pricing subject to final confirmation).',
      exclusionsNote: 'Excludes paid external software licenses or third-party certification fees.',
      taxesNote: 'All applicable taxes disclosed transparently with final confirmed pricing.',
      paymentSchedule: 'Confirmed prior to batch registration.',
      scholarshipsNote: 'Early-bird pilot discount or limited need-based support may apply when approved.',
      refundPolicy: 'Written cancellation and refund policy shared prior to payment.',
      approvedForPublic: false,
    },
    faqs: [
      {
        question: 'Can I move into the Core Career Development Program after the Starter Track?',
        answer:
          'Yes. Learners who enjoy their selected track can transition into a full 6–8 week Core cohort including capstone project and career-readiness modules.',
      },
    ],
    responsibleDisclaimer:
      'Important Promise: Designed for practical foundational exposure; does not promise guaranteed employment, internships, or salary outcomes.',
    featured: true,
    status: 'published',
    seoTitle: 'Starter Technical Track | KELVYNT Technologies',
    metaDescription:
      '2–4 week Starter Technical Track helping college students test Web Development, Python, AI, Cybersecurity, UI/UX, or QA hands-on.',
  },
  {
    slug: 'career-discovery-workshop',
    title: 'Career Discovery Workshop',
    programKind: 'career_discovery',
    tagline:
      'Focused single-session orientation helping students compare technology roles, business pathways, and practical starting points.',
    overview:
      'A concise, high-clarity workshop designed to cut through career confusion—explaining how software, data, AI, cybersecurity, UI/UX, and QA roles actually operate and what realistic entry-level skills look like.',
    objectives: [
      'Compare day-to-day responsibilities across six core technical pathways',
      'Understand why practical mini-projects and communication matter more than certificate collecting',
      'Leave with shortlisted role areas and concrete next exploration steps',
    ],
    suitableAudience: [
      'First-year to final-year students unsure which technical track fits them best',
      'Campus student chapters or orientation groups',
    ],
    careerDomains: [
      {
        group: 'Technology',
        domains: [
          'Web Development',
          'Python & Data',
          'AI & Automation',
          'Cybersecurity',
          'UI/UX Design',
          'QA Testing',
        ],
      },
      {
        group: 'Business and Other Careers',
        domains: ['Problem Solving', 'Communication', 'Teamwork & Collaboration'],
      },
    ],
    duration: 'One short workshop / orientation session',
    deliveryFormat: 'Live interactive session (online or on-campus)',
    schedule: 'Scheduled open sessions & institutional dates',
    cohortDates: 'Upcoming workshop dates shared via enquiry',
    sessionPlan: [
      { title: 'Part 1: Industry Landscape', focus: 'Real roles across product, engineering, design, testing, and data.' },
      { title: 'Part 2: Role Fit & Expectations', focus: 'How to choose one track responsibly and avoid coding-hype traps.' },
      { title: 'Part 3: Q&A & Action Plan', focus: 'Live Q&A and next-step exploration checklist.' },
    ],
    activities: [
      'Role comparison breakdown across 6 technical tracks',
      'Interactive Q&A addressing real student career questions',
    ],
    expertInteractionNote: 'Facilitated live by KELVYNT program instructors.',
    sampleExercise:
      'Activity: Map a single digital product release across Web Dev, UI/UX, QA Testing, Cybersecurity, and Data to see which work excites you most.',
    inclusions: ['Live orientation session', 'Career exploration summary sheet'],
    prerequisites: 'None.',
    eligibility: 'All college students and fresh graduates.',
    capacity: 'Open workshop capacity or institutional batch size.',
    enquirySteps: [
      'Enquire individually via Program Enquiry or via For Colleges for campus groups.',
    ],
    commercials: {
      feeDisplay:
        'Proposed introductory range: ₹299 – ₹499 (Proposed pilot pricing; college group cohorts target ₹499 – ₹1,499 per student depending on scale and scope).',
      exclusionsNote: 'Does not include multi-week lab access or capstone mentoring.',
      taxesNote: 'Taxes disclosed transparently upon confirmation.',
      paymentSchedule: 'Confirmed prior to booking.',
      scholarshipsNote: 'Institutional group pricing available for colleges.',
      refundPolicy: 'Clear refund/rescheduling terms shared before booking.',
      approvedForPublic: false,
    },
    faqs: [
      {
        question: 'Is this a psychological assessment that predicts my exact career?',
        answer:
          'No. A career exploration activity provides guidance and realistic role context—never a rigid diagnostic test or guaranteed career match.',
      },
    ],
    responsibleDisclaimer:
      'Important Promise: Provides structured career orientation and guidance only; no guaranteed employment or placement promises.',
    featured: true,
    status: 'published',
    seoTitle: 'Career Discovery Workshop | KELVYNT Technologies',
    metaDescription:
      'Student-friendly orientation workshop comparing technology career paths, entry-level expectations, and practical next steps.',
  },
];

export const initialInsights: InsightArticleDTO[] = [
  {
    slug: 'engineering-corporate-websites-for-trust-and-conversion',
    title: 'Engineering Startup Websites That Balance Dark Impact With Light Clarity',
    category: 'Web Engineering',
    excerpt:
      'Why modern technology companies combine dark atmospheric hero moments with crisp light reading surfaces, purposeful motion, and validated enquiry pipelines.',
    body: [
      'A technology startup website has seconds to establish technical credibility while staying easy to scan. Completely dark interfaces can tire readers during long technical case studies or program syllabi, whereas generic all-white templates rarely communicate engineering craft.',
      'Following a disciplined 60% light / 40% dark balance—using deep Carbon and Charcoal surfaces for high-impact heroes, architecture panels, and calls to action while keeping Off-White canvases for detailed services, pricing tables, and reading—gives visitors both energy and legibility.',
      'Behind the visual layer, Next.js App Router paired with a clean Express.js and MongoDB persistence stack keeps public pages fast and SEO-indexable while validating enquiry forms rigorously on the server.',
      'Finally, honest governance matters: publish only verified client projects, transparent pilot pricing ranges labeled clearly as proposed until confirmed, and explicit privacy boundaries.',
    ],
    authorName: 'KELVYNT Engineering Editorial',
    authorRole: 'Web & Platform Architecture',
    publishedDate: '2026-12-01',
    readingTime: '4 min read',
    coverImageUrl: '/images/insight-web-engineering.svg',
    coverImageAlt: 'KELVYNT dark-and-light web architecture diagram',
    tags: ['Next.js', 'MERN Architecture', 'UI Systems', 'Technical SEO'],
    relatedSlugs: ['career-discovery-vs-coding-course-hype', 'pragmatic-ai-automation-with-human-guardrails'],
    status: 'published',
    seoTitle: 'Balancing Dark Impact and Light Clarity on Startup Websites | KELVYNT Insights',
    metaDescription:
      'How Next.js, purposeful Framer Motion, and a 60/40 light-and-dark visual system improve corporate trust and enquiry conversion.',
  },
  {
    slug: 'career-discovery-vs-coding-course-hype',
    title: 'Technical Foundations + Career Readiness: Why Both Matter for Students',
    category: 'Career Development',
    excerpt:
      'Why college students need guided practical labs, a real mini-project, and honest portfolio preparation instead of motivational hype or endless video playlists.',
    body: [
      'Many student programs swing between two unhelpful extremes: pure motivational talks without hands-on technical practice, or passive recorded video libraries with no feedback or career context.',
      'In KELVYNT’s Career Development model, practical technical learning sits firmly at the core. Students pick one track—such as Web Development, Python & Data, AI & Automation, Cybersecurity, UI/UX Design, or QA Testing—and complete guided exercises leading to a documented mini-project.',
      'Supporting modules—like GitHub README organization, entry-level resume clarity, LinkedIn positioning, and explaining how your project works in mock interviews—then build directly on top of that real technical foundation.',
      'Equally important is honesty: no responsible learning program promises guaranteed jobs, placements, or salaries. Real progress comes from genuine curiosity, hands-on output, and clear next-step guidance.',
    ],
    authorName: 'KELVYNT Career Development Team',
    authorRole: 'Student Programs & Readiness',
    publishedDate: '2026-11-28',
    readingTime: '5 min read',
    coverImageUrl: '/images/insight-career-discovery.svg',
    coverImageAlt: 'Illustration linking 6 technical learning tracks with 8 career-readiness modules',
    tags: ['Career Development', 'Technical Tracks', 'Students', 'Fresh Graduates'],
    relatedSlugs: ['bridging-campus-learning-and-industry-expectations'],
    status: 'published',
    seoTitle: 'Technical Foundations + Career Readiness for Students | KELVYNT Insights',
    metaDescription:
      'Combining hands-on technical tracks and practical career-readiness modules without unrealistic placement promises.',
  },
  {
    slug: 'pragmatic-ai-automation-with-human-guardrails',
    title: 'Pragmatic AI & Workflow Automation: Reliability Before Complexity',
    category: 'AI & Automation',
    excerpt:
      'Practical principles for implementing AI integrations and business workflow automation with schema validation, fallback routing, and human review.',
    body: [
      'Businesses adopt AI automation to save operational hours, yet unguarded pipelines quickly create inconsistent customer communication or brittle integrations.',
      'Dependable automation relies on boring, rock-solid engineering: strict Zod schema validation at intake, structured MongoDB audit logs, deterministic rule-based fallbacks when external model APIs stall, and human approval before sending commercial responses.',
      'When applied to enquiry triage, internal classification, or document workflows, guardrailed automation delivers immediate productivity without compromising brand trust.',
    ],
    authorName: 'KELVYNT Systems Editorial',
    authorRole: 'AI & Process Automation',
    publishedDate: '2026-11-22',
    readingTime: '4 min read',
    coverImageUrl: '/images/insight-ai-guardrails.svg',
    coverImageAlt: 'Diagram illustrating validated intake, AI triage, and human approval gate',
    tags: ['AI Integration', 'Workflow Automation', 'Guardrails', 'Node.js'],
    relatedSlugs: ['engineering-corporate-websites-for-trust-and-conversion'],
    status: 'published',
    seoTitle: 'Pragmatic AI & Workflow Automation | KELVYNT Insights',
    metaDescription:
      'Designing reliable AI workflow automation with schema validation, deterministic fallbacks, and human review.',
  },
  {
    slug: 'bridging-campus-learning-and-industry-expectations',
    title: 'How Colleges Can Introduce Practical Industry Exposure Without Hype',
    category: 'Institutional Perspectives',
    excerpt:
      'Structured group cohorts and single-session career discovery workshops tailored around real semester calendars and transparent budgets.',
    body: [
      'Colleges increasingly look for industry partners who respect academic schedules and avoid exaggerated placement marketing.',
      'Through modular formats—from concise Career Discovery Workshops to institution-sponsored College Group Cohorts—students experience how cross-functional teams build web apps, run QA test plans, analyze data, and present work clearly on GitHub.',
      'Transparent syllabus definitions and honest student expectations turn campus collaborations into lasting value.',
    ],
    authorName: 'KELVYNT Institutional Partnerships',
    authorRole: 'College Collaborations',
    publishedDate: '2026-11-15',
    readingTime: '3 min read',
    coverImageUrl: '/images/insight-campus-bridge.svg',
    coverImageAlt: 'Diagram connecting campus foundations with industry readiness',
    tags: ['Colleges', 'Group Cohorts', 'Career Readiness'],
    relatedSlugs: ['career-discovery-vs-coding-course-hype'],
    status: 'published',
    seoTitle: 'How Colleges Can Introduce Practical Industry Exposure | KELVYNT Insights',
    metaDescription:
      'Modular workshops and student cohorts helping colleges bridge academic theory and practical industry readiness.',
  },
];

export const initialPages: SitePageDTO[] = [
  {
    slug: 'about',
    title: 'About KELVYNT Technologies',
    heroHeadline: 'Intelligent Ideas. Practical Technology. Human Progress.',
    heroSubheadline:
      'KELVYNT Technologies is a startup positioned at the intersection of practical technology delivery for businesses and accessible Career Development for students.',
    bodySections: [
      {
        heading: 'Our Startup Story & Purpose',
        content:
          'KELVYNT brings intelligent ideas and practical technology together to help businesses move forward and help people prepare for changing industries. We serve two connected audiences: founders and organizations seeking dependable digital systems, and college students or fresh graduates seeking realistic direction and practical technical exposure.',
      },
      {
        heading: 'Mission, Vision & Personality',
        content:
          'We design and engineer technology that feels human, credible, and useful—avoiding bloated agency overhead on the business side and unrealistic job-guarantee hype on the student side.',
        bullets: [
          'Professional: Polished, precise, and reliable execution at every touchpoint.',
          'Intelligent: Structured thinking paired with useful, evidence-led engineering and career guidance.',
          'Approachable: Clear human language and student-friendly program transparency.',
        ],
      },
      {
        heading: 'How KELVYNT Works: Six-Stage Delivery Lifecycle',
        content:
          'Whether delivering a client website, custom software, or automation pipeline, our workflow stays lean, structured, and accountable:',
        bullets: [
          '1. Understand — Clarify business goals, audience tasks, constraints, and non-goals.',
          '2. Plan — Define lean technical architecture, milestones, and acceptance criteria.',
          '3. Design — Establish typography, contrast, wireframes, and motion discipline.',
          '4. Build — Engineer clean Next.js, TypeScript, Node.js/Express, and MongoDB modules.',
          '5. Test — Validate forms, security boundaries, accessibility, responsiveness, and SEO.',
          '6. Support — Deploy cleanly with ongoing updates, monitoring, and transparent handover.',
        ],
      },
    ],
    // SRS §4.2 & §14.1: Team profiles are published ONLY after names, roles, and photographs are approved.
    teamMembers: [],
    seoTitle: 'About Us | KELVYNT Technologies',
    metaDescription:
      'Learn about KELVYNT Technologies, our startup mission, six-stage delivery approach, and connected verticals in Technology Services and Career Development.',
    status: 'published',
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    heroHeadline: 'Privacy Policy',
    heroSubheadline:
      'How KELVYNT Technologies collects, processes, protects, and retains corporate and enquiry data on this public website.',
    bodySections: [
      {
        heading: '1. Scope of This Corporate Website',
        content:
          'This website is the public corporate platform for KELVYNT Technologies. It provides information about Technology Services and Career Development programs and enables businesses, colleges, and prospective learners to submit enquiries. It does not provide student login, personal student dashboards, assessments, attendance tracking, resume repositories, or certificate records.',
      },
      {
        heading: '2. Information Collected Through Enquiry Forms',
        content:
          'When you submit a Project Enquiry, General Contact, College Collaboration, or Program Enquiry form, we collect only the minimum personal and organizational details necessary to respond (such as name, email address, optional phone number, institution/company, track or service interest, and message), along with timestamp and source page path for routing and security.',
      },
      {
        heading: '3. How Your Data Is Used & Protected',
        content:
          'Submitted enquiry records are used strictly to review your request, route notifications to designated KELVYNT staff, reply to your enquiry, and protect public endpoints against spam or abuse. All inputs are validated server-side, optional project brief files are verified by type/size/content and stored privately, and admin access is protected with role-based permissions.',
      },
      {
        heading: '4. Retention, Deletion & Legal Compliance',
        content:
          'Enquiry data is retained only as long as reasonably required to respond to your request and maintain operational records. You may request access to, correction of, or deletion of your submitted enquiry details via our Contact page. Applicable Indian privacy, consumer, and tax obligations are reviewed prior to commercial launch.',
      },
    ],
    seoTitle: 'Privacy Policy | KELVYNT Technologies',
    metaDescription:
      'Read KELVYNT Technologies privacy policy covering minimal enquiry data collection, server-side validation, private storage, and deletion rights.',
    status: 'published',
  },
  {
    slug: 'terms',
    title: 'Terms and Conditions',
    heroHeadline: 'Terms & Conditions',
    heroSubheadline:
      'Terms governing access to the KELVYNT Technologies public website, technology service descriptions, and Career Development program information.',
    bodySections: [
      {
        heading: '1. Corporate Information Purpose',
        content:
          'Content published on this website informs businesses, colleges, and students about KELVYNT Technologies offerings. Commercial project delivery terms, fees, and timelines become binding only under separate signed project agreements.',
      },
      {
        heading: '2. Career Development & Pricing Disclosures',
        content:
          'Submitting a Program Enquiry requests syllabus, schedule, and confirmed commercial terms from our team—it does not constitute student account creation or confirmed enrolment. Proposed introductory pilot fees displayed on this site are subject to final cohort confirmation. Career Development programs provide structured technical exposure and career preparation; they do not guarantee jobs, internships, placements, salaries, or career matching.',
      },
      {
        heading: '3. Intellectual Property & Acceptable Use',
        content:
          'The KELVYNT name, stylised K monogram, brand visuals, original copy, and codebase structures belong to KELVYNT Technologies or are displayed with permission. Automated scraping, spam submissions, or unauthorized attempts to access protected administrative endpoints are strictly prohibited.',
      },
    ],
    seoTitle: 'Terms and Conditions | KELVYNT Technologies',
    metaDescription:
      'Terms and conditions governing use of the KELVYNT Technologies corporate website, services enquiries, and Career Development disclosures.',
    status: 'published',
  },
];
