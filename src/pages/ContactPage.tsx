import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { ContactForm } from "../components/ContactForm";
import ContactTerminal from "../components/ContactTerminal";
import { PageIntro } from "../components/ui";
import { useLocale } from "../context/LocaleContext";
import { site } from "../data/site";

export default function ContactPage(): JSX.Element {
  const { t } = useLocale();
  const location = useLocation();
  const initialType = useMemo(() => {
    const type = new URLSearchParams(location.search).get("tipo");
    return type === "web" || type === "colaboracion" || type === "laboral"
      ? type === "colaboracion" ? "collab" : type === "laboral" ? "technical" : "web"
      : "";
  }, [location.search]);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo title={t.meta.contactTitle} description={t.meta.contactDescription} path="/contacto" />
      <Header />
      <div className="mx-auto max-w-page px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <PageIntro eyebrow={t.contact.eyebrow} title={t.contact.title} text={t.contact.text} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.contact.options.map((option) => (
            <article key={option.id} className="rounded-3xl border border-line bg-elevated p-5">
              <h2 className="font-display text-xl font-semibold">{option.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{option.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.72fr]">
          <div className="rounded-[2rem] border border-line bg-elevated p-5 sm:p-8">
            <h2 className="mb-6 font-display text-2xl font-semibold">{t.contact.formTitle}</h2>
            <ContactForm initialType={initialType as "" | "web" | "collab" | "technical"} />
          </div>
          <aside className="rounded-[2rem] border border-line p-5 sm:p-7">
            <h2 className="font-display text-2xl font-semibold">{t.contact.direct}</h2>
            <div className="mt-5 flex flex-col">
              <a className="inline-flex min-h-11 items-center font-semibold text-accentText underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="inline-flex min-h-11 items-center font-medium underline underline-offset-4" href={site.instagram} target="_blank" rel="noreferrer">Instagram · {site.instagramHandle}</a>
              <a className="inline-flex min-h-11 items-center font-medium underline underline-offset-4" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="inline-flex min-h-11 items-center font-medium underline underline-offset-4" href={site.bookUrl} target="_blank" rel="noreferrer">{site.bookTitle}</a>
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="font-display text-lg font-semibold">{t.cv.terminalTitle}</h3>
              <p className="mt-2 text-sm text-muted">{t.cv.terminalNote}</p>
              <ContactTerminal />
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </main>
  );
}
