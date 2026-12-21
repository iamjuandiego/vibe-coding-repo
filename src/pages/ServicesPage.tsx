import { Header } from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { ContactForm } from "../components/ContactForm";
import { PageIntro, SectionHeading } from "../components/ui";
import { useLocale } from "../context/LocaleContext";
import { isMarker } from "../lib/edit";
import { site } from "../data/site";

export default function ServicesPage(): JSX.Element {
  const { t } = useLocale();

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo
        title={t.meta.servicesTitle}
        description={t.meta.servicesDescription}
        path="/servicios"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "iamjuandiego · servicios web",
          url: "https://iamjuandiego.com/servicios",
          areaServed: "España",
          founder: { "@type": "Person", name: "Juan Diego" }
        }}
      />
      <Header />
      <div className="mx-auto max-w-page px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <PageIntro eyebrow={t.service.eyebrow} title={t.service.title} text={t.service.text} />

        <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.service.steps.map((step, index) => (
            <article key={step.title} className="rounded-3xl border border-line bg-elevated p-5">
              <span className="font-mono text-xs text-accentText">{t.nav.home === "Inicio" ? "PASO" : "STEP"} 0{index + 1}</span>
              <h2 className="mt-3 font-display text-xl font-semibold">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </article>
          ))}
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-line bg-elevated p-5 sm:p-7">
            <SectionHeading eyebrow={t.service.typesTitle} title={t.service.quote} />
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {t.service.types.map((type) => (
                <p key={type} className="rounded-2xl border border-line px-4 py-3 text-sm">{type}</p>
              ))}
            </div>
          </article>
          <article className="rounded-3xl border border-line p-5 sm:p-7">
            <h2 className="font-display text-2xl font-semibold">{t.service.includesTitle}</h2>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              {t.service.includes.map((item) => (
                <li key={item} className="border-t border-line pt-2">{item}</li>
              ))}
            </ul>
            {!isMarker(site.priceFrom) && site.priceFrom ? (
              <p className="mt-6 text-sm"><strong>{t.service.priceLabel}:</strong> {site.priceFrom}</p>
            ) : null}
            {!isMarker(site.leadTime) && site.leadTime ? (
              <p className="mt-2 text-sm"><strong>{t.service.timeLabel}:</strong> {site.leadTime}</p>
            ) : null}
          </article>
        </section>

        <section id="contacto" className="mt-12 grid gap-8 rounded-[2rem] border border-line bg-elevated p-5 sm:p-8 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold">{t.contact.title}</h2>
            <p className="mt-4 text-muted">{t.contact.text}</p>
            <a className="mt-6 inline-flex min-h-11 items-center font-semibold text-accentText underline underline-offset-4" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <ContactForm initialType="web" />
        </section>
      </div>
      <Footer />
    </main>
  );
}
