import { useParams, Link } from "react-router-dom";
import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { PageIntro, SectionHeading, ButtonLink } from "../components/ui";
import { projectBySlug } from "../data/portfolio";
import { useLocale } from "../context/LocaleContext";
import { tx } from "../i18n";

export default function BrandProjectPage(): JSX.Element {
  const { slug } = useParams();
  const { locale, t } = useLocale();
  const project = slug ? projectBySlug(slug) : undefined;

  if (!project) {
    return (
      <main className="min-h-screen bg-paper text-ink">
        <Header />
        <div className="mx-auto max-w-page px-4 py-32 sm:px-6">
          <h1 className="font-display text-4xl font-semibold">{t.notFound.title}</h1>
          <Link to="/portfolio" className="mt-6 inline-flex min-h-11 items-center font-semibold text-accentText">{t.portfolio.back}</Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo title={`${tx(locale, project.name)} · ${t.meta.portfolioTitle}`} description={tx(locale, project.summary)} path={`/portfolio/${project.slug}`} />
      <Header />
      <article className="mx-auto max-w-page px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <PageIntro eyebrow={tx(locale, project.category)} title={tx(locale, project.name)} text={tx(locale, project.summary)} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <CaseBlock title={t.portfolio.problem} text={tx(locale, project.problem)} />
          <CaseBlock title={t.portfolio.solution} text={tx(locale, project.solution)} />
          <CaseBlock title={t.portfolio.outcomes} items={project.outcomes.map((item) => tx(locale, item))} />
        </div>
        {project.architecture?.length ? (
          <section className="mt-10">
            <SectionHeading eyebrow={t.portfolio.architecture} title={t.portfolio.solution} />
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.architecture.map((item) => (
                <li key={tx(locale, item)} className="rounded-2xl border border-line px-4 py-3 text-sm text-muted">
                  {tx(locale, item)}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <section className="mt-10 rounded-3xl border border-line bg-elevated p-5 sm:p-7">
          <h2 className="font-display text-2xl font-semibold">{t.portfolio.stack}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => <span key={item} className="rounded-full border border-line px-3 py-2 text-sm">{item}</span>)}
          </div>
          {project.teamNote ? <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{tx(locale, project.teamNote)}</p> : null}
        </section>
        <ButtonLink to="/portfolio" variant="text">{t.portfolio.back}</ButtonLink>
      </article>
      <Footer />
    </main>
  );
}

function CaseBlock({ title, text, items }: { title: string; text?: string; items?: string[] }): JSX.Element {
  return (
    <article className="rounded-3xl border border-line bg-elevated p-5 sm:p-6">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      {text ? <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p> : null}
      {items ? <ul className="mt-3 space-y-2 text-sm text-muted">{items.map((item) => <li key={item} className="border-t border-line pt-2">{item}</li>)}</ul> : null}
    </article>
  );
}
