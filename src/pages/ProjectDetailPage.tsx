import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import CodeSnippet from "../components/CodeSnippet";
import Footer from "../components/Footer";
import KafkaFlowDiagram from "../components/KafkaFlowDiagram";
import { Header } from "../components/Header";
import Seo from "../components/Seo";
import { useLocale } from "../context/LocaleContext";
import { projectBySlug } from "../data/portfolio";
import { tx } from "../i18n";

export default function ProjectDetailPage(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLocale();
  const project = slug ? projectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-screen bg-paper px-4 pt-28 text-ink sm:px-6">
        <Header />
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-semibold sm:text-4xl">{t.notFound.title}</h1>
          <p className="mt-4 text-muted">{t.notFound.text}</p>
          <Link to="/portfolio" className="mt-6 inline-flex min-h-11 items-center text-accentText">
            {t.notFound.cta}
          </Link>
        </div>
        <Footer withHomeLink />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper px-4 pt-28 text-ink sm:px-6">
      <Seo
        title={`${tx(locale, project.name)} · ${t.meta.portfolioTitle}`}
        description={tx(locale, project.summary)}
        path={`/projects/${project.slug}`}
      />
      <Header />
      <article className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-wide text-accent">{t.portfolio.eyebrow}</p>
        <h1 className="mt-3 break-words font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold tracking-tight">
          {tx(locale, project.name)}
        </h1>
        <p className="mt-6 text-base text-muted sm:text-lg">{tx(locale, project.summary)}</p>

        {project.architecture?.length ? (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold">{t.portfolio.architecture}</h2>
            <ul className="mt-4 space-y-2 text-muted">
              {project.architecture.map((item) => (
                <li key={tx(locale, item)} className="border-l-2 border-accent pl-3">
                  {tx(locale, item)}
                </li>
              ))}
            </ul>
            <KafkaFlowDiagram />
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{t.portfolio.stack}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full border border-line px-4 py-2 text-sm text-muted">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{t.portfolio.outcomes}</h2>
          <ul className="mt-4 space-y-2 text-muted">
            {project.outcomes.map((item) => (
              <li key={tx(locale, item)} className="border-l-2 border-accent pl-3">{tx(locale, item)}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">{t.portfolio.team}</h2>
          <p className="mt-4 text-muted">{project.teamNote ? tx(locale, project.teamNote) : ""}</p>
        </section>

        {project.snippet ? <CodeSnippet code={project.snippet} /> : null}

        <Link to="/portfolio" className="mt-10 inline-flex min-h-11 items-center text-accentText">
          {t.portfolio.back}
        </Link>
      </article>
      <Footer withHomeLink />
    </main>
  );
}
