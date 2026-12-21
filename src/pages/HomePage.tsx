import AboutSection from "../components/AboutSection";
import ContactTerminal from "../components/ContactTerminal";
import { Header } from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import { ProfessionalSections } from "../components/ProfessionalSections";
import Seo from "../components/Seo";
import { useLocale } from "../context/LocaleContext";
import { ContactForm } from "../components/ContactForm";
import { SectionHeading } from "../components/ui";

export default function HomePage(): JSX.Element {
  const { locale, t } = useLocale();
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo
        title={locale === "es" ? t.meta.homeTitle : t.meta.homeTitle}
        description={t.meta.homeDescription}
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Juan Diego",
          url: "https://iamjuandiego.com",
          jobTitle: "Senior Backend Engineer",
          address: { "@type": "PostalAddress", addressLocality: "Málaga", addressCountry: "ES" },
          sameAs: ["https://instagram.com/iamjuandiego", "https://linkedin.com/in/iamjuandiego"]
        }}
      />
      <Header />
      <HeroSection />
      <ProfessionalSections />
      <AboutSection />
      <section id="contact" className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} text={t.contact.text} />
            <a className="mt-6 inline-flex min-h-11 items-center font-semibold text-accentText underline underline-offset-4" href="mailto:hola@iamjuandiego.com">
              hola@iamjuandiego.com
            </a>
          </div>
          <div className="rounded-3xl border border-line bg-elevated p-5 sm:p-7">
            <h2 className="mb-6 font-display text-2xl font-semibold">{t.contact.formTitle}</h2>
            <ContactForm />
            <div className="mt-8 border-t border-line pt-6">
              <ContactTerminal />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
