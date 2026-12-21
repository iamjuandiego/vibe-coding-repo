import { useId } from "react";
import { photoSlots, type PhotoId } from "../data/photos";
import { useLocale } from "../context/LocaleContext";
import { tx } from "../i18n";
import { cx } from "./ui";

export function PhotoFrame({
  id,
  priority = false,
  showCaption = true,
  className
}: {
  id: PhotoId;
  priority?: boolean;
  showCaption?: boolean;
  className?: string;
}): JSX.Element {
  const { locale, t } = useLocale();
  const slot = photoSlots[id];
  const alt = tx(locale, slot.alt);

  return (
    <figure className={cx("min-w-0", className)}>
      <div
        className="relative overflow-hidden rounded-3xl border border-line bg-elevated"
        style={{ aspectRatio: `${slot.width} / ${slot.height}` }}
      >
        {slot.src ? (
          <img
            src={slot.src}
            alt={alt}
            width={slot.width}
            height={slot.height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            className="photo-zoom h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full" role="img" aria-label={t.photos.placeholder}>
            <PhotoArt id={id} />
          </div>
        )}
      </div>
      {showCaption && slot.src ? (
        <figcaption className="mt-2.5 text-sm leading-snug text-muted">
          <span className="text-ink">{tx(locale, slot.caption)}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}

function PhotoArt({ id }: { id: PhotoId }): JSX.Element {
  const raw = useId().replace(/:/g, "");
  const sky = `sky-${raw}`;
  if (id === "portrait") return <PortraitArt />;
  if (id === "working" || id === "techSetup") return <DeskArt setup={id === "techSetup"} />;
  if (id === "malaga") return <CoastArt sky={sky} />;
  if (id === "podcast") return <PodcastArt />;
  if (id === "systems") return <SystemsArt />;
  if (id === "vanInterior") return <InteriorArt />;
  if (id === "vanBed") return <BedArt />;
  if (id === "vanGarage") return <GarageArt />;
  if (id === "vanCabin") return <CabinArt />;
  return <VanArt threeQuarter={id === "vanThreeQuarter"} sky={sky} />;
}

function Sky({ id, night = false }: { id: string; night?: boolean }): JSX.Element {
  return (
    <>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={night ? "#2a241c" : "#f6d7a8"} />
        <stop offset="48%" stopColor={night ? "#6a4a32" : "#e7a15a"} />
        <stop offset="100%" stopColor={night ? "#1c1915" : "#d7c4a4"} />
      </linearGradient>
      <rect width="800" height="520" fill={`url(#${id})`} />
      <path d="M0 360 C140 330 220 390 360 350 C520 304 620 380 800 340 V520 H0 Z" fill="#2f4a38" opacity="0.45" />
      <path d="M0 410 C180 380 320 440 520 400 C660 376 720 410 800 390 V520 H0 Z" fill="#8c6a45" opacity="0.35" />
      <rect y="448" width="800" height="72" fill="#2a241c" />
      <path d="M0 478 H800" stroke="#e8924a" strokeWidth="4" strokeDasharray="18 16" />
    </>
  );
}

function VanArt({ threeQuarter, sky }: { threeQuarter: boolean; sky: string }): JSX.Element {
  return (
    <svg viewBox="0 0 800 520" className="photo-zoom h-full w-full" aria-hidden="true">
      <Sky id={sky} />
      <ellipse cx="410" cy="438" rx="270" ry="16" fill="#1c1915" opacity="0.2" />
      {threeQuarter ? (
        <path d="M132 330 L108 352 V412 H150 V330 Z" fill="#efe4d4" stroke="#1c1915" strokeWidth="3" />
      ) : null}
      <path
        d="M150 412 V324 Q150 286 196 278 L250 270 L300 206 H618 Q668 206 674 258 V412 Z"
        fill="#f7f1e6"
        stroke="#1c1915"
        strokeWidth="3"
      />
      <path d="M308 214 H608 Q640 214 646 246 V278 H300 Z" fill="#234233" />
      <path d="M168 324 H246 V392 H168 Z" fill="#c9ddd6" stroke="#1c1915" strokeWidth="2.5" />
      <rect x="328" y="292" width="78" height="54" rx="3" fill="#c9ddd6" stroke="#1c1915" strokeWidth="2.5" />
      <rect x="420" y="292" width="78" height="54" rx="3" fill="#c9ddd6" stroke="#1c1915" strokeWidth="2.5" />
      <rect x="512" y="292" width="78" height="54" rx="3" fill="#c9ddd6" stroke="#1c1915" strokeWidth="2.5" />
      <path d="M246 270 V412" stroke="#1c1915" strokeWidth="2.5" />
      <path d="M250 356 H674" stroke="#c26220" strokeWidth="10" />
      <circle cx="250" cy="414" r="30" fill="#1c1915" />
      <circle cx="250" cy="414" r="12" fill="#e8924a" />
      <circle cx="575" cy="414" r="30" fill="#1c1915" />
      <circle cx="575" cy="414" r="12" fill="#e8924a" />
    </svg>
  );
}

function PortraitArt(): JSX.Element {
  return (
    <svg viewBox="0 0 640 800" className="photo-zoom h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="portrait-background" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e9c29a" />
          <stop offset="1" stopColor="#8c5836" />
        </linearGradient>
        <linearGradient id="portrait-shape" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#52483f" />
          <stop offset="1" stopColor="#292621" />
        </linearGradient>
      </defs>
      <rect width="640" height="800" fill="url(#portrait-background)" />
      <circle cx="510" cy="150" r="170" fill="#fff6ea" opacity=".3" />
      <path d="M75 800c18-170 99-259 245-259s227 89 245 259H75Z" fill="url(#portrait-shape)" />
      <ellipse cx="320" cy="344" rx="126" ry="155" fill="#b88765" />
      <path d="M193 340c-14-123 29-205 131-205 108 0 151 81 126 210-28-18-43-47-51-85-59 31-123 39-205 32Z" fill="#342b25" />
      <path d="M220 479c32 35 65 52 100 52s68-17 100-52v63c-27 40-60 61-100 61s-73-21-100-61v-63Z" fill="#a87858" />
    </svg>
  );
}

function DeskArt({ setup }: { setup: boolean }): JSX.Element {
  return (
    <svg viewBox="0 0 800 520" className="photo-zoom h-full w-full" aria-hidden="true">
      <rect width="800" height="520" fill="#f3eadf" />
      <rect x="0" y="0" width="800" height="250" fill="#234233" />
      <rect x="80" y="40" width="280" height="170" rx="8" fill="#f6d7a8" />
      <rect x="430" y="70" width="90" height="140" rx="8" fill="#2f4a38" />
      <rect x="40" y="300" width="720" height="28" rx="6" fill="#8c6a45" />
      <rect x="180" y="210" width="300" height="180" rx="12" fill="#1c1915" />
      <rect x="198" y="226" width="264" height="140" rx="4" fill="#f7f1e6" />
      <path d="M220 258 H440 M220 286 H400 M220 314 H360" stroke="#c26220" strokeWidth="6" />
      {setup ? <rect x="560" y="180" width="70" height="120" rx="8" fill="#1c1915" /> : null}
      <ellipse cx="620" cy="250" rx="36" ry="14" fill="#2f4a38" />
    </svg>
  );
}

function CoastArt({ sky }: { sky: string }): JSX.Element {
  return (
    <svg viewBox="0 0 800 520" className="photo-zoom h-full w-full" aria-hidden="true">
      <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f6d7a8" />
        <stop offset="100%" stopColor="#e7a15a" />
      </linearGradient>
      <rect width="800" height="520" fill={`url(#${sky})`} />
      <path d="M0 280 C120 240 180 320 300 300 C430 276 470 210 620 250 C700 270 760 240 800 230 V520 H0 Z" fill="#234233" />
      <path d="M0 360 C160 330 240 400 420 370 C560 346 680 390 800 360 V520 H0 Z" fill="#1f6f86" opacity="0.8" />
      <circle cx="640" cy="120" r="42" fill="#fff6e8" opacity="0.85" />
    </svg>
  );
}

function PodcastArt(): JSX.Element {
  return (
    <svg viewBox="0 0 800 520" className="photo-zoom h-full w-full" aria-hidden="true">
      <rect width="800" height="520" fill="#2a221c" />
      <circle cx="250" cy="210" r="70" fill="#3d332b" />
      <circle cx="550" cy="210" r="70" fill="#3d332b" />
      <rect x="232" y="250" width="16" height="120" fill="#e7d7c2" />
      <rect x="532" y="250" width="16" height="120" fill="#e7d7c2" />
      <rect x="214" y="188" width="52" height="70" rx="26" fill="#c26220" />
      <rect x="514" y="188" width="52" height="70" rx="26" fill="#e8924a" />
      <rect x="160" y="390" width="480" height="18" rx="6" fill="#8c6a45" />
    </svg>
  );
}

function SystemsArt(): JSX.Element {
  return (
    <svg viewBox="0 0 800 500" className="photo-zoom h-full w-full" aria-hidden="true">
      <rect width="800" height="500" fill="#f7f1e6" />
      <path d="M40 250 H760" stroke="#c26220" strokeWidth="3" strokeDasharray="8 10" />
      <rect x="70" y="175" width="150" height="150" rx="28" fill="#234233" />
      <rect x="325" y="175" width="150" height="150" rx="28" fill="#1c1915" />
      <rect x="580" y="175" width="150" height="150" rx="28" fill="#c26220" />
      <circle cx="145" cy="250" r="18" fill="#f6d7a8" />
      <circle cx="400" cy="250" r="18" fill="#e8924a" />
      <circle cx="655" cy="250" r="18" fill="#2a1608" />
    </svg>
  );
}

function InteriorArt(): JSX.Element {
  return (
    <svg viewBox="0 0 800 520" className="photo-zoom h-full w-full" aria-hidden="true">
      <rect width="800" height="520" fill="#f4ecdf" />
      <rect x="40" y="40" width="250" height="160" rx="8" fill="#c9ddd6" />
      <rect x="430" y="70" width="320" height="200" rx="12" fill="#234233" />
      <rect x="460" y="110" width="110" height="70" fill="#e7d7c2" />
      <rect x="40" y="340" width="360" height="120" rx="16" fill="#8c6a45" />
      <rect x="150" y="280" width="140" height="70" rx="8" fill="#1c1915" />
      <rect x="520" y="360" width="200" height="16" fill="#c26220" />
    </svg>
  );
}

function BedArt(): JSX.Element {
  return (
    <svg viewBox="0 0 800 520" className="photo-zoom h-full w-full" aria-hidden="true">
      <rect width="800" height="520" fill="#2a241c" />
      <path d="M80 360 Q400 80 720 360 V460 H80 Z" fill="#f4ecdf" />
      <rect x="160" y="250" width="480" height="120" rx="40" fill="#e7d3bc" />
      <rect x="190" y="220" width="160" height="70" rx="20" fill="#fffaf3" />
      <rect x="520" y="150" width="120" height="70" rx="8" fill="#c9ddd6" />
    </svg>
  );
}

function GarageArt(): JSX.Element {
  return (
    <svg viewBox="0 0 800 520" className="photo-zoom h-full w-full" aria-hidden="true">
      <rect width="800" height="520" fill="#e7dccb" />
      <rect x="180" y="70" width="440" height="380" rx="12" fill="#f7f1e6" stroke="#1c1915" strokeWidth="4" />
      <path d="M400 70 V450" stroke="#1c1915" strokeWidth="4" />
      <rect x="230" y="280" width="120" height="80" rx="8" fill="#8c6a45" />
      <rect x="450" y="250" width="120" height="110" rx="8" fill="#234233" />
    </svg>
  );
}

function CabinArt(): JSX.Element {
  return (
    <svg viewBox="0 0 800 520" className="photo-zoom h-full w-full" aria-hidden="true">
      <rect width="800" height="520" fill="#24342c" />
      <path d="M80 120 H720 V300 H80 Z" fill="#9ec3c9" />
      <circle cx="400" cy="360" r="90" fill="#1c1915" />
      <circle cx="400" cy="360" r="46" fill="none" stroke="#e8924a" strokeWidth="8" />
      <rect x="120" y="390" width="180" height="70" rx="16" fill="#3a3128" />
      <rect x="500" y="390" width="180" height="70" rx="16" fill="#3a3128" />
    </svg>
  );
}
