import { caravanSteps } from "../data/caravan";
import { useLocale } from "../context/LocaleContext";
import { cx } from "./ui";

export function ProgressTrail(): JSX.Element {
  const { t } = useLocale();

  return (
    <div>
      <h3 className="font-display text-2xl font-semibold">{t.caravan.progressTitle}</h3>
      <p className="mt-2 text-sm text-muted">{t.caravan.statusNote}</p>
      <ol className="relative mt-6 grid gap-4 sm:grid-cols-5">
        <span className="absolute left-3 right-3 top-3 hidden h-px bg-line sm:block" aria-hidden="true" />
        {caravanSteps.map((step) => (
          <li key={step.id} className="relative flex gap-3 sm:flex-col sm:gap-3">
            <span
              className={cx(
                "relative z-10 mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 sm:mt-0",
                step.state === "done" && "border-forest bg-forest",
                step.state === "current" && "border-accent bg-accent",
                step.state === "upcoming" && "border-line bg-paper"
              )}
              aria-hidden="true"
            />
            <div>
              <p className="font-medium leading-tight">{t.caravan.steps[step.id]}</p>
              <p className="text-xs text-muted">{t.caravan.states[step.state]}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
