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
      es: "Retrato de Juan Diego",
      en: "Portrait of Juan Diego"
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
      es: "Autocaravana capuchina vista desde tres cuartos",
      en: "Three-quarter view of an overcab motorhome"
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
      es: "Lateral de una autocaravana capuchina",
      en: "Side view of an overcab motorhome"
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
      es: "Salón y cocina de una autocaravana",
      en: "Motorhome lounge and kitchen"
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
      es: "Cama capuchina",
      en: "Overcab bed"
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
      es: "Compartimento de almacenamiento de una autocaravana",
      en: "Motorhome storage compartment"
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
      es: "Cabina de una autocaravana",
      en: "Motorhome cab"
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
      es: "Persona trabajando con un ordenador portátil",
      en: "Person working on a laptop"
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
      es: "Paisaje de Málaga y naturaleza",
      en: "Málaga landscape and nature"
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
      es: "Estudio de grabación de un podcast",
      en: "Podcast recording studio"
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
      es: "Escritorio con equipo de trabajo",
      en: "Workspace with a computer"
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
