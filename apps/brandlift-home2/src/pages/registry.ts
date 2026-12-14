/**
 * Every page the site renders. `wp` tells the WordPress plugin when to serve it:
 *  - "front"        the static front page
 *  - "page:<slug>"  a WordPress page with that slug
 *  - "post"         any single blog post (body filled by WordPress)
 *  - "blog"         the blog page, category/tag/author archives and search
 *  - "404"          not found
 * `bare` pages render without the site header and footer.
 */
export const pages = {
  about: {path: "/about/", title: "About", wp: "page:about"},
  automations: {
    path: "/automations/",
    title: "Automations & Smart Workflows",
    wp: "page:automations",
  },
  blog: {path: "/blog/", title: "Blog", wp: "blog"},
  branding: {path: "/branding/", title: "Branding", wp: "page:branding"},
  "case-studies": {
    path: "/case-studies/",
    title: "Results & Case Studies",
    wp: "page:case-studies",
  },
  contact: {path: "/contact/", title: "Contact", wp: "page:contact"},
  "free-audit": {path: "/free-audit/", title: "Free Business Audit", wp: "page:free-audit"},
  geo: {
    path: "/generative-engine-optimization/",
    title: "Generative Engine Optimization",
    wp: "page:generative-engine-optimization",
  },
  home: {path: "/", title: "Home", wp: "front"},
  "how-it-works": {path: "/how-it-works/", title: "How It Works", wp: "page:how-it-works"},
  maintenance: {bare: true, path: "/maintenance/", title: "Maintenance", wp: "page:maintenance"},
  notfound: {path: "", title: "Page not found", wp: "404"},
  post: {path: "/blog/", title: "Post", wp: "post"},
  privacy: {path: "/privacy/", title: "Privacy Policy", wp: "page:privacy"},
  resources: {path: "/resources/", title: "Free Resources & Guides", wp: "page:resources"},
  services: {path: "/services/", title: "Services", wp: "page:services"},
  social: {
    path: "/social-media-marketing/",
    title: "Social Media & Marketing",
    wp: "page:social-media-marketing",
  },
  terms: {path: "/terms/", title: "Terms of Service", wp: "page:terms"},
  web: {path: "/web-development/", title: "Web Development", wp: "page:web-development"},
} as const;

export type PageKey = keyof typeof pages;
