// Site-wide constants and data
export const SITE_CONFIG = {
  name: "Divo",
  tagline: "Digital Marketing & Web Solutions",
  email: null,
  url: "https://divo.co.in",
  whatsappUrl: "https://wa.me/918767067884?text=Hi%20Divo%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  phone: "+91 87670 67884",
  address: "Mumbai, Maharashtra, India",
  whatsapp: "918767067884",
  social: {},
};

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: 3, suffix: "+", label: "Active Clients" },
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "%", label: "Custom Solutions" },
  { value: 24, suffix: "/7", label: "Support" },
];

export const CLIENTS = [
  {
    name: "reigel",
    industry: "Global SaaS & AI SEO",
    services: ["SaaS Platform", "SEO & AI Search", "GSC & GA4 Intelligence"],
    description: "A global-level SEO & AI visibility platform built by Divo, driving 15,000+ Google clicks with strong US and international traffic.",
    color: "#10D95E",
    link: "https://reigel.in"
  },
  {
    name: "beupros",
    industry: "B2B Beauty & E-Commerce",
    services: ["B2B Marketplace", "E-Commerce", "SEO & Branding"],
    description: "India's premier wholesale salon trade marketplace featuring 4,200+ professional beauty products and verified trade accounts.",
    color: "#EC4899",
    link: "https://www.beupros.com"
  },
  {
    name: "aivaenterprises",
    industry: "Frozen Food Export",
    services: ["Website Development", "SEO Optimization", "Product Showcase"],
    description: "A premium frozen food export company requiring a corporate web presence to establish trust with international clients.",
    color: "#00E5FF",
    link: "https://aivaenterprises.com"
  },
  {
    name: "milquufresh",
    industry: "Dairy Products",
    services: ["Website Development", "Branding", "Mobile Optimization"],
    description: "A dairy brand looking to build a strong digital presence with modern branding and mobile-first approach.",
    color: "#6C63FF",
    link: "https://milquufresh.in"
  },
  {
    name: "osinterior",
    industry: "Interior Design",
    services: ["Portfolio Website", "Lead Generation", "Responsive Design"],
    description: "An interior design studio needing a stunning portfolio to showcase projects and generate leads online.",
    color: "#00FFB2",
    link: "https://osinterior.in"
  },
  {
    name: "brandkettle",
    industry: "E-Commerce",
    services: ["E-Commerce Website", "SEO Optimization", "Branding"],
    description: "A comprehensive digital presence and e-commerce platform for a growing brand.",
    color: "#FF3366",
    link: "https://brandkettle.co.in"
  },
  {
    name: "dronaarchery",
    industry: "Sports Equipment",
    services: ["Online Store", "Performance Marketing", "Social Media"],
    description: "An online store for premium archery equipment, designed for better conversions.",
    color: "#FF9900",
    link: "https://dronaarchery.com"
  },
];

export const SERVICES = [
  {
    title: "Website Development",
    description: "Custom business websites, portfolios, landing pages and ecommerce solutions built with modern technologies.",
    icon: "code",
  },
  {
    title: "SEO Optimization",
    description: "Technical SEO, Local SEO, On-Page SEO and ranking improvements to drive organic traffic.",
    icon: "search",
  },
  {
    title: "Google Ads Management",
    description: "Lead generation and ROI-focused advertising campaigns that maximize your ad spend.",
    icon: "ads",
  },
  {
    title: "Social Media Marketing",
    description: "Instagram, Facebook and LinkedIn growth strategies to build your brand community.",
    icon: "social",
  },
  {
    title: "Branding & Design",
    description: "Logo design, packaging design and visual identity creation that makes your brand stand out.",
    icon: "design",
  },
  {
    title: "Content Marketing",
    description: "Blogs, articles and content strategy for organic growth and thought leadership.",
    icon: "content",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Results-Driven Approach",
    description: "Every strategy is backed by data and focused on delivering measurable outcomes for your business.",
    icon: "target",
  },
  {
    title: "Custom Marketing Strategies",
    description: "No cookie-cutter solutions. Each campaign is tailored specifically to your industry and goals.",
    icon: "strategy",
  },
  {
    title: "Mobile-First Development",
    description: "All websites are designed mobile-first, ensuring flawless experiences on every device.",
    icon: "mobile",
  },
  {
    title: "SEO-Friendly Websites",
    description: "Built-in SEO best practices from day one, so your website ranks higher and gets found.",
    icon: "seo",
  },
  {
    title: "Fast Turnaround",
    description: "Efficient workflows and clear communication ensure your project launches on time.",
    icon: "speed",
  },
  {
    title: "Dedicated Support",
    description: "Round-the-clock support and maintenance to keep your digital assets performing at their best.",
    icon: "support",
  },
];

export const CASE_STUDIES = [
{
  "title": "ArcherX AI",
  "slug": "archerx-ai",
  "metaDescription": "ArcherX AI is a mobile archery journal built by Divo with interactive target plotting, voice scoring, and session analytics.",
  "category": "App Development",
  "projectType": "app",
  "challenge": "Give archers and coaches a practical way to record arrow scores and target positions, review practice consistency, and share round-by-round progress.",
  "solution": "A digital archery journal and score-tracking app with interactive target plotting, voice score entry, practice logs, analytics, and downloadable scorecards for archers and coaches.",
  "result": "A connected archery journal covering live scoring, session history, equipment, goals, and coaching insights.",
  "services": [
    "App Development",
    "Interactive Target Plotting",
    "Voice Scoring",
    "Progress Analytics"
  ],
  "metrics": [
    {
      "v": "3",
      "l": "Archery Modes"
    },
    {
      "v": "5",
      "l": "Target Faces"
    }
  ],
  "color": "#EF3333",
  "imageWidth": 436,
  "imageHeight": 846,
  "screenshots": [
    {
      "src": "/projects/archerx-ai.png",
      "title": "Archer dashboard",
      "alt": "ArcherX AI dashboard with latest score, average, practice actions, total sessions and best session",
      "caption": "Review recent performance, arrows shot, session history, and quick actions for continuing practice or logging a score.",
      "width": 436,
      "height": 846
    },
    {
      "src": "/projects/archerx-ai-scoring.png",
      "title": "Live scoring & target plotting",
      "alt": "ArcherX AI shooting screen with arrow slots, voice scoring, keypad, timer, and interactive archery target",
      "caption": "Record each arrow using the target plot, score keypad, or voice controls, with zoom options for tight groups.",
      "width": 436,
      "height": 846
    }
  ],
  "details": [
    {
      "title": "App Overview",
      "content": "ArcherX AI is a digital archery journal for practice and competition. It brings score entry, arrow placement, round history, progress tracking, and shareable scorecards into a mobile app built around the needs of archers and coaches."
    },
    {
      "title": "Built for Different Archery Disciplines",
      "items": [
        {
          "label": "Outdoor, Indoor & Field",
          "desc": "Three archery modes support recurve, compound, and Indian bows, with distance choices matched to the selected mode and bow."
        },
        {
          "label": "Five Target Faces",
          "desc": "Choose a full 10-ring face, compound 80cm face, indoor vertical 3-spot face, World Archery field face, or classic black-and-white field face before starting a round."
        }
      ]
    },
    {
      "title": "Live Scoring at the Range",
      "items": [
        {
          "label": "Round Setup",
          "desc": "Set the event title, archery mode, bow type, distance, target face, and date and time for each practice or competition round."
        },
        {
          "label": "Interactive Arrow Plotting",
          "desc": "Tap an arrow’s landing position directly on the target to calculate its score, and zoom into the centre for closely grouped shots."
        },
        {
          "label": "Keypad & Voice Entry",
          "desc": "Use a colour-matched score keypad or speak scores and commands such as undo and submit, with spoken score feedback."
        },
        {
          "label": "End Timer",
          "desc": "Practise timed ends with a built-in countdown and whistle cues alongside the shooting workflow."
        }
      ]
    },
    {
      "title": "Scorecards, Practice Logs & Reports",
      "items": [
        {
          "label": "Digital Scorecards",
          "desc": "Review arrows, end totals, running totals, and 10+X counts for every saved round."
        },
        {
          "label": "PDF Exports",
          "desc": "Download individual round scorecards and weekly or monthly reports to share with coaches or keep as personal records."
        },
        {
          "label": "Calendar & Consistency",
          "desc": "Browse daily sessions, a monthly practice calendar, and a consistency heatmap, or enter scores recorded on a paper scorecard."
        },
        {
          "label": "Performance Analytics",
          "desc": "Follow score trends, accuracy, consistency, and target-score goals over time."
        }
      ]
    },
    {
      "title": "Beyond the Scorecard",
      "items": [
        {
          "label": "Equipment Journal",
          "desc": "Keep details of active, backup, and retired bows, arrows, and other equipment alongside the practice record."
        },
        {
          "label": "AI Coach",
          "desc": "Explore archery questions, technique tips, and practice drills covering topics such as bow-arm stability, clicker timing, wind, and mental focus."
        },
        {
          "label": "Personal Profiles",
          "desc": "Email and Google sign-in connect session records and progress to each archer’s personal profile."
        },
        {
          "label": "Feedback & Administration",
          "desc": "In-app feedback gives archers a way to share suggestions, while a separate admin dashboard supports user management and session summaries."
        }
      ]
    }
  ]
},
{
  "title": "Sankalp",
  "slug": "sankalp",
  "metaDescription": "Sankalp is an all-in-one lifestyle app built by Divo for calorie tracking, workout logs, personal finance, and daily routines.",
  "category": "App Development",
  "projectType": "app",
  "challenge": "Make it easier to stay consistent with nutrition, fitness, personal finances, and everyday routines without switching between separate trackers.",
  "solution": "A personal lifestyle app that brings calorie tracking, workout logs, personal finance, and daily activities into one mobile dashboard, with progress summaries and daily insights.",
  "result": "A single place to record daily actions and review progress across health, spending, and personal routines.",
  "services": [
    "App Development",
    "Calorie Tracking",
    "Personal Finance",
    "Daily Activity Tracking"
  ],
  "metrics": [
    {
      "v": "Daily",
      "l": "Activity Overview"
    },
    {
      "v": "All-in-one",
      "l": "Personal Tracking"
    }
  ],
  "color": "#3B63FF",
  "imageWidth": 436,
  "imageHeight": 846,
  "screenshots": [
    {
      "src": "/projects/sankalp.png",
      "title": "Your day at a glance",
      "alt": "Sankalp home screen with daily insights, workout and water shortcuts, life score, and timeline",
      "caption": "Daily insights, a mission checklist, hydration shortcuts, and a timeline bring everyday actions into one view.",
      "width": 436,
      "height": 846
    },
    {
      "src": "/projects/sankalp-nutrition.png",
      "title": "Nutrition & calorie tracking",
      "alt": "Sankalp nutrition screen with meal scan and manual log controls and a calories remaining ring",
      "caption": "A clear calorie overview, protein target prompts, and meal logging entry points help users keep track of their nutrition.",
      "width": 436,
      "height": 846
    },
    {
      "src": "/projects/sankalp-workouts.png",
      "title": "Workout logging",
      "alt": "Sankalp workout form with category, date, duration, calories burned, exercises, repetitions and weight",
      "caption": "Record workout sessions with exercises, sets, repetitions, weight, duration, and calories burned.",
      "width": 436,
      "height": 846
    }
  ],
  "details": [
    {
      "title": "App Overview",
      "content": "Sankalp brings health, money, and everyday routines into a personal tracking experience. Designed around quick logging and an easy-to-scan mobile interface, the app helps users see their day, record what they do, and build consistency over time."
    },
    {
      "title": "Everyday Tracking",
      "items": [
        {
          "label": "Calories & Nutrition",
          "desc": "Track meals and calorie intake against daily targets. The nutrition screen combines calories remaining with protein prompts and scan or manual meal-log entry points."
        },
        {
          "label": "Workouts & Exercise",
          "desc": "Log workout categories, session dates, duration, and calories burned, then add exercises with sets, repetitions, and weights."
        },
        {
          "label": "Personal Finance",
          "desc": "Keep track of personal spending alongside everyday activities, bringing money awareness into the same daily routine as fitness and nutrition."
        },
        {
          "label": "Hydration & Daily Activities",
          "desc": "Use quick water logging, daily missions, and a timeline to keep everyday actions visible and easy to revisit."
        }
      ]
    },
    {
      "title": "A More Connected Daily Routine",
      "items": [
        {
          "label": "Daily Insights",
          "desc": "A personalised greeting brings together prompts about sleep, hydration, workouts, spending, and goal progress in one overview."
        },
        {
          "label": "Progress at a Glance",
          "desc": "Calorie rings, mission progress, and a life-score overview present daily tracking in an easy-to-scan visual format."
        },
        {
          "label": "Quick Logging",
          "desc": "Prominent workout, water, and meal actions reduce the steps needed to record common activities."
        },
        {
          "label": "Mobile App Experience",
          "desc": "A dark interface, clear cards, large controls, and bottom navigation keep the core tracking screens within easy reach."
        }
      ]
    },
    {
      "title": "Design Direction",
      "content": "The experience centres on a simple daily loop: review the day, record an action, and check progress. Health, personal finance, and activity tracking share a consistent visual language, while distinct nutrition and workout screens give each task room to stay clear and focused."
    }
  ]
},
  {
  "title": "Brandkettle Buildspaces",
  "slug": "brandkettle-buildspaces",
  "metaDescription": "Custom BOQ and quotation software built by Divo for commercial interiors and facades, with CAD takeoff and multi-city pricing.",
  "category": "Software Development",
  "projectType": "software",
  "challenge": "Bring architectural measurements, material and labour rates, project costing, and client quotations into one workspace for Indian commercial interiors and facades.",
  "solution": "Custom BOQ and quotation software connecting CAD and AI-assisted takeoff, multi-city market rates, margin-aware pricing, and branded proposals for commercial interiors and facades.",
  "result": "A connected estimating workflow from drawings and material specifications to internal BOQs, quote revisions, and client-ready proposals.",
  "services": [
    "Custom Software",
    "CAD & AI Takeoff",
    "BOQ & Pricing",
    "Quotation Workflows"
  ],
  "metrics": [
    {
      "v": "4",
      "l": "Pricing Cities"
    },
    {
      "v": "13",
      "l": "Facade Types"
    }
  ],
  "color": "#4F46E5",
  "imageWidth": 2560,
  "imageHeight": 1664,
  "screenshots": [
    {
      "src": "/projects/brandkettle-buildspaces.png",
      "title": "Executive dashboard",
      "alt": "Brandkettle Buildspaces dashboard showing pipeline, quotation and margin summaries",
      "caption": "A shared overview of project pipeline, quotations, sector rates, and win/loss tracking."
    },
    {
      "src": "/projects/brandkettle-buildspaces-rates.png",
      "title": "Master rate library",
      "alt": "Brandkettle rate library with material, labour, direct cost and freshness columns",
      "caption": "Searchable BOQ rates bring material costs, labour, supplier details, and freshness indicators together."
    },
    {
      "src": "/projects/brandkettle-buildspaces-market.png",
      "title": "Multi-city market watch",
      "alt": "Brandkettle market watch showing city filters and material rate cards linked to BOQ items",
      "caption": "Compare city benchmarks across Indore, Mumbai, Delhi NCR, and Bengaluru, with links back to BOQ items."
    }
  ],
  "details": [
    {
      "title": "Software Overview",
      "content": "Brandkettle Buildspaces is a commercial estimating and quotation platform for jewellery showrooms, luxury retail, restaurants, hotels, corporate offices, and architectural facades. Teams can start from a drawing or a sector-based package, then develop quantities, specifications, pricing, and client proposals in one workspace."
    },
    {
      "title": "From Drawing to BOQ",
      "items": [
        {
          "label": "CAD Drawing Studio",
          "desc": "Multi-page PDF and image drawings with per-sheet calibration, polygon areas, linear measurements, fixture counts, zoom, rotation, and snapping."
        },
        {
          "label": "AI-Assisted Takeoff",
          "desc": "Blueprint analysis with Gemini vision and a built-in architectural PDF parser. Estimators review quantities, descriptions, SKUs, and rates before applying them to the BOQ."
        },
        {
          "label": "Material Specifications",
          "desc": "Pin materials, finishes, brands, and colour references onto interior renders and connect them to BOQ line items."
        },
        {
          "label": "Package & Facade Estimating",
          "desc": "Create sector-based packages by area, city, and finish tier, or estimate 13 facade cladding and access types with height-based factors."
        }
      ]
    },
    {
      "title": "Pricing & Market Intelligence",
      "items": [
        {
          "label": "Margin-Aware Costing",
          "desc": "Bring material, labour, wastage, transport, overheads, and contingency into a pricing waterfall with configurable target margins and approval controls for below-floor discounts."
        },
        {
          "label": "Multi-City Rate Management",
          "desc": "Maintain material and labour benchmarks for Indore, Mumbai, Delhi NCR, and Bengaluru, with rate comparisons, freshness indicators, and reviewed updates to linked BOQ items."
        },
        {
          "label": "BOQ Review & Benchmarks",
          "desc": "Review quantity accuracy, scope completeness, mapping coverage, and pending clarifications before preparing a quotation."
        },
        {
          "label": "GST & Commercial Terms",
          "desc": "Configure project tax treatment, payment milestones, and proposal terms alongside the quotation workflow."
        }
      ]
    },
    {
      "title": "Quotations & Team Workflows",
      "items": [
        {
          "label": "Client Proposals",
          "desc": "Generate branded A4 PDF quotations with commercial line items, tax summaries, terms, and signature blocks. Client-facing views separate proposal pricing from internal costing."
        },
        {
          "label": "Internal Project Workbooks",
          "desc": "Export an authorised four-sheet workbook covering the executive summary, CAD takeoff, internal BOQ, and client quote. The internal workbook includes confidential costing for team use."
        },
        {
          "label": "Revision & Outcome Tracking",
          "desc": "Maintain sent quote revisions, create follow-up versions, and record won/lost outcomes and competitor pricing."
        },
        {
          "label": "Workspace Roles",
          "desc": "Admin, estimator, and viewer/sales roles support different workflows, with Supabase authentication and workspace storage, plus a local-mode fallback."
        }
      ]
    },
    {
      "title": "Technical Architecture",
      "content": "Built with React 19, TypeScript, Vite, and Tailwind CSS in a Turborepo and pnpm monorepo. Shared packages organise pricing calculations, market data, and validation. PDF.js handles drawing rendering and text extraction; Vercel serverless endpoints support AI analysis and market updates. IndexedDB stores drawings and renders locally, with optional Supabase PostgreSQL and Auth for cloud workspaces."
    }
  ]
},
  {
    title: "Reigel",
    slug: "reigel",
    metaDescription: "Reigel is an SEO and AI visibility platform by Divo: website audits, Google data, competitor and local SEO tools, and AI assistant tracking.",
    category: "Global SaaS & AI SEO",
    challenge: "Build a global-level SEO and AI visibility SaaS platform that helps businesses diagnose why Google and AI assistants overlook their website—and verify every fix.",
    solution: "Engineered a full-scale global SaaS platform integrating Website Auditing, GSC, GA4, Competitor & Backlink Intelligence, Local Maps SEO, AI Visibility (ChatGPT, Gemini, Claude, Perplexity), and an in-platform AI Chatbot.",
    result: "Achieved 15,000+ organic Google clicks with strong US and global traffic, powering real SEO workflows for businesses worldwide.",
    services: ["Global SaaS", "Technical SEO", "AI Visibility", "GSC & GA4"],
    metrics: [{ v: "15K+", l: "Google Clicks" }, { v: "Global", l: "US & Worldwide" }],
    color: "#10D95E",
    link: "https://reigel.in",
    details: [
      {
        title: "Project Overview",
        content: "Reigel (reigel.in) is a flagship global-level SEO & AI Search Intelligence SaaS platform engineered by Divo. Built for founders, marketers, and agencies worldwide—with major organic adoption from the US and global markets—Reigel connects directly with Google Search Console, Google Analytics 4, and major AI assistants to turn complex technical SEO data into prioritized, verifiable action plans. It has already generated 15,000+ organic clicks on Google."
      },
      {
        title: "Core Platform Modules",
        items: [
          { label: "Website Audit", desc: "Crawls websites and identifies SEO issues, broken links, missing metadata, and indexability problems." },
          { label: "Organic Search", desc: "Uses Google Search Console data to track clicks, impressions, rankings, and keywords." },
          { label: "Traffic Intelligence", desc: "Uses GA4 to understand visitors, channels, landing pages, and conversions." },
          { label: "Competitor Intelligence", desc: "Tracks competitors and compares SEO opportunities." },
          { label: "Backlink Intelligence", desc: "Helps identify backlink opportunities and link-related insights." },
          { label: "Local & Maps SEO", desc: "Supports local search and Google Maps visibility tracking." },
          { label: "AI Visibility", desc: "Tracks brand visibility across AI assistants such as ChatGPT, Gemini, Claude, and Perplexity." },
          { label: "Action Plan", desc: "Prioritizes fixes and guides users through implementation." },
          { label: "Monthly Reports", desc: "Summarizes performance, progress, and verified changes." },
          { label: "Reigel Chatbot", desc: "Provides an in-platform conversational assistance interface." },
        ]
      },
      {
        title: "Global Reach & Proven Impact",
        content: "Reigel powers both Divo's own client SEO successes (such as ranking MilquuFresh in Navi Mumbai within 4 months and BrandKettle in Indore & Pan-India) and serves global businesses—especially across the US—earning 15,000+ Google clicks and growing."
      }
    ]
  },
  {
    title: "Beupros",
    slug: "beupros",
    metaDescription: "Beupros is a B2B salon marketplace built by Divo, with 4,200+ products, verified trade accounts, GST support and SEO-ready categories.",
    category: "B2B Beauty & E-Commerce",
    challenge: "Professional salons across India needed a single wholesale B2B marketplace where verified stylists could browse 4,200+ genuine salon consumables, compare trade pricing, and claim GST input credit without juggling fragmented distributors.",
    solution: "Engineered a fast, conversion-focused B2B salon trade platform featuring multi-department discovery, verified trade account onboarding, GST input credit flows, and SEO-ready catalog architecture.",
    result: "Launched Beupros as a Pan-India B2B salon trade marketplace with 4,200+ structured SKUs, verified trade pricing, and search-ready category architecture.",
    services: ["B2B Marketplace", "E-Commerce", "UI/UX Design", "Technical SEO"],
    metrics: [{ v: "4,200+", l: "Salon SKUs" }, { v: "Pan-India", l: "B2B Trade" }],
    color: "#EC4899",
    link: "https://www.beupros.com",
    details: [
      {
        title: "The Problem We Solved",
        content: "Salon owners and independent stylists across India often source hair color, backbar consumables, and styling tools from multiple regional wholesalers with inconsistent pricing, unclear authenticity, and no unified GST invoicing. Beupros needed a fast, trustworthy B2B storefront that felt modern on mobile while supporting bulk trade workflows."
      },
      {
        title: "What Divo Built & Delivered",
        items: [
          { label: "4,200+ SKU Wholesale Catalog", desc: "Structured multi-department browsing across Hair Color, Hair Care, Skin & Body, Tools & Dryers, Backbar Cans, Nails & Spa, and Hot Deals with clean URLs and fast category filters." },
          { label: "Verified Pro Trade Accounts", desc: "Dedicated trade account application and wholesale pricing tiers exclusively for verified salon professionals and academy buyers." },
          { label: "GST & B2B Checkout Flows", desc: "Built-in GST input credit support, minimum order and free shipping thresholds, and streamlined repeat ordering for salon managers." },
          { label: "Technical SEO & Brand Positioning", desc: "Fast-loading product and category pages with clean metadata and schema structured for Pan-India B2B search discovery." },
        ]
      },
      {
        title: "What Changed & Commercial Scope",
        content: "Beupros now operates at beupros.com as a unified Pan-India B2B salon marketplace covering 4,200+ products with direct warehouse fulfillment and verified trade onboarding. Looking to build a similar B2B e-commerce or marketplace platform? Custom B2B e-commerce builds at Divo start from ₹45,000 depending on catalog size, trade account workflows, and ERP/GST integrations — call or WhatsApp +91 87670 67884 (Mon–Sat, 10:00 AM – 7:00 PM IST) for a tailored quote."
      }
    ]
  },
  {
    title: "MilquuFresh",
    slug: "milquu-fresh",
    category: "Dairy Products",
    challenge: "Build a milk subscription platform and local digital presence in Navi Mumbai from scratch.",
    solution: "Built a mobile-first milk subscription platform with wallet, inventory, delivery workflows, and local SEO for Navi Mumbai.",
    result: "Active daily subscription platform with local Navi Mumbai search visibility.",
    services: ["Subscriptions", "Website & App", "Local SEO"],
    metrics: [{ v: "4 Mo", l: "To Rank Locally" }, { v: "B2C/B2B", l: "Delivery App" }],
    color: "#6C63FF",
    link: "https://milquufresh.in",
    details: [
      {
        title: "🚀 Key Value Propositions",
        items: [
          { label: "All-in-One Dashboard", desc: "Manage everything from procurement and inventory to customer delivery from one central hub." },
          { label: "Data-Driven Insights", desc: "Real-time analytics, revenue tracking, and automated reporting." },
          { label: "Seamless User Experience", desc: "A fast, responsive, and intuitive interface for customers to buy, subscribe, and track orders." },
          { label: "AI-Powered Assistance", desc: "Integrated AI chatbot to provide instant support and enhance customer engagement." }
        ]
      },
      {
        title: "👥 User Roles & Their Portals",
        subsections: [
          {
            title: "1. Customer Portal (B2C/B2B)",
            desc: "The frontend interface designed for a frictionless shopping experience.",
            items: [
              { label: "Product Catalog & Cart", desc: "Interactive browsing of categories with a seamless add-to-cart experience." },
              { label: "Subscription Engine", desc: "Customers can set up recurring daily/weekly/monthly deliveries of essentials (like milk) and pause/resume their subscriptions anytime." },
              { label: "Free Sample Campaigns", desc: "Users can request free samples for newly launched products to try before they buy." },
              { label: "Digital Wallet System", desc: "Integrated wallet where users can add funds, receive cashbacks, and manage their balance." },
              { label: "Withdrawal Requests", desc: "Customers can easily request to withdraw funds from their digital wallet to their bank accounts." },
              { label: "Real-Time Order Tracking", desc: "Live status updates for all active orders, from placement to delivery." },
              { label: "Multi-language Support", desc: "Customers can browse the platform in their preferred language." }
            ]
          },
          {
            title: "2. Administrator Dashboard",
            desc: "The command center for business owners and managers.",
            items: [
              { label: "Business Overview & Analytics", desc: "Visual charts and KPIs for revenue, orders, and overall business health." },
              { label: "Order & Subscription Management", desc: "Complete control over all incoming orders and active subscriptions." },
              { label: "Inventory & Wastage Tracking", desc: "Monitor stock levels in real-time and log any product wastage to calculate accurate profits." },
              { label: "Procurement & Purchases", desc: "Manage relationships with suppliers and track inbound inventory shipments." },
              { label: "Customer Relationship Management (CRM)", desc: "View detailed customer profiles, order history, and manage their wallet balances." },
              { label: "Delivery Staff Management", desc: "Onboard delivery boys, assign specific deliveries, and track their performance." },
              { label: "Point of Sale (POS)", desc: "Built-in POS system to quickly process offline or in-store orders, syncing directly with the online inventory." },
              { label: "Financial Reports & Exports", desc: "Generate detailed reports (PDF/Excel) for profit analytics, expenses, and revenue." },
              { label: "Built-in SEO Generator", desc: "Tools to optimize product and category pages for better search engine rankings directly from the admin panel." },
              { label: "Promotions & Notifications", desc: "Send real-time push notifications and manage marketing campaigns." }
            ]
          },
          {
            title: "3. Delivery Staff Application",
            desc: "A dedicated interface to streamline the last-mile delivery process.",
            items: [
              { label: "Delivery Dashboard", desc: "An organized view of all assigned deliveries for the day." },
              { label: "Integrated Maps (Leaflet)", desc: "Get real-time directions to customer addresses." },
              { label: "Status Updates", desc: "Mark orders as picked up, on the way, or delivered with instant updates sent to the customer and admin." }
            ]
          }
        ]
      },
      {
        title: "🛠 Advanced System Features",
        items: [
          { label: "Gemini AI Chatbot", desc: "A smart, AI-driven assistant that helps answer customer queries, reducing the load on your support team." },
          { label: "Secure Payment Gateway", desc: "Fully integrated with Razorpay for safe, reliable, and instant online transactions (Cards, UPI, NetBanking)." },
          { label: "Automated Cron Jobs", desc: "Background tasks that automatically handle subscription renewals, invoice generation, and wallet deductions." },
          { label: "Real-Time WebSocket Communication", desc: "Instant updates across the platform (e.g., when a delivery boy updates an order status, the customer's screen updates instantly without refreshing)." },
          { label: "Responsive & Premium Design", desc: "Built using modern UI libraries (Framer Motion, Tailwind CSS) for a stunning, glassmorphism-inspired look that works flawlessly on mobiles, tablets, and desktops." }
        ]
      },
      {
        title: "💻 Technology Stack Highlights",
        items: [
          { label: "Frontend", desc: "React.js, Vite, TailwindCSS (for high-speed, beautiful UI)" },
          { label: "Backend", desc: "Node.js, Express.js (for scalable, non-blocking operations)" },
          { label: "Database", desc: "MongoDB (secure, flexible NoSQL data storage)" },
          { label: "Integrations", desc: "Razorpay (Payments), Cloudinary (Media Hosting), Google Gemini AI (Smart Chat), Nodemailer (Email services)." }
        ]
      }
    ]
  },
  {
    title: "Aiva Enterprises",
    slug: "aiva-enterprises",
    category: "Frozen Food Export",
    challenge: "Establish trust and credibility for an export-focused business targeting international clients.",
    solution: "Corporate website with a structured export product showcase, admin CMS, and international-grade UX.",
    result: "Improved international buyer trust and streamlined B2B export inquiries.",
    services: ["Corporate Website", "Product Showcase", "SEO"],
    metrics: [{ v: "Global", l: "Export Ready" }, { v: "Custom CMS", l: "Admin Portal" }],
    color: "#00E5FF",
    link: "https://aivaenterprises.com",
    details: [
      {
        title: "🎯 Project Overview",
        content: "The aivaenterprises project is a comprehensive enterprise system built for aivaenterprises. It consists of a public-facing website, a secure internal admin dashboard, and a robust backend API to handle everything from product inquiries to inventory and purchase order management. The project is structured as a monorepo containing three main workspaces: frontend, admin, and backend."
      },
      {
        title: "🏗 Architecture & Tech Stack",
        subsections: [
          {
            title: "💻 Frontend (Public Website)",
            desc: "The customer-facing application used to showcase products and capture inquiries.",
            items: [
              { label: "Framework", desc: "React 19 + Vite" },
              { label: "Routing", desc: "React Router DOM" },
              { label: "Styling & Animations", desc: "Tailwind CSS, Framer Motion, GSAP, Lenis (smooth scrolling)" },
              { label: "Data Fetching", desc: "Tanstack React Query, Axios" },
              { label: "Key Features", desc: "Product catalog, Informational pages, Interactive Chatbot, Static Site Generation (SSG) via vite-react-ssg for better SEO and performance." }
            ]
          },
          {
            title: "🛡️ Admin (Internal Dashboard)",
            desc: "A secure management portal for AIVA staff to manage business operations.",
            items: [
              { label: "Framework", desc: "React 19 + TypeScript + Vite" },
              { label: "UI Components", desc: "Radix UI primitives, Tailwind CSS" },
              { label: "Forms & Validation", desc: "React Hook Form, Zod" },
              { label: "Data Visualization", desc: "Recharts" },
              { label: "PDF Generation", desc: "jsPDF, jsPDF-autotable" },
              { label: "Key Features", desc: "Dashboard analytics, CRM features, Product & Inventory management, Sales & Orders" }
            ]
          },
          {
            title: "⚙️ Backend (REST API)",
            desc: "The core server powering both the frontend and admin applications.",
            items: [
              { label: "Framework", desc: "Node.js, Express" },
              { label: "Database", desc: "MongoDB (using Mongoose ODM)" },
              { label: "Authentication", desc: "JWT (JSON Web Tokens), bcryptjs" },
              { label: "Media & File Storage", desc: "Cloudinary, Multer" },
              { label: "Email", desc: "Nodemailer" },
              { label: "AI Integration", desc: "Google Generative AI (@google/generative-ai) likely used for the Chatbot or smart analytics." },
              { label: "Security", desc: "Helmet, CORS, Express Rate Limit, XSS Clean, Mongo Sanitize" }
            ]
          }
        ]
      },
      {
        title: "🗄️ Core Domain Models (Database)",
        items: [
          { label: "Product", desc: "Details of products sold by aivaenterprises." },
          { label: "Inventory", desc: "Stock levels and tracking." },
          { label: "Customer", desc: "Profiles of B2B or B2C clients." },
          { label: "Inquiry", desc: "Leads or questions captured from the frontend (often via the chatbot)." },
          { label: "Quotation", desc: "Pricing estimates generated for customers." },
          { label: "PurchaseOrder", desc: "Formal orders placed." },
          { label: "User", desc: "Admin staff accounts with role-based access." },
          { label: "Conversation & AnalyticsEvent", desc: "Data points for tracking user interactions and chatbot histories." }
        ]
      },
      {
        title: "🔄 Key Workflows",
        items: [
          { label: "1. Lead Generation", desc: "A user visits the frontend, views a ProductDetail, and interacts with the chatbot or inquiry form. This creates an Inquiry and Conversation in the backend." },
          { label: "2. Lead Management", desc: "Admin logs into the admin dashboard, navigates to the Leads page, and reviews the Inquiry." },
          { label: "3. Sales Conversion", desc: "The admin can generate a Quotation (exported as a PDF via jsPDF) and send it to the Customer. Once accepted, it becomes a PurchaseOrder." },
          { label: "4. Inventory Sync", desc: "As orders are fulfilled, the Inventory system is updated." }
        ]
      }
    ]
  },
  {
    title: "OS Interior",
    slug: "os-interior",
    category: "Interior Design",
    challenge: "Generate quality leads through an online portfolio that showcases design expertise effectively.",
    solution: "Modern responsive website with immersive project showcase, lead capture forms, and conversion optimization.",
    result: "Enhanced customer trust, significant increase in qualified inquiry generation and project bookings.",
    services: ["Portfolio Website", "Lead Gen", "Responsive Design"],
    metrics: [{ v: "+120%", l: "Leads" }, { v: "+90%", l: "Bookings" }],
    color: "#00FFB2",
    link: "https://osinterior.in",
    details: [
      {
        title: "🎯 Project Overview",
        content: "osinteriors is a comprehensive full-stack web application designed for a premium interior design agency. It serves a dual purpose: 1. Client-Facing Portal: A beautifully crafted, highly interactive website to showcase the agency's portfolio (residential, commercial, and hospitality projects). 2. Internal ERP/CRM System: A robust administrative backend that manages employees, tracks leads, handles site attendance via geolocation, and generates dynamic work reports."
      },
      {
        title: "💻 Tech Stack",
        subsections: [
          {
            title: "Frontend",
            items: [
              { label: "Core Framework", desc: "React 19, Vite, React Router v7" },
              { label: "Data Fetching", desc: "Axios" },
              { label: "UI/UX & Styling", desc: "Custom CSS (.module.css), reveal animations, custom cursor implementation, and dynamic hero sliders." },
              { label: "Maps & Geolocation", desc: "Leaflet & React-Leaflet (used for employee site visit and attendance tracking)." },
              { label: "Data Visualization", desc: "Recharts (for admin dashboard analytics)." },
              { label: "Document Generation", desc: "jsPDF & jsPDF-AutoTable (for exporting reports)." },
              { label: "Notifications", desc: "React Hot Toast." }
            ]
          },
          {
            title: "Backend",
            items: [
              { label: "Environment", desc: "Node.js with Express.js" },
              { label: "Database", desc: "MongoDB with Mongoose ODM" },
              { label: "Authentication", desc: "JSON Web Tokens (JWT) & bcryptjs for secure password hashing." },
              { label: "Security", desc: "Helmet (HTTP headers) and express-rate-limit (brute-force protection on logins)." },
              { label: "Architecture", desc: "Modular RESTful API architecture (e.g., modularized /api/v2/ routes for scalable ERP features)." }
            ]
          }
        ]
      },
      {
        title: "🚀 Key Features",
        subsections: [
          {
            title: "1. Client-Facing Website",
            items: [
              { label: "Premium User Experience", desc: "Custom micro-interactions, smooth page transitions, and a modern aesthetic suited for an interior design firm." },
              { label: "Dynamic Portfolio", desc: "Detailed project showcases complete with budgets, location, and categorization (Hospitality, Commercial, Residential)." },
              { label: "Interactive Project Details", desc: "Individual project pages that render rich descriptions and cover images (e.g., The Bombay Canteen, Lakhani Centrium)." }
            ]
          },
          {
            title: "2. Admin CRM & Dashboard",
            items: [
              { label: "Lead Management", desc: "Capture and manage potential client inquiries securely." },
              { label: "Project Tracking", desc: "Monitor ongoing, completed, and upcoming projects." },
              { label: "Employee Management", desc: "Role-Based Access Control (RBAC) supporting 'Super Admin' and 'Employee' roles, with the ability to assign staff to specific sites." },
              { label: "Analytics", desc: "Visual dashboards using Recharts to display company metrics and progress." }
            ]
          },
          {
            title: "3. Employee Portal (ERP)",
            items: [
              { label: "Smart Attendance", desc: "Geo-fenced or location-aware check-ins using Leaflet maps to ensure staff are on-site." },
              { label: "Work Reports", desc: "Employees can submit detailed daily work reports, complete with image uploads and progress tracking." },
              { label: "Automated PDF Export", desc: "Employees and admins can seamlessly export data grids and reports into PDF format via jsPDF." }
            ]
          }
        ]
      },
      {
        title: "🏗️ Architecture & Deployment",
        items: [
          { label: "SPA", desc: "The frontend operates as a highly optimized Vite-based Single Page Application (SPA)." },
          { label: "Serverless backend", desc: "The backend is structured to support serverless deployment (configured with vercel.json and modularly separated routes)." },
          { label: "Seeding", desc: "Database seeding scripts (seed-erp.js) allow for rapid environment bootstrapping with mock data (admins, employees, and portfolio projects)." }
        ]
      }
    ]
  },
  {
    title: "BrandKettle",
    slug: "brand-kettle",
    category: "Interior Design & E-Commerce",
    challenge: "Develop a high-converting e-commerce platform with a strong brand identity.",
    solution: "Engineered a fast Next.js platform with custom CMS and SEO—ranking in Indore, Madhya Pradesh and serving clients Pan-India.",
    result: "Increased online sales, better brand positioning, and higher search rankings.",
    services: ["E-Commerce", "Branding", "SEO", "Custom CMS"],
    metrics: [{ v: "+150%", l: "Sales" }, { v: "-40%", l: "Bounce" }],
    color: "#FF3366",
    link: "https://brandkettle.co.in",
    details: [
      {
        title: "📌 Project Overview",
        content: "brandkettle is a premium, high-performance web application designed to serve as a digital storefront and administrative platform. Built with a 'mobile-first' approach, the application delivers immersive 3D experiences, smooth scrolling animations, and dynamic data presentation to showcase the client's expertise in commercial fit-outs, residential interiors, and custom furniture. I engineered a bespoke Headless CMS from the ground up to ensure full control over content."
      },
      {
        title: "🛠 Technology Stack",
        subsections: [
          {
            title: "Frontend (Client-Side & SSR)",
            items: [
              { label: "Framework", desc: "Next.js (App Router, v15) & React 19" },
              { label: "Styling", desc: "Tailwind CSS" },
              { label: "Language", desc: "TypeScript" },
              { label: "3D Graphics & WebGL", desc: "React Three Fiber, React Three Drei, Three.js" },
              { label: "Animations & Scrolling", desc: "Framer Motion, GSAP, Lenis (Smooth Scroll)" },
              { label: "Rich Text Editor", desc: "Tiptap" },
              { label: "Testing", desc: "Playwright (End-to-End)" }
            ]
          },
          {
            title: "Backend (Server-Side API)",
            items: [
              { label: "Framework", desc: "Express.js (Node.js)" },
              { label: "Language", desc: "TypeScript" },
              { label: "Database", desc: "MongoDB (Native Node.js Driver)" },
              { label: "Data Validation", desc: "Zod" },
              { label: "File Handling", desc: "Multer" },
              { label: "Security & Auth", desc: "Express-Rate-Limit, CORS, Cookie-Parser, Custom JWT Auth Middleware" }
            ]
          }
        ]
      },
      {
        title: "🚀 Key Features & Technical Implementations",
        items: [
          { label: "1. Immersive 3D & Advanced Animations", desc: "Heavily utilizes React Three Fiber and GSAP for interactive 3D elements and complex, timeline-based scroll animations (coupled with Lenis for buttery-smooth scrolling)." },
          { label: "2. High-Performance Server-Side Rendering (SSR)", desc: "Leveraged Next.js Server-Side Rendering (SSR) alongside Incremental Static Regeneration (ISR) to dynamically fetch and cache data while balancing heavy WebGL rendering." },
          { label: "3. Custom Headless CMS & Admin Dashboard", desc: "Built a secure, client-side routed admin panel from scratch with a custom WYSIWYG editor using @tiptap/react and a Multer-based upload pipeline." },
          { label: "4. Robust RESTful API & Database Architecture", desc: "Independent Node.js/Express REST API bypassing bulky ORMs in favor of the native MongoDB driver for highly performant database queries and strict Zod validation." },
          { label: "5. Security & Lead Generation", desc: "Custom forms protected by express-rate-limit and administrative routes secured behind custom cookie-based authentication middleware." }
        ]
      },
      {
        title: "💡 Outcome",
        content: "The final product is a highly customized, visually striking monorepo application. It provides the client with a premium digital presence that stands out in the architectural space, while giving them a powerful, easy-to-use bespoke CMS to scale their content and SEO efforts moving forward."
      }
    ]
  },
  {
    title: "Drona Archery Academy",
    slug: "drona-archery",
    metaDescription: "A fast, mobile-first website and local SEO for Drona Archery Academy, bringing student enquiries from Panvel to Vashi in Navi Mumbai.",
    category: "Sports & Academy SEO",
    challenge: "Build a high-converting website and local SEO engine for Drona Archery Academy to attract students across Navi Mumbai.",
    solution: "Built a fast, mobile-first academy website with targeted local SEO—now generating consistent leads across Panvel, New Panvel, Kharghar, Belapur, Seawoods, Nerul, and Vashi.",
    result: "Strong local search rankings across Navi Mumbai nodes, steady academy enrollment leads, and higher conversion rates.",
    services: ["Web Development", "Local SEO", "Lead Generation"],
    metrics: [{ v: "+85%", l: "Conv." }, { v: "+300%", l: "Reach" }],
    color: "#FF9900",
    link: "https://dronaarchery.com",
    details: [
      {
        title: "🎯 Project Overview",
        content: "dronaarchery is a modern, high-performance marketing & lead generation web application built to promote dronaarchery located in New Panvel, Navi Mumbai. The site aims to drive local student enrollments, highlight professional coaching services, and establish authority in Olympic recurve and compound bow training."
      },
      {
        title: "🛠 Tech Stack & Architecture",
        subsections: [
          {
            title: "Core Technologies",
            items: [
              { label: "Frontend Framework", desc: "React 19 (via Vite for blazing-fast development and build times)" },
              { label: "Routing", desc: "React Router v7" },
              { label: "Styling", desc: "Custom CSS (Modular and responsive)" }
            ]
          },
          {
            title: "Animations & UX Enhancements",
            items: [
              { label: "GSAP", desc: "For complex, timeline-based scroll animations." },
              { label: "Framer Motion", desc: "For fluid, declarative component-level animations and page transitions." },
              { label: "Lenis", desc: "For buttery-smooth scrolling experiences across all devices." },
              { label: "Lucide React", desc: "For clean, scalable SVG iconography." }
            ]
          },
          {
            title: "SEO & Discoverability",
            items: [
              { label: "React Helmet Async", desc: "For dynamic meta tags, titles, and descriptions across different routes." },
              { label: "JSON-LD Schema", desc: "Custom Local Business and FAQ schemas implemented for rich Google Search results." }
            ]
          }
        ]
      },
      {
        title: "✨ Key Features & Functionality",
        items: [
          { label: "1. High-Performance UX & Smooth Scrolling", desc: "Wrapped in <ReactLenis> to provide a premium, smooth-scrolling experience combined with GSAP and Framer Motion." },
          { label: "2. Mobile-First Navigation Strategies", desc: "Features a sticky navbar on desktop and an app-like MobileBottomNav on mobile, plus a persistent WhatsApp integration." },
          { label: "3. Local SEO Optimized", desc: "Dedicated schema.js data file that injects LocalBusiness and FAQPage JSON-LD schemas to rank highly for hyper-local searches." },
          { label: "4. Rich Storytelling & Visual Sections", desc: "Includes 'Meet the Coach', a dynamic 'Storytelling Scroll', and dedicated routes detailing specific offerings." }
        ]
      }
    ]
  }
];

export const TEAM_MEMBERS = [
  {
    name: "Sudarshan",
    role: "Founder",
    phone: "8767067884",
    initials: "SU",
    color: "var(--lime)",
    expertise: ["Development", "Project Planning", "Strategy"],
    bio: "Passionate about building scalable digital solutions and strategizing project roadmaps to deliver exceptional results."
  },
  {
    name: "Siddhi Deshmukh",
    role: "Co-Founder",
    phone: "7506696276",
    initials: "SD",
    color: "var(--violet)",
    expertise: ["Website Design", "SEO", "User Experience"],
    bio: "Creative mind focused on designing beautiful, intuitive interfaces and optimizing digital presence for search engines."
  }
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Discovery Call",
    description: "We learn about your business, goals, target audience, and challenges.",
  },
  {
    step: 2,
    title: "Research & Planning",
    description: "Deep dive into your industry, competitors, and market opportunities.",
  },
  {
    step: 3,
    title: "Strategy Development",
    description: "Craft a custom roadmap with clear milestones and KPIs.",
  },
  {
    step: 4,
    title: "Design & Development",
    description: "Bring the strategy to life with premium design and clean code.",
  },
  {
    step: 5,
    title: "Launch & Optimization",
    description: "Deploy your project and fine-tune for maximum performance.",
  },
  {
    step: 6,
    title: "Growth & Scaling",
    description: "Continuous improvement, analytics, and scaling your success.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    company: "aivaenterprises",
    role: "Managing Director",
    quote: "Working with Divo transformed our digital presence completely. Their team understood our export business needs and delivered a website that truly represents our brand internationally. The attention to detail and professionalism was exceptional.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    company: "milquufresh",
    role: "Founder",
    quote: "From branding to website development, they handled everything with incredible creativity and precision. Our online presence has never looked better, and we're seeing real results in customer engagement. Highly recommended!",
    rating: 5,
  },
  {
    name: "Omkar Deshmukh",
    company: "osinterior",
    role: "Creative Director",
    quote: "The portfolio website they built for us is stunning. It perfectly showcases our interior design projects and has significantly increased our lead generation. Their responsive design ensures it looks amazing on every device.",
    rating: 5,
  },
];

export const FAQ_DATA = [
  {
    question: "How long does SEO take to show results?",
    answer: "SEO is a long-term strategy. Typically, you can start seeing initial improvements within 3-6 months, with significant results in 6-12 months. We focus on sustainable, white-hat techniques that build lasting rankings. We provide monthly reports so you can track progress every step of the way.",
  },
  {
    question: "What is your website development process?",
    answer: "Our process follows six key stages: Discovery Call, Research & Planning, Strategy Development, Design & Development, Launch & Optimization, and Growth & Scaling. Each phase involves close collaboration with you to ensure the final product exceeds expectations. Most websites are completed within 2-4 weeks.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Absolutely! We offer 24/7 dedicated support and maintenance packages. This includes regular updates, security monitoring, performance optimization, content updates, and technical support. We're your long-term digital partner, not just a one-time service provider.",
  },
  {
    question: "Can you manage our Google Ads and social media?",
    answer: "Yes! We offer comprehensive Google Ads management and social media marketing services. We create targeted campaigns with detailed analytics, A/B testing, and continuous optimization to maximize your ROI. Our team manages everything from strategy to execution.",
  },
  {
    question: "How much does digital marketing cost?",
    answer: "Every business is unique, so we provide custom quotes based on your specific needs, goals, and budget. We offer flexible packages starting from affordable plans for startups to comprehensive enterprise solutions. Schedule a free consultation to get a detailed proposal tailored to your business.",
  },
];
