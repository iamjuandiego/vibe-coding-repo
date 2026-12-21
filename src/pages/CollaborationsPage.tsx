import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { PageIntro, ButtonLink, SectionHeading } from "../components/ui";
import { useLocale } from "../context/LocaleContext";
import { site } from "../data/site";

export default function CollaborationsPage(): JSX.Element {
  const { t } = useLocale();

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo
        title={t.meta.collaborationsTitle}
        description={t.meta.collaborationsDescription}
        path="/colaboremos"
      />
      <Header />
      <div className="mx-auto max-w-page px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-36">
        <PageIntro eyebrow={t.content.eyebrow} title={t.content.title} text={t.content.text} />

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-line bg-elevated p-5 sm:p-7">
            <h2 className="font-display text-xl font-semibold">{t.content.themesTitle}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {t.content.themes.map((theme) => (
                <span key={theme} className="rounded-full border border-line px-3 py-2 text-sm text-muted">{theme}</span>
              ))}
            </div>
          </article>
          <article className="rounded-3xl border border-line bg-elevated p-5 sm:p-7">
            <h2 className="font-display text-xl font-semibold">{t.content.proofTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              {t.content.proofs.map((proof) => <li key={proof} className="border-t border-line pt-3">{proof}</li>)}
            </ul>
          </article>
        </section>

        <section className="mt-10">
          <SectionHeading eyebrow={t.content.formatsTitle} title={t.content.formatsTitle} />
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.content.formats.map((format) => (
              <article key={format.title} className="rounded-2xl border border-line p-4">
                <h3 className="font-semibold">{format.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{format.text}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink to="/contacto?tipo=colaboracion">{t.content.cta}</ButtonLink>
          <a className="inline-flex min-h-11 items-center font-semibold text-accentText underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <p className="mt-4 max-w-2xl text-sm text-muted">{t.content.disclaimer}</p>
      </div>
      <Footer />
    </main>
  );
}
