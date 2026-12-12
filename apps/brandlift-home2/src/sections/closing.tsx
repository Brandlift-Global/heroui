import {Calendar, Check, ChevronDown, Comment} from "@gravity-ui/icons";
import {Accordion, Avatar, Chip, Label, ProgressBar, Separator} from "@heroui/react";

import {LOGO_URL, bookingSlots, faqs, footerColumns, socials} from "../data";
import {Container, Eyebrow, LinkButton, Reveal, SocialIcon} from "../ui";

export const Faq = () => (
  <section className="bg-white py-24 sm:py-28" id="faq">
    <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:self-start">
        <Eyebrow>Common questions</Eyebrow>
        <h2 className="text-ink text-3xl leading-tight font-extrabold sm:text-[2.5rem]">
          Everything you need to know
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          Can&apos;t find the answer you&apos;re looking for? Our team is happy to help.
        </p>
        <LinkButton className="rounded-xl" href="/contact/" variant="outline">
          <Comment height={16} width={16} /> Talk to our team
        </LinkButton>
      </div>
      <Accordion className="w-full" defaultExpandedKeys={["faq-0"]} variant="surface">
        {faqs.map((f, i) => (
          <Accordion.Item key={f.q} id={`faq-${i}`}>
            <Accordion.Heading>
              <Accordion.Trigger className="text-ink py-5 text-left text-base font-bold sm:text-lg">
                {f.q}
                <Accordion.Indicator>
                  <ChevronDown />
                </Accordion.Indicator>
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body className="text-body pb-5 text-[15px] leading-relaxed">
                {f.a}
              </Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </Container>
  </section>
);

export const Cta = () => (
  <section className="bg-white pb-24 sm:pb-28" id="contact">
    <Container>
      <Reveal>
        <div className="relative isolate grid gap-12 overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#1e1452_0%,#4326a0_45%,#6440e8_80%,#7c3aed_100%)] px-6 py-14 text-white sm:px-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-16 lg:py-20">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="bl-orb top-[-30%] right-[10%] size-[360px] bg-fuchsia-500/50" />
            <div
              className="bl-orb bottom-[-40%] left-[-10%] size-[420px] bg-indigo-400/50"
              style={{animationDelay: "-6s"}}
            />
          </div>
          <div className="flex flex-col items-start gap-6">
            <Chip className="bg-white/15 font-semibold text-white" size="md">
              Let&apos;s Talk
            </Chip>
            <h2 className="text-4xl leading-[1.1] font-extrabold sm:text-5xl">
              Ready to grow
              <br />
              your business?
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-white/80">
              Book a free strategy call and get a custom growth plan for your brand, website, and
              workflows.
            </p>
            <div className="flex flex-wrap gap-3">
              <LinkButton
                className="!text-ink h-13 rounded-[14px] !bg-white !bg-none px-7 !shadow-[0_10px_30px_rgb(0_0_0/0.2)]"
                href="/free-audit/"
                size="lg"
              >
                <Calendar height={16} width={16} /> Get your free audit
              </LinkButton>
              <LinkButton
                className="h-13 rounded-[14px] border-white/40 px-7 text-white hover:bg-white/10"
                href="/case-studies/"
                size="lg"
                variant="outline"
              >
                See our work
              </LinkButton>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {["No commitment", "100% free audit", "Reply within 24hrs"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="text-emerald-300" height={14} width={14} />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-white/20">
                <Calendar height={20} width={20} />
              </span>
              <div>
                <p className="font-bold">Book a Strategy Call</p>
                <p className="text-sm text-white/70">Pick a time that works for you</p>
              </div>
            </div>
            <ProgressBar className="mt-6" size="sm" value={75}>
              <div className="mb-2 flex w-full items-center justify-between text-sm">
                <Label className="text-white/80">Availability this week</Label>
                <strong className="text-emerald-300">3 slots left</strong>
              </div>
              <ProgressBar.Track className="bg-white/15">
                <ProgressBar.Fill className="bg-gradient-to-r from-emerald-300 to-emerald-400" />
              </ProgressBar.Track>
            </ProgressBar>
            <ul className="mt-5 flex flex-col gap-2.5">
              {bookingSlots.map((slot) => (
                <li
                  key={slot.day}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 transition-colors hover:bg-white/15"
                >
                  <span className="grid size-9 place-items-center rounded-lg bg-white/15">
                    <Calendar height={16} width={16} />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{slot.day}</p>
                    <p className="text-xs text-white/70">{slot.time}</p>
                  </div>
                  <Chip className="bg-emerald-400/20 text-emerald-200" size="sm">
                    Open
                  </Chip>
                </li>
              ))}
            </ul>
            <Separator className="my-5 bg-white/15" />
            <div className="flex items-center gap-3">
              <div className="flex">
                {["JK", "MS", "RP", "+8"].map((n, i) => (
                  <Avatar
                    key={n}
                    className={
                      i ? "-ml-2 size-8 ring-2 ring-[#4326a0]" : "size-8 ring-2 ring-[#4326a0]"
                    }
                    size="sm"
                  >
                    <Avatar.Fallback className="bg-white/25 text-[10px] font-bold text-white">
                      {n}
                    </Avatar.Fallback>
                  </Avatar>
                ))}
              </div>
              <p className="text-sm text-white/80">
                <strong className="text-white">11</strong> calls booked this week
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  </section>
);

export const Footer = () => (
  <footer className="border-t border-border bg-[#F8FAFC] pt-16 pb-8">
    <Container>
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-4">
          <a href="/">
            <img alt="BrandLift Global" className="h-[38px] w-auto" src={LOGO_URL} />
          </a>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            The full-funnel digital growth partner. From first click to closed sale, all under one
            roof.
          </p>
          <div className="flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                aria-label={s.label}
                className="text-body grid size-10 place-items-center rounded-full border border-border bg-white transition-colors hover:border-accent hover:text-accent"
                href={s.href}
                rel="noopener"
                target="_blank"
              >
                <SocialIcon name={s.label} />
              </a>
            ))}
          </div>
        </div>
        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
            <h4 className="text-ink text-sm font-bold">{col.title}</h4>
            {col.links.map((l) => (
              <a
                key={l.href}
                className="text-sm text-muted no-underline transition-colors hover:text-accent"
                href={l.href}
              >
                {l.label}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <Separator className="my-8" />
      <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
        <span>© 2026 BrandLift Global. All rights reserved.</span>
        <span className="flex items-center gap-2">
          <a className="text-muted no-underline hover:text-accent" href="/privacy/">
            Privacy
          </a>
          ·
          <a className="text-muted no-underline hover:text-accent" href="/terms/">
            Terms
          </a>
        </span>
      </div>
    </Container>
  </footer>
);
