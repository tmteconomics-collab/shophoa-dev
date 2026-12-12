// All copy lives here. Facts come from the owner's LinkedIn profile and notes
// (see docs/original-brief.md). Do not add achievements, metrics, quotes or
// client names that the owner has not confirmed.

function siteUrl() {
  const env = process.env;
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (env.CF_PAGES_URL) return env.CF_PAGES_URL.replace(/\/$/, "");
  return "http://localhost:3000";
}

export const site = {
  name: "Devan",
  // Owner's LinkedIn name. Used only in structured data, never shown on the page.
  legalName: "Tuan Tran",
  // Positioned on skills, not an employer: the owner left Cốc Cốc Ad Platform in
  // November 2026 and is looking for performance marketing roles (owner, 2026-12-12).
  role: "Performance marketer",
  // Open-to-work line, shown in the short version card. Edit it here when that changes.
  status: "Open to full-time roles · taking short projects",
  location: "Hanoi, Vietnam",
  // Absolute base for canonical, Open Graph and sitemap links. Set NEXT_PUBLIC_SITE_URL
  // for a custom domain; otherwise the build uses the address Vercel or Cloudflare
  // Pages gives the project, so shared links never point at localhost.
  url: siteUrl(),
  linkedin: "https://www.linkedin.com/in/tuantran-ams",
  // Personal email, shown in Contact, the footer and the CV (owner request, 2026-10-15).
  email: "tmt.economics@gmail.com",
  title: "Devan · Performance marketing in Vietnam",
  description:
    "Devan is a performance marketer in Hanoi, open to full-time roles. He spent two years on Cốc Cốc Ad Platform running brand and agency campaigns, measures results with Google Tag Manager, GA4 and Google Ads, and builds WordPress and WooCommerce sites.",
};

// Shared preview image for every page (Next.js replaces, not merges, openGraph per page).
export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Devan, over a particle night sky after Van Gogh's The Starry Night",
};

export const hero = {
  // Three pillars, all confirmed by the owner: campaigns, measurement, web builds.
  // No employer in the line; Cốc Cốc appears as experience further down.
  lead: "I plan ad campaigns for Vietnamese users,",
  highlight: "measure what works",
  tail: "with Google's tools, and build the WordPress pages they land on.",
  primaryCta: { label: "Connect on LinkedIn", href: site.linkedin },
  secondaryCta: { label: "See case studies", href: "#work" },
  credit: "Sky after Vincent van Gogh, The Starry Night (1889)",
};

// "The short version": the whole portfolio in one card, for visitors who skim.
export const summary = {
  title: "The short version",
  role: `${site.status}. Previously Strategic Account Executive at Cốc Cốc Ad Platform, Hanoi (November 2024 to November 2026).`,
  pillars: [
    { text: "Ran brand and agency campaigns on Cốc Cốc's ad platform", href: "#solutions" },
    { text: "Set up measurement with GA4, Tag Manager and Google Ads", href: "#measurement" },
    { text: "Build WordPress sites and WooCommerce stores", href: "#websites" },
  ],
  tools: ["Google Analytics 4", "Google Tag Manager", "Google Ads", "WordPress", "WooCommerce", "Claude"],
  education: "MBA, Foreign Trade University, 2026 to 2028 (part-time)",
  languages: "Vietnamese (native), English (professional working)",
};

export const about = {
  query: "who is devan",
  bannerTitle: "Hi, I'm Devan.",
  lines: [
    "I'm a performance marketer in Hanoi, open to full-time roles and short projects.",
    "For two years I worked with brands and agencies on Cốc Cốc Ad Platform, from the first meeting through every campaign that followed.",
    "I joined as an Account Manager in November 2024, became a Strategic Account Executive in June 2025, and moved on in November 2026.",
    "I'm studying for an MBA at Foreign Trade University, part-time.",
    "I also build my own tools with AI. This site is one of them.",
  ],
  caption: "The big banner on the new tab page was one of the placements I sold. On this page, the slot is mine.",
};

export const solutions = {
  title: "Ad formats I worked with",
  // Public figures for the browser range from 22 to 30 million users depending on the
  // year, so the copy says "tens of millions" rather than a number that may date.
  intro:
    "Cốc Cốc's ad platform reaches tens of millions of Vietnamese users on PC and mobile through the Cốc Cốc browser. For two years I matched each brand's goal to the right placement and buying model.",
  stages: [
    {
      id: "awareness",
      name: "Awareness",
      summary: "Get the brand seen by a broad audience.",
      items: [
        {
          name: "New-tab big banner",
          text: "A large banner on the page users see each time they open a new tab.",
        },
        {
          name: "CPM buying",
          text: "Pay per thousand impressions when reach is the goal.",
        },
      ],
    },
    {
      id: "consideration",
      name: "Consideration",
      summary: "Show up when people look into your category.",
      items: [
        {
          name: "Search keyword ads",
          text: "Appear when users search for the keywords you choose.",
        },
        {
          name: "Native ads",
          text: "Ads that match the content around them, so they read as part of the page.",
        },
        {
          name: "Audience targeting",
          text: "Reach people by interest and industry, not only by volume.",
        },
      ],
    },
    {
      id: "conversion",
      name: "Conversion",
      summary: "Turn interest into visits and sales.",
      items: [
        {
          name: "Shopping product ads",
          text: "Put products in front of people who are ready to compare and buy.",
        },
        {
          name: "Retargeting",
          text: "Bring back people who already saw the brand, across display and search.",
        },
        {
          name: "CPC and CPD buying",
          // CPD on Cốc Cốc is cost per duration: a fixed price for a placement over a set time.
          text: "Pay per click when you need traffic, or pay a fixed price to hold a placement for a set time.",
        },
      ],
    },
  ],
  footnote: "Campaigns can be measured with transparent third-party tracking, so both sides read the same numbers.",
};

export const workflow = {
  title: "How I work with clients",
  intro: "The habits I bring to every account, step by step. Two campaigns they produced are in Selected work below.",
  steps: [
    {
      name: "Understand the goal",
      text: "It starts at the first meeting. I learn what the brand needs, whether that is reach, traffic or sales, and what success looks like to them.",
    },
    {
      name: "Plan and run the campaign",
      text: "I manage several accounts and deadlines at once, coordinate internal teams and outside partners, and handle requests and escalations quickly.",
    },
    {
      name: "Forecast with data",
      text: "I track the key metrics and forecast results, so we can adjust a campaign before it drifts, not after.",
    },
    {
      name: "Negotiate and close",
      text: "I negotiate contracts that work for both sides, then look for the next opportunity together. Long-term relationships beat one-off deals.",
    },
  ],
};

// Owner request (2026-10-03): show measurement and performance work on Google's tools.
// The owner does not use Looker Studio (confirmed 2026-10-04), so there is no report step.
export const growth = {
  title: "Measurement and performance marketing",
  intro:
    "I set up Google Tag Manager, Google Analytics 4 and Google Ads so every campaign is measured the same way, then use that data to improve results.",
  steps: [
    {
      tool: "Google Tag Manager",
      name: "Tag",
      text: "One container on the site, then tags, triggers and variables for the actions that matter: leads, sign-ups, purchases. Every change is checked in preview before it goes live.",
    },
    {
      tool: "Google Analytics 4",
      name: "Measure",
      text: "Data streams, events marked as key events, audiences, and a link to Google Ads, so traffic and results read the same in both tools.",
    },
    {
      tool: "Google Ads",
      name: "Optimize",
      text: "Key events imported as conversions, a bidding strategy that matches the goal, negative keywords to cut wasted clicks, and steady tests of ads and landing pages.",
    },
  ],
  note: "Panels show sample data to illustrate the workflow. They are not client results.",
};

// Owner request (2026-10-03): show that he builds websites on WordPress.
// WooCommerce confirmed by the owner. The owner chose not to name an editor
// (block editor or page builder), so the copy stays tool-neutral.
// Each step's key drives the particle highlight in src/stage/engine.ts.
export const websites = {
  title: "Websites and stores on WordPress",
  intro:
    "I build WordPress sites and WooCommerce stores that marketing teams can update on their own: one design system, reusable sections and fast pages.",
  steps: [
    {
      key: "theme",
      name: "Theme and layout",
      text: "Start from a theme, then set up the header, footer and page templates so every page shares one system.",
    },
    {
      key: "blocks",
      name: "Reusable sections",
      text: "Build pages from reusable sections, and keep colours and type in one place so edits stay consistent.",
    },
    {
      key: "store",
      name: "Online store",
      text: "Set up WooCommerce products, prices, stock, cart and checkout, with store events like add to cart and purchase ready to measure in GA4.",
    },
    {
      key: "responsive",
      name: "Responsive",
      text: "Check every layout on desktop, tablet and phone before launch, and fix what breaks at each size.",
    },
    {
      key: "speed",
      name: "Speed and SEO",
      text: "Compress images, cache pages, and set titles, descriptions and a sitemap, so pages load fast and get found.",
    },
  ],
  note: "Editor panels are illustrations, with sample content.",
};

// Interactive tools (src/components/Tools.tsx, logic in src/tools/). They run in the
// visitor's browser and send nothing anywhere. No platform prices are built in.
export const tools = {
  title: "Two tools you can try",
  intro:
    "Tag a landing page so GA4 shows where each visit came from, and turn a budget and your own rates into a rough plan. Both run in your browser and send nothing anywhere.",
  utm: {
    title: "UTM link builder",
    text: "GA4 reads these tags case by case, so the builder keeps them lowercase with no spaces.",
  },
  budget: {
    title: "Budget estimator",
    text: "Use the rates from your own quote. Results are estimates, not a forecast for any platform.",
  },
};

// Proof slots. Each list stays empty until the owner supplies the facts; the section
// (and its dot) appears only once a list has an entry. Never fill these from guesses.
// - results: numbers the owner can stand behind, each with what, where and when.
// - testimonials: only with the person's written permission; no client company names.
// - samples: public work the owner can link to (sites, reports with data removed).
export const proof = {
  title: "Results and references",
  results: [] as { value: string; label: string; context: string }[],
  testimonials: [] as { quote: string; name: string; role: string }[],
  samples: [] as { title: string; kind: string; text: string; url: string }[],
};

// Selected work: two media case studies the owner wrote and supplied
// (2026-12-12), with every title, figure and link from the owner's brief.
// The PDFs live on Google Drive. No GMAC logo, colours or campaign ad images;
// the trademark note below stays with the section.
export type PdfLang = "en" | "vi" | "both";
export const work = {
  title: "Selected work",
  intro: "Media campaign case studies, written from the Account Manager seat",
  read: "Read case study (PDF)",
  // Which PDF the main button opens on this language's page; the others become text links.
  primary: "en" as PdfLang,
  langs: {
    en: { short: "English", full: "English" },
    vi: { short: "Tiếng Việt", full: "Vietnamese" },
    both: { short: "EN · VI", full: "English and Vietnamese" },
  },
  pdfName: "case study PDF",
  newTab: "opens on Google Drive in a new tab",
  studies: [
    {
      id: "gmac-india-apac",
      title: "GMAC Tours: India & Asia-Pacific Virtual MBA Event",
      period: "27 Aug – 22 Sep 2026 · Cốc Cốc Ads",
      line: "A one-month traffic campaign that beat its click target by 47%.",
      role: "Account Manager",
      metrics: [
        { value: "12,980", label: "clicks (147.5% of plan)" },
        { value: "26%", label: "CPC below plan" },
        { value: "4", label: "ad formats" },
      ],
      cover: {
        src: "/work/portfolio-gmac-india-apac-cover",
        alt: "Cover of the GMAC Tours India and Asia-Pacific case study",
      },
      pdf: {
        en: "https://drive.google.com/file/d/10eyjXjsQqEDDFQmEaDNM9B-R3FlhX2Ti/view",
        vi: "https://drive.google.com/file/d/1lI7i-K3AV2-gZ5X18hBiFjGEUtfgl71M/view",
        both: "https://drive.google.com/file/d/15OWO79s0QT2ucQ8qZuCExVEUqcfk7JcD/view",
      },
    },
    {
      id: "mba-tour-hcm",
      title: "The MBA Tour: Ho Chi Minh City",
      period: "25 Jun – 26 Jul 2026 · Cốc Cốc Ads",
      line: "Five ad formats delivered 15% more clicks than planned at 41% lower cost per click.",
      role: "Account Manager",
      metrics: [
        { value: "26,004", label: "clicks (115% of plan)" },
        { value: "41%", label: "CPC below plan" },
        { value: "5", label: "ad formats" },
      ],
      cover: {
        src: "/work/portfolio-gmac-mba-tour-hcm-cover",
        alt: "Cover of The MBA Tour Ho Chi Minh City case study",
      },
      pdf: {
        en: "https://drive.google.com/file/d/16Y6EIbpDlRlBpAjgbC40xYEYpDxrVtSZ/view",
        vi: "https://drive.google.com/file/d/1hfiNYnYsGYU0BHv4WB2MJlHihOSEgc4Z/view",
        both: "https://drive.google.com/file/d/1nzOLNLHUgegPkXhTTzztdpi2NzrHVRKt/view",
      },
    },
  ],
  note: "Portfolio case studies. Figures are rounded; USD converted at 1 USD = 26,000 VND. GMAC and GMAT are trademarks of the Graduate Management Admission Council, which is not affiliated with and does not endorse this work.",
};

export const ai = {
  title: "Built with AI",
  intro:
    "I vibe-code with Claude, using both the Claude app and Claude Code. This site is the latest result: I set the direction and made the calls, and Claude Code wrote the code.",
  steps: [
    {
      name: "Brief",
      text: "I wrote down who the site is for, what it must say, and what it must never claim.",
    },
    {
      name: "References",
      text: "I collected examples of portraits, particles and scroll scenes, and noted what to learn from them without copying.",
    },
    {
      name: "Prototype",
      text: "The hero came first: thousands of particles that paint a night sky after Van Gogh's The Starry Night and move with your cursor.",
    },
    {
      name: "Iterate",
      text: "I review each version and ask for changes until it feels right.",
    },
  ],
  lesson:
    "The biggest lesson: a clear brief does most of the work. Writing down what the site must never claim, and what it must not copy, shaped every decision after it.",
};

export const credentials = {
  title: "Skills, certifications and education",
  skills: [
    "SEO",
    "Inbound marketing",
    "Digital marketing",
    "Digital advertising",
    "Google Analytics 4",
    "Google Tag Manager",
    "Google Ads",
    "WordPress",
    "WooCommerce",
    "Vibe coding with Claude",
  ],
  // Names as on LinkedIn. TODO: owner to add issuer, year and a verification link
  // (url) for each; they show on the page and the CV as soon as they are filled in.
  certifications: [
    { name: "SEO Certificate" },
    { name: "SEO II" },
    { name: "Social Media Marketing" },
    { name: "Graphic Design Essentials" },
  ] as { name: string; issuer?: string; year?: string; url?: string }[],
  education: {
    degree: "Master of Business Administration",
    school: "Foreign Trade University, Hanoi",
    years: "2026 to 2028",
    note: "In progress, part-time.",
  },
  languages: [
    { name: "Vietnamese", level: "Native" },
    { name: "English", level: "Professional working" },
  ],
};

export const contact = {
  title: "Let's talk.",
  text: "Hiring for performance marketing, or planning a campaign for Vietnamese users? I'm open to full-time roles and short projects. Send me a message on LinkedIn or by email.",
  cta: { label: "Message me on LinkedIn", href: site.linkedin },
  email: { label: `Email ${site.email}`, href: `mailto:${site.email}` },
  meta: "Hanoi, Vietnam · English and Vietnamese",
};

// The print-ready CV at /cv/ (and public/devan-cv.pdf, rendered from it by
// scripts/render-cv-pdf.mjs). Same facts as the page, in CV form.
export const cv = {
  title: "CV",
  profile:
    "Performance marketer in Hanoi, open to full-time roles. Two years on Cốc Cốc Ad Platform running brand and agency campaigns: matching each goal to the right placement and buying model, tracking results and growing long-term relationships. I measure campaigns with Google Tag Manager, Google Analytics 4 and Google Ads, and build WordPress sites and WooCommerce stores. Studying for an MBA at Foreign Trade University, part-time.",
  experience: [
    {
      company: "Cốc Cốc Ad Platform",
      place: "Hanoi",
      roles: [
        { title: "Strategic Account Executive", dates: "June 2025 to November 2026" },
        { title: "Account Manager", dates: "November 2024 to June 2025" },
      ],
      points: [
        "Worked with brands and agencies from the first meeting through campaign management.",
        "Managed several accounts and deadlines at once, and handled client requests and escalations.",
        "Coordinated internal teams and outside partners to deliver campaigns.",
        "Negotiated and closed contracts that worked for both sides; grew long-term relationships and found new opportunities.",
        "Tracked key metrics and forecast results, so campaigns were adjusted before they drifted.",
        "Sold new-tab banners, search keyword, native and shopping product ads, audience targeting and retargeting, on CPM, CPC and CPD models.",
      ],
    },
  ],
  project: {
    name: "This portfolio",
    text: "Directed with Claude Code: a static site with a WebGL particle painting after The Starry Night, accessible fallbacks for every scene, and this CV.",
  },
  skillGroups: [
    {
      name: "Advertising",
      items: [
        "Digital advertising",
        "CPM, CPC and CPD buying",
        "Audience targeting and retargeting",
        "Third-party campaign tracking",
      ],
    },
    { name: "Measurement", items: ["Google Tag Manager", "Google Analytics 4", "Google Ads"] },
    { name: "Web", items: ["WordPress", "WooCommerce", "SEO"] },
    { name: "Marketing", items: ["Digital marketing", "Inbound marketing"] },
    { name: "AI", items: ["Vibe coding with Claude (Claude app and Claude Code)"] },
  ],
};
