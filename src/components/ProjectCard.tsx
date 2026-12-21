import { Link } from "react-router-dom";
import type { Project } from "../data/portfolio";
import { useLocale } from "../context/LocaleContext";
import { tx } from "../i18n";
import { PhotoFrame } from "./PhotoFrame";

export function ProjectCard({ project }: { project: Project }): JSX.Element {
  const { locale, t } = useLocale();

  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-elevated shadow-none transition hover:-translate-y-0.5 hover:border-accent hover:shadow-lift"
    >
      <PhotoFrame id={project.photo} showCaption={false} className="[&_div]:rounded-none [&_div]:border-0" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">{tx(locale, project.category)}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">{tx(locale, project.name)}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{tx(locale, project.summary)}</p>
        <p className="mt-4 text-sm leading-relaxed">
          <span className="font-semibold">{t.portfolio.problem}. </span>
          {tx(locale, project.problem)}
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          <span className="font-semibold">{t.portfolio.solution}. </span>
          {tx(locale, project.solution)}
        </p>
        <span className="mt-5 text-sm font-semibold text-accentText">{t.portfolio.viewCase}</span>
      </div>
    </Link>
  );
}
