import {ArrowUpRight} from "@gravity-ui/icons";

import {allIndustries, featuredIndustries} from "../data";
import {Container, Photo, Reveal, SectionHeading, cx} from "../ui";

const Row = ({items, reverse}: {items: string[]; reverse?: boolean}) => (
  <div className="bl-marquee overflow-hidden">
    <ul
      className="bl-marquee-track flex w-max gap-3"
      style={reverse ? {animationDirection: "reverse", animationDuration: "40s"} : undefined}
    >
      {[...items, ...items].map((name, i) => (
        <li
          key={i}
          aria-hidden={i >= items.length || undefined}
          className="text-ink flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap shadow-[0_1px_2px_rgb(15_23_42/0.04)]"
        >
          <span className="size-1.5 rounded-full bg-[linear-gradient(135deg,#6440E8,#A855F7)]" />
          {name}
        </li>
      ))}
    </ul>
  </div>
);

export const Industries = () => {
  const half = Math.ceil(allIndustries.length / 2);

  return (
    <section className="bg-white py-24 sm:py-32" id="industries">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          lead="Different markets, same mission: more of the right customers. We bring playbooks that already work in your space."
          title={
            <>
              Built for <span className="bl-accent-text">every industry</span>
            </>
          }
        />
        <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {featuredIndustries.map((ind, i) => (
            <Reveal key={ind.label} as="li" delay={(i % 4) * 80}>
              <a
                className="group relative block overflow-hidden rounded-[22px] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                href="/contact/"
              >
                <Photo
                  alt=""
                  className="w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  slot={ind.photo}
                />
                <div className="absolute inset-0 rounded-[22px] bg-gradient-to-t from-[#140c38]/90 via-[#140c38]/25 to-transparent" />
                <span className="text-ink absolute top-3 right-3 grid size-9 translate-y-1 place-items-center rounded-full bg-white/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight height={16} width={16} />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-display text-base font-extrabold text-white sm:text-lg">
                    {ind.label}
                  </p>
                  <p
                    className={cx(
                      "mt-0.5 text-xs leading-snug text-white/75 sm:text-sm",
                      "max-sm:line-clamp-2",
                    )}
                  >
                    {ind.blurb}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-3">
          <p className="mb-2 text-center text-xs font-bold tracking-[0.12em] text-muted uppercase">
            And 20+ more markets we serve
          </p>
          <Row items={allIndustries.slice(0, half)} />
          <Row reverse items={allIndustries.slice(half)} />
        </div>
      </Container>
    </section>
  );
};
