import {ArrowRight, Envelope, Globe} from "@gravity-ui/icons";
import {Separator} from "@heroui/react";

import {LOGO_URL, footerColumns, socials} from "../data";
import {MAIL_FALLBACK} from "../mail";
import {Container, LinkButton, SocialIcon} from "../ui";

export const Footer = () => (
  <footer className="bl-noise-dark relative isolate overflow-hidden text-white">
    <div aria-hidden="true" className="bl-grid-dark absolute inset-0 -z-10" />
    <Container className="pt-20 pb-10">
      <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-bold tracking-[0.16em] text-violet-300 uppercase">
            Let&apos;s build what&apos;s next
          </p>
          <h2 className="text-4xl leading-[1.08] font-extrabold sm:text-5xl">
            One partner for your brand, website and{" "}
            <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
              growth.
            </span>
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <LinkButton className="h-13 rounded-2xl px-7" href="/free-audit/" size="lg">
            Get your free audit <ArrowRight height={16} width={16} />
          </LinkButton>
          <LinkButton
            className="h-13 rounded-2xl border-white/25 px-7 text-white hover:bg-white/10"
            href="/contact/"
            size="lg"
            variant="outline"
          >
            Talk to us
          </LinkButton>
        </div>
      </div>

      <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-5">
          <a aria-label="BrandLift Global home" href="/">
            <img
              alt="BrandLift Global"
              className="h-9 w-auto brightness-0 invert"
              height={36}
              src={LOGO_URL}
              width={260}
            />
          </a>
          <p className="max-w-xs text-[15px] leading-relaxed text-white/65">
            The full-funnel digital growth partner. From first click to closed sale, all under one
            roof.
          </p>
          <div className="flex flex-col gap-2 text-sm text-white/75">
            <a
              className="flex items-center gap-2 text-white/80 no-underline hover:text-white"
              data-bl-mail="Website enquiry"
              href={MAIL_FALLBACK}
            >
              <Envelope height={15} width={15} /> Email our team
            </a>
            <span className="flex items-center gap-2">
              <Globe height={15} width={15} /> Remote-first, working worldwide
            </span>
          </div>
          <div className="flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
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
            <h3 className="mb-1 text-sm font-bold text-white">{col.title}</h3>
            {col.links.map((l) => (
              <a
                key={l.href}
                className="w-fit text-[15px] text-white/60 no-underline transition-colors hover:text-white"
                href={l.href}
              >
                {l.label}
              </a>
            ))}
          </nav>
        ))}
      </div>

      <Separator className="bg-white/10" />
      <div className="flex flex-col items-center justify-between gap-3 pt-8 text-sm text-white/55 sm:flex-row">
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} BrandLift Global LLC. All rights reserved.
        </span>
        <span className="flex items-center gap-5">
          <a className="text-white/55 no-underline hover:text-white" href="/privacy/">
            Privacy Policy
          </a>
          <a className="text-white/55 no-underline hover:text-white" href="/terms/">
            Terms of Service
          </a>
        </span>
      </div>
    </Container>
  </footer>
);
