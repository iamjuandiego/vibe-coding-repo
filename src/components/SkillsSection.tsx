import { skills } from "../data/skills";
import { useLocale } from "../context/LocaleContext";

export default function SkillsSection(): JSX.Element {
  const { locale } = useLocale();
  return (
    <section className="section-anchor mx-auto max-w-page px-4 py-16 sm:px-6">
      <h2 className="font-display text-3xl font-semibold">{locale === "es" ? "Experiencia técnica" : "Technical experience"}</h2>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {skills.map((skill) => (
          <article key={skill.name} className="rounded-2xl border border-line bg-elevated p-4">
            <p className="text-sm font-semibold">{skill.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
