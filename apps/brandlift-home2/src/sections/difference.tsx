import {ArrowRight, Check, Persons, Xmark} from "@gravity-ui/icons";
import {Chip, Link} from "@heroui/react";

import {differenceRows} from "../data";
import {Container, Eyebrow, Photo, Reveal} from "../ui";

export const Difference = () => (
  <section className="relative overflow-hidden bg-[#F8FAFC] py-24 sm:py-32" id="difference">
    <Container className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <Reveal className="relative mx-auto w-full max-w-[440px]">
        <div
          aria-hidden="true"
          className="bl-dots absolute -bottom-8 -left-8 size-44 text-violet-300"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-5 -z-0 rounded-[56px] bg-gradient-to-br from-violet-200/60 to-fuchsia-100/60 blur-2xl"
        />
        <Photo
          alt="Team aligning on one shared roadmap around a laptop"
          className="relative w-full drop-shadow-[0_30px_45px_rgb(83_49_201/0.2)]"
          slot="difference"
        />
        <div className="bl-glass bl-bob absolute -right-4 bottom-10 max-w-[230px] rounded-2xl p-4 sm:-right-12">
          <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6440E8,#7C3AED)] text-white">
            <Persons height={18} width={18} />
          </span>
          <p className="font-display text-ink mt-3 text-[15px] leading-snug font-extrabold">
            One team. One roadmap.
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            No handoffs, no finger-pointing.
          </p>
        </div>
        <div className="bl-glass absolute top-8 -left-3 flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-bold text-emerald-600 sm:-left-8">
          <span className="size-2 animate-pulse rounded-full bg-emerald-500" /> 1 point of contact
        </div>
      </Reveal>

      <div className="flex flex-col items-start gap-6">
        <Eyebrow>The difference</Eyebrow>
        <h2 className="text-ink text-3xl leading-[1.12] font-extrabold sm:text-[2.75rem]">
          Five vendors, or <span className="bl-accent-text">one partner.</span>
        </h2>
        <p className="max-w-lg text-lg leading-relaxed text-muted">
          Stitching together freelancers costs more, moves slower and leaks leads. Here is the
          honest comparison.
        </p>

        <div className="w-full overflow-hidden rounded-[24px] border border-border bg-white shadow-[0_14px_40px_rgb(15_23_42/0.06)]">
          <div className="grid grid-cols-[1.3fr_1fr_1fr] items-center gap-3 border-b border-border bg-slate-50/80 px-5 py-3.5 text-[11px] font-bold tracking-[0.08em] text-muted uppercase sm:px-6">
            <span>What you get</span>
            <span>Juggling vendors</span>
            <span className="text-accent">BrandLift</span>
          </div>
          <ul>
            {differenceRows.map((row, i) => (
              <Reveal
                key={row.feature}
                as="li"
                className="grid grid-cols-[1.3fr_1fr_1fr] items-center gap-3 border-b border-border px-5 py-4 last:border-0 sm:px-6"
                delay={i * 70}
              >
                <span className="text-ink text-sm font-bold sm:text-[15px]">{row.feature}</span>
                <span className="flex items-center gap-1.5 text-sm text-slate-400">
                  <Xmark className="shrink-0 text-rose-400" height={14} width={14} />
                  {row.them}
                </span>
                <span>
                  <Chip className="gap-1 font-semibold" color="accent" size="sm" variant="soft">
                    <Check height={12} width={12} />
                    {row.us}
                  </Chip>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Link
          className="gap-1.5 text-[15px] font-bold text-accent no-underline transition-[gap] hover:gap-2.5"
          href="/about/"
        >
          Why one partner wins <ArrowRight height={16} width={16} />
        </Link>
      </div>
    </Container>
  </section>
);
