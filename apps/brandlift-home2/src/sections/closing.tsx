import {ArrowRight, Calendar, CircleCheck, Clock, Magnifier} from "@gravity-ui/icons";
import {Chip, Separator} from "@heroui/react";

import {faqs} from "../data";
import {ParticleField} from "../fx";
import {FaqSection} from "../kit";
import {Container, LinkButton, Photo, Reveal} from "../ui";

export const Faq = () => <FaqSection items={faqs} />;

const auditChecks = [
  "Website speed & conversion review",
  "SEO and AI-search visibility check",
  "Social presence benchmark",
  "Automation opportunities map",
];

export const Cta = () => (
  <section className="bg-page pb-24 sm:pb-32" id="contact">
    <Container>
      <Reveal>
        <div className="bl-on-brand relative isolate overflow-hidden rounded-[32px] bg-[#1e1452]">
          <Photo
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            slot="cta-bg"
          />
          <div aria-hidden="true" className="bl-photo-veil absolute inset-0 -z-10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <ParticleField className="opacity-50" density={0.5} />
          </div>
          <div className="grid gap-12 px-6 py-14 text-white sm:px-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:px-16 lg:py-20">
            <div className="flex flex-col items-start gap-6">
              <Chip className="bg-white/15 font-semibold text-white" size="md">
                Let&apos;s talk growth
              </Chip>
              <h2 className="text-4xl leading-[1.08] font-extrabold sm:text-[3.25rem]">
                Ready to grow your business?
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-white/80">
                Book a free strategy call and get a custom growth plan for your brand, website, and
                workflows.
              </p>
              <div className="flex flex-wrap gap-3">
                <LinkButton
                  className="h-13 rounded-2xl !bg-white !bg-none px-7 !text-slate-900 !shadow-[0_10px_30px_rgb(0_0_0/0.25)]"
                  href="/free-audit/"
                  size="lg"
                >
                  <Calendar height={16} width={16} /> Get your free audit
                </LinkButton>
                <LinkButton
                  className="h-13 rounded-2xl border-white/40 px-7 text-white hover:bg-white/10"
                  href="/case-studies/"
                  size="lg"
                  variant="outline"
                >
                  See our work
                </LinkButton>
              </div>
            </div>

            <div className="bl-beam bl-spot relative mx-auto w-full max-w-md rounded-[28px] border border-white/20 bg-white/10 p-7 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-white/20">
                  <Magnifier height={20} width={20} />
                </span>
                <div>
                  <p className="font-display text-lg font-bold">Your free growth audit</p>
                  <p className="text-sm text-white/70">What we review, at no cost</p>
                </div>
              </div>
              <ul className="mt-6 flex flex-col gap-3">
                {auditChecks.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-[15px]"
                  >
                    <CircleCheck className="shrink-0 text-emerald-300" height={16} width={16} />
                    {item}
                  </li>
                ))}
              </ul>
              <Separator className="my-6 bg-white/15" />
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-white/80">
                <span className="flex items-center gap-2">
                  <Clock height={15} width={15} /> Reply within one business day
                </span>
                <a
                  className="flex items-center gap-1 font-bold text-white no-underline hover:gap-2"
                  href="/contact/"
                >
                  Contact us <ArrowRight height={14} width={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  </section>
);
