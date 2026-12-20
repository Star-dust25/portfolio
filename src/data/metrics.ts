import type { StatMetric } from '../types/portfolio';

export const metrics: StatMetric[] = [
  {
    id: 'scholarship',
    value: { es: 'Décimo Superior', en: 'Top Tenth' },
    label: {
      es: 'Beca por Excelencia UTP, Ago. 2024 – Mar. 2026',
      en: 'UTP Excellence Scholarship, Aug. 2024 – Mar. 2026',
    },
  },
  {
    id: 'datathon',
    value: { es: '2do Puesto', en: '2nd Place' },
    label: { es: 'Datathon Ambiental MINAM 2026', en: 'MINAM Environmental Datathon 2026' },
  },
  {
    id: 'cycle',
    value: { es: '8vo Ciclo', en: '8th Cycle' },
    label: {
      es: 'Concluido · Egreso est. Dic. 2027',
      en: 'Completed · Expected graduation Dec. 2027',
    },
  },
  {
    id: 'english',
    value: { es: 'Inglés B2', en: 'English B2' },
    label: { es: 'EF SET 56/100', en: 'EF SET 56/100' },
  },
];
