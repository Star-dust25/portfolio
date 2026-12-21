import type { StatMetric } from '../types/portfolio';

export const metrics: StatMetric[] = [
  {
    id: 'scholarship',
    scale: 90,
    tag: { es: '01 / MÉRITO', en: '01 / MERIT' },
    value: { es: 'Décimo Superior', en: 'Top Tenth' },
    label: {
      es: 'Beca por Excelencia UTP, Ago. 2024 – Mar. 2026',
      en: 'UTP Excellence Scholarship, Aug. 2024 – Mar. 2026',
    },
  },
  {
    id: 'datathon',
    scale: 95,
    tag: { es: '02 / IMPACTO', en: '02 / IMPACT' },
    value: { es: '2do Puesto', en: '2nd Place' },
    label: { es: 'Datathon Ambiental MINAM 2026', en: 'MINAM Environmental Datathon 2026' },
  },
  {
    id: 'cycle',
    scale: 80,
    tag: { es: '03 / FORMACIÓN', en: '03 / EDUCATION' },
    value: { es: '8vo Ciclo', en: '8th Cycle' },
    label: {
      es: 'Concluido · Egreso est. Dic. 2027',
      en: 'Completed · Expected graduation Dec. 2027',
    },
  },
  {
    id: 'english',
    scale: 56,
    tag: { es: '04 / IDIOMA', en: '04 / LANGUAGE' },
    value: { es: 'Inglés B2', en: 'English B2' },
    label: { es: 'EF SET 56/100', en: 'EF SET 56/100' },
  },
];
