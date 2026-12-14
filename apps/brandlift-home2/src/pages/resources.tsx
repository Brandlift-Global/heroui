import {ArrowRight, BookOpen, Calculator, Calendar, ListCheck} from "@gravity-ui/icons";
import {Card, Chip, Tabs} from "@heroui/react";

import {CtaBanner, Grad, Heading, IconTile, PageHero, Section} from "../kit";
import {Reveal} from "../ui";

type Kind = "Guide" | "Template" | "Checklist" | "Tool";

const resources: {
  kind: Kind;
  title: string;
  body: string;
  cta: string;
  badge: "Free" | "New";
}[] = [
  {
    badge: "Free",
    body: "A step-by-step guide to identifying and implementing your first business automations. Covers lead capture, email, CRM, and invoicing.",
    cta: "Download free",
    kind: "Guide",
    title: "The Small Business Automation Playbook",
  },
  {
    badge: "New",
    body: "A ready-to-use content calendar for planning your social media, blog, and email content across all channels. Just duplicate and start filling.",
    cta: "Get template",
    kind: "Template",
    title: "Content Calendar Template",
  },
  {
    badge: "Free",
    body: "50+ items to check before launching or relaunching your website. Covers SEO, speed, mobile, security, analytics, and legal compliance.",
    cta: "Download free",
    kind: "Checklist",
    title: "Website Launch Checklist",
  },
  {
    badge: "Free",
    body: "Estimate how much time and money you could save by automating your business workflows. Enter your numbers and see the potential impact.",
    cta: "Try the calculator",
    kind: "Tool",
    title: "ROI Calculator for Automation",
  },
  {
    badge: "Free",
    body: "Everything you need to know about SEO without the jargon. Covers Google Business Profile, on-page basics, local SEO, and content strategy.",
    cta: "Download free",
    kind: "Guide",
    title: "SEO Starter Guide for Small Businesses",
  },
  {
    badge: "New",
    body: "Audit your social media presence in under an hour. Profile optimization, content quality, engagement analysis, and competitor benchmarks.",
    cta: "Download free",
    kind: "Checklist",
    title: "Social Media Audit Checklist",
  },
];

const icons = {Checklist: ListCheck, Guide: BookOpen, Template: Calendar, Tool: Calculator};
const tabs = ["All", "Guides", "Templates", "Checklists", "Tools"] as const;
const kindFor: Record<(typeof tabs)[number], Kind | null> = {
  All: null,
  Checklists: "Checklist",
  Guides: "Guide",
  Templates: "Template",
  Tools: "Tool",
};

const Grid = ({kind}: {kind: Kind | null}) => (
  <div className="grid gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-3">
    {resources
      .filter((r) => !kind || r.kind === kind)
      .map((r, i) => (
        <Reveal key={r.title} as="article" className="flex" delay={(i % 3) * 80}>
          <Card className="group flex w-full gap-4 rounded-[24px] border border-border bg-white p-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_24px_50px_rgb(83_49_201/0.1)]">
            <div className="flex items-center justify-between">
              <IconTile icon={icons[r.kind]} index={Object.keys(icons).indexOf(r.kind)} />
              <Chip color={r.badge === "New" ? "accent" : "success"} size="sm" variant="soft">
                {r.badge}
              </Chip>
            </div>
            <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{r.kind}</p>
            <h3 className="text-ink -mt-2 text-xl leading-snug font-bold">{r.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{r.body}</p>
            <a
              className="mt-auto flex items-center gap-1.5 pt-2 text-[15px] font-bold text-accent no-underline transition-[gap] group-hover:gap-2.5"
              href="/contact/"
            >
              {r.cta} <ArrowRight height={15} width={15} />
            </a>
          </Card>
        </Reveal>
      ))}
  </div>
);

const Resources = () => (
  <>
    <PageHero
      crumbs={[{href: "/resources/", label: "Free Resources"}]}
      eyebrow="Free Resources"
      lead="Guides, templates, checklists, and tools built from real experience helping businesses like yours. No email gate, just value."
      primary={{href: "#library", label: "Browse the library"}}
      secondary={{href: "/free-audit/", label: "Get your free audit"}}
      title={
        <>
          Free tools to <Grad>grow smarter</Grad>
        </>
      }
    />

    <Section className="scroll-mt-20" id="library">
      <Heading
        eyebrow="Resource library"
        lead="Practical resources you can use today. We add new ones regularly."
        title={
          <>
            Resource <Grad>library</Grad>
          </>
        }
      />
      <Tabs className="w-full" defaultSelectedKey="All">
        <Tabs.ListContainer className="flex justify-center">
          <Tabs.List aria-label="Filter resources" className="w-fit">
            {tabs.map((t) => (
              <Tabs.Tab key={t} className="px-4" id={t}>
                {t === "All" ? "All resources" : t}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.ListContainer>
        {tabs.map((t) => (
          <Tabs.Panel key={t} id={t}>
            <Grid kind={kindFor[t]} />
          </Tabs.Panel>
        ))}
      </Tabs>
    </Section>

    <CtaBanner
      lead="Resources are great for getting started. But if you want a strategy built specifically for your business, let us help."
      primary={{href: "/contact/", label: "Book a free strategy call"}}
      secondary={{href: "/free-audit/", label: "Get a free audit"}}
      title="Want a custom growth plan?"
    />
  </>
);

export default Resources;
