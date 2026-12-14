import {Comments, Gear, Magnifier, Speedometer} from "@gravity-ui/icons";
import {Card} from "@heroui/react";

import {CheckList, FeatureGrid, Grad, Heading, PageHero, PhotoAside, Section, Steps} from "../kit";
import {LeadForm} from "../lead-form";
import {Reveal} from "../ui";

const areas = [
  {
    body: "We review your website for speed, mobile experience, conversion paths, and design quality.",
    icon: Speedometer,
    list: [
      "Page load speed analysis",
      "Mobile responsiveness check",
      "Conversion funnel review",
      "User experience assessment",
    ],
    title: "Website & UX",
  },
  {
    body: "Full search engine health check covering technical SEO, content gaps, and keyword opportunities.",
    icon: Magnifier,
    list: [
      "Technical SEO audit",
      "Keyword gap analysis",
      "Content optimization tips",
      "Local SEO review",
    ],
    title: "SEO & Visibility",
  },
  {
    body: "We analyze your social presence, posting patterns, engagement rates, and growth potential.",
    icon: Comments,
    list: [
      "Platform performance review",
      "Content strategy assessment",
      "Audience growth analysis",
      "Competitor benchmarking",
    ],
    title: "Social Media",
  },
  {
    body: "We map your workflows and identify where automation can save time, reduce errors, and boost output.",
    icon: Gear,
    list: [
      "Workflow mapping",
      "Tool integration review",
      "Time-savings estimate",
      "Priority automation list",
    ],
    title: "Automation Opportunities",
  },
];

const FreeAudit = () => (
  <>
    <PageHero
      aside={
        <PhotoAside alt="Analytics dashboard on a laptop screen" slot="pg-audit">
          <div className="bl-glass absolute -bottom-8 -left-4 w-[260px] rounded-2xl p-5 sm:-left-12">
            <p className="text-[11px] font-bold tracking-[0.1em] text-muted uppercase">
              Your audit includes
            </p>
            <CheckList
              className="mt-3 gap-2 [&_li]:text-[13px]"
              items={[
                "Website performance & UX review",
                "SEO health check & keyword gaps",
                "Social media presence audit",
                "Automation opportunities map",
                "Competitor quick-scan",
                "Custom growth roadmap",
              ]}
            />
          </div>
        </PhotoAside>
      }
      crumbs={[{href: "/free-audit/", label: "Free Audit"}]}
      eyebrow="Free Business Audit"
      lead="Get a comprehensive audit of your website, SEO, social media, and automation opportunities. No strings attached, just actionable insights."
      primary={{href: "#audit-form", label: "Get your free audit"}}
      secondary={{href: "#what-we-check", label: "See what we check"}}
      title={
        <>
          Find out what is holding your <Grad>growth back</Grad>
        </>
      }
    />

    <Section id="what-we-check">
      <Heading
        eyebrow="What we audit"
        lead="We dig into four key areas that drive growth for small businesses and startups."
        title={
          <>
            A complete review of your <Grad>digital presence</Grad>
          </>
        }
      />
      <FeatureGrid cols={4} items={areas} />
    </Section>

    <Section tone="soft">
      <Heading
        eyebrow="How it works"
        lead="Simple process, zero commitment, genuine value."
        title={
          <>
            Three steps to your <Grad>growth roadmap</Grad>
          </>
        }
      />
      <Steps
        items={[
          {
            body: "Fill out a short form and pick a time that works. Takes 2 minutes.",
            title: "Book your audit",
          },
          {
            body: "Our team runs a deep audit of your digital presence across all channels.",
            title: "We do the research",
          },
          {
            body: "Hop on a 30-minute call where we walk through findings and your custom growth plan.",
            title: "Get your roadmap",
          },
        ]}
      />
    </Section>

    <Section className="scroll-mt-20" id="audit-form" tone="dark">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <Heading
            dark
            align="left"
            className="mb-8"
            eyebrow="Free, no commitment"
            lead="No sales pitch. No commitment. Just a clear picture of where your business stands and what to do next."
            title="Get your free audit today"
          />
          <CheckList
            dark
            items={[
              "Takes 2 minutes",
              "Findings walkthrough on a 30-minute call",
              "Reply within one business day",
            ]}
          />
        </div>
        <Reveal>
          <Card className="rounded-[32px] border-0 bg-white p-6 shadow-[0_30px_80px_rgb(0_0_0/0.35)] sm:p-9">
            <LeadForm kind="audit" />
          </Card>
        </Reveal>
      </div>
    </Section>
  </>
);

export default FreeAudit;
