export type Lang = "en" | "es"

export const LANG_COOKIE = "canon_lang"
export const DEFAULT_LANG: Lang = "es"

export const content = {
  en: {
    shared: {
      nav: {
        productsLabel: "Products",
        diagnosisLabel: "Zero · sees",
        executorLabel: "One · acts",
        byCanon: "by Canon Platform",
        earlyAccess: "Get early access",
        requestDemo: "Request a demo",
        readArchitecture: "Read the architecture",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        productGroups: {
          helpdesk: { category: "Help desk", zero: "ZeroTouch", one: "OneTouch" },
          infrastructure: { category: "Infrastructure", zero: "ZeroDrift", one: "OneDrift" },
          licenses: { category: "Licenses & access", zero: "ZeroWaste", one: "OneWaste" },
          cloudspend: { category: "Cloud spend", zero: "ZeroSpend", one: "OneSpend" },
          complaints: { category: "Complaints & claims", zero: "ZeroLag", one: "OneLag" },
        },
        joinWaitlist: "Join the waitlist",
        partners: "Partners",
        platform: "Platform",
        workspace: "Workspace",
        customerService: "Customer service",
        agentFactory: "Agent factory",
        governed: "Governed agents",
        company: "Company",
        diagnosis: "Book a meeting",
      },
      form: {
        name: "Name",
        namePlaceholder: "Ada Lovelace",
        email: "Company email",
        emailPlaceholder: "you@company.com",
        message: "Message",
        messagePlaceholder: "Tell us about your stack and what you want to automate.",
        submit: "Request a demo",
        submitting: "Sending…",
        successTitle: "Request received",
        successBody: "Thanks — our team will get back to you within one business day.",
        successReset: "Send another request",
        error: "Something went wrong. Please try again.",
      },
      footer: {
        platform: "Platform",
        solutions: "Solutions",
        docs: "Docs",
        legal: "Legal",
        contact: "Contact",
        aCanonProduct: "A Canon Platform product",
        tagline: "AI agents and people running your operations. With control.",
        rights: "All rights reserved.",
        docsLinks: {
          architecture: "Architecture",
          api: "API reference",
          changelog: "Changelog",
        },
        legalLinks: {
          privacy: "Privacy",
          terms: "Terms",
          security: "Security",
          dpa: "DPA",
        },
        contactLinks: {
          sales: "Talk to sales",
          support: "Support",
          careers: "Careers",
        },
        emailPlaceholder: "you@company.com",
        emailCta: "Get early access",
        emailSuccess: "You're on the list. We'll be in touch.",
      },
    },

    canon: {
      hero: {
        eyebrow: "Canon Platform",
        title: "Ship AI agents to production — without a platform team.",
        sub: "Orchestrate, govern, and observe AI agents in production — with transparent metering, identity-based policy, and full traceability built in from day one.",
        primary: "Get early access",
        secondary: "Read the architecture",
      },
      problem: {
        label: "The problem",
        body: "Agents are easy to demo and hard to operate. Without governance, metering, and observability, every agent in production is a black box with a credit card.",
      },
      pillars: {
        label: "Platform",
        title: "Three pillars, one control plane",
        items: [
          {
            title: "Orchestration",
            body: "Agents that work together on graph-based workflows, with a multi-model gateway so you never depend on a single AI provider.",
          },
          {
            title: "Governance",
            body: "Identity-based permissions on every action. Agents are born with tests, earn autonomy step by step, and a drifting agent is stopped. People approve what matters.",
          },
          {
            title: "Records and metering",
            body: "What each agent did, who approved it and what it cost, in a ledger-backed history that can't be altered.",
          },
        ],
      },
      architecture: {
        label: "Architecture",
        title: "Every layer, in the open",
        productsLabel: "Products",
        products: ["Workspace", "ZeroTouch / OneTouch", "ZeroDrift / OneDrift", "ZeroSpend / OneSpend", "ZeroWaste / OneWaste", "ZeroLag / OneLag", "Agent factory"],
        baseLabel: "Common foundation",
        layers: [
          "Agent Graph Engine",
          "Multi-Model Gateway",
          "Identity & Policy",
          "Event Bus",
          "Observability",
          "Metering Ledger",
        ],
        caption: "Every product runs on the same foundation, alone or together. Every layer replaceable, every layer inspectable.",
      },
      deployment: {
        label: "Deployment",
        title: "Run Canon Platform where your data lives",
        modes: [
          {
            title: "Canon Platform Cloud",
            body: "As a service. We run it and you start fast.",
          },
          {
            title: "Your cloud",
            body: "Installed in your AWS, Azure or Google Cloud account, with your data and your keys. For regulated industries.",
          },
        ],
      },
      footerCta: {
        title: "Put your agents under governance.",
        sub: "Join the early access program and get an architecture review with our team.",
      },
    },

    home: {
      hero: {
        eyebrow: "Canon Platform",
        title: "Your company grew. Your operation got complex. Put AI agents to work on it, with control.",
        sub: "For mid-size companies with several systems, a contact center and a help desk. Agents serve, resolve and watch over; your team approves what matters. Everything is recorded and measured.",
        watch: "Watch the video (3 min)",
        primary: "Book a meeting",
        badges: ["As a service or in your cloud"],
        close: "Close video",
      },
      problem: {
        label: "The problem",
        title: "Your operation grew faster than your team",
        items: [
          { title: "Nobody has the full map", body: "Several systems, legacy and vendors. If a key person leaves, the knowledge leaves with them." },
          { title: "The help desk solves the same thing again and again", body: "The same problem comes back under different names, and nobody sees the pattern." },
          { title: "The contact center can't keep up", body: "The same questions arrive on WhatsApp, web and phone, all day long." },
          { title: "Manual processes between systems", body: "Data entry, approvals and follow-ups done by hand, each person their own way." },
          { title: "The cloud and license bill keeps growing", body: "Every month it costs more, and it's hard to see what's left over." },
        ],
        closing: "AI can help. But only if you know what it does, who approved it and what it costs.",
      },
      forWhom: {
        label: "Who it's for",
        title: "Built for mid-size companies with a complex operation",
        lead: "Your operation no longer fits in one person's head. It's for you if:",
        yes: ["You use several systems, legacy systems or different vendors.", "You have more than one area, each with its own lead.", "You have or need a contact center, a help desk, or both.", "Your systems change often and nobody has the full map."],
        start: { lead: "Is your operation still simple?", text: "Start with Canon Start: the same platform in a light version, to grow with control from day one and move to the full version without changing anything.", cta: "Book a meeting" },
        compareTitle: "Not just another assistant",
        colA: "AI assistants for your team",
        colB: "Canon Platform",
        rows: [
          { label: "What for", a: "Help each person work faster", b: "Run the company's operation with agents" },
          { label: "Where they work", a: "On each person's computer or phone", b: "Connected to your systems, your cloud and your contact center" },
          { label: "Who sets the rules", a: "Each user", b: "The company: permissions, approvals and a stop for drifting agents" },
          { label: "What's recorded", a: "It depends on each person", b: "Every action by every agent, who approved it and what it cost" },
          { label: "How far it goes", a: "Personal tasks", b: "Several systems, legacy, help desk and customer service" },
        ],
        closing: "Assistants help each person. Canon runs the whole operation, and governs them too.",
      },
      solutions: {
        label: "Solutions",
        title: "Start with what hurts most",
        more: "Learn more",
        zeroOne: {
          rule: "Each solution comes in two parts: Zero looks and tells you what's going on, without touching anything. One acts on what Zero found, with your approval.",
          zero: "Zero → sees",
          one: "One → acts",
          example: "ZeroTouch finds that 1,000 tickets a month are the same VPN access problem. OneTouch resolves them with a procedure your team approved once.",
          ladder: "You start with Zero, risk-free, with a first report in 48-72 hours. When you trust what it found, you turn on One.",
        },
        items: [
          { title: "Know what you have, and what breaks before you touch it", body: "A living map of your cloud, your code, your legacy systems and the business goals they support. The knowledge stays in your company, not in one person's head.", chips: ["ZeroDrift · diagnoses", "OneDrift · resolves"], href: "/zerodrift" },
          { title: "Fewer repeated tickets", body: "See what keeps coming back to your help desk, what's misclassified and what to automate first. First report in 48-72 hours.", chips: ["ZeroTouch · diagnoses", "OneTouch · resolves"], href: "/zerotouch" },
          { title: "Serve more customers without adding people", body: "An integrated contact center, built to measure: WhatsApp, web and phone in one screen, run by AI agents, people, or both.", chips: ["Workspace", "Apunte", "Casus"], href: "/workspace" },
          { title: "Automate without losing control", body: "Describe in one sentence the agent a process needs. It's born with its tests, works by your rules, and a person approves what matters.", chips: ["Agent factory"], href: "/fabrica-de-agentes" },
          { title: "Stop paying for what you don't use", body: "Reconcile every cloud and license invoice against actual usage and find what you pay for and don't use.", chips: ["ZeroSpend · diagnoses", "OneSpend · resolves", "ZeroWaste · diagnoses", "OneWaste · resolves"], href: "/zerospend" },
        ],
      },
      caseStudy: {
        label: "How it works",
        title: "A day at Roblante",
        body: "Billing goes down at one of Roblante's stores. AI agents answer customers, open the case and find what changed. A scam that takes advantage of the outage is caught in time. Everything in one place, with proof of every step.",
        caption: "Sample data.",
      },
      metrics: {
      eyebrow: "Why it matters",
      title: "What operating without control costs",
      disclaimer: "Market data with sources, and estimated examples based on stated assumptions. These are not customer results.",
      sourcePrefix: "Source:",
      items: [
        {
          product: "ZeroDrift",
          value: "73%",
          fact: "of organizations run hybrid cloud: more systems, and harder to know what breaks.",
          source: "Flexera, State of the Cloud 2026",
          label: "What ZeroDrift does",
          example: "Answers “What breaks if I change X?” in seconds, before you deploy.",
        },
        {
          product: "ZeroTouch",
          value: "$22",
          fact: "is the average fully loaded cost of a level-1 service desk ticket.",
          source: "HDI / MetricNet",
          label: "Estimated example",
          example: "5,000 tickets/month × 20% repeat and automatable ≈ $22,000 per month.",
        },
        {
          product: "Workspace",
          value: "7×",
          fact: "more expensive: an agent-assisted contact ($13.50) vs. one resolved in self-service ($1.84).",
          source: "Gartner",
          label: "Estimated example",
          example: "20,000 contacts/month × 25% resolved by AI agents ≈ $58,000 per month.",
        },
        {
          product: "ZeroSpend",
          value: "29%",
          fact: "of cloud infrastructure and platform spend is wasted.",
          source: "Flexera, State of the Cloud 2026",
          label: "Estimated example",
          example: "A $50,000/month cloud bill, recovering one third of the waste ≈ $4,800 per month.",
        },
      ],
      footer: "Pilots underway in banking, retail and services. Private references under NDA during your evaluation.",
      cta: "Run the numbers for your case",
    },
      governance: {
        label: "Why Canon Platform",
        title: "Agents that work by your rules",
        sub: "Yours, ours and third parties'. AI proposes; your team decides.",
        items: [
          { title: "Born with tests", body: "The factory creates each agent with the tests it must pass. If it fails, it never reaches production." },
          { title: "Autonomy is earned", body: "At first every action asks for permission, approved by someone other than the requester. Over time, what works becomes automatic." },
          { title: "If an agent drifts, it's stopped", body: "Its permission is cut and its owner is notified, even for third-party agents." },
          { title: "Everything recorded and measured", body: "What each agent did, who approved it and what it cost, in a history that can't be altered." },
        ],
        videoTitle: "How an agent is born",
        factoryLink: "See how an agent is born in the factory",
      },
      start: {
        label: "How we work",
        title: "One process working first. Then the next one.",
        sub: "It's not software we hand over and walk away from. We choose together where to start, put it to work on real cases and measure the before and after.",
        steps: [
          { title: "Map", body: "We look at your processes and where time and money go: customer service, help desk, systems or spend." },
          { title: "Choose", body: "Together, we pick where to start: what pays off first." },
          { title: "Launch", body: "We turn on the product or build the agent, connected to your systems and with the tests it must pass." },
          { title: "Measure and iterate", body: "We test it with real cases, correct it and measure it. It earns autonomy over time, and we move on to the next one." },
        ],
        checks: [
          "We start with a free 30-minute conversation.",
          "Priorities, scope and budget are agreed before we start.",
          "For the help desk and infrastructure, a read-only diagnosis with ZeroTouch or ZeroDrift: first report in 48-72 hours.",
        ],
      },
      modular: {
        left: { title: "Start with one product, add the rest", body: "Each piece works alone or together with the others. You pay for what you use." },
        right: { title: "As a service or in your cloud", body: "Canon Platform Cloud: we run it, you start fast. Your cloud: installed in your AWS, Azure or Google Cloud account, with your data and your keys." },
      },
      partnersStrip: {
        text: "Do you build, operate, resell or recommend technology? Offer Canon Platform to your clients.",
        link: "See the partner program",
      },
      videoNote: "Video in Spanish.",
    },
    partnersPage: {
      eyebrow: "For partners",
      title: "For those who bring AI agents to mid-size companies",
      sub: "Deliver AI agents to mid-size companies, including regulated ones, without building a control plane from scratch. The trust layer, ready for your brand.",
      cta: "Talk to us",
      waysLabel: "Four ways to work with us",
      ways: [
        { verb: "Build", title: "Software factories", body: "Build your agents on Canon Platform and deliver them with metering for billing, governance for compliance and observability for support." },
        { verb: "Operate", title: "Consultancies and managed services", body: "Run several clients from one place: each client with its own agents, rules and records, and your team overseeing everything." },
        { verb: "Resell", title: "Resellers and white label", body: "You already sell to your own client base. Add Canon Platform to what you offer, under your brand." },
        { verb: "Refer", title: "AI consultancies and agencies", body: "When a client needs scale, integration or control, refer them to Canon Platform and earn a commission." },
      ],
      waysNote: "Terms are agreed case by case.",
      getLabel: "What you get",
      get: [
        "Transparent usage-based billing, ready to use",
        "The guarantees companies ask for: code escrow, step-in rights, audit and policies",
        "Agent governance: agents are born with tests, earn autonomy step by step, and everything is recorded",
        "Deploy in your cloud or your client's",
        "Your brand up front",
      ],
      whyLabel: "Why it matters",
      why: "Mid-size companies don't buy agents they can't audit. With Canon Platform, a small team can offer the guarantees they ask for.",
    },
    platformPage: {
      eyebrow: "Platform",
      title: "A control plane for AI agents in production",
      sub: "Orchestrate, govern and observe AI agents with transparent metering, identity-based policies and full traceability from day one.",
      integrationsLabel: "Integrations",
      integrationsTitle: "Works with the agents and systems you already have",
      integrations: "Connects with other agents through MCP and A2A (for example AWS DevOps Agent or Azure SRE Agent) and exposes its own agents the same way. Third-party agents work under the same rules as yours: permissions, records and a stop if they drift.",
      systemsLabel: "Connects with",
      systems: ["Contact center on AWS", "WhatsApp", "CRM", "ITSM (ServiceNow, InvGate, HaloITSM, BMC Helix)", "AWS, Azure, Google Cloud", "GitHub, GitLab, Azure DevOps"],
      cta: "Book a meeting",
    },
    workspacePage: {
      eyebrow: "Workspace · Canon Platform",
      title: "Your contact center, run by AI agents and people.",
      sub: "WhatsApp, web, phone and a mobile app in one screen. AI agents handle the simple things, your team takes care of what matters, and every conversation is recorded.",
      primary: "Book a meeting",
      watch: "Watch the video (2 min)",
      videoLabel: "Video",
      videoTitle: "Workspace in two minutes",
      includesLabel: "What's included",
      includesTitle: "Everything your service team needs, in one place",
      includes: [
        { title: "Every channel, one screen", body: "WhatsApp, web chat and phone come into the same place. Nobody has to jump between apps." },
        { title: "AI agents on the front line", body: "They answer the simple questions on their own and hand off the rest to the right agent or person, with the context already loaded." },
        { title: "Apunte, the copilot", body: "It understands what the customer wants, suggests answers to your team and flags fraud attempts in red before it's too late." },
        { title: "Casus, every case in order", body: "Each request becomes a case with its full history. If you already have a CRM, Workspace works with it." },
        { title: "Mobile app for your team", body: "Account managers answer from their phone, as easily as WhatsApp, but the conversation stays in the company, not in a personal chat." },
        { title: "A view for each role", body: "First-line service, specialists and supervisors each see what's theirs. Everything comes in through the same door and is routed by role." },
      ],
      layersLabel: "Built to measure",
      layersTitle: "Ready to use, and adapted to your business",
      layers: [
        { title: "Ready from day one", body: "The screen, the channels, the front-line agents, Apunte and Casus." },
        { title: "Configured for you", body: "Fraud rules for your industry, alert thresholds and the CRM fields your team needs to see." },
        { title: "Built for you", body: "Connection to your systems, your own rules and new agents for your processes." },
      ],
      whereLabel: "Where it runs",
      whereTitle: "On your contact center or ours",
      where: [
        { title: "You already have a contact center on AWS", body: "Workspace sits on top of it. Your number, your queues and your data stay where they are." },
        { title: "You don't have one", body: "You use ours, and your team works only from Workspace. As a service or installed in your cloud." },
      ],
      governance: "Every agent in Workspace, ours or yours, works under Canon Platform's rules: tests before going live, permissions people approve, and a record of every action.",
      governanceLink: "See how agents are governed",
    },
    factoryPage: {
      eyebrow: "Agent factory · Canon Platform",
      title: "Build your own agents. Governed from day one.",
      sub: "Describe the agent you need in one sentence. The factory builds it with its tools and its tests, and if it doesn't pass them, it isn't published.",
      watch: "Watch the video (2 min)",
      primary: "Book a meeting",
      videoTitle: "How an agent is born",
      stepsLabel: "How an agent is born",
      stepsTitle: "From a description to production, with tests",
      steps: [
        { title: "Specification", body: "Start from an example, a form or a single sentence: what the agent does, which tools it may use and which questions it must answer correctly." },
        { title: "Generation", body: "In seconds, the factory builds the complete agent on the same foundation as Canon's own agents: code, instructions, tools and test cases." },
        { title: "Quality gate", body: "The agent answers reference questions. If it doesn't pass, it doesn't ship." },
        { title: "Publication", body: "It joins the catalog with its version, its tools and its quality result, just like every other agent." },
      ],
      afterLabel: "After it's published",
      afterTitle: "It keeps working under your rules",
      reviewNote: "Nothing touches the platform until a person reviews the preview and decides to move ahead.",
    },
    zerotouch: {
      hero: {
        eyebrow: "ZeroTouch · part of Suite Zero",
        tagline: "Suite Zero — read-only access. Zero risk of touching your data.",
        title: "An X-ray of your help desk. Every day.",
        sub: "ZeroTouch reads your whole help desk and shows you what repeats, where it gets stuck and what changed — before it turns into the next fire.",
        primary: "Get your first diagnosis",
      },
      principle: {
        label: "Sees everything. Touches nothing.",
        title: "Sees everything. Touches nothing.",
        body: "ZeroTouch is read-only. It doesn't close tickets, doesn't reassign them, doesn't reply to end users. It diagnoses and explains — the decisions are yours.",
      },
      how: {
        label: "How it works",
        title: "From your tickets to clear findings",
        steps: [
          { title: "Connect", body: "Read-only access to your ITSM's API or a ticket export: open and closed tickets, categories, groups and times." },
          { title: "Group", body: "Groups by meaning, not by label: finds which tickets are the same problem described in different words." },
          { title: "Detect", body: "Flags what repeats, what gets stuck and what changed, with 15 help desk indicators." },
          { title: "Ask", body: "Ask in plain words — \"what keeps repeating in the network queue?\" — and get answers backed by real ticket examples." },
        ],
      },
      find: {
        label: "First report",
        title: "What you find in the first report",
        items: [
          { title: "Problems that keep coming back", body: "Tickets that are the same problem in different words, grouped together with the fix that usually solves them. Your best candidates to automate." },
          { title: "A messy catalog", body: "Miscategorized tickets and categories worth merging, with a confidence level for each recommendation." },
          { title: "Where things get stuck", body: "Groups piling up work, escalations bouncing between teams and zombie tickets nobody closes." },
          { title: "What changed", body: "Volume spikes by date and country, and categories that suddenly grow — before they become a fire." },
        ],
      },
      integrations: {
        title: "Works with your ITSM",
        items: ["ServiceNow", "InvGate", "HaloITSM", "BMC Helix", "and more"],
      },
      benefits: {
        label: "Benefits",
        title: "Full visibility, with no risk",
        items: [
          { title: "As a service or on your server", body: "Read-only access. If you prefer, it runs inside your infrastructure, with your own AI models." },
          { title: "From first access to first report: 48 to 72 hours", body: "No consultants, no data cleanup project first." },
          { title: "Every finding with its evidence", body: "Each finding comes with the tickets that back it up, under Canon Platform governance." },
        ],
      },
      nextStep: {
        title: "Once you have the map, someone has to act.",
        body: "OneTouch works on every ZeroTouch finding — with your approval at every step.",
        linkLabel: "Explore OneTouch",
        href: "/onetouch",
      },
      footerCta: {
        title: "See ZeroTouch on your tickets",
        sub: "Bring a ticket export and we'll show you what keeps repeating.",
      },
    },

    zerodrift: {
      video: { label: "Video", title: "ZeroDrift in two minutes" },
      hero: {
        eyebrow: "ZeroDrift",
        title: "Your infrastructure, finally explainable.",
        sub: "ZeroDrift is an AI SRE that reads your clouds, your legacy systems, your code and your tickets, and answers two questions only your most senior engineer can answer today: why your system is the way it is, and what breaks if you touch it. With sources.",
        primary: "Get your first diagnosis",
      },
      sees: {
        label: "Context",
        title: "What ZeroDrift sees",
        items: [
          "Architecture & inventory across your clouds: AWS, Azure, Google Cloud, OCI",
          "Legacy systems, such as Oracle",
          "Dependency & blast radius maps",
          "Source code",
          "Deploys, pipelines & commits",
          "Incident & ticket history (Jira, Azure DevOps)",
          "Cloud metrics & alarms (read-only)",
          "Permissions & vulnerabilities: who can access what, and what's exposed",
          "Business layer: goals and priorities, and the systems that support each one",
        ],
      },
      integrations: {
        label: "Integrations",
        title: "Works with your cloud's agents",
        body: "ZeroDrift connects through MCP with AWS DevOps Agent, Microsoft's Azure SRE Agent and Google's Gemini Cloud Assist. It gives them the context of your code, your architecture and your business, and uses what they see in day-to-day operations.",
        items: ["AWS DevOps Agent", "Azure SRE Agent", "Gemini Cloud Assist"],
      },
      useCases: {
        label: "Use cases",
        title: "One system of record, five kinds of answers",
        painLabel: "The moment",
        pitchLabel: "With ZeroDrift",
        tabs: [
          {
            title: "Engineering Leadership",
            pain: "Your best architect just gave notice.",
            pitch:
              "ZeroDrift turns tribal knowledge into a living, queryable map — no single departure leaves your team blind.",
          },
          {
            title: "SRE & Platform",
            pain: "3 AM. An alert fires. Nobody knows why.",
            pitch: "Cross-checks the alert against recent deploys and code changes to get to the root cause faster.",
          },
          {
            title: "Tech Leads",
            pain: "Is this change safe to ship?",
            pitch: "Blast radius simulated before every deploy — risk caught in review, not production.",
          },
          {
            title: "Security & CISO",
            pain: "400 vulnerabilities found. Which ones matter?",
            pitch: "Exposure prioritized by real business context, not just CVE severity.",
          },
          {
            title: "Product & Business",
            pain: "What does 'tx_flg_02' even mean?",
            pitch: "Cryptic systems translated to plain business language — no engineer required.",
          },
        ],
      },
      migration: {
        label: "Migrations & M&A",
        body: "Inherited a cloud you didn't build? ZeroDrift reconstructs the map, finds dead code, and prioritizes your migration by risk.",
        cta: "ZeroDrift for migrations",
      },
      maBand: {
        heading: "Evaluating an acquisition?",
        body: "The same engine runs as a one-time assessment for M&A — mapping who actually sustains a target's critical systems, and what breaks if they leave. Delivered in days, before or after close.",
        linkLabel: "See ZeroDrift for M&A",
        href: "/zerodrift/ma",
      },
      nextStep: {
        title: "The map shows the risk. OneDrift fixes it.",
        body: "Every infrastructure finding, turned into a change you approve before it's applied.",
        linkLabel: "Explore OneDrift",
        href: "/onedrift",
      },
      footerCta: {
        title: "Ask ZeroDrift about your system",
        sub: "Book a meeting and we'll show you the first answers on a read-only environment.",
      },
    },

    zerowaste: {
      badge: "Coming Soon",
      suite: "part of Zero Suite",
      hero: {
        eyebrow: "ZeroWaste",
        title: "You're paying for software nobody's using.",
        sub: "Your Effective License Position, updated every month — not just at renewal time. What today costs weeks of consulting and tens of thousands of dollars, running on its own, continuously, for a fraction of the cost.",
      },
      waitlist: {
        emailPlaceholder: "you@company.com",
        cta: "Join the waitlist",
        submitting: "Joining…",
        successTitle: "You're on the list",
        successBody: "We'll let you know the moment ZeroWaste is available.",
        error: "Please enter a valid email.",
      },
      what: {
        label: "What it does",
        title: "Three ways software spend leaks — caught automatically",
        items: [
          {
            title: "Zombie licenses",
            body: "Active accounts nobody has used in months.",
          },
          {
            title: "Duplicate spend across teams",
            body: "Two teams paying for the same tool.",
          },
          {
            title: "Renewal alerts",
            body: "Early warning before you renew the wrong way.",
          },
        ],
      },
      comparison: {
        label: "Why it's different",
        title: "Traditional consulting vs ZeroWaste",
        colA: "Traditional consulting",
        colB: "ZeroWaste",
        rows: [
          { a: "One-off project, 6–14 weeks", b: "Always on, from day 1" },
          { a: "A single snapshot of spend", b: "Real-time drift detection" },
          { a: "Manual analysis by consultants", b: "Automated engine" },
          { a: "High entry ticket (USD 10–50K)", b: "Accessible monthly base + % of savings" },
        ],
      },
      integrations: {
        label: "Integrations",
        title: "Connects with",
        items: ["Microsoft 365", "Google Workspace", "Salesforce"],
        note: "more integrations coming soon",
      },
      authority: {
        label: "Why trust it",
        body: "The same kind of analysis large consultancies run to uncover multi-million dollar software savings — running automatically for your company.",
      },
      nextStep: {
        title: "The suite includes its executor: OneWaste.",
        body: "When ZeroWaste is available, OneWaste reclaims what the diagnosis finds.",
        linkLabel: "Explore OneWaste",
        href: "/onewaste",
      },
    },
    zerolag: {
      suite: "part of Zero Suite",
      hero: {
        eyebrow: "ZeroLag · part of Suite Zero",
        titlePre: "The deadline passes before anyone ",
        titleHighlight: "notices",
        titlePost: ".",
        tagline: "Suite Zero — read-only access. Zero risk of touching your data.",
        sub: "ZeroLag reads your entire complaints system and finds what repeats, what's about to lapse, and where it comes from — before it escalates.",
        cta: "Get your first diagnosis",
        namePlaceholder: "Your name",
        emailPlaceholder: "you@company.com",
        submit: "Get your first diagnosis",
        submitting: "Sending…",
        successTitle: "Request received",
        successBody: "Thanks — we'll be in touch to set up your first diagnosis report.",
        error: "Please enter your name and a valid work email.",
      },
      pain: "There are complaints that were already resolved before, under a different case number and the same words. There are response deadlines that lapse without anyone noticing until it's too late. There's a pattern behind every repeated complaint, and right now nobody is looking at it.",
      principle: {
        label: "Sees everything. Touches nothing.",
        title: "Sees everything. Touches nothing.",
        body: "ZeroLag is read-only. It doesn't answer cases, doesn't close them, doesn't contact the claimant. It diagnoses, explains, and shows you the risk — the decisions are yours.",
      },
      steps: {
        title: "How it works",
        items: [
          {
            title: "Detects",
            body: "Reads your entire complaints system: open and closed cases, with their full history.",
          },
          {
            title: "Finds the pattern",
            body: "Groups by meaning, not by label: it surfaces which complaints are really the same case worded differently.",
          },
          {
            title: "Flags the risk",
            body: "Marks which cases are close to breaching the legal response deadline.",
          },
          {
            title: "Prioritizes",
            body: "Orders by regulatory urgency and by the area responsible.",
          },
        ],
      },
      find: {
        title: "What you find",
        items: [
          {
            title: "Repeat cases",
            body: "Complaints that are the same underlying problem, worded differently.",
          },
          {
            title: "Deadlines at risk",
            body: "Which cases are close to lapsing, with time left to act.",
          },
          {
            title: "Where it comes from",
            body: "Which area or process generates the same complaint over and over.",
          },
          {
            title: "Regulatory exposure",
            body: "What slow resolution is costing you, in risk.",
          },
        ],
      },
      benefits: [
        "Full visibility without changing a single case",
        "From access to first report: 48 to 72 hours",
        "Full traceability: every finding with its source",
      ],
      nextStep: {
        title: "Seeing it in time is the first step.",
        body: "OneLag answers, resolves, and closes every case within the deadline — with your approval.",
        linkLabel: "Explore OneLag",
        href: "/onelag",
      },
      form: {
        title: "Get your first diagnosis",
        body: "Connect read-only access and get your first report in 48-72 hours.",
      },
    },
    zerospend: {
      suite: "part of Zero Suite",
      hero: {
        eyebrow: "ZeroSpend",
        title: "Your cloud invoice says one thing. Your usage says another.",
        sub: "ZeroSpend reconciles every invoice line against your actual usage — multicloud, in your currency, even when you buy through a reseller. Every gap, explained.",
        secondaryCta: "Book a demo",
        reassurance: "First reconciliation report in 48–72 hours",
        namePlaceholder: "Your name",
        emailPlaceholder: "you@company.com",
        submit: "Get your first report",
        submitting: "Sending…",
        successTitle: "Request received",
        successBody: "Thanks — we'll be in touch to set up your first reconciliation report.",
        error: "Please enter your name and a valid work email.",
      },
      what: {
        label: "What it does",
        title: "Three questions your invoice can't answer on its own",
        items: [
          {
            title: "Line-by-line reconciliation",
            body: "Every charge on your invoice matched to real usage — every gap classified: timing, taxes, FX, reseller markup, commitments.",
          },
          {
            title: "Obvious waste",
            body: "Idle and orphaned resources, plus dev/QA environments running 24/7 that nobody shuts down.",
          },
          {
            title: "Commitments under control",
            body: "Coverage and utilization of Reserved Instances and Savings Plans, with an alert before every expiry.",
          },
        ],
      },
      diff: {
        label: "Why it's different",
        title: "The FinOps tool that starts from the invoice",
        body: "Cost management tools read what the cloud reports. ZeroSpend reconciles against what you were actually billed — which isn't always the same. Especially if you buy in local currency, with taxes, or through a partner.",
        badge: "Built on FOCUS 1.2, the open FinOps standard",
        invoiceLabel: "Invoice",
        usageLabel: "Usage",
        gapLabel: "Gap detected",
      },
      connects: {
        label: "Connects with",
        title: "Your billing exports, nothing else",
        items: [
          "AWS (CUR / Data Exports)",
          "Azure (Cost Management)",
          "Google Cloud (BigQuery billing)",
        ],
        note: "read-only access to your billing exports; no agents, no tagging required",
      },
      readonly: {
        label: "Suite principle",
        title: "Sees everything. Touches nothing.",
        body: "ZeroSpend is read-only. It doesn't buy commitments, shut down resources, or touch your infrastructure. It diagnoses, explains, and shows you the money — the decisions are yours.",
      },
      steps: {
        label: "How to start",
        title: "From connection to report in days",
        items: [
          {
            title: "Connect a read-only role to your billing exports",
            body: "Point a read-only role at your CUR, Cost Management, or BigQuery billing exports.",
          },
          {
            title: "ZeroSpend reconciles your latest invoice against actual usage",
            body: "Our engine matches every billed line to real consumption and classifies each gap.",
          },
          {
            title: "Your first report lands in 48–72 hours, no consultants, no tag cleanup",
            body: "You get a clear reconciliation report — the decisions stay with you.",
          },
        ],
      },
      nextStep: {
        title: "The discrepancy won't dispute itself.",
        body: "OneSpend builds the dispute with the evidence attached — you review it and you send it.",
        linkLabel: "Explore OneSpend",
        href: "/onespend",
      },
    },
    onespend: {
      suite: "Suite One — acts on what Zero finds, with your approval.",
      hero: {
        eyebrow: "OneSpend · part of Suite One",
        titlePre: "That overcharge never disputes ",
        titleHighlight: "itself",
        titlePost: ".",
        sub: "ZeroSpend finds the gap between what you were billed and what you actually used. OneSpend builds the dispute with the evidence attached — you review it and you send it.",
        primaryCta: "Request a demo",
      },
      pain: "Finding the exception on the invoice is the easy part. Building the dispute with the right evidence, routing it to the vendor or the reseller, and chasing it month after month is what nobody has time for. That's why the money you're owed goes unclaimed.",
      principle: {
        title: "It acts. Never without you.",
        body: "OneSpend sends nothing on its own. Every dispute waits for your review and your approval. The only exceptions are the rules you define yourself, for cases you've already validated.",
      },
      steps: {
        title: "How it works",
        items: [
          {
            title: "Takes the discrepancy",
            body: "Every exception ZeroSpend classified — an expired discount, a markup beyond what was agreed, a misapplied commitment, an incorrect tax or exchange rate — enters as a case.",
          },
          {
            title: "Builds the dispute",
            body: "It drafts the claim with supporting evidence: the invoice lines involved, the actual usage behind them, the applicable clause or commitment.",
          },
          {
            title: "Waits for your review",
            body: "The case sits in your queue with everything visible. Nothing goes out without your approval.",
          },
          {
            title: "Sends and follows up",
            body: "Once approved, it goes to the right recipient and gets tracked until there's an answer.",
          },
          {
            title: "Leaves a record",
            body: "What you recover is documented as leverage for your next renegotiation.",
          },
        ],
      },
      approval: {
        title: "What approval means",
        body: "Every case shows the amount claimed, the full evidence, and the exact text that would be sent. You can edit it, approve it, or discard it. If you want, you define rules for case types you've already validated; everything else is always approved by hand.",
      },
      limits: {
        title: "What it doesn't do",
        items: [
          "It doesn't negotiate on its own",
          "It doesn't accept settlements",
          "It doesn't modify contracts",
          "It doesn't make purchases or change your cloud",
        ],
      },
      pair: {
        title: "Start with the diagnosis",
        body: "OneSpend works on what ZeroSpend finds. You can start with the diagnosis alone and add the executor whenever you're ready.",
        linkLabel: "Explore ZeroSpend",
        href: "/zerospend",
      },
      form: {
        title: "Put your findings to work",
        body: "Bring a recent invoice and we'll walk through the disputes OneSpend would have built.",
      },
    },
    onetouch: {
      suite: "Suite One — acts on what Zero finds, with your approval.",
      hero: {
        eyebrow: "OneTouch · part of Suite One",
        titlePre: "Knowing what's broken doesn't ",
        titleHighlight: "fix",
        titlePost: " it.",
        sub: "ZeroTouch gives you the map of your help desk. OneTouch works on every finding — with your approval at every step.",
        primaryCta: "Request a demo",
      },
      pain: "The diagnosis tells you what's happening. Someone still has to sit down and resolve it, ticket by ticket, while the queue grows and the team can't keep up. The repeat cases come back every week and consume the same people who should be solving the hard problems.",
      principle: {
        title: "It acts. Never without you.",
        body: "Every OneTouch action waits for your approval. The only exceptions are the rules you define yourself, for cases you've already validated.",
      },
      steps: {
        title: "How it works",
        items: [
          {
            title: "Handles what repeats",
            body: "Cases ZeroTouch identified as identical resolutions are handled before they reach an analyst.",
          },
          {
            title: "Improves what comes in",
            body: "New tickets arrive complete from the start, with the information the team needs to resolve without back-and-forth.",
          },
          {
            title: "Fixes what's misfiled",
            body: "Anything that landed in the wrong category or queue gets redirected.",
          },
          {
            title: "Closes the loop",
            body: "It documents what was resolved, closes the case, and feeds the learning back into the diagnosis, which improves with every closed incident.",
          },
        ],
      },
      approval: {
        title: "What approval means",
        body: "Every proposed action arrives with the ticket, the suggested action, and the reason. You approve, edit, or discard. Automatic rules are optional and you define them yourself, case by case.",
      },
      impact: {
        title: "What changes in your operation",
        items: [
          {
            title: "Faster resolution",
            body: "On repeat cases, which are most of the volume.",
          },
          {
            title: "The team gets hours back",
            body: "For the work that actually needs human judgment.",
          },
          {
            title: "After-hours coverage",
            body: "Without adding on-call: the approval queue waits for the team.",
          },
        ],
      },
      limits: {
        title: "What it doesn't do",
        items: [
          "It doesn't reply to end users without approval",
          "It doesn't close tickets on its own",
          "It doesn't change your ITSM configuration",
          "It doesn't touch infrastructure",
        ],
      },
      pair: {
        title: "Start with the diagnosis",
        body: "OneTouch works on what ZeroTouch finds. You can start with the diagnosis alone and add the executor whenever you're ready.",
        linkLabel: "Explore ZeroTouch",
        href: "/zerotouch",
      },
      form: {
        title: "Bring a recent incident",
        body: "We'll walk through what OneTouch would have done with it, step by step.",
      },
    },
    onelag: {
      suite: "Suite One — acts on what Zero finds, with your approval.",
      hero: {
        eyebrow: "OneLag · part of Suite One",
        titlePre: "Seeing it in time doesn't ",
        titleHighlight: "resolve",
        titlePost: " it.",
        sub: "ZeroLag finds the pattern. OneLag answers, resolves, and closes every case within the deadline — with your approval.",
        primaryCta: "Request a demo",
      },
      pain: "Seeing the pattern is the easy part. Drafting the right response, meeting the required format, closing the case within the legal deadline, and documenting all of it is what consumes the team month after month, case by case.",
      principle: {
        title: "It acts. Never without you.",
        body: "No response goes out until you've reviewed and approved it. OneLag prepares the work; the decision to send is always yours.",
      },
      steps: {
        title: "How it works",
        items: [
          {
            title: "Takes the case",
            body: "Every pattern ZeroLag identified enters as a case to resolve.",
          },
          {
            title: "Drafts the response",
            body: "Using the approach that already worked on similar cases, in the required format.",
          },
          {
            title: "Waits for your review",
            body: "The case sits in your queue with the proposed response in full view.",
          },
          {
            title: "Sends and closes",
            body: "Once approved, it goes out, the case closes, and the documented backup stays on file, ready for audit.",
          },
        ],
      },
      approval: {
        title: "What approval means",
        body: "Every response arrives with the full case, the approach applied, and the exact text to be sent. You approve, edit, or discard.",
      },
      limits: {
        title: "What it doesn't do",
        items: [
          "It doesn't decide unprecedented cases without your review",
          "It doesn't change the company's response policy",
          "It doesn't represent the company outside the formal complaints channel",
          "It doesn't close a case without leaving documented backup",
        ],
      },
      pair: {
        title: "Start with the diagnosis",
        body: "OneLag works on what ZeroLag finds. You can start with the diagnosis alone and add the executor whenever you're ready.",
        linkLabel: "Explore ZeroLag",
        href: "/zerolag",
      },
      form: {
        title: "Bring a recent case",
        body: "We'll walk through the response OneLag would have prepared.",
      },
    },
    onedrift: {
      suite: "Suite One — acts on what Zero finds, with your approval.",
      hero: {
        eyebrow: "OneDrift · part of Suite One",
        titlePre: "Finding the risk doesn't ",
        titleHighlight: "fix",
        titlePost: " it.",
        sub: "ZeroDrift maps your infrastructure and your code. OneDrift works on every finding — with your approval on every change.",
        primaryCta: "Request a demo",
      },
      pain: "The map shows which resource is unused, which component is about to expire, which permission was left open. Someone has to clean that up one by one, with the constant fear of touching something they shouldn't. That's why the infrastructure backlog only grows.",
      principle: {
        title: "It acts. Never without you.",
        body: "No change reaches production without your explicit approval. You define the automatic rules yourself, for the cases you've already validated.",
      },
      steps: {
        title: "How it works",
        items: [
          {
            title: "Prioritizes by risk",
            body: "Takes ZeroDrift's findings and orders them by real impact, using the dependency map and blast radius.",
          },
          {
            title: "Proposes the change",
            body: "For each finding it prepares the concrete action, detailing what gets touched and what depends on it.",
          },
          {
            title: "Waits for your review",
            body: "Nothing reaches production without explicit approval.",
          },
          {
            title: "Executes and verifies",
            body: "Once applied, it confirms the result and updates the map.",
          },
        ],
      },
      approval: {
        title: "What approval means",
        body: "Every proposal shows the affected resource, which other components depend on it according to the map, and what happens if the change goes wrong. Approval is per action, not per batch.",
      },
      limits: {
        title: "What it doesn't do",
        items: [
          "It doesn't deploy new code",
          "It doesn't change architecture",
          "It doesn't act on environments you haven't enabled",
          "It doesn't execute anything outside the approval queue",
        ],
      },
      pair: {
        title: "Start with the diagnosis",
        body: "OneDrift works on what ZeroDrift finds. You can start with the diagnosis alone and add the executor whenever you're ready.",
        linkLabel: "Explore ZeroDrift",
        href: "/zerodrift",
      },
      form: {
        title: "Bring a recent finding",
        body: "We'll walk through the change OneDrift would have proposed, and the safeguards around it.",
      },
    },
    onewaste: {
      suite: "Suite One — acts on what Zero finds, with your approval.",
      badge: "Coming soon",
      hero: {
        eyebrow: "OneWaste · part of Suite One",
        titlePre: "Finding the overspend doesn't get it ",
        titleHighlight: "back",
        titlePost: ".",
        sub: "ZeroWaste shows you where software spend leaks. OneWaste gets it back — with your approval on every move.",
        primaryCta: "Join the waitlist",
        namePlaceholder: "Your name",
        emailPlaceholder: "you@company.com",
        submit: "Join the waitlist",
        submitting: "Sending…",
        successTitle: "Request received",
        successBody: "We'll let you know when OneWaste is available.",
        error: "Please enter your name and a valid work email.",
      },
      pain: "Finding the unused license doesn't cancel it. Finding the access of someone who already left doesn't close it. Someone has to go in account by account and do it, while the list grows every month and the next renewal gets closer.",
      principle: {
        title: "It acts. Never without you.",
        body: "No license is reassigned and no access is revoked without your approval.",
      },
      steps: {
        title: "How it works",
        items: [
          {
            title: "Reclaims what nobody uses",
            body: "Licenses with no activity return to the available pool instead of renewing automatically.",
          },
          {
            title: "Right-sizes to actual use",
            body: "Accounts on a tier above their real usage are proposed for reassignment.",
          },
          {
            title: "Closes what was left open",
            body: "Access that should have been closed when someone left the organization gets revoked.",
          },
          {
            title: "Prepares the renewal",
            body: "You reach every renewal date with the real number of seats you need, not the historical one.",
          },
        ],
      },
      approval: {
        title: "What approval means",
        body: "Every move shows the account, the person attached to it, how long it's gone unused, and the estimated saving. Nothing is revoked or reassigned without approval.",
      },
      limits: {
        title: "What it doesn't do",
        items: [
          "It doesn't cancel contracts",
          "It doesn't negotiate with vendors",
          "It doesn't delete data from affected accounts",
          "It doesn't touch accounts outside the scope you defined",
        ],
      },
      pair: {
        title: "Start with the diagnosis",
        body: "OneWaste works on what ZeroWaste finds.",
        linkLabel: "Explore ZeroWaste",
        href: "/zerowaste",
      },
      form: {
        title: "Join the waitlist",
        body: "We'll let you know when OneWaste is available.",
      },
    },
  },

  es: {
    shared: {
      nav: {
        productsLabel: "Productos",
        diagnosisLabel: "Zero · ve",
        executorLabel: "One · actúa",
        byCanon: "por Canon Platform",
        earlyAccess: "Acceso anticipado",
        requestDemo: "Solicitar demo",
        readArchitecture: "Ver la arquitectura",
        openMenu: "Abrir menú",
        closeMenu: "Cerrar menú",
        productGroups: {
          helpdesk: { category: "Mesa de ayuda", zero: "ZeroTouch", one: "OneTouch" },
          infrastructure: { category: "Infraestructura", zero: "ZeroDrift", one: "OneDrift" },
          licenses: { category: "Licencias y accesos", zero: "ZeroWaste", one: "OneWaste" },
          cloudspend: { category: "Gasto de nube", zero: "ZeroSpend", one: "OneSpend" },
          complaints: { category: "PQRS y reclamos", zero: "ZeroLag", one: "OneLag" },
        },
        joinWaitlist: "Súmate a la lista de espera",
        partners: "Partners",
        platform: "Plataforma",
        workspace: "Workspace",
        customerService: "Atención al cliente",
        agentFactory: "Fábrica de agentes",
        governed: "Agentes gobernados",
        company: "Empresa",
        diagnosis: "Agendar una entrevista",
      },
      form: {
        name: "Nombre",
        namePlaceholder: "Ada Lovelace",
        email: "Email corporativo",
        emailPlaceholder: "tu@empresa.com",
        message: "Mensaje",
        messagePlaceholder: "Cuéntanos sobre tu stack y qué quieres automatizar.",
        submit: "Solicitar demo",
        submitting: "Enviando…",
        successTitle: "Solicitud recibida",
        successBody: "Gracias — nuestro equipo te va a responder dentro de un día hábil.",
        successReset: "Enviar otra solicitud",
        error: "Algo salió mal. Por favor, inténtalo de nuevo.",
      },
      footer: {
        platform: "Plataforma",
        solutions: "Soluciones",
        docs: "Docs",
        legal: "Legal",
        contact: "Contacto",
        aCanonProduct: "Un producto Canon Platform",
        tagline: "Agentes de IA y personas atendiendo tu operación. Con control.",
        rights: "Todos los derechos reservados.",
        docsLinks: {
          architecture: "Arquitectura",
          api: "Referencia de API",
          changelog: "Changelog",
        },
        legalLinks: {
          privacy: "Privacidad",
          terms: "Términos",
          security: "Seguridad",
          dpa: "DPA",
        },
        contactLinks: {
          sales: "Hablar con ventas",
          support: "Soporte",
          careers: "Trabaja con nosotros",
        },
        emailPlaceholder: "tu@empresa.com",
        emailCta: "Acceso anticipado",
        emailSuccess: "Estás en la lista. Te vamos a contactar.",
      },
    },

    canon: {
      hero: {
        eyebrow: "Canon Platform",
        title: "Pon agentes de IA en producción, sin un equipo de plataforma",
        sub: "Orquesta, gobierna y observa agentes de IA en producción — con medición transparente, políticas basadas en identidad y trazabilidad completa desde el primer día.",
        primary: "Acceso anticipado",
        secondary: "Ver la arquitectura",
      },
      problem: {
        label: "El problema",
        body: "Los agentes son fáciles de demostrar y difíciles de operar. Sin gobernanza, medición y observabilidad, cada agente en producción es una caja negra con una tarjeta de crédito.",
      },
      pillars: {
        label: "Plataforma",
        title: "Tres pilares, un plano de control",
        items: [
          {
            title: "Orquestación",
            body: "Agentes que trabajan juntos en flujos basados en grafos, con un gateway multi-modelo para no depender nunca de un solo proveedor de IA.",
          },
          {
            title: "Gobierno",
            body: "Permisos por identidad sobre cada acción. Los agentes nacen con pruebas, ganan autonomía de a poco y, si se desvían, se los frena. Lo importante lo aprueba una persona.",
          },
          {
            title: "Registro y medición",
            body: "Qué hizo cada agente, quién lo aprobó y cuánto costó, en un historial respaldado por un ledger que no se puede alterar.",
          },
        ],
      },
      architecture: {
        label: "Arquitectura",
        title: "Cada capa, a la vista",
        productsLabel: "Productos",
        products: ["Workspace", "ZeroTouch / OneTouch", "ZeroDrift / OneDrift", "ZeroSpend / OneSpend", "ZeroWaste / OneWaste", "ZeroLag / OneLag", "Fábrica de agentes"],
        baseLabel: "Base común",
        layers: [
          "Agent Graph Engine",
          "Multi-Model Gateway",
          "Identity & Policy",
          "Event Bus",
          "Observability",
          "Metering Ledger",
        ],
        caption: "Todos los productos corren sobre la misma base, solos o integrados. Cada capa reemplazable, cada capa inspeccionable.",
      },
      deployment: {
        label: "Despliegue",
        title: "Corre Canon Platform donde viven tus datos",
        modes: [
          {
            title: "Canon Platform Cloud",
            body: "Como servicio. Lo operamos nosotros y empiezas rápido.",
          },
          {
            title: "Tu nube",
            body: "Instalado en tu cuenta de AWS, Azure o Google Cloud, con tus datos y tus claves. Para industrias reguladas.",
          },
        ],
      },
      footerCta: {
        title: "Pon tus agentes bajo gobernanza.",
        sub: "Únete al programa de acceso anticipado y coordina una revisión de arquitectura con nuestro equipo.",
      },
    },

    home: {
      hero: {
        eyebrow: "Canon Platform",
        title: "Tu empresa creció. Tu operación se volvió compleja. Ponle agentes de IA, con control.",
        sub: "Para empresas medianas con varios sistemas, call center y mesa de ayuda. Los agentes atienden, resuelven y vigilan; tu equipo aprueba lo importante. Todo queda registrado y medido.",
        watch: "Ver el video (3 min)",
        primary: "Agendar una entrevista",
        badges: ["Como servicio o en tu nube"],
        close: "Cerrar video",
      },
      problem: {
        label: "El problema",
        title: "Tu operación creció más rápido que tu equipo",
        items: [
          { title: "Nadie tiene el mapa completo", body: "Varios sistemas, legado y proveedores. Si se va una persona clave, se va el conocimiento." },
          { title: "La mesa de ayuda resuelve lo mismo una y otra vez", body: "El mismo problema vuelve con distintos nombres, y nadie ve el patrón." },
          { title: "El call center no da abasto", body: "Las mismas preguntas llegan por WhatsApp, web y teléfono, todo el día." },
          { title: "Procesos a mano entre sistemas", body: "Cargas, aprobaciones y seguimientos a mano, y cada persona los hace a su manera." },
          { title: "La factura de nube y licencias sube", body: "Cada mes cuesta más, y es difícil ver qué sobra." },
        ],
        closing: "La IA puede ayudar. Pero solo si sabes qué hace, quién lo aprobó y cuánto cuesta.",
      },
      forWhom: {
        label: "Para quién es",
        title: "Hecho para empresas medianas con una operación compleja",
        lead: "Tu operación ya no entra en la cabeza de una persona. Es para ti si:",
        yes: ["Usas varios sistemas, sistemas heredados o distintos proveedores.", "Tienes más de un área, cada una con su propio responsable.", "Tienes o necesitas un call center, una mesa de ayuda o los dos.", "Tus sistemas cambian seguido y nadie tiene el mapa completo."],
        start: { lead: "¿Tu operación todavía es simple?", text: "Empieza con Canon Start: la misma plataforma en versión liviana, para crecer con control desde el primer día y pasar a la versión completa sin cambiar nada.", cta: "Agendar una entrevista" },
        compareTitle: "No es un asistente más",
        colA: "Asistentes de IA para tu equipo",
        colB: "Canon Platform",
        rows: [
          { label: "Para qué", a: "Que cada persona trabaje más rápido", b: "Que la operación de la empresa funcione con agentes" },
          { label: "Dónde trabajan", a: "En la computadora o el celular de cada uno", b: "Conectados a tus sistemas, tu nube y tu call center" },
          { label: "Quién pone las reglas", a: "Cada usuario", b: "La empresa: permisos, aprobaciones y freno al agente que se desvía" },
          { label: "Qué queda registrado", a: "Depende de cada uno", b: "Cada acción de cada agente, quién la aprobó y cuánto costó" },
          { label: "Hasta dónde llega", a: "Tareas personales", b: "Varios sistemas, legado, mesa de ayuda y atención al cliente" },
        ],
        closing: "Los asistentes ayudan a cada persona. Canon ordena la operación entera, y los gobierna también a ellos.",
      },
      solutions: {
        label: "Soluciones",
        title: "Empieza por lo que más te duele",
        more: "Ver más",
        zeroOne: {
          rule: "Cada solución viene en dos partes: Zero mira y te dice qué pasa, sin tocar nada. One actúa sobre lo que encontró Zero, con tu aprobación.",
          zero: "Zero → ve",
          one: "One → actúa",
          example: "ZeroTouch encuentra que 1.000 tickets por mes son el mismo problema de acceso a la VPN. OneTouch los resuelve con un procedimiento que tu equipo aprobó una vez.",
          ladder: "Empiezas con Zero, sin riesgo y con el primer informe en 48-72 horas. Cuando confías en lo que encontró, activas One.",
        },
        items: [
          { title: "Conoce qué tienes y qué se rompe antes de tocarlo", body: "Un mapa vivo de tu nube, tu código, tus sistemas de legado y los objetivos de negocio que sostienen. El conocimiento queda en tu empresa, no en la cabeza de una persona.", chips: ["ZeroDrift · diagnostica", "OneDrift · resuelve"], href: "/zerodrift" },
          { title: "Menos tickets repetidos", body: "Entiende qué vuelve una y otra vez a tu mesa de ayuda, qué está mal clasificado y qué conviene automatizar primero. Primer informe en 48-72 horas.", chips: ["ZeroTouch · diagnostica", "OneTouch · resuelve"], href: "/zerotouch" },
          { title: "Atiende a más clientes sin sumar gente", body: "Un call center integrado y armado a medida: WhatsApp, web y teléfono en una sola pantalla, atendido por agentes de IA, personas o los dos juntos.", chips: ["Workspace", "Apunte", "Casus"], href: "/workspace" },
          { title: "Automatiza sin perder el control", body: "Describe en una frase el agente que necesita un proceso. Nace con sus pruebas, trabaja bajo tus reglas y lo importante lo aprueba una persona.", chips: ["Fábrica de agentes"], href: "/fabrica-de-agentes" },
          { title: "Deja de pagar lo que no usas", body: "Concilia cada factura de nube y licencias contra el uso real y encuentra lo que pagas y no usas.", chips: ["ZeroSpend · diagnostica", "OneSpend · resuelve", "ZeroWaste · diagnostica", "OneWaste · resuelve"], href: "/zerospend" },
        ],
      },
      caseStudy: {
        label: "Cómo funciona",
        title: "Un día en Roblante",
        body: "Se cae la facturación en una sucursal de Roblante. Los agentes de IA atienden a los clientes, abren el caso y encuentran qué cambió. Una estafa que aprovecha la caída se detecta a tiempo. Todo en un solo lugar, con prueba de cada paso.",
        caption: "Datos de ejemplo.",
      },
      metrics: {
      eyebrow: "Por qué importa",
      title: "Lo que cuesta operar sin control",
      disclaimer: "Datos de mercado con su fuente y ejemplos estimados con supuestos. No son resultados de clientes.",
      sourcePrefix: "Fuente:",
      items: [
        {
          product: "ZeroDrift",
          value: "73%",
          fact: "de las organizaciones opera en nube híbrida: más sistemas, más difícil saber qué se rompe.",
          source: "Flexera, State of the Cloud 2026",
          label: "Lo que hace ZeroDrift",
          example: "Responde «¿qué se rompe si cambio X?» en segundos, antes del deploy.",
        },
        {
          product: "ZeroTouch",
          value: "US$22",
          fact: "cuesta en promedio cada ticket de mesa de nivel 1, con todo incluido.",
          source: "HDI / MetricNet",
          label: "Ejemplo estimado",
          example: "5.000 tickets/mes × 20% repetidos y automatizables ≈ US$22.000 por mes.",
        },
        {
          product: "Workspace",
          value: "7×",
          fact: "más caro un contacto atendido por una persona (US$13,50) que uno resuelto en autoservicio (US$1,84).",
          source: "Gartner",
          label: "Ejemplo estimado",
          example: "20.000 contactos/mes × 25% resueltos por agentes ≈ US$58.000 por mes.",
        },
        {
          product: "ZeroSpend",
          value: "29%",
          fact: "del gasto en infraestructura y plataforma de nube se desperdicia.",
          source: "Flexera, State of the Cloud 2026",
          label: "Ejemplo estimado",
          example: "Nube de US$50.000/mes, recuperando un tercio del desperdicio ≈ US$4.800 por mes.",
        },
      ],
      footer: "Pilotos en marcha en banca, retail y servicios. Referencias privadas bajo NDA durante la evaluación.",
      cta: "Calcula tu caso con tus números",
    },
      governance: {
        label: "Por qué Canon Platform",
        title: "Agentes que trabajan bajo tus reglas",
        sub: "Los tuyos, los nuestros y los de terceros. La IA propone; tu equipo decide.",
        items: [
          { title: "Nacen con pruebas", body: "La fábrica crea cada agente con las pruebas que tiene que pasar. Si falla, no llega a producción." },
          { title: "La autonomía se gana", body: "Al principio cada acción pide permiso, y la aprueba una persona distinta de quien la pidió. Con el tiempo, lo que sale bien pasa a ser automático." },
          { title: "Si un agente se desvía, se lo frena", body: "Se le corta el permiso y se avisa a su responsable, aunque sea de un tercero." },
          { title: "Todo queda registrado y medido", body: "Qué hizo cada agente, quién lo aprobó y cuánto costó, con un historial que no se puede alterar." },
        ],
        videoTitle: "Cómo nace un agente",
        factoryLink: "Ver cómo nace un agente en la fábrica",
      },
      start: {
        label: "Cómo trabajamos",
        title: "Un proceso funcionando primero. Después, el siguiente.",
        sub: "No es un software que te entregamos cerrado. Elegimos juntos por dónde empezar, lo ponemos a trabajar con casos reales y medimos el antes y el después.",
        steps: [
          { title: "Mapear", body: "Vemos tus procesos y dónde se va el tiempo y la plata: atención, mesa de ayuda, sistemas o gasto." },
          { title: "Elegir", body: "Juntos, elegimos por dónde empezar: lo que más rinde primero." },
          { title: "Poner en marcha", body: "Activamos el producto o creamos el agente, conectado a tus sistemas y con las pruebas que tiene que pasar." },
          { title: "Medir e iterar", body: "Lo probamos con casos reales, lo corregimos y lo medimos. Con el tiempo gana autonomía, y vamos por el siguiente." },
        ],
        checks: [
          "Empezamos con una charla de 30 minutos, sin costo.",
          "Prioridades, alcance y presupuesto se acuerdan antes de empezar.",
          "Para la mesa de ayuda y la infraestructura, un diagnóstico de solo lectura con ZeroTouch o ZeroDrift: primer informe en 48-72 horas.",
        ],
      },
      modular: {
        left: { title: "Empieza por un producto, suma los demás", body: "Cada pieza funciona sola o integrada con las otras. Pagas por lo que usas." },
        right: { title: "Como servicio o en tu nube", body: "Canon Platform Cloud: lo operamos nosotros y empiezas rápido. Tu nube: instalado en tu cuenta de AWS, Azure o Google Cloud, con tus datos y tus claves." },
      },
      partnersStrip: {
        text: "¿Construyes, operas, revendes o recomiendas tecnología? Ofrece Canon Platform a tus clientes.",
        link: "Conocer el programa de partners",
      },
      videoNote: "Video en español.",
    },
    partnersPage: {
      eyebrow: "Para partners",
      title: "Para quienes llevan agentes de IA a empresas medianas",
      sub: "Entrega agentes de IA a empresas medianas, también reguladas, sin construir un plano de control desde cero. La capa de confianza, lista para tu marca.",
      cta: "Hablar con nosotros",
      waysLabel: "Cuatro formas de trabajar con nosotros",
      ways: [
        { verb: "Construir", title: "Software factories", body: "Construye tus agentes sobre Canon Platform y entrégalos con medición para facturar, gobierno para compliance y observabilidad para soporte." },
        { verb: "Operar", title: "Consultoras y servicios gestionados", body: "Opera a varios clientes desde un solo lugar: cada cliente con sus agentes, sus reglas y su registro, y tu equipo supervisando todo." },
        { verb: "Revender", title: "Revendedores y marca blanca", body: "Ya le vendes a tu propia cartera de clientes. Suma Canon Platform a lo que ofreces, con tu marca." },
        { verb: "Recomendar", title: "Consultoras y agencias de IA", body: "Cuando un cliente necesita escala, integración o control, lo recomiendas a Canon Platform y cobras una comisión." },
      ],
      waysNote: "Las condiciones se acuerdan en cada caso.",
      getLabel: "Lo que te llevas",
      get: [
        "Facturación por uso transparente, lista para usar",
        "Las garantías que piden las empresas: escrow de código, derechos de step-in, auditoría y políticas",
        "Gobierno de agentes: los agentes nacen con pruebas, ganan autonomía de a poco y todo queda registrado",
        "Despliega en tu nube o en la de tu cliente",
        "Tu marca al frente",
      ],
      whyLabel: "Por qué importa",
      why: "Las empresas medianas no compran agentes que no pueden auditar. Con Canon Platform, un equipo chico puede ofrecer las garantías que piden.",
    },
    platformPage: {
      eyebrow: "Plataforma",
      title: "Un plano de control para agentes de IA en producción",
      sub: "Orquesta, gobierna y observa agentes de IA con medición transparente, políticas basadas en identidad y trazabilidad completa desde el primer día.",
      integrationsLabel: "Integraciones",
      integrationsTitle: "Funciona con los agentes y sistemas que ya tienes",
      integrations: "Se conecta con otros agentes por MCP y A2A (por ejemplo AWS DevOps Agent o Azure SRE Agent) y expone sus propios agentes de la misma forma. Los agentes de terceros trabajan bajo las mismas reglas que los tuyos: permisos, registro y freno si se desvían.",
      systemsLabel: "Se conecta con",
      systems: ["Centro de contacto en AWS", "WhatsApp", "CRM", "ITSM (ServiceNow, InvGate, HaloITSM, BMC Helix)", "AWS, Azure, Google Cloud", "GitHub, GitLab, Azure DevOps"],
      cta: "Agendar una entrevista",
    },
    workspacePage: {
      eyebrow: "Workspace · Canon Platform",
      title: "Tu call center, atendido por agentes de IA y personas.",
      sub: "WhatsApp, web, teléfono y app móvil en una sola pantalla. Los agentes de IA resuelven lo simple, tu equipo se ocupa de lo importante, y cada conversación queda registrada.",
      primary: "Agendar una entrevista",
      watch: "Ver el video (2 min)",
      videoLabel: "Video",
      videoTitle: "Workspace en dos minutos",
      includesLabel: "Qué incluye",
      includesTitle: "Todo lo que tu equipo de atención necesita, en un solo lugar",
      includes: [
        { title: "Todos los canales, una pantalla", body: "WhatsApp, chat web y teléfono entran al mismo lugar. Nadie tiene que saltar entre aplicaciones." },
        { title: "Agentes de IA en la primera línea", body: "Responden solos lo simple y derivan el resto al agente o a la persona que corresponde, con el contexto ya cargado." },
        { title: "Apunte, el copiloto", body: "Entiende qué quiere el cliente, le sugiere respuestas a tu equipo y marca en rojo los intentos de fraude antes de que sea tarde." },
        { title: "Casus, cada caso en orden", body: "Cada pedido se convierte en un caso con todo su historial. Si ya tienes un CRM, Workspace trabaja con él." },
        { title: "App móvil para tu equipo", body: "Los ejecutivos contestan desde el teléfono, tan fácil como en WhatsApp, pero la conversación queda en la empresa y no en un chat personal." },
        { title: "Una vista para cada rol", body: "Atención de primera línea, especialistas y supervisores ven cada uno lo suyo. Todo entra por la misma puerta y se deriva por rol." },
      ],
      layersLabel: "A medida",
      layersTitle: "Listo para usar, y adaptado a tu negocio",
      layers: [
        { title: "Listo desde el primer día", body: "La pantalla, los canales, los agentes de primera línea, Apunte y Casus." },
        { title: "Configurado para ti", body: "Reglas de fraude para tu rubro, umbrales de alerta y los campos del CRM que tu equipo necesita ver." },
        { title: "Construido para ti", body: "La conexión con tus sistemas, tus propias reglas y agentes nuevos para tus procesos." },
      ],
      whereLabel: "Dónde corre",
      whereTitle: "Sobre tu centro de contacto o el nuestro",
      where: [
        { title: "Ya tienes un centro de contacto en AWS", body: "Workspace se monta encima. Tu número, tus colas y tus datos se quedan donde están." },
        { title: "No tienes uno", body: "Usas el nuestro, y tu equipo trabaja solo desde Workspace. Como servicio o instalado en tu nube." },
      ],
      governance: "Todos los agentes de Workspace, los nuestros y los tuyos, trabajan bajo las reglas de Canon Platform: pruebas antes de salir, permisos que aprueban personas y registro de cada acción.",
      governanceLink: "Ver cómo se gobiernan los agentes",
    },
    factoryPage: {
      eyebrow: "Fábrica de agentes · Canon Platform",
      title: "Crea tus propios agentes. Gobernados desde el primer día.",
      sub: "Describe en una frase el agente que necesitas. La fábrica lo arma con sus herramientas y sus pruebas, y si no las pasa, no se publica.",
      watch: "Ver el video (2 min)",
      primary: "Agendar una entrevista",
      videoTitle: "Cómo nace un agente",
      stepsLabel: "Cómo nace un agente",
      stepsTitle: "De una descripción a producción, con pruebas",
      steps: [
        { title: "Especificación", body: "Partes de un ejemplo, un formulario o una frase: qué hace el agente, qué herramientas puede usar y qué preguntas tiene que saber responder." },
        { title: "Generación", body: "En segundos, la fábrica arma el agente completo sobre la misma base que los agentes de Canon: código, instrucciones, herramientas y casos de prueba." },
        { title: "Compuerta de calidad", body: "El agente responde preguntas de referencia. Si no las pasa, no sale." },
        { title: "Publicación", body: "Queda en el catálogo con su versión, sus herramientas y su resultado de calidad, igual que el resto de los agentes." },
      ],
      afterLabel: "Después de publicar",
      afterTitle: "Sigue trabajando bajo tus reglas",
      reviewNote: "Nada toca la plataforma hasta que una persona revisa la vista previa y decide seguir adelante.",
    },
    zerotouch: {
      hero: {
        eyebrow: "ZeroTouch · parte de Suite Zero",
        tagline: "Suite Zero — acceso de solo lectura, cero riesgo de modificar tus datos.",
        title: "Radiografía de tu mesa de ayuda. Todos los días.",
        sub: "ZeroTouch lee tu mesa de ayuda completa y te muestra qué se repite, dónde se traba y qué cambió, antes de que se convierta en el próximo incendio.",
        primary: "Pide tu primer diagnóstico",
      },
      principle: {
        label: "Ve todo. No toca nada.",
        title: "Ve todo. No toca nada.",
        body: "ZeroTouch es solo lectura. No cierra tickets, no los reasigna, no responde al usuario final. Diagnostica y explica; las decisiones son tuyas.",
      },
      how: {
        label: "Cómo funciona",
        title: "De tus tickets a hallazgos claros",
        steps: [
          { title: "Conectar", body: "Acceso de solo lectura a la API de tu ITSM o a un export de tickets: abiertos y cerrados, categorías, grupos y tiempos." },
          { title: "Agrupar", body: "Agrupa por significado, no por etiqueta: descubre qué tickets son el mismo problema contado con distintas palabras." },
          { title: "Detectar", body: "Marca lo que se repite, lo que se traba y lo que cambió, con 15 indicadores de la mesa." },
          { title: "Preguntar", body: "Pregúntale en palabras simples, por ejemplo «¿qué se repite en la cola de redes?», y responde con ejemplos de tickets reales." },
        ],
      },
      find: {
        label: "Primer informe",
        title: "Qué encuentras en el primer informe",
        items: [
          { title: "Problemas que se repiten", body: "Tickets que son el mismo problema con distintas palabras, agrupados y con la solución que suele resolverlos. Los mejores candidatos para automatizar." },
          { title: "Catálogo desordenado", body: "Tickets mal categorizados y categorías que conviene fusionar, con el nivel de confianza de cada recomendación." },
          { title: "Dónde se traba", body: "Grupos que acumulan trabajo, escalamientos que rebotan entre equipos y tickets zombi que nadie cierra." },
          { title: "Qué cambió", body: "Picos de volumen por fecha y país, y categorías que crecen de golpe, antes de que se vuelvan un incendio." },
        ],
      },
      integrations: {
        title: "Funciona con tu ITSM",
        items: ["ServiceNow", "InvGate", "HaloITSM", "BMC Helix", "y más"],
      },
      benefits: {
        label: "Beneficios",
        title: "Visibilidad completa, sin riesgo",
        items: [
          { title: "Como servicio o en tu servidor", body: "Acceso de solo lectura. Si lo prefieres, corre dentro de tu infraestructura, con tus propios modelos de IA." },
          { title: "Del primer acceso al primer informe: 48 a 72 horas", body: "Sin consultores y sin proyecto previo de limpieza de datos." },
          { title: "Cada hallazgo con su evidencia", body: "Cada hallazgo viene con los tickets que lo respaldan, con la gobernanza de Canon Platform." },
        ],
      },
      nextStep: {
        title: "Cuando tengas el mapa, alguien tiene que actuar.",
        body: "OneTouch trabaja sobre cada hallazgo de ZeroTouch, con tu aprobación en cada paso.",
        linkLabel: "Conocer OneTouch",
        href: "/onetouch",
      },
      footerCta: {
        title: "Mira ZeroTouch sobre tus tickets",
        sub: "Trae un export de tickets y te mostramos qué se repite.",
      },
    },

    zerodrift: {
      video: { label: "Video", title: "ZeroDrift en dos minutos" },
      hero: {
        eyebrow: "ZeroDrift",
        title: "Tu infraestructura, por fin explicable.",
        sub: "ZeroDrift es un SRE virtual que lee tus nubes, tus sistemas legados, tu código y tus tickets, y responde dos preguntas que hoy solo sabe tu ingeniero más senior: por qué tu sistema es como es y qué se rompe si lo tocas. Con fuentes.",
        primary: "Pide tu primer diagnóstico",
      },
      sees: {
        label: "Contexto",
        title: "Qué ve ZeroDrift",
        items: [
          "Arquitectura e inventario en todas tus nubes: AWS, Azure, Google Cloud, OCI",
          "Sistemas legados, como Oracle",
          "Mapas de dependencias y radio de impacto",
          "Código fuente",
          "Deploys, pipelines y commits",
          "Historial de incidentes y tickets (Jira, Azure DevOps)",
          "Métricas y alarmas de la nube (solo lectura)",
          "Permisos y vulnerabilidades: quién accede a qué y qué está expuesto",
          "Capa de negocio: objetivos y prioridades, y qué sistemas sostienen cada uno",
        ],
      },
      integrations: {
        label: "Integraciones",
        title: "Trabaja con los agentes de tu nube",
        body: "ZeroDrift se conecta por MCP con AWS DevOps Agent, con Azure SRE Agent de Microsoft y con Gemini Cloud Assist de Google. Les da el contexto de tu código, tu arquitectura y tu negocio, y usa lo que ellos ven de la operación diaria.",
        items: ["AWS DevOps Agent", "Azure SRE Agent", "Gemini Cloud Assist"],
      },
      useCases: {
        label: "Casos de uso",
        title: "Un sistema de registro, cinco tipos de respuesta",
        painLabel: "El momento",
        pitchLabel: "Con ZeroDrift",
        tabs: [
          {
            title: "Liderazgo de Ingeniería",
            pain: "Tu mejor arquitecto acaba de renunciar.",
            pitch:
              "ZeroDrift convierte el conocimiento tribal en un mapa vivo y consultable — ninguna salida deja a tu equipo a ciegas.",
          },
          {
            title: "SRE y Plataforma",
            pain: "3 AM. Salta una alerta. Nadie sabe por qué.",
            pitch: "Cruza la alerta con los últimos deploys y cambios de código para llegar antes al origen.",
          },
          {
            title: "Tech Leads",
            pain: "¿Este cambio es seguro para desplegar?",
            pitch: "Radio de impacto simulado antes de cada despliegue — el riesgo se detecta en revisión, no en producción.",
          },
          {
            title: "Seguridad y CISO",
            pain: "400 vulnerabilidades encontradas. ¿Cuáles importan?",
            pitch: "Exposición priorizada por contexto real de negocio, no solo severidad del CVE.",
          },
          {
            title: "Product y Negocio",
            pain: "¿Qué significa siquiera 'tx_flg_02'?",
            pitch: "Sistemas crípticos traducidos a lenguaje de negocio — sin necesitar un ingeniero.",
          },
        ],
      },
      migration: {
        label: "Migraciones y M&A",
        body: "¿Heredaste una nube que no construiste? ZeroDrift reconstruye el mapa, encuentra código muerto y prioriza tu migración según el riesgo.",
        cta: "ZeroDrift para migraciones",
      },
      maBand: {
        heading: "¿Estás evaluando una adquisición?",
        body: "El mismo motor funciona como una evaluación puntual para M&A: mapea quién sostiene realmente los sistemas críticos de la empresa objetivo y qué se rompe si esa persona se va. Se entrega en días, antes o después del cierre.",
        linkLabel: "Ver ZeroDrift para M&A",
        href: "/zerodrift/ma",
      },
      nextStep: {
        title: "El mapa muestra el riesgo. OneDrift lo corrige.",
        body: "Cada hallazgo de infraestructura, convertido en un cambio que apruebas antes de que se aplique.",
        linkLabel: "Conocer OneDrift",
        href: "/onedrift",
      },
      footerCta: {
        title: "Pregunta a ZeroDrift sobre tu sistema",
        sub: "Agendamos una entrevista y te mostramos las primeras respuestas sobre un ambiente de solo lectura.",
      },
    },

    zerowaste: {
      badge: "Próximamente",
      suite: "parte de Zero Suite",
      hero: {
        eyebrow: "ZeroWaste",
        title: "Estás pagando por software que nadie usa.",
        sub: "Tu ELP (Effective License Position) actualizado todos los meses, no cada renovación de contrato. Lo que hoy te cuesta semanas de consultoría y decenas de miles de dólares, corriendo solo, en continuo, por una fracción del costo.",
      },
      waitlist: {
        emailPlaceholder: "tu@empresa.com",
        cta: "Súmate a la lista de espera",
        submitting: "Sumándote…",
        successTitle: "Estás en la lista",
        successBody: "Te avisamos apenas ZeroWaste esté disponible.",
        error: "Ingresa un email válido.",
      },
      what: {
        label: "Qué hace",
        title: "Tres formas en que se fuga el gasto en software — detectadas automáticamente",
        items: [
          {
            title: "Licencias zombis",
            body: "Cuentas activas que nadie usa hace meses.",
          },
          {
            title: "Duplicados entre equipos",
            body: "Dos áreas pagando por la misma herramienta.",
          },
          {
            title: "Alertas de renovación",
            body: "Aviso anticipado antes de renovar mal.",
          },
        ],
      },
      comparison: {
        label: "Por qué es distinto",
        title: "Consultoría tradicional vs ZeroWaste",
        colA: "Consultoría tradicional",
        colB: "ZeroWaste",
        rows: [
          { a: "Proyecto puntual de 6-14 semanas", b: "Corriendo siempre, desde el día 1" },
          { a: "Foto única del gasto", b: "Detección de drift en tiempo real" },
          { a: "Análisis manual de consultores", b: "Motor automático" },
          { a: "Ticket de entrada alto (USD 10-50K)", b: "Base mensual accesible + % del ahorro" },
        ],
      },
      integrations: {
        label: "Integraciones",
        title: "Se conecta con",
        items: ["Microsoft 365", "Google Workspace", "Salesforce"],
        note: "más integraciones próximamente",
      },
      authority: {
        label: "Por qué confiar",
        body: "El mismo tipo de análisis que hoy hacen las consultoras grandes para identificar ahorros millonarios en contratos de software — corriendo automáticamente para tu empresa.",
      },
      nextStep: {
        title: "La suite incluye su ejecutor: OneWaste.",
        body: "Cuando ZeroWaste esté disponible, OneWaste recupera lo que el diagnóstico encuentra.",
        linkLabel: "Conocer OneWaste",
        href: "/onewaste",
      },
    },
    zerolag: {
      suite: "parte de Zero Suite",
      hero: {
        eyebrow: "ZeroLag · parte de Suite Zero",
        titlePre: "El plazo vence antes de que alguien lo ",
        titleHighlight: "note",
        titlePost: ".",
        tagline: "Suite Zero — acceso de solo lectura, cero riesgo de modificar tus datos.",
        sub: "ZeroLag lee tu sistema de PQRS completo y detecta lo que se repite, lo que está por vencer y de dónde viene — antes de que escale.",
        cta: "Pide tu primer diagnóstico",
        namePlaceholder: "Tu nombre",
        emailPlaceholder: "tu@empresa.com",
        submit: "Pide tu primer diagnóstico",
        submitting: "Enviando…",
        successTitle: "Pedido recibido",
        successBody: "Gracias — te contactamos para coordinar tu primer informe de diagnóstico.",
        error: "Ingresa tu nombre y un email de trabajo válido.",
      },
      pain: "Hay reclamos que ya se resolvieron antes, con otro número de caso y las mismas palabras. Hay plazos de respuesta que se vencen sin que nadie lo note hasta que ya es tarde. Hay un patrón detrás de cada queja repetida, y hoy nadie lo está mirando.",
      principle: {
        label: "Ve todo. No toca nada.",
        title: "Ve todo. No toca nada.",
        body: "ZeroLag es solo lectura. No responde casos, no los cierra, no contacta al reclamante. Diagnostica, explica y muestra el riesgo — las decisiones son tuyas.",
      },
      steps: {
        title: "Cómo funciona",
        items: [
          {
            title: "Detecta",
            body: "Lee tu sistema de PQRS completo: casos abiertos y cerrados, con todo su historial.",
          },
          {
            title: "Identifica el patrón",
            body: "Agrupa por significado, no por etiqueta: descubre qué reclamos son en realidad el mismo caso bajo distinta redacción.",
          },
          {
            title: "Marca el riesgo",
            body: "Señala qué casos están cerca de vencer el plazo legal de respuesta.",
          },
          {
            title: "Prioriza",
            body: "Ordena por urgencia regulatoria y por área responsable.",
          },
        ],
      },
      find: {
        title: "Qué encuentras",
        items: [
          {
            title: "Casos repetidos",
            body: "Reclamos que son el mismo problema de fondo, bajo distinta redacción.",
          },
          {
            title: "Plazos en riesgo",
            body: "Qué casos están cerca de vencer, con tiempo para actuar.",
          },
          {
            title: "Origen del reclamo",
            body: "Qué área o proceso genera el mismo reclamo una y otra vez.",
          },
          {
            title: "Exposición regulatoria",
            body: "Qué te está costando, en riesgo, no resolver más rápido.",
          },
        ],
      },
      benefits: [
        "Visibilidad completa sin modificar un solo caso",
        "Del acceso al primer informe: 48 a 72 horas",
        "Trazabilidad completa: cada hallazgo con su fuente",
      ],
      nextStep: {
        title: "Verlo a tiempo es el primer paso.",
        body: "OneLag responde, resuelve y cierra cada caso dentro del plazo — con tu aprobación.",
        linkLabel: "Conocer OneLag",
        href: "/onelag",
      },
      form: {
        title: "Pide tu primer diagnóstico",
        body: "Conecta un acceso de solo lectura y recibe el primer informe en 48-72 horas.",
      },
    },
    zerospend: {
      suite: "parte de Zero Suite",
      hero: {
        eyebrow: "ZeroSpend",
        title: "Tu factura de nube dice una cosa. Tu uso dice otra.",
        sub: "ZeroSpend concilia cada línea de tu factura contra tu uso real — multicloud, en tu moneda, incluso si compras por reseller. Cada diferencia, explicada.",
        secondaryCta: "Agenda una demo",
        reassurance: "Primer informe de conciliación en 48-72 hs",
        namePlaceholder: "Tu nombre",
        emailPlaceholder: "tu@empresa.com",
        submit: "Pide tu primer informe",
        submitting: "Enviando…",
        successTitle: "Pedido recibido",
        successBody: "Gracias — te contactamos para coordinar tu primer informe de conciliación.",
        error: "Ingresa tu nombre y un email de trabajo válido.",
      },
      what: {
        label: "Qué hace",
        title: "Tres preguntas que tu factura no puede responder sola",
        items: [
          {
            title: "Conciliación línea por línea",
            body: "Cada cargo de la factura asociado a su uso real — toda diferencia clasificada: timing, impuestos, FX, markup de reseller, compromisos.",
          },
          {
            title: "Desperdicio obvio",
            body: "Recursos idle, huérfanos, y entornos de dev/QA corriendo 24/7 que nadie apaga.",
          },
          {
            title: "Compromisos bajo control",
            body: "Cobertura y utilización de Reserved Instances y Savings Plans, con alerta antes de cada vencimiento.",
          },
        ],
      },
      diff: {
        label: "Por qué es distinto",
        title: "La herramienta FinOps que empieza por la factura",
        body: "Las herramientas de gestión de costos leen lo que la nube reporta. ZeroSpend concilia contra lo que te facturaron — que no siempre es lo mismo. Especialmente si compras en moneda local, con impuestos, o a través de un partner.",
        badge: "Compatible con FOCUS 1.2, el estándar abierto de FinOps",
        invoiceLabel: "Factura",
        usageLabel: "Uso",
        gapLabel: "Diferencia detectada",
      },
      connects: {
        label: "Se conecta con",
        title: "Tus exports de facturación, nada más",
        items: [
          "AWS (CUR / Data Exports)",
          "Azure (Cost Management)",
          "Google Cloud (BigQuery billing)",
        ],
        note: "acceso de solo lectura a tus exports de facturación; sin agentes, sin tagging previo",
      },
      readonly: {
        label: "Principio de la suite",
        title: "Ve todo. No toca nada.",
        body: "ZeroSpend es solo lectura. No ejecuta compras, no apaga recursos, no toca tu infraestructura. Diagnostica, explica y te muestra la plata — las decisiones son tuyas.",
      },
      steps: {
        label: "Cómo empezar",
        title: "De la conexión al informe en días",
        items: [
          {
            title: "Conecta un rol de solo lectura a tus exports de facturación",
            body: "Apunta un rol de solo lectura a tus exports de CUR, Cost Management o BigQuery billing.",
          },
          {
            title: "ZeroSpend concilia tu última factura contra tu uso real",
            body: "Nuestro motor asocia cada línea facturada al consumo real y clasifica cada diferencia.",
          },
          {
            title: "Recibes tu primer informe en 48-72 horas, sin consultores ni limpieza de tags",
            body: "Obtienes un informe de conciliación claro — las decisiones quedan de tu lado.",
          },
        ],
      },
      nextStep: {
        title: "La diferencia detectada no se reclama sola.",
        body: "OneSpend arma el reclamo con la evidencia adjunta — tú lo revisas y lo envías.",
        linkLabel: "Conocer OneSpend",
        href: "/onespend",
      },
    },
    onespend: {
      suite: "Suite One — ejecuta lo que Zero descubre, con tu autorización.",
      hero: {
        eyebrow: "OneSpend · parte de Suite One",
        titlePre: "Ese cobro de más nunca se reclama ",
        titleHighlight: "solo",
        titlePost: ".",
        sub: "ZeroSpend encuentra la diferencia entre lo que te facturaron y lo que usaste. OneSpend arma el reclamo con la evidencia adjunta — tú lo revisas y lo envías.",
        primaryCta: "Solicitar demo",
      },
      pain: "Encontrar la excepción en la factura es la parte fácil. Armar el reclamo con la evidencia correcta, dirigirlo al proveedor o al reseller y hacerle seguimiento mes a mes es lo que nadie tiene tiempo de hacer. Por eso el dinero que te deben se queda sin reclamar.",
      principle: {
        title: "Actúa. Nunca sin ti.",
        body: "OneSpend no envía nada por su cuenta. Cada reclamo espera tu revisión y tu aprobación. Las únicas excepciones son las reglas que definas tú, para casos que ya validaste.",
      },
      steps: {
        title: "Cómo funciona",
        items: [
          {
            title: "Toma la diferencia",
            body: "Cada excepción que ZeroSpend clasificó — descuento vencido, markup fuera de lo pactado, compromiso mal aplicado, impuesto o tipo de cambio incorrecto — entra como caso.",
          },
          {
            title: "Arma el reclamo",
            body: "Redacta el reclamo con la evidencia de respaldo: líneas de factura involucradas, uso real asociado, cláusula o compromiso aplicable.",
          },
          {
            title: "Espera tu revisión",
            body: "El caso queda en tu cola con todo a la vista. Nada sale sin tu aprobación.",
          },
          {
            title: "Envía y hace seguimiento",
            body: "Una vez aprobado, se envía al destinatario correcto y se le sigue el rastro hasta la respuesta.",
          },
          {
            title: "Deja registro",
            body: "Lo recuperado queda documentado como argumento para la próxima renegociación.",
          },
        ],
      },
      approval: {
        title: "Qué significa aprobar",
        body: "Cada caso muestra el monto reclamado, la evidencia completa y el texto exacto que se enviaría. Puedes editarlo, aprobarlo o descartarlo. Si quieres, defines reglas para tipos de caso ya validados; en todo lo demás, la aprobación es siempre manual.",
      },
      limits: {
        title: "Qué no hace",
        items: [
          "No negocia por su cuenta",
          "No acepta acuerdos",
          "No modifica contratos",
          "No ejecuta compras ni cambios en tu nube",
        ],
      },
      pair: {
        title: "Empieza por el diagnóstico",
        body: "OneSpend trabaja sobre los hallazgos de ZeroSpend. Puedes contratar primero el diagnóstico y sumar el ejecutor cuando quieras.",
        linkLabel: "Conocer ZeroSpend",
        href: "/zerospend",
      },
      form: {
        title: "Pon a trabajar tus hallazgos",
        body: "Trae una factura reciente y revisamos juntos qué reclamos habría armado OneSpend.",
      },
    },
    onetouch: {
      suite: "Suite One — ejecuta lo que Zero descubre, con tu autorización.",
      hero: {
        eyebrow: "OneTouch · parte de Suite One",
        titlePre: "Saber qué está roto no lo ",
        titleHighlight: "arregla",
        titlePost: ".",
        sub: "ZeroTouch te da el mapa de tu mesa de ayuda. OneTouch trabaja sobre cada hallazgo — con tu aprobación en cada paso.",
        primaryCta: "Solicitar demo",
      },
      pain: "El diagnóstico te dice qué pasa. Alguien todavía tiene que sentarse a resolverlo, ticket por ticket, mientras la fila crece y el equipo no da abasto. Los casos repetidos vuelven cada semana y consumen a las mismas personas que deberían estar resolviendo lo difícil.",
      principle: {
        title: "Actúa. Nunca sin ti.",
        body: "Cada acción de OneTouch espera tu aprobación. Las únicas excepciones son las reglas que definas tú, para casos que ya validaste.",
      },
      steps: {
        title: "Cómo funciona",
        items: [
          {
            title: "Atiende lo repetido",
            body: "Los casos que ZeroTouch identificó como resolución idéntica se atienden antes de llegar a un analista.",
          },
          {
            title: "Mejora lo que entra",
            body: "Los tickets nuevos se arman completos desde el origen, con la información que el equipo necesita para resolver sin ida y vuelta.",
          },
          {
            title: "Corrige lo mal clasificado",
            body: "Lo que entró en la categoría o la cola equivocada se reencauza.",
          },
          {
            title: "Cierra el ciclo",
            body: "Documenta lo resuelto, cierra el caso y devuelve el aprendizaje al diagnóstico, que mejora con cada incidente cerrado.",
          },
        ],
      },
      approval: {
        title: "Qué significa aprobar",
        body: "Cada acción propuesta llega con el ticket, la acción sugerida y el motivo. Apruebas, editas o descartas. Las reglas automáticas son opcionales y las defines tú, caso por caso.",
      },
      impact: {
        title: "Qué cambia en tu operación",
        items: [
          {
            title: "Menor tiempo de resolución",
            body: "En los casos repetidos, que son la mayoría del volumen.",
          },
          {
            title: "El equipo recupera horas",
            body: "Para lo que sí requiere criterio humano.",
          },
          {
            title: "Cobertura fuera de horario",
            body: "Sin sumar guardias: la cola de aprobación espera al equipo.",
          },
        ],
      },
      limits: {
        title: "Qué no hace",
        items: [
          "No responde al usuario final sin aprobación",
          "No cierra tickets por su cuenta",
          "No cambia configuraciones de tu ITSM",
          "No toca infraestructura",
        ],
      },
      pair: {
        title: "Empieza por el diagnóstico",
        body: "OneTouch trabaja sobre los hallazgos de ZeroTouch. Puedes contratar primero el diagnóstico y sumar el ejecutor cuando quieras.",
        linkLabel: "Conocer ZeroTouch",
        href: "/zerotouch",
      },
      form: {
        title: "Trae un incidente reciente",
        body: "Revisamos juntos qué habría hecho OneTouch con él, paso por paso.",
      },
    },
    onelag: {
      suite: "Suite One — ejecuta lo que Zero descubre, con tu autorización.",
      hero: {
        eyebrow: "OneLag · parte de Suite One",
        titlePre: "Verlo a tiempo no ",
        titleHighlight: "resuelve",
        titlePost: " nada.",
        sub: "ZeroLag encuentra el patrón. OneLag responde, resuelve y cierra cada caso dentro del plazo — con tu aprobación.",
        primaryCta: "Solicitar demo",
      },
      pain: "Ver el patrón es la parte fácil. Redactar la respuesta correcta, cumplir el formato exigido, cerrar el caso dentro del plazo legal y dejar todo documentado es lo que consume al equipo mes a mes, caso por caso.",
      principle: {
        title: "Actúa. Nunca sin ti.",
        body: "Ninguna respuesta sale sin que la hayas revisado y aprobado. OneLag prepara el trabajo; la decisión de enviar es siempre tuya.",
      },
      steps: {
        title: "Cómo funciona",
        items: [
          {
            title: "Toma el caso",
            body: "Cada patrón que ZeroLag identificó entra como caso a resolver.",
          },
          {
            title: "Redacta la respuesta",
            body: "Con el criterio que ya funcionó en casos similares, dentro del formato exigido.",
          },
          {
            title: "Espera tu revisión",
            body: "El caso queda en tu cola con la respuesta propuesta a la vista.",
          },
          {
            title: "Envía y cierra",
            body: "Una vez aprobado, se envía, se cierra el caso y queda el respaldo documentado, listo para auditoría.",
          },
        ],
      },
      approval: {
        title: "Qué significa aprobar",
        body: "Cada respuesta llega con el caso completo, el criterio aplicado y el texto exacto a enviar. Apruebas, editas o descartas.",
      },
      limits: {
        title: "Qué no hace",
        items: [
          "No decide sobre casos sin precedente sin tu revisión",
          "No modifica la política de respuesta de la empresa",
          "No representa a la empresa fuera del canal formal de PQRS",
          "No cierra un caso sin dejar el respaldo documentado",
        ],
      },
      pair: {
        title: "Empieza por el diagnóstico",
        body: "OneLag trabaja sobre los hallazgos de ZeroLag. Puedes contratar primero el diagnóstico y sumar el ejecutor cuando quieras.",
        linkLabel: "Conocer ZeroLag",
        href: "/zerolag",
      },
      form: {
        title: "Trae un caso reciente",
        body: "Revisamos juntos qué respuesta habría preparado OneLag.",
      },
    },
    onedrift: {
      suite: "Suite One — ejecuta lo que Zero descubre, con tu autorización.",
      hero: {
        eyebrow: "OneDrift · parte de Suite One",
        titlePre: "Encontrar el riesgo no lo ",
        titleHighlight: "arregla",
        titlePost: ".",
        sub: "ZeroDrift mapea tu infraestructura y tu código. OneDrift trabaja sobre cada hallazgo — con tu aprobación en cada cambio.",
        primaryCta: "Solicitar demo",
      },
      pain: "El mapa muestra qué recurso sobra, qué componente está por vencer, qué permiso quedó abierto de más. Alguien tiene que limpiar eso uno por uno, con el miedo permanente de tocar algo que no debía. Por eso la lista de pendientes de infraestructura solo crece.",
      principle: {
        title: "Actúa. Nunca sin ti.",
        body: "Ningún cambio llega a producción sin tu aprobación explícita. Las reglas automáticas las defines tú, para los casos que ya validaste.",
      },
      steps: {
        title: "Cómo funciona",
        items: [
          {
            title: "Prioriza por riesgo",
            body: "Toma los hallazgos de ZeroDrift y los ordena por impacto real, usando el mapa de dependencias y el radio de impacto.",
          },
          {
            title: "Propone el cambio",
            body: "Para cada hallazgo prepara la acción concreta, con el detalle de qué se toca y qué depende de eso.",
          },
          {
            title: "Espera tu revisión",
            body: "Nada llega a producción sin aprobación explícita.",
          },
          {
            title: "Ejecuta y verifica",
            body: "Aplicado el cambio, confirma el resultado y actualiza el mapa.",
          },
        ],
      },
      approval: {
        title: "Qué significa aprobar",
        body: "Cada propuesta muestra el recurso afectado, qué otros componentes dependen de él según el mapa, y qué pasa si el cambio sale mal. La aprobación es por acción, no por lote.",
      },
      limits: {
        title: "Qué no hace",
        items: [
          "No despliega código nuevo",
          "No modifica arquitectura",
          "No actúa sobre entornos que no le habilitaste",
          "No ejecuta nada por fuera de la cola de aprobación",
        ],
      },
      pair: {
        title: "Empieza por el diagnóstico",
        body: "OneDrift trabaja sobre los hallazgos de ZeroDrift. Puedes contratar primero el diagnóstico y sumar el ejecutor cuando quieras.",
        linkLabel: "Conocer ZeroDrift",
        href: "/zerodrift",
      },
      form: {
        title: "Trae un hallazgo reciente",
        body: "Revisamos juntos qué cambio habría propuesto OneDrift y con qué resguardos.",
      },
    },
    onewaste: {
      suite: "Suite One — ejecuta lo que Zero descubre, con tu autorización.",
      badge: "Próximamente",
      hero: {
        eyebrow: "OneWaste · parte de Suite One",
        titlePre: "Encontrar el gasto de más no lo ",
        titleHighlight: "recupera",
        titlePost: ".",
        sub: "ZeroWaste te muestra dónde se fuga el gasto en software. OneWaste lo recupera — con tu aprobación en cada movimiento.",
        primaryCta: "Únete a la lista de espera",
        namePlaceholder: "Tu nombre",
        emailPlaceholder: "tu@empresa.com",
        submit: "Únete a la lista de espera",
        submitting: "Enviando…",
        successTitle: "Pedido recibido",
        successBody: "Te avisamos cuando OneWaste esté disponible.",
        error: "Ingresa tu nombre y un email de trabajo válido.",
      },
      pain: "Encontrar la licencia sin uso no la cancela. Encontrar el acceso de alguien que ya no está no lo cierra. Alguien tiene que entrar cuenta por cuenta y hacerlo, mientras la lista crece cada mes y la próxima renovación se acerca.",
      principle: {
        title: "Actúa. Nunca sin ti.",
        body: "Ninguna licencia se desasigna y ningún acceso se revoca sin tu aprobación.",
      },
      steps: {
        title: "Cómo funciona",
        items: [
          {
            title: "Recupera lo que nadie usa",
            body: "Las licencias sin actividad vuelven al pool disponible en lugar de renovarse automáticamente.",
          },
          {
            title: "Ajusta el nivel al uso real",
            body: "Las cuentas con plan superior al uso efectivo se proponen para reasignación de nivel.",
          },
          {
            title: "Cierra lo que quedó abierto",
            body: "Los accesos que debían cerrarse cuando alguien dejó la organización se revocan.",
          },
          {
            title: "Prepara la renovación",
            body: "Llegas a cada vencimiento con el número real de asientos necesarios, no con el histórico.",
          },
        ],
      },
      approval: {
        title: "Qué significa aprobar",
        body: "Cada movimiento indica la cuenta, la persona asociada, el tiempo sin uso registrado y el ahorro estimado. Nada se revoca ni se desasigna sin aprobación.",
      },
      limits: {
        title: "Qué no hace",
        items: [
          "No cancela contratos",
          "No negocia con proveedores",
          "No elimina datos de las cuentas afectadas",
          "No toca cuentas fuera del alcance que definiste",
        ],
      },
      pair: {
        title: "Empieza por el diagnóstico",
        body: "OneWaste trabaja sobre los hallazgos de ZeroWaste.",
        linkLabel: "Conocer ZeroWaste",
        href: "/zerowaste",
      },
      form: {
        title: "Únete a la lista de espera",
        body: "Te avisamos cuando OneWaste esté disponible.",
      },
    },
  },
}

export type Dictionary = (typeof content)["en"]

export function getDictionary(lang: Lang): Dictionary {
  return content[lang]
}
