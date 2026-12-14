import type {PhotoSlot} from "../data";

import {ArrowRight} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";

import {CtaBanner, Grad, Heading, PageHero, Section} from "../kit";
import {CountUp, LinkButton, Photo, Reveal} from "../ui";

const stories: {
  cat: string;
  title: string;
  body: string;
  photo: PhotoSlot;
  stats: [string, string][];
}[] = [
  {
    body: "Complete brand overhaul for a solo business coach. New identity, website, and automated lead funnel that turned a side hustle into a full-time business.",
    cat: "Brand & Marketing",
    photo: "case-coaching",
    stats: [
      ["340%", "Lead increase"],
      ["8 weeks", "Time to launch"],
    ],
    title: "Coaching Business Rebrand",
  },
  {
    body: "Built a complete marketing and sales automation stack for a pre-launch SaaS. From landing page to CRM to email sequences, all connected and running.",
    cat: "Web & Automation",
    photo: "case-saas",
    stats: [
      ["2,400+", "Waitlist signups"],
      ["62%", "Open rate"],
    ],
    title: "SaaS Startup Growth Stack",
  },
  {
    body: "Took a local restaurant from inconsistent posting to a thriving social presence with scheduled content, automated review responses, and local SEO.",
    cat: "Social & Content",
    photo: "case-restaurant",
    stats: [
      ["5x", "Engagement growth"],
      ["+180", "Monthly reservations"],
    ],
    title: "Restaurant Social Media Revival",
  },
  {
    body: "Designed and built an automated sales pipeline for a growing consulting firm. CRM setup, proposal automation, and follow-up sequences that close.",
    cat: "Sales Enablement",
    photo: "case-consulting",
    stats: [
      ["45%", "Close rate increase"],
      ["3x", "Pipeline velocity"],
    ],
    title: "Consulting Firm Sales Pipeline",
  },
];

const featuredStats = [
  ["30+", "Hours saved weekly"],
  ["4.8x", "Revenue growth"],
  ["98%", "Order accuracy"],
  ["12 days", "Setup to launch"],
];

const CaseStudies = () => (
  <>
    <PageHero
      crumbs={[{href: "/case-studies/", label: "Case Studies"}]}
      eyebrow="Results & Case Studies"
      lead="We measure success by one thing: your growth. Here are the stories behind the numbers."
      primary={{href: "/contact/", label: "Start your success story"}}
      secondary={{href: "/services/", label: "View our services"}}
      title={
        <>
          Real results for <Grad>real businesses</Grad>
        </>
      }
    >
      <dl
        className="bl-enter mt-4 grid w-full max-w-md grid-cols-2 gap-3"
        style={{animationDelay: "280ms"}}
      >
        {[
          ["47", "Projects delivered"],
          ["96%", "Client satisfaction"],
        ].map(([v, l]) => (
          <div key={l} className="bl-glass flex flex-col-reverse rounded-2xl px-5 py-4 text-left">
            <dt className="text-sm text-muted">{l}</dt>
            <dd className="font-display text-ink text-3xl font-extrabold">
              <CountUp value={v!} />
            </dd>
          </div>
        ))}
      </dl>
    </PageHero>

    <Section>
      <Heading
        eyebrow="Featured result"
        title={
          <>
            E-commerce brand <Grad>automation</Grad>
          </>
        }
      />
      <Reveal>
        <Card className="grid gap-10 overflow-visible rounded-[32px] border border-border bg-white p-6 shadow-[0_20px_60px_rgb(15_23_42/0.06)] sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:p-10">
          <div className="relative">
            <Photo
              alt="Parcel being handed over for delivery"
              className="w-full"
              slot="case-ecommerce"
            />
            <Chip className="absolute top-4 left-4 font-semibold" color="accent" variant="primary">
              Web & Automation
            </Chip>
          </div>
          <div className="flex flex-col gap-5">
            <h3 className="text-ink text-3xl leading-tight font-extrabold">
              E-commerce Brand Automation
            </h3>
            <p className="text-body text-[17px] leading-relaxed">
              A growing online store was spending 30+ hours weekly on manual order processing,
              inventory updates, and customer follow-ups. We built an end-to-end automation system
              that connected their store, CRM, and email marketing platform.
            </p>
            <dl className="grid grid-cols-2 gap-3">
              {featuredStats.map(([v, l]) => (
                <div
                  key={l}
                  className="flex flex-col-reverse rounded-2xl border border-border bg-slate-50 px-5 py-4"
                >
                  <dt className="text-sm text-muted">{l}</dt>
                  <dd className="font-display bl-accent-text text-3xl font-extrabold">
                    <CountUp value={v!} />
                  </dd>
                </div>
              ))}
            </dl>
            <LinkButton className="w-fit rounded-xl" href="/contact/">
              Get similar results <ArrowRight height={15} width={15} />
            </LinkButton>
          </div>
        </Card>
      </Reveal>
    </Section>

    <Section tone="soft">
      <Heading
        eyebrow="More success stories"
        lead="Every project starts with a problem. Here is how we solved them."
        title={
          <>
            More success <Grad>stories</Grad>
          </>
        }
      />
      <div className="grid gap-6 md:grid-cols-2">
        {stories.map((s, i) => (
          <Reveal key={s.title} as="article" className="flex" delay={(i % 2) * 100}>
            <Card className="group flex w-full gap-5 rounded-[28px] border border-border bg-white p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_rgb(83_49_201/0.1)] sm:p-6">
              <div className="overflow-hidden rounded-[18px]">
                <Photo
                  alt=""
                  className="w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  slot={s.photo}
                />
              </div>
              <div className="flex flex-col gap-3 px-1">
                <Chip className="w-fit" color="accent" size="sm" variant="soft">
                  {s.cat}
                </Chip>
                <h3 className="text-ink text-2xl font-extrabold">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
              </div>
              <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-border px-1 pt-5">
                {s.stats.map(([v, l]) => (
                  <div key={l} className="flex flex-col-reverse">
                    <dt className="text-sm text-muted">{l}</dt>
                    <dd className="font-display text-ink text-2xl font-extrabold">{v}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>

    <CtaBanner
      lead="Book a free strategy call and let us show you what growth looks like for your business."
      primary={{href: "/contact/", label: "Book a free call"}}
      secondary={{href: "/free-audit/", label: "Get a free audit"}}
      title="Ready to be our next success story?"
    />
  </>
);

export default CaseStudies;
