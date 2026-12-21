import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { PageIntro } from "../components/ui";
import { useLocale } from "../context/LocaleContext";
import { site } from "../data/site";

export default function LegalPage(): JSX.Element {
  const { t } = useLocale();
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo title={t.meta.legalTitle} description={t.meta.legalDescription} path="/aviso-legal" />
      <Header />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <PageIntro eyebrow={t.meta.legalTitle} title={t.meta.legalTitle} text={t.legal.intro} />
        <dl className="mt-10 grid gap-3 rounded-3xl border border-line p-5 sm:grid-cols-2">
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">{t.legal.owner}</dt><dd className="mt-1 font-medium">{site.name}</dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">{t.legal.brand}</dt><dd className="mt-1 font-medium">{site.brand}</dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">{t.legal.email}</dt><dd className="mt-1"><a className="font-medium text-accentText underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">{t.legal.site}</dt><dd className="mt-1 font-medium">{site.domain}</dd></div>
        </dl>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <section className="rounded-3xl border border-line p-5">
            <h2 className="font-display text-xl font-semibold">{t.legal.useTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t.legal.useBody}</p>
          </section>
          <section className="rounded-3xl border border-line p-5">
            <h2 className="font-display text-xl font-semibold">{t.legal.liabilityTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t.legal.liabilityBody}</p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
