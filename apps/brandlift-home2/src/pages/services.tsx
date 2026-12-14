import type {PhotoSlot} from "../data";

import {ArrowRight, Check, Xmark} from "@gravity-ui/icons";
import {Card, Chip} from "@heroui/react";

import {differenceRows, services, steps} from "../data";
import {CtaBanner, Grad, Heading, PageHero, PhotoAside, Section, Steps} from "../kit";
import {LinkButton, Photo, Reveal, cx} from "../ui";

const photoFor: Record<string, PhotoSlot> = {
  automation: "pg-automations",
  branding: "pg-branding",
  geo: "pg-geo",
  social: "pg-social",
  web: "pg-web",
};

const Services = () => (
  <>
    <PageHero
      aside={
        <PhotoAside alt="The BrandLift team working together in an open studio" slot="pg-services">
          <div className="bl-glass bl-bob absolute -bottom-6 left-6 flex flex-wrap gap-1.5 rounded-2xl p-3 sm:-left-8">
            {services.map((s) => (
              <Chip key={s.num} color="accent" size="sm" variant="soft">
                {s.tag}
              </Chip>
            ))}
          </div>
        </PhotoAside>
      }
      crumbs={[{href: "/services/", label: "Services"}]}
      eyebrow="Our services"
      lead="Brand, web, automation, AI search and social, built by one team and connected into one growth system. Pick one service or the whole stack."
      primary={{href: "/free-audit/", label: "Get your free audit"}}
      secondary={{href: "/contact/", label: "Talk to us"}}
      title={
        <>
          Five services. One team. <Grad>Zero hassle.</Grad>
        </>
      }
    />

    <Section>
      <div className="flex flex-col gap-8">
        {services.map((s, i) => (
          <Reveal key={s.num} as="article">
            <Card
              className={cx(
                "grid items-center gap-8 overflow-visible rounded-[32px] border border-border bg-white p-6 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_16px_40px_rgb(15_23_42/0.05)] sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-10",
              )}
            >
              <a
                aria-label={`${s.tag} service`}
                className={cx(
                  "group block overflow-hidden rounded-[24px]",
                  i % 2 === 1 && "lg:order-2",
                )}
                href={s.href}
              >
                <Photo
                  alt=""
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  slot={photoFor[s.visual]!}
                />
              </a>
              <div className="flex flex-col items-start gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-display bl-accent-text text-4xl font-extrabold">
                    {s.num}
                  </span>
                  <Chip color="accent" variant="soft">
                    {s.tag}
                  </Chip>
                </div>
                <h2 className="text-ink text-[1.75rem] leading-tight font-extrabold sm:text-[2.1rem]">
                  {s.title} <Grad>{s.highlight}</Grad>
                </h2>
                <p className="text-body text-[17px] leading-relaxed">{s.description}</p>
                <ul className="grid w-full gap-2 sm:grid-cols-2">
                  {s.tags.map((t) => (
                    <li key={t} className="text-body flex items-center gap-2 text-[15px]">
                      <span className="grid size-5 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                        <Check height={12} width={12} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <LinkButton className="mt-2 rounded-xl" href={s.href} variant="outline">
                  {s.linkLabel} <ArrowRight height={15} width={15} />
                </LinkButton>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section tone="soft">
      <Heading
        eyebrow="Why one partner"
        lead="Stitching together freelancers costs more, moves slower and leaks leads."
        title={
          <>
            Five vendors, or <Grad>one partner.</Grad>
          </>
        }
      />
      <Reveal className="mx-auto max-w-3xl">
        <div className="overflow-hidden rounded-[24px] border border-border bg-white shadow-[0_14px_40px_rgb(15_23_42/0.06)]">
          <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-3 border-b border-border bg-slate-50/80 px-6 py-3.5 text-[11px] font-bold tracking-[0.08em] text-muted uppercase">
            <span>What you get</span>
            <span>Juggling vendors</span>
            <span className="text-accent">BrandLift</span>
          </div>
          <ul>
            {differenceRows.map((row) => (
              <li
                key={row.feature}
                className="grid grid-cols-[1.3fr_1fr_1fr] items-center gap-3 border-b border-border px-6 py-4 last:border-0"
              >
                <span className="text-ink text-[15px] font-bold">{row.feature}</span>
                <span className="flex items-center gap-1.5 text-sm text-slate-400">
                  <Xmark className="text-rose-400" height={14} width={14} />
                  {row.them}
                </span>
                <span>
                  <Chip className="gap-1 font-semibold" color="accent" size="sm" variant="soft">
                    <Check height={12} width={12} />
                    {row.us}
                  </Chip>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>

    <Section>
      <Heading
        eyebrow="How we engage"
        lead="A simple, transparent process designed for busy business owners."
        title={
          <>
            From idea to impact in <Grad>four steps</Grad>
          </>
        }
      />
      <Steps items={steps.map((s) => ({body: s.description, tags: [s.when], title: s.title}))} />
    </Section>

    <CtaBanner
      lead="Book a free strategy call and get a custom growth plan for your brand, website, and workflows."
      title="Not sure which service you need? Start with a free audit."
    />
  </>
);

export default Services;
