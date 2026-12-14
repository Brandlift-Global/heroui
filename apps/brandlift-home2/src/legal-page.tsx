import {Envelope, FileText} from "@gravity-ui/icons";
import {Card} from "@heroui/react";

import {PageHero} from "./kit";
import {MAIL_FALLBACK} from "./mail";
import {Container} from "./ui";

type Doc = {updated: string; toc: readonly {id: string; label: string}[]; html: string};

/** Shared layout for privacy and terms: hero, sticky contents, prose body. */
export const LegalPage = ({doc, lead, title}: {doc: Doc; title: string; lead: string}) => (
  <>
    <PageHero crumbs={[{href: "", label: title}]} eyebrow="Legal" lead={lead} title={title}>
      <p className="bl-enter text-sm font-semibold text-muted">Last updated {doc.updated}</p>
    </PageHero>
    <section className="bg-white py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Card className="rounded-[20px] border border-black/5 bg-[#F8FAFC] p-5 shadow-none">
            <p className="text-ink mb-3 flex items-center gap-2 text-sm font-bold">
              <FileText className="text-accent" height={16} width={16} /> On this page
            </p>
            <nav aria-label="On this page">
              <ol className="flex flex-col gap-1 text-sm">
                {doc.toc.map((t, i) => (
                  <li key={t.id}>
                    <a
                      className="text-body flex gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-white hover:text-accent"
                      href={`#${t.id}`}
                    >
                      <span className="w-5 shrink-0 text-muted tabular-nums">{i + 1}.</span>
                      {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Card>
          <a
            className="text-body mt-4 flex items-center gap-2 px-2 text-sm hover:text-accent"
            data-bl-mail="Legal question"
            href={MAIL_FALLBACK}
          >
            <Envelope height={14} width={14} /> Email us a question
          </a>
        </aside>
        {/* Static copy bundled at build time, not user input. */}
        <div
          dangerouslySetInnerHTML={{__html: doc.html}}
          className="bl-prose bl-legal max-w-[760px]"
        />
      </Container>
    </section>
  </>
);
