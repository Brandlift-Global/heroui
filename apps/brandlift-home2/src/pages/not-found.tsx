import {ArrowLeft, ArrowRight} from "@gravity-ui/icons";

import {servicesMenu} from "../data";
import {Container, Eyebrow, LinkButton} from "../ui";

const quick = [
  {href: "/services/", label: "All services"},
  {href: "/case-studies/", label: "Case studies"},
  {href: "/blog/", label: "Blog"},
  {href: "/contact/", label: "Contact"},
];

const NotFound = () => (
  <section className="relative isolate overflow-hidden bg-[#F8FAFC]">
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="bl-grid-bg absolute inset-0" />
      <div className="bl-orb top-[-20%] left-[10%] size-[460px] bg-violet-300" />
      <div
        className="bl-orb right-[-8%] bottom-[-20%] size-[420px] bg-indigo-200"
        style={{animationDelay: "-6s"}}
      />
    </div>
    <Container className="flex min-h-[70vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <p
        aria-hidden="true"
        className="font-display bl-enter bg-[linear-gradient(135deg,#6440E8,#A78BFA)] bg-clip-text text-[7rem] leading-none font-extrabold tracking-[-0.06em] text-transparent sm:text-[10rem]"
      >
        404
      </p>
      <div className="bl-enter">
        <Eyebrow>Page not found</Eyebrow>
      </div>
      <h1 className="text-ink bl-enter max-w-2xl text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
        This page took a detour
      </h1>
      <p className="text-body bl-enter max-w-lg text-lg">
        The link may be old or the page may have moved. Here are some good places to pick up from.
      </p>
      <div className="bl-enter flex flex-wrap justify-center gap-3">
        <LinkButton className="rounded-xl" href="/">
          <ArrowLeft height={16} width={16} /> Back to home
        </LinkButton>
        <LinkButton className="rounded-xl" href="/free-audit/" variant="outline">
          Get a free audit <ArrowRight height={16} width={16} />
        </LinkButton>
      </div>
      <nav
        aria-label="Popular pages"
        className="bl-enter mt-6 flex max-w-2xl flex-wrap justify-center gap-2"
      >
        {[...servicesMenu, ...quick].map((l) => (
          <a
            key={l.href}
            className="text-body rounded-full border border-black/10 bg-white px-4 py-1.5 text-sm font-medium transition-colors hover:border-accent/30 hover:text-accent"
            href={l.href}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </Container>
  </section>
);

export default NotFound;
