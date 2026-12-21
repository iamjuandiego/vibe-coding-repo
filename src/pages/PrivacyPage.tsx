import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { PageIntro } from "../components/ui";
import { useLocale } from "../context/LocaleContext";
import { site } from "../data/site";

export default function PrivacyPage(): JSX.Element {
  const { t } = useLocale();
  const blocks = [
    [t.privacy.controllerTitle, t.privacy.controllerBody],
    [t.privacy.dataTitle, t.privacy.dataBody],
    [t.privacy.purposeTitle, t.privacy.purposeBody],
    [t.privacy.basisTitle, t.privacy.basisBody],
    [t.privacy.retentionTitle, t.privacy.retentionBody],
    [t.privacy.recipientsTitle, t.privacy.recipientsBody],
    [t.privacy.rightsTitle, t.privacy.rightsBody],
    [t.privacy.cookiesTitle, t.privacy.cookiesBody]
  ] as const;

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo title={t.meta.privacyTitle} description={t.meta.privacyDescription} path="/privacidad" />
      <Header />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <PageIntro eyebrow={t.meta.privacyTitle} title={t.meta.privacyTitle} text={t.privacy.intro} />
        <div className="mt-10 space-y-4">
          {blocks.map(([title, body]) => (
            <section key={title} className="rounded-3xl border border-line p-5">
              <h2 className="font-display text-xl font-semibold">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
            </section>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">{t.form.email}: <a className="font-semibold text-accentText underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
      <Footer />
    </main>
  );
}
