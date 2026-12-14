import {ArrowLeft, ArrowRight, CircleCheck} from "@gravity-ui/icons";
import {Breadcrumbs, Card} from "@heroui/react";

import {CtaBanner, Section} from "../kit";
import {Container, LinkButton} from "../ui";
import {WpSlot} from "../wp";

/** Single post: WordPress fills title, meta, image, body and related posts. */
const Post = () => (
  <>
    <article>
      <header className="relative isolate overflow-hidden bg-[#F8FAFC]">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="bl-grid-bg absolute inset-0" />
          <div className="bl-orb top-[-40%] left-[10%] size-[420px] bg-violet-300" />
        </div>
        <Container className="flex max-w-4xl flex-col items-center gap-5 pt-12 pb-14 text-center sm:pt-16">
          <Breadcrumbs className="bl-enter text-sm">
            <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
            <Breadcrumbs.Item href="/blog/">Blog</Breadcrumbs.Item>
          </Breadcrumbs>
          <WpSlot
            as="div"
            className="bl-enter flex flex-wrap justify-center gap-2"
            name="post-cats"
          />
          <WpSlot
            as="h1"
            className="bl-enter text-ink text-[2.2rem] leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-[3.2rem]"
            name="post-title"
          />
          <WpSlot
            as="p"
            className="bl-enter flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted"
            name="post-meta"
          />
        </Container>
      </header>

      <Container className="max-w-6xl">
        <WpSlot className="relative -mt-2 mb-12 empty:hidden" name="post-image" />
        <div className="grid gap-12 pb-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <WpSlot className="bl-prose mx-auto w-full max-w-[720px] pt-4" name="post-content" />
          <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
            <Card className="overflow-hidden rounded-[24px] border-0 bg-[linear-gradient(145deg,#1e1452,#4326a0_60%,#6440e8)] p-6 text-white">
              <p className="text-xs font-bold tracking-[0.12em] text-violet-200 uppercase">
                Free growth audit
              </p>
              <p className="font-display mt-2 text-xl leading-snug font-extrabold">
                See how your business stacks up
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-white/85">
                {["Website & UX review", "SEO & AI visibility", "Automation map"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CircleCheck className="text-emerald-300" height={14} width={14} />
                    {t}
                  </li>
                ))}
              </ul>
              <LinkButton
                className="!text-ink mt-5 w-full rounded-xl !bg-white !bg-none"
                href="/free-audit/"
              >
                Get my free audit <ArrowRight height={14} width={14} />
              </LinkButton>
            </Card>
            <LinkButton className="rounded-xl" href="/blog/" variant="outline">
              <ArrowLeft height={14} width={14} /> All articles
            </LinkButton>
          </aside>
        </div>
      </Container>
    </article>

    <Section tone="soft">
      <h2 className="text-ink mb-8 text-2xl font-extrabold sm:text-3xl">Keep reading</h2>
      <WpSlot className="bl-post-grid" name="post-related" />
    </Section>

    <CtaBanner
      lead="Book a free strategy call and get a custom growth plan for your brand, website, and workflows."
      title="Ready to put this into practice?"
    />
  </>
);

export default Post;
