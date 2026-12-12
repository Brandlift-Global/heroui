export const LOGO_URL = "https://brandliftglobal.com/wp-content/uploads/2026/09/Group-2-scaled.png";
export const HERO_IMAGE_URL =
  "https://brandliftglobal.com/wp-content/uploads/bl-clone/hero-team.jpg";

export type NavLink = {href: string; label: string; description: string};

export const servicesMenu: NavLink[] = [
  {description: "New brands & refreshes", href: "/branding/", label: "Branding"},
  {description: "Sites & web apps", href: "/web-development/", label: "Web Development"},
  {
    description: "Smart systems that save time",
    href: "/automations/",
    label: "Automations & Workflows",
  },
  {
    description: "Get cited in AI answers",
    href: "/generative-engine-optimization/",
    label: "Generative Engine Optimization",
  },
  {
    description: "Grow your audience",
    href: "/social-media-marketing/",
    label: "Social Media & Marketing",
  },
];

export const exploreMenu: NavLink[] = [
  {description: "Our simple 4-step process", href: "/how-it-works/", label: "How It Works"},
  {description: "Real results from real clients", href: "/case-studies/", label: "Case Studies"},
  {description: "Get your digital health check", href: "/free-audit/", label: "Free Audit"},
];

export const aboutMenu: NavLink[] = [
  {description: "Our team, story, and mission", href: "/about/", label: "About Us"},
  {description: "Our simple 4-step process", href: "/how-it-works/", label: "How It Works"},
  {description: "Get in touch with the team", href: "/contact/", label: "Contact"},
];

export const resourcesMenu: NavLink[] = [
  {description: "Growth insights & playbooks", href: "/blog/", label: "Blog"},
  {description: "Real results from real clients", href: "/case-studies/", label: "Case Studies"},
  {description: "Guides, templates & tools", href: "/resources/", label: "Free Resources"},
  {description: "Get your digital health check", href: "/free-audit/", label: "Free Audit"},
];

export const topLinks = [
  {href: "/#industries", label: "Industries"},
  {href: "/how-it-works/", label: "How It Works"},
  {href: "/contact/", label: "Contact"},
];

export const trustedBrands = [
  "TechFlow",
  "GreenLeaf",
  "UrbanCraft",
  "SwiftPay",
  "DataVerse",
  "Meridian",
  "Stackline",
  "NovaRank",
];

export type Service = {
  num: string;
  tag: string;
  title: string;
  highlight: string;
  description: string;
  tags: string[];
  href: string;
  linkLabel: string;
  visual: "branding" | "web" | "automation" | "geo" | "social";
};

export const services: Service[] = [
  {
    description:
      "Complete visual systems that make your business instantly recognizable, from logo to social templates.",
    highlight: "stands apart",
    href: "/branding/",
    linkLabel: "Explore branding",
    num: "01",
    tag: "Branding",
    tags: ["Logo Design", "Brand Guide", "Visual Identity", "Social Templates"],
    title: "Craft an identity that",
    visual: "branding",
  },
  {
    description:
      "Fast, responsive sites built on WordPress with performance optimization baked in from day one.",
    highlight: "convert and scale",
    href: "/web-development/",
    linkLabel: "Explore web dev",
    num: "02",
    tag: "Web Development",
    tags: ["WordPress", "Landing Pages", "E-Commerce", "Performance"],
    title: "Websites that",
    visual: "web",
  },
  {
    description:
      "Automated lead nurturing, CRM pipelines, and follow-up sequences that work around the clock.",
    highlight: "run on autopilot",
    href: "/automations/",
    linkLabel: "Explore automations",
    num: "03",
    tag: "Automations",
    tags: ["CRM Setup", "Email Flows", "Lead Routing", "Zapier"],
    title: "Smart workflows that",
    visual: "automation",
  },
  {
    description:
      "Optimize your content for generative AI platforms so your brand shows up when prospects ask the questions that matter.",
    highlight: "AI search engines",
    href: "/generative-engine-optimization/",
    linkLabel: "Explore GEO",
    num: "04",
    tag: "GEO",
    tags: ["AI Visibility", "Citation Optimization", "Structured Data", "LLM Indexing"],
    title: "Get cited by",
    visual: "geo",
  },
  {
    description:
      "Strategy-led content, paid campaigns, and analytics that turn followers into customers across every platform.",
    highlight: "drives real growth",
    href: "/social-media-marketing/",
    linkLabel: "Explore social media",
    num: "05",
    tag: "Social Media",
    tags: ["Content Strategy", "Paid Ads", "Analytics", "Community"],
    title: "Social presence that",
    visual: "social",
  },
];

export const steps = [
  {
    description: "We learn your goals, audience, and what makes you different.",
    num: "01",
    title: "Discovery",
    when: "Week 1",
  },
  {
    description: "A clear roadmap with priorities, timelines, and measurable targets.",
    num: "02",
    title: "Strategy",
    when: "Week 2",
  },
  {
    description: "Design, develop, and wire up automations, with weekly check-ins.",
    num: "03",
    title: "Build",
    when: "Week 3–5",
  },
  {
    description: "Go live, track results, and iterate based on real data.",
    num: "04",
    title: "Launch & Grow",
    when: "Week 6+",
  },
];

export const stats = [
  {
    description: "From startup launches to enterprise platforms. Every project delivered on time.",
    footnote: "100% completion rate",
    label: "Projects Delivered",
    value: "50+",
  },
  {
    description: "Our strategies deliver measurable returns that compound quarter over quarter.",
    footnote: "Verified by clients",
    label: "Avg. ROI Increase",
    value: "3.2x",
  },
  {
    description: "Automation workflows that free your team to focus on what matters most.",
    footnote: "Per team avg.",
    label: "Saved Per Month",
    value: "40hrs",
  },
  {
    description: "Our clients stay because results speak louder than promises.",
    footnote: "5-star rated",
    label: "Client Satisfaction",
    value: "98%",
  },
];

export const faqs = [
  {
    a: "Most projects take 2–6 weeks depending on scope. A brand identity runs 2–3 weeks, a full website 4–6 weeks, and automation setups 1–2 weeks.",
    q: "How long does a typical project take?",
  },
  {
    a: "Absolutely. We work with clients worldwide. All communication is async-friendly, and we schedule calls across time zones.",
    q: "Do you work with businesses outside the US?",
  },
  {
    a: "No problem. Each service works standalone. Many clients start with one and add others as they grow.",
    q: "What if I only need one service?",
  },
  {
    a: "Yes. We offer monthly retainer plans for maintenance, updates, and continuous optimization.",
    q: "Do you offer ongoing support?",
  },
  {
    a: "Book a free audit call. We will review your current setup and recommend a plan tailored to your goals.",
    q: "How do I get started?",
  },
];

export const bookingSlots = [
  {day: "Monday, Dec 2", time: "10:00 AM – 10:30 AM"},
  {day: "Wednesday, Dec 4", time: "2:00 PM – 2:30 PM"},
  {day: "Friday, Dec 6", time: "11:00 AM – 11:30 AM"},
];

export const footerColumns = [
  {
    links: [
      {href: "/branding/", label: "Branding"},
      {href: "/web-development/", label: "Web Development"},
      {href: "/automations/", label: "Automations"},
      {href: "/generative-engine-optimization/", label: "GEO"},
      {href: "/social-media-marketing/", label: "Social Media"},
    ],
    title: "Services",
  },
  {
    links: [
      {href: "/about/", label: "About"},
      {href: "/how-it-works/", label: "How It Works"},
      {href: "/case-studies/", label: "Case Studies"},
      {href: "/contact/", label: "Contact"},
    ],
    title: "Company",
  },
  {
    links: [
      {href: "/blog/", label: "Blog"},
      {href: "/resources/", label: "Free Resources"},
      {href: "/free-audit/", label: "Free Audit"},
      {href: "/#industries", label: "Industries"},
    ],
    title: "Resources",
  },
];

export const socials = [
  {href: "https://www.linkedin.com/company/brandliftglobal", label: "LinkedIn"},
  {href: "https://www.facebook.com/brandliftglobal", label: "Facebook"},
  {href: "https://www.instagram.com/brandliftglobal", label: "Instagram"},
] as const;
