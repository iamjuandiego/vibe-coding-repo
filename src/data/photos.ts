export type PhotoId =
  | "portrait"
  | "vanThreeQuarter"
  | "vanSide"
  | "vanInterior"
  | "vanBed"
  | "vanGarage"
  | "vanCabin"
  | "working"
  | "malaga"
  | "podcast"
  | "techSetup"
  | "systems";

export interface PhotoSlot {
  src: string;
  width: number;
  height: number;
  /** Tamaño de exportación recomendado al sustituir el marcador. */
  recommended: string;
  alt: { es: string; en: string };
  caption: { es: string; en: string };
  /** Referencias consultadas. No están incrustadas: no hay licencia comercial confirmada. */
  references: { label: string; url: string }[];
}

const vanReferences = [
  {
    label: "Ficha McLouis Tandy 621 (2012), Camping-car.com",
    url: "https://www.camping-car.com/fiches-techniques/17368-mclouis-tandy-621-fiat-ducato-23-130-multijet-ii-2012/"
  },
  {
    label: "Ficha McLouis Tandy 621 (2011), Camping-car.com",
    url: "https://www.camping-car.com/fiches-techniques/17500-mclouis-tandy-621-fiat-ducato-23-130-multijet-2011/"
  },
  {
    label: "McLouis, gama actual. La serie Tandy ya no aparece en el catálogo vigente",
    url: "https://www.mclouis.com/es/"
  },
  {
    label: "Índice de fichas McLouis. M700 figura como modelo de 2011, aparte de otras series",
    url: "https://ronpoin.fr/fiche-technique/mclouis"
  }
];

/**
 * Para usar una foto real, guarda el archivo en public/photos/
 * y pon la ruta en `src`, por ejemplo "/photos/portrait.jpg".
 * Déjalo vacío para mantener el marcador.
 */
export const photoSlots: Record<PhotoId, PhotoSlot> = {
  portrait: {
    src: "",
    width: 1600,
    height: 2000,
    recommended: "1600×2000 px",
    alt: {
      es: "Marcador de retrato de Juan Diego. Sustituir por una foto real, en blanco y negro o trabajando.",
      en: "Placeholder for a portrait of Juan Diego. Replace with a real photo, black and white or at work."
    },
    caption: {
      es: "Retrato · foto real pendiente",
      en: "Portrait · real photo pending"
    },
    references: []
  },
  vanThreeQuarter: {
    src: "",
    width: 2000,
    height: 1400,
    recommended: "2000×1400 px",
    alt: {
      es: "Marcador ilustrado, no una foto, de una autocaravana capuchina. Sustituir por el exterior a tres cuartos de la McLouis Tandy 621 M700 capuchina.",
      en: "Illustrated placeholder, not a photo, of an overcab motorhome. Replace with a three-quarter exterior of the McLouis Tandy 621 M700 overcab."
    },
    caption: {
      es: "Exterior tres cuartos · McLouis Tandy 621 M700 capuchina",
      en: "Three-quarter exterior · McLouis Tandy 621 M700 overcab"
    },
    references: vanReferences
  },
  vanSide: {
    src: "",
    width: 2000,
    height: 1100,
    recommended: "2000×1100 px",
    alt: {
      es: "Marcador ilustrado del lateral de una capuchina. Sustituir por el lateral completo de la McLouis Tandy 621 M700 capuchina.",
      en: "Illustrated placeholder of an overcab side view. Replace with the full side of the McLouis Tandy 621 M700 overcab."
    },
    caption: {
      es: "Lateral completo · McLouis Tandy 621 M700 capuchina",
      en: "Full side · McLouis Tandy 621 M700 overcab"
    },
    references: vanReferences
  },
  vanInterior: {
    src: "",
    width: 1800,
    height: 1200,
    recommended: "1800×1200 px",
    alt: {
      es: "Marcador del salón y la cocina. Sustituir por el interior real de la McLouis Tandy 621 M700 capuchina, aunque siga en preparación.",
      en: "Placeholder of the lounge and kitchen. Replace with the real interior of the McLouis Tandy 621 M700 overcab, even if it is still being prepared."
    },
    caption: {
      es: "Salón y cocina · McLouis Tandy 621 M700 capuchina",
      en: "Lounge and kitchen · McLouis Tandy 621 M700 overcab"
    },
    references: vanReferences
  },
  vanBed: {
    src: "",
    width: 1600,
    height: 1200,
    recommended: "1600×1200 px",
    alt: {
      es: "Marcador de la cama capuchina. Sustituir por una foto real de la cama de la McLouis Tandy 621 M700.",
      en: "Placeholder of the overcab bed. Replace with a real photo of the bed in the McLouis Tandy 621 M700."
    },
    caption: {
      es: "Cama capuchina · McLouis Tandy 621 M700",
      en: "Overcab bed · McLouis Tandy 621 M700"
    },
    references: vanReferences
  },
  vanGarage: {
    src: "",
    width: 1600,
    height: 1200,
    recommended: "1600×1200 px",
    alt: {
      es: "Marcador del garaje o almacenamiento trasero. Sustituir por una foto real de la McLouis Tandy 621 M700 capuchina.",
      en: "Placeholder of the rear garage or storage. Replace with a real photo of the McLouis Tandy 621 M700 overcab."
    },
    caption: {
      es: "Garaje y almacenamiento · McLouis Tandy 621 M700 capuchina",
      en: "Garage and storage · McLouis Tandy 621 M700 overcab"
    },
    references: vanReferences
  },
  vanCabin: {
    src: "",
    width: 1600,
    height: 1200,
    recommended: "1600×1200 px",
    alt: {
      es: "Marcador de la cabina. Sustituir por un detalle real de la cabina de la McLouis Tandy 621 M700 capuchina.",
      en: "Cabin placeholder. Replace with a real cabin detail of the McLouis Tandy 621 M700 overcab."
    },
    caption: {
      es: "Cabina · McLouis Tandy 621 M700 capuchina",
      en: "Cabin · McLouis Tandy 621 M700 overcab"
    },
    references: vanReferences
  },
  working: {
    src: "",
    width: 1800,
    height: 1200,
    recommended: "1800×1200 px",
    alt: {
      es: "Marcador de Juan Diego trabajando con el portátil. Sustituir por una foto real, sin que aparezca su hijo.",
      en: "Placeholder of Juan Diego working on a laptop. Replace with a real photo, without his son in frame."
    },
    caption: {
      es: "Trabajando con el portátil · foto real pendiente",
      en: "Working on the laptop · real photo pending"
    },
    references: []
  },
  malaga: {
    src: "",
    width: 1800,
    height: 1200,
    recommended: "1800×1200 px",
    alt: {
      es: "Marcador de paisaje de Málaga o naturaleza. Sustituir por una foto real de un lugar que represente los viajes.",
      en: "Placeholder of Málaga or a natural landscape. Replace with a real photo of a place that stands in for the trips."
    },
    caption: {
      es: "Málaga y naturaleza · foto real pendiente",
      en: "Málaga and nature · real photo pending"
    },
    references: []
  },
  podcast: {
    src: "",
    width: 1800,
    height: 1200,
    recommended: "1800×1200 px",
    alt: {
      es: "Marcador del SPICY Podcast. Sustituir por una foto real donde se reconozca a Juan Diego y a Willyrex.",
      en: "Placeholder for SPICY Podcast. Replace with a real photo where Juan Diego and Willyrex are recognizable."
    },
    caption: {
      es: "SPICY Podcast · foto con Willyrex pendiente",
      en: "SPICY Podcast · photo with Willyrex pending"
    },
    references: []
  },
  techSetup: {
    src: "",
    width: 1800,
    height: 1200,
    recommended: "1800×1200 px",
    alt: {
      es: "Marcador del setup técnico. Sustituir por una foto real del escritorio o del equipo de trabajo.",
      en: "Placeholder of the tech setup. Replace with a real photo of the desk or work kit."
    },
    caption: {
      es: "Setup tech · foto real pendiente",
      en: "Tech setup · real photo pending"
    },
    references: []
  },
  systems: {
    src: "",
    width: 1600,
    height: 1000,
    recommended: "1600×1000 px",
    alt: {
      es: "Diagrama abstracto de un servicio backend. No representa un sistema real ni contiene datos.",
      en: "Abstract diagram of a backend service. It does not depict a real system and contains no data."
    },
    caption: {
      es: "Esquema de sistema · sin datos sensibles",
      en: "System sketch · no sensitive data"
    },
    references: []
  }
};

export const homeGallery: PhotoId[] = ["portrait", "vanThreeQuarter", "vanInterior", "working", "malaga", "podcast"];

export const caravanGallery: PhotoId[] = ["vanThreeQuarter", "vanSide", "vanInterior", "vanBed", "vanGarage", "vanCabin"];
