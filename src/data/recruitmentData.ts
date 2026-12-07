export type Department =
  | 'Tecnología'
  | 'Finanzas y Ops'
  | 'Producto y Diseño'
  | 'Personas y RRHH';

export type WorkModality = 'Híbrido · Buenos Aires' | 'Remoto · Argentina y LatAm';

export interface JobOpening {
  id: string;
  code: string;
  title: string;
  department: Department;
  modality: WorkModality;
  seniority: string;
  compensation: string;
  summary: string;
  highlights: string[];
  clientSector: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  timeline: string;
  description: string;
  deliverables: string[];
}

export interface ClientStory {
  focus: string;
  title: string;
  company: string;
  description: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Calibración del Perfil y Mapeo de Talento',
    timeline: 'Días 1–3',
    description:
      'Nos alineamos directamente con tus líderes de área para definir criterios técnicos, bandas salariales y cultura de equipo antes de salir al mercado.',
    deliverables: [
      'Matriz estructurada de evaluación por rol',
      'Benchmark salarial actualizado en Buenos Aires y LatAm',
      'Búsqueda directa (headhunting) y red de talento validada',
    ],
  },
  {
    number: '02',
    title: 'Ejecución de Entrevistas Multietapa',
    timeline: 'Días 4–12',
    description:
      'Nuestros especialistas conducen cada filtro inicial, entrevista por competencias y evaluación técnica o de caso, evitando que tu equipo pierda horas en llamadas desalineadas.',
    deliverables: [
      'Entrevistas de competencias y encaje cultural',
      'Validación de inglés bilingüe cuando el puesto lo requiere',
      'Informes estandarizados de cada candidato evaluado',
    ],
  },
  {
    number: '03',
    title: 'Terna Finalista y Cierre de Oferta',
    timeline: 'Días 13–18',
    description:
      'Solo te reunís con los finalistas mejor calificados. Una vez elegido el perfil, gestionamos referencias laborales, negociación salarial y aceptación formal.',
    deliverables: [
      'Finalistas listos para decidir con dossier completo',
      'Verificación de referencias y antecedentes laborales',
      'Presentación de propuesta y acompañamiento en el cierre',
    ],
  },
  {
    number: '04',
    title: 'Onboarding Día Uno y Seguimiento a 90 Días',
    timeline: 'Día 19–Día 90',
    description:
      'La contratación no termina con la firma. Coordinamos el pre-onboarding documental, checklists de ingreso y seguimientos periódicos para asegurar una integración sólida.',
    deliverables: [
      'Documentación previa al ingreso y hoja de ruta inicial',
      'Plan de alineación entre líder y nuevo ingreso',
      'Garantía de permanencia y cobertura de reemplazo',
    ],
  },
];

export const CLIENT_STORIES: ClientStory[] = [
  {
    focus: 'Tecnología y Producto',
    title: 'Entrevistas técnicas estandarizadas sin sobrecargar a los líderes',
    company: 'Plataforma Fintech · Palermo, Buenos Aires',
    description:
      'Reemplazamos los filtros internos informales por rúbricas estructuradas de M&G Group, liberando la agenda de los referentes técnicos para que solo participen en las instancias finales.',
  },
  {
    focus: 'Finanzas y Operaciones',
    title: 'Selección integral y onboarding coordinado para expansión regional',
    company: 'Grupo Logístico Regional · Puerto Madero',
    description:
      'Gestionamos desde el mapeo inicial hasta la bienvenida en oficina de especialistas en finanzas, cadena de suministro y operaciones, unificando el estándar de incorporación.',
  },
];

export const TESTIMONIAL = {
  quote:
    'Antes de trabajar con M&G Group, nuestros gerentes dedicaban gran parte de su semana a filtrar currículums desajustados. M&G tomó todo el circuito de entrevistas y el checklist de incorporación: sumamos dos controllers senior y un líder de finanzas que se integraron con total fluidez desde el primer día.',
  author: 'Lucía Fernández',
  role: 'Directora de Operaciones (COO)',
  organization: 'AndesPay Solutions, Buenos Aires',
};

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'mg-eng-01',
    code: 'BA-204',
    title: 'Ingeniero/a Full-Stack Senior (TypeScript y Node.js)',
    department: 'Tecnología',
    modality: 'Híbrido · Buenos Aires',
    seniority: 'Senior (5+ años)',
    compensation: 'USD 4.200 – 5.400 / mes',
    clientSector: 'Fintech B2B · Belgrano',
    summary:
      'Liderar el desarrollo de APIs de procesamiento de pagos y arquitectura de tableros para comercios junto a un equipo compacto de ingeniería en Buenos Aires.',
    highlights: [
      'Experiencia productiva en TypeScript, React, Node.js y PostgreSQL',
      'Inglés intermedio-alto o fluido para reuniones con socios internacionales',
      'Esquema híbrido (2 días por semana en oficinas de Belgrano)',
    ],
  },
  {
    id: 'mg-fin-02',
    code: 'BA-209',
    title: 'Controller Financiero Regional',
    department: 'Finanzas y Ops',
    modality: 'Híbrido · Buenos Aires',
    seniority: 'Gerencia (6+ años)',
    compensation: 'ARS 4,8M – 5,9M / mes',
    clientSector: 'Comercio Transfronterizo · Puerto Madero',
    summary:
      'Responsable del cierre mensual, reportes de tesorería multimoneda y cumplimiento impositivo y de auditoría para filiales en Argentina, Uruguay y Chile.',
    highlights: [
      'Título de Contador/a Público/a con dominio de normas NIIF e impuestos locales',
      'Experiencia previa liderando consolidaciones en NetSuite o SAP',
      'Reporte directo al CFO con dos analistas semi-senior a cargo',
    ],
  },
  {
    id: 'mg-prd-03',
    code: 'BA-214',
    title: 'Lead Product Designer (SaaS B2B)',
    department: 'Producto y Diseño',
    modality: 'Remoto · Argentina y LatAm',
    seniority: 'Lead (5+ años)',
    compensation: 'USD 3.600 – 4.500 / mes',
    clientSector: 'Software Empresarial de Flujos de Trabajo',
    summary:
      'Diseñar la investigación de usuarios, sistemas de diseño e interfaces de alta densidad de datos para una plataforma corporativa con clientes en EE. UU. y Latinoamérica.',
    highlights: [
      'Portfolio sólido en productos SaaS complejos y design systems',
      'Inglés fluido indispensable para colaboración diaria con producto en EE. UU.',
      'Modalidad 100% remota con encuentros anuales en Buenos Aires',
    ],
  },
  {
    id: 'mg-hr-04',
    code: 'BA-218',
    title: 'Especialista en People Operations y Onboarding',
    department: 'Personas y RRHH',
    modality: 'Híbrido · Buenos Aires',
    seniority: 'Semi-Senior / Senior (3+ años)',
    compensation: 'ARS 2,9M – 3,6M / mes',
    clientSector: 'Salud Digital · Palermo',
    summary:
      'Diseñar y ejecutar el proceso estructurado de bienvenida, cumplimiento laboral argentino y programas de retención a 90 días para un equipo de 120 personas.',
    highlights: [
      'Conocimiento práctico de coordinación de liquidación de sueldos y normativa laboral argentina',
      'Experiencia comprobada optimizando tiempos de adaptación de nuevos ingresos',
      'Trabajo híbrido en oficinas de Palermo Hollywood',
    ],
  },
  {
    id: 'mg-eng-05',
    code: 'BA-221',
    title: 'Ingeniero/a de Infraestructura Cloud y DevOps',
    department: 'Tecnología',
    modality: 'Remoto · Argentina y LatAm',
    seniority: 'Senior (4+ años)',
    compensation: 'USD 4.000 – 5.000 / mes',
    clientSector: 'Plataforma InsurTech',
    summary:
      'Automatizar pipelines de CI/CD, infraestructura con Terraform y clústeres de alta disponibilidad en AWS que dan soporte a más de 300.000 asegurados activos.',
    highlights: [
      'Dominio de AWS, Terraform, Kubernetes y herramientas de observabilidad',
      'Prácticas de seguridad SOC 2 y automatización de despliegues',
      'Modalidad remota flexible dentro del huso horario de Argentina',
    ],
  },
  {
    id: 'mg-ops-06',
    code: 'BA-225',
    title: 'Líder de Revenue Operations y Analítica',
    department: 'Finanzas y Ops',
    modality: 'Híbrido · Buenos Aires',
    seniority: 'Lead (4+ años)',
    compensation: 'USD 3.200 – 4.000 / mes',
    clientSector: 'Logística Corporativa · Retiro',
    summary:
      'Unificar embudos comerciales en CRM, modelos de proyección de ventas y traspaso de clientes hacia los equipos de implementación y cuentas.',
    highlights: [
      'Arquitectura en HubSpot o Salesforce con manejo fluido de SQL',
      'Comunicación bilingüe español/inglés con equipos regionales',
      'Modalidad híbrida en torre corporativa de Retiro',
    ],
  },
];
