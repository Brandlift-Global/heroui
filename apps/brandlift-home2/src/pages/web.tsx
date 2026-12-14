import {
  Briefcase,
  ChartLine,
  Code,
  Display,
  Layers,
  Lock,
  Magnifier,
  Picture,
  Shield,
  ShoppingCart,
  Smartphone,
  Speedometer,
  Target,
} from "@gravity-ui/icons";
import {Card} from "@heroui/react";

import {
  CheckList,
  CtaBanner,
  FaqSection,
  FeatureGrid,
  Grad,
  Heading,
  PageHero,
  PhotoAside,
  Section,
  StatGrid,
} from "../kit";
import {Reveal} from "../ui";

const builds = [
  {
    body: "Strategic WordPress builds that position your brand as the authority in your space and turn organic traffic into qualified pipeline.",
    icon: Briefcase,
    kicker: "01",
    title: "Corporate & Business Sites",
  },
  {
    body: "Surgical precision for campaigns, product launches, and demand gen. Every element tested. Every layout optimized for action.",
    icon: Target,
    kicker: "02",
    title: "Conversion Landing Pages",
  },
  {
    body: "Revenue-ready WooCommerce builds with frictionless checkout, smart inventory management, and upsell mechanics baked in from day one.",
    icon: ShoppingCart,
    kicker: "03",
    title: "E-Commerce Stores",
  },
  {
    body: "Platforms, dashboards, and internal tools engineered to automate what slows your team down. Your operations, running 10x faster.",
    icon: Code,
    kicker: "04",
    title: "Custom Web Applications",
  },
  {
    body: "Visual-first builds designed to let your work speak volumes. Crafted to impress decision-makers before they finish the first scroll.",
    icon: Picture,
    kicker: "05",
    title: "Portfolio & Showcase Sites",
  },
  {
    body: "Unified web ecosystems with shared design systems, centralized content management, and brand consistency enforced at scale.",
    icon: Layers,
    kicker: "06",
    title: "Multi-site & Enterprise",
  },
];

const engineering = [
  {
    body: "Every layout starts on mobile, scales to desktop. Not responsive as an afterthought. Mobile-first from the first line of code.",
    icon: Smartphone,
    metric: "100%",
    title: "Mobile-First Architecture",
  },
  {
    body: "Semantic markup, structured data, clean URLs, and meta architecture. The technical SEO your content strategy needs to rank.",
    icon: Magnifier,
    metric: "#1",
    title: "SEO-Ready Foundation",
  },
  {
    body: "Image optimization, code splitting, server-side caching, and CDN delivery. Speed that Google rewards and visitors feel.",
    icon: Speedometer,
    metric: "<3s",
    title: "Sub-3-Second Load Times",
  },
  {
    body: "SSL enforcement, security headers, brute-force protection, and automated backups on a schedule. Sleep well knowing your site is locked down.",
    icon: Shield,
    metric: "24/7",
    title: "Enterprise-Grade Security",
  },
  {
    body: "GA4, Search Console, conversion tracking, and custom dashboards configured out of the box. Know exactly what is working.",
    icon: ChartLine,
    metric: "360°",
    title: "Analytics & Attribution",
  },
  {
    body: "Video walkthroughs, documentation, and live training so your team owns the content. Never depend on a developer for a text change again.",
    icon: Display,
    metric: "∞",
    title: "CMS Mastery Training",
  },
];

const faqs = [
  {
    a: "Most builds launch in 4 to 6 weeks. Simpler business sites can ship in 3 weeks. Complex platforms with custom functionality typically take 8 to 12 weeks. We set hard milestones, not vague timelines, and you get weekly progress updates so there are never surprises.",
    q: "How long until my site goes live?",
  },
  {
    a: "For 90% of businesses, yes. WordPress powers over 40% of the web because it is proven, flexible, and scalable. We build custom from scratch on it, never from templates. If your project genuinely needs something different, we will tell you upfront and recommend the right stack.",
    q: "Is WordPress really the right platform?",
  },
  {
    a: "Every site is built mobile-first, not mobile-friendly as an afterthought. We design for the smallest screen first, then scale up to tablets and desktops. The result is a site that feels native on every device, not just technically responsive.",
    q: "Will it actually perform on mobile?",
  },
  {
    a: "We handle the full stack. Fast hosting on optimized infrastructure, automated daily backups, security monitoring, performance tuning, and WordPress core and plugin updates. You run your business. We keep the digital side bulletproof.",
    q: "What about hosting and ongoing support?",
  },
  {
    a: "Absolutely, and we do it regularly. We audit your current site, map every URL and backlink so your SEO equity transfers cleanly, and rebuild on modern performance standards. Most clients see measurable improvements within the first 30 days of launch.",
    q: "Can you rebuild my existing website?",
  },
];

const Web = () => (
  <>
    <PageHero
      aside={
        <PhotoAside alt="Designer building a website on a laptop at a white desk" slot="pg-web">
          <div className="bl-glass bl-bob absolute top-8 -left-4 w-[230px] overflow-hidden rounded-2xl sm:-left-12">
            <div className="flex items-center gap-1.5 border-b border-white/60 bg-white/60 px-3 py-2">
              {["bg-red-300", "bg-amber-300", "bg-emerald-300"].map((c) => (
                <span key={c} className={`size-2 rounded-full ${c}`} />
              ))}
              <span className="ml-2 flex items-center gap-1 text-[10px] text-muted">
                <Lock height={9} width={9} /> yourbusiness.com
              </span>
            </div>
            <div className="space-y-2 p-3">
              <span className="block h-2 w-4/5 rounded-full bg-slate-300" />
              <span className="block h-2 w-3/5 rounded-full bg-slate-200" />
              <span className="block h-5 w-20 rounded-md bg-[linear-gradient(90deg,#6440E8,#7C3AED)]" />
            </div>
          </div>
          <div
            className="bl-glass bl-bob absolute -right-3 bottom-10 grid grid-cols-3 gap-4 rounded-2xl px-5 py-4 sm:-right-10"
            style={{animationDelay: "-3s"}}
          >
            {[
              ["98", "PageSpeed"],
              ["<3s", "Load time"],
              ["4.8x", "Conversion"],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="font-display text-ink text-xl font-extrabold">{v}</p>
                <p className="text-[10px] font-medium text-muted">{l}</p>
              </div>
            ))}
          </div>
        </PhotoAside>
      }
      crumbs={[
        {href: "/services/", label: "Services"},
        {href: "/web-development/", label: "Web Development"},
      ]}
      eyebrow="Web Development"
      lead="Custom WordPress development built for speed, search dominance, and conversion. Zero templates. Zero shortcuts. Just sites that outperform everything in your industry."
      primary={{href: "/free-audit/", label: "Get your free audit"}}
      secondary={{href: "/case-studies/", label: "See our work"}}
      title={
        <>
          We don&apos;t build websites. We engineer <Grad>growth machines.</Grad>
        </>
      }
    />

    <Section>
      <Heading
        eyebrow="What we build"
        lead="Every project begins with your business goals and ends with measurable results. Here is what we build when growth is the brief."
        title={
          <>
            Six capabilities. <Grad>One mission: your growth.</Grad>
          </>
        }
      />
      <FeatureGrid items={builds} />
    </Section>

    <Section tone="dark">
      <Heading
        dark
        eyebrow="Built right"
        lead="Every site we ship comes standard with the foundations that separate amateur builds from professional-grade web properties."
        title="The engineering behind the performance"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {engineering.map((e, i) => (
          <Reveal key={e.title} className="flex" delay={(i % 3) * 80}>
            <div className="flex w-full flex-col gap-3 rounded-[24px] border border-white/10 bg-white/[0.04] p-7 transition-colors hover:border-violet-400/40 hover:bg-white/[0.07]">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-violet-200">
                  <e.icon height={20} width={20} />
                </span>
                <span className="font-display bg-gradient-to-br from-white to-violet-300 bg-clip-text text-3xl font-extrabold text-transparent">
                  {e.metric}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">{e.title}</h3>
              <p className="text-[15px] leading-relaxed text-white/65">{e.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <StatGrid
        className="mt-16"
        items={[
          {label: "Projects delivered", value: "47"},
          {label: "Client satisfaction", value: "96%"},
          {label: "Avg load time", value: "<3s"},
        ]}
      />
    </Section>

    <FaqSection
      items={faqs}
      lead="Straight answers about timelines, platforms and support."
      title={
        <>
          Before you ask. <Grad>We answered.</Grad>
        </>
      }
      footer={
        <Reveal>
          <Card className="grid gap-8 rounded-[28px] border border-border bg-white p-8 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.12em] text-accent uppercase">
                Included with every build
              </p>
              <h3 className="text-ink mt-2 text-2xl font-extrabold">No surprise add-ons</h3>
            </div>
            <CheckList
              columns
              items={[
                "30-day post-launch support",
                "SEO migration handled",
                "CMS training included",
                "Hosting setup & handoff",
              ]}
            />
          </Card>
        </Reveal>
      }
      tone="soft"
    />

    <CtaBanner
      lead="Book a free audit and we will show you exactly where the revenue is hiding in your digital presence."
      secondary={{href: "/contact/", label: "Talk to our team"}}
      title="Your competitors have websites. Yours should outperform theirs."
    />
  </>
);

export default Web;
