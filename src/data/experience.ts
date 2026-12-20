export interface Localized {
  es: string;
  en: string;
}

export interface ExperienceRole {
  period: Localized;
  title: string;
  company: string;
  summary: Localized;
  chapters?: { title: Localized; points: Localized[] }[];
  points?: Localized[];
}

/**
 * Los nombres de empleador se muestran solo en /cv.
 * El cliente bancario no se nombra: si quieres hacerlo, escríbelo tú en `summary`.
 */
export const experience: ExperienceRole[] = [
  {
    period: { es: "2022 — actualidad", en: "2022 — present" },
    title: "Senior Backend Engineer",
    company: "Babel",
    summary: {
      es: "Backend en un entorno bancario. El trabajo es de equipo: microservicios en producción, fiabilidad y respuesta a incidentes.",
      en: "Backend work in a banking environment. It is team work: production microservices, reliability and incident response."
    },
    chapters: [
      {
        title: {
          es: "Microservicios en experiencia digital (2026 — actualidad)",
          en: "Microservices in digital experience (2026 — present)"
        },
        points: [
          {
            es: "Acompaño a un equipo técnico para mantener operativos en torno a diez activos de producción, con al menos un microservicio bajo responsabilidad directa.",
            en: "I support a technical team keeping about ten production assets running, with at least one microservice under direct ownership."
          },
          {
            es: "La prioridad es la fiabilidad, la observabilidad y una entrega que se pueda sostener cuando hay demanda de verdad.",
            en: "The priority is reliability, observability and delivery that still holds when demand is real."
          }
        ]
      },
      {
        title: {
          es: "Guardia (2023 — actualidad)",
          en: "On-call (2023 — present)"
        },
        points: [
          {
            es: "Rotaciones 24x7. La respuesta a incidentes sigue runbooks y busca recuperar el servicio antes que explicar el incidente.",
            en: "24x7 rotations. Incident response follows runbooks and aims to restore the service before explaining the incident."
          }
        ]
      },
      {
        title: {
          es: "Listado de movimientos (2023 — 2025)",
          en: "Transaction listing (2023 — 2025)"
        },
        points: [
          {
            es: "Mantuve un monolito Java 8 de movimientos y participé en su descomposición hacia un repositorio de transacciones, un servicio de consulta y una plataforma de integración, con Java 17 a 21.",
            en: "I maintained a Java 8 transaction monolith and took part in splitting it into a transaction repository, a query service and an integration platform, on Java 17 to 21."
          },
          {
            es: "El trabajo fue de migración, fiabilidad y endurecimiento en producción, junto con el resto del equipo.",
            en: "The work was migration, reliability and production hardening, alongside the rest of the team."
          }
        ]
      },
      {
        title: {
          es: "Mensajería Swift (2022 — 2023)",
          en: "Swift messaging (2022 — 2023)"
        },
        points: [
          {
            es: "Participé en flujos de mensajería Java y en las restricciones de un dominio de pagos que ya estaba en producción.",
            en: "I contributed to Java messaging flows and to the constraints of a payments domain that was already in production."
          }
        ]
      }
    ]
  },
  {
    period: { es: "2021", en: "2021" },
    title: "Full Stack Developer",
    company: "Ingenia Málaga",
    summary: {
      es: "Primer contacto serio con un contexto bancario, entre frontend y el paso a backend.",
      en: "First serious contact with a banking context, between frontend and the move into backend."
    },
    points: [
      {
        es: "Participé en una migración de frontend con Angular.",
        en: "I contributed to a frontend migration with Angular."
      },
      {
        es: "Empecé a tomar responsabilidades de backend con Java.",
        en: "I started taking on backend responsibilities with Java."
      }
    ]
  },
  {
    period: { es: "2020", en: "2020" },
    title: "Early Engineering Experience",
    company: "Agency Right Now",
    summary: {
      es: "Aprendí a entregar en ciclos cortos y a tratar el código como algo compartido.",
      en: "I learned to ship in short cycles and to treat code as something shared."
    },
    points: [
      {
        es: "Ciclos de entrega cortos y revisión entre compañeros.",
        en: "Short delivery cycles and review among teammates."
      }
    ]
  }
];

export const stackGroups: { title: Localized; items: string[] }[] = [
  {
    title: { es: "Backend", en: "Backend" },
    items: ["Java", "Spring Boot", "Kafka", "Cassandra"]
  },
  {
    title: { es: "Plataforma", en: "Platform" },
    items: ["Kubernetes", "OpenShift", "Azure DevOps"]
  },
  {
    title: { es: "Operación", en: "Operations" },
    items: ["Grafana", "Prometheus", "Checkmarx", "ServiceNow"]
  }
];
