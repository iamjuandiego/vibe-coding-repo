import type { PhotoId } from "./photos";

export interface Localized {
  es: string;
  en: string;
}

export interface Project {
  slug: string;
  kind: "brand" | "technical";
  photo: PhotoId;
  category: Localized;
  name: Localized;
  summary: Localized;
  problem: Localized;
  solution: Localized;
  outcomes: Localized[];
  architecture?: Localized[];
  stack: string[];
  teamNote?: Localized;
  /** Fragmento ilustrativo. No es código de producción. */
  snippet?: string;
}

/**
 * Añade un objeto a este array para publicar un caso nuevo.
 * Si el enlace es externo, rellena `href`. No escribas resultados que no puedas verificar.
 */
export const projects: Project[] = [
  {
    slug: "iamjuandiego",
    kind: "brand",
    photo: "portrait",
    category: { es: "Marca personal", en: "Personal brand" },
    name: { es: "iamjuandiego.com", en: "iamjuandiego.com" },
    summary: {
      es: "Marca personal bilingüe, con modo claro y noche, portfolio y captación.",
      en: "Bilingual personal brand, with light and dark mode, portfolio and a way to get in touch."
    },
    problem: {
      es: "La web anterior hablaba solo de ingeniería. Una marca, un negocio o un seguidor no encontraban por dónde entrar.",
      en: "The previous site spoke only about engineering. A brand, a business or a follower had no clear way in."
    },
    solution: {
      es: "Una sola web para las tres facetas: software, contenido y webs con IA. Español e inglés, modo claro y noche, y textos que no prometen una vida en ruta que todavía no existe.",
      en: "One site for the three strands: software, content and AI-built websites. Spanish and English, light and dark mode, and copy that does not pretend a life on the road has already started."
    },
    outcomes: [
      {
        es: "Una puerta de entrada que sirve a la vez para una marca de Málaga, un negocio, un seguidor y un reclutador.",
        en: "A front door that works for a Málaga brand, a business, a follower and a recruiter."
      },
      {
        es: "Precios, email, fotos y casos nuevos se cambian en archivos concretos, sin rehacer el diseño.",
        en: "Prices, email, photos and new case studies change in specific files, without redesigning the site."
      }
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    teamNote: {
      es: "La diseñé y la desarrollé yo, con IA como herramienta y con revisión humana de copy, estructura y accesibilidad.",
      en: "I designed and built it, using AI as a tool and reviewing copy, structure and accessibility myself."
    }
  },
  {
    slug: "transaction-repository",
    kind: "technical",
    photo: "systems",
    category: { es: "Backend bancario", en: "Banking backend" },
    name: { es: "Repositorio de transacciones", en: "Transaction repository" },
    summary: {
      es: "Servicio de repositorio dentro de la descomposición de un monolito de movimientos.",
      en: "Repository service inside the decomposition of a transaction monolith."
    },
    problem: {
      es: "El listado de movimientos vivía en un monolito difícil de cambiar sin arrastrar al resto.",
      en: "Transaction listing lived in a monolith that was hard to change without dragging everything else along."
    },
    solution: {
      es: "Un servicio que ingiere eventos, normaliza el movimiento y lo deja disponible para quien consulta, con contratos estables y visibilidad operativa.",
      en: "A service that ingests events, normalizes the transaction and makes it available to readers, with stable contracts and operational visibility."
    },
    outcomes: [
      {
        es: "Ayudó a sacar del monolito una responsabilidad concreta.",
        en: "It helped move one concrete responsibility out of the monolith."
      },
      {
        es: "El límite del servicio hizo más mantenible esa parte del sistema.",
        en: "The service boundary made that part of the system easier to maintain."
      }
    ],
    architecture: [
      {
        es: "Ingesta de eventos desde topics de Kafka.",
        en: "Event ingestion from Kafka topics."
      },
      {
        es: "Capa de normalización del movimiento.",
        en: "A normalization layer for the transaction."
      },
      {
        es: "Persistencia pensada para lectura intensa.",
        en: "Persistence shaped for heavy read access."
      },
      {
        es: "Publicación cifrada para consumidores de confianza.",
        en: "Encrypted publication for trusted consumers."
      }
    ],
    stack: ["Java", "Spring Boot", "Kafka", "Cassandra", "OpenShift", "Grafana"],
    teamNote: {
      es: "Trabajo de equipo. Mi parte estuvo en la migración, el comportamiento de la API y el endurecimiento en producción.",
      en: "Team work. My part was the migration, API behavior and production hardening."
    },
    snippet:
      "@KafkaListener(topics = \"transactions.ingestion\")\npublic void handleEvent(TransactionEvent event) {\n    var normalized = harmonizer.normalize(event);\n    repository.save(normalized);\n    publisher.publishEncrypted(normalized);\n}"
  },
  {
    slug: "transaction-query",
    kind: "technical",
    photo: "systems",
    category: { es: "Backend bancario", en: "Banking backend" },
    name: { es: "Consulta de transacciones", en: "Transaction query service" },
    summary: {
      es: "Servicio de lectura, separado de la escritura, para listar movimientos.",
      en: "A read service, separated from writes, for listing transactions."
    },
    problem: {
      es: "Consultar movimientos desde el monolito mezclaba lectura, escritura y despliegues arriesgados.",
      en: "Reading transactions from the monolith mixed reads, writes and risky releases."
    },
    solution: {
      es: "Endpoints de consulta sobre el repositorio, con métricas de latencia y error y con ventanas de despliegue controladas.",
      en: "Query endpoints over the repository, with latency and error metrics and controlled release windows."
    },
    outcomes: [
      {
        es: "El listado dejó de depender del camino antiguo del monolito.",
        en: "Listing no longer depended on the old monolith path."
      },
      {
        es: "La propiedad del servicio quedó más clara para operarlo.",
        en: "Service ownership became clearer for the people running it."
      }
    ],
    architecture: [
      {
        es: "API de lectura sobre el repositorio de transacciones.",
        en: "Read API over the transaction repository."
      },
      {
        es: "Separación respecto de la ingesta y la escritura.",
        en: "Separation from ingestion and writes."
      },
      {
        es: "Seguimiento de latencia y tasa de error.",
        en: "Latency and error-rate monitoring."
      }
    ],
    stack: ["Java", "Spring Boot", "Cassandra", "Prometheus", "Grafana", "Azure DevOps"],
    teamNote: {
      es: "Contribuí a la lógica de consulta, a la integración y a la fiabilidad cuando había incidentes.",
      en: "I contributed to query logic, integration and reliability during incidents."
    },
    snippet:
      "@GetMapping(\"/transactions\")\npublic Page<TransactionDto> listTransactions(QueryCriteria criteria) {\n    return queryService.fetch(criteria)\n        .map(mapper::toDto);\n}"
  },
  {
    slug: "upstream-integration",
    kind: "technical",
    photo: "systems",
    category: { es: "Integración", en: "Integration" },
    name: { es: "Plataforma de integración", en: "Integration platform" },
    summary: {
      es: "Integración aguas arriba usada por consumidores internos y externos.",
      en: "Upstream integration used by internal and external consumers."
    },
    problem: {
      es: "Varios consumidores dependían de un intercambio de datos con ventanas de cambio estrechas.",
      en: "Several consumers depended on a data exchange with narrow change windows."
    },
    solution: {
      es: "Una plataforma de integración con despliegues coordinados, lectura de capacidad y alineada con la guardia.",
      en: "An integration platform with coordinated deploys, capacity awareness and alignment with on-call."
    },
    outcomes: [
      {
        es: "Los flujos se mantuvieron estables para más de un consumidor.",
        en: "Flows stayed stable for more than one consumer."
      },
      {
        es: "Los despliegues ganaron un ritual compartido, en lugar de salir cada uno por su lado.",
        en: "Releases gained a shared routine instead of each one going out on its own."
      }
    ],
    architecture: [
      {
        es: "Ventanas de despliegue controladas.",
        en: "Controlled deployment windows."
      },
      {
        es: "Lectura de capacidad y de dependencias operativas.",
        en: "Awareness of capacity and operational dependencies."
      },
      {
        es: "Coordinación con la práctica de incidentes ya existente.",
        en: "Coordination with the incident practice already in place."
      }
    ],
    stack: ["Java", "Spring Boot", "ServiceNow", "OpenShift", "Grafana"],
    teamNote: {
      es: "Mi contribución fue de preparación operativa, ejecución del despliegue y coordinación.",
      en: "My contribution was operational readiness, deploy execution and coordination."
    },
    snippet:
      "public void scheduleNightDeployment(ReleasePlan plan) {\n    if (!windowValidator.isAllowed(plan.window())) return;\n    deploymentService.deploy(plan);\n    notifier.broadcastStatus(plan);\n}"
  },
  {
    slug: "devops-platform-maintenance",
    kind: "technical",
    photo: "systems",
    category: { es: "Fiabilidad", en: "Reliability" },
    name: { es: "Plataforma DevOps y microservicios", en: "DevOps and microservices platform" },
    summary: {
      es: "Mantenimiento y fiabilidad de aproximadamente diez microservicios de producción.",
      en: "Maintenance and reliability for about ten production microservices."
    },
    problem: {
      es: "Los servicios ya vivos necesitan parches, dependencias y una respuesta clara cuando se caen.",
      en: "Services already in production need patches, dependency updates and a clear response when they fail."
    },
    solution: {
      es: "Trabajo de plataforma: pipelines, vulnerabilidades, actualizaciones de Spring Boot y métricas para decidir qué tocar.",
      en: "Platform work: pipelines, vulnerabilities, Spring Boot upgrades and metrics that decide what to touch."
    },
    outcomes: [
      {
        es: "Los servicios siguieron estables mientras el cambio operativo era frecuente.",
        en: "Services stayed stable while operational change was frequent."
      },
      {
        es: "La guardia 24x7 tenía un contexto más claro para entrar en un incidente.",
        en: "The 24x7 rotation had clearer context when entering an incident."
      }
    ],
    architecture: [
      {
        es: "Pipelines en Azure DevOps.",
        en: "Pipelines in Azure DevOps."
      },
      {
        es: "Remediación de vulnerabilidades con Checkmarx.",
        en: "Vulnerability remediation with Checkmarx."
      },
      {
        es: "Métricas con Grafana y Prometheus.",
        en: "Metrics with Grafana and Prometheus."
      }
    ],
    stack: ["Azure DevOps", "Spring Boot", "Checkmarx", "Prometheus", "Grafana", "ServiceNow"],
    teamNote: {
      es: "La propiedad es del equipo: ingeniería, producto y operación. Yo participo en el plan y en la ejecución.",
      en: "Ownership sits with the team: engineering, product and operations. I take part in planning and execution."
    },
    snippet:
      "public void applySecurityPatch(DependencyUpgrade upgrade) {\n    validator.verifyCompatibility(upgrade);\n    pipeline.trigger(upgrade.serviceName());\n    monitoring.watchPostDeploy(upgrade.serviceName());\n}"
  },
  {
    slug: "swift-messaging",
    kind: "technical",
    photo: "systems",
    category: { es: "Pagos", en: "Payments" },
    name: { es: "Mensajería Swift", en: "Swift messaging" },
    summary: {
      es: "Apoyo a mensajería Java en una etapa inicial del backend bancario.",
      en: "Support for Java messaging in an early stage of the banking backend."
    },
    problem: {
      es: "Los mensajes de pago tienen reglas propias y poco margen para un fallo silencioso.",
      en: "Payment messages have their own rules and little room for a silent failure."
    },
    solution: {
      es: "Procesamiento, validación y transformación de mensajes, aprendiendo el dominio junto a ingenieros con más contexto.",
      en: "Message processing, validation and transformation, learning the domain alongside engineers with more context."
    },
    outcomes: [
      {
        es: "Entendí un sistema bancario con las restricciones de producción, no solo de un ejercicio.",
        en: "I learned a banking system under production constraints, not as an exercise."
      },
      {
        es: "Contribuí a que el tratamiento de mensajes siguiera el ritmo de entrega del equipo.",
        en: "I contributed to message handling keeping the team's delivery pace."
      }
    ],
    architecture: [
      {
        es: "Entrada y validación de mensajes.",
        en: "Message intake and validation."
      },
      {
        es: "Transformación según las reglas del dominio.",
        en: "Transformation according to domain rules."
      }
    ],
    stack: ["Java", "Spring", "Mensajería", "ServiceNow"],
    teamNote: {
      es: "Fue una etapa de apoyo y ejecución, muy acompañada. El criterio de dominio venía del equipo.",
      en: "It was a support and execution stage, closely guided. Domain judgment came from the team."
    },
    snippet:
      "public SwiftMessage process(SwiftMessage input) {\n    validator.validate(input);\n    return transformer.applyRules(input);\n}"
  }
];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
