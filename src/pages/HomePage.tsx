import AboutSection from "../components/AboutSection";
import { Header } from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import { HomeSections } from "../components/HomeSections";
import Seo from "../components/Seo";
import { useLocale } from "../context/LocaleContext";

export default function HomePage(): JSX.Element {
  const { t } = useLocale();
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Seo
        title={t.meta.homeTitle}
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
      <AboutSection />
      <HomeSections />
      <Footer />
    </main>
  );
}
