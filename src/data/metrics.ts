import type { StatMetric } from '../types/portfolio';

export const metrics: StatMetric[] = [
  {
    id: 'cybersecurity',
    icon: 'metric-cert',
    scale: 90,
    tag: { es: '01 / CIBERSEGURIDAD', en: '01 / CYBERSECURITY' },
    value: { es: '4 Certif.', en: '4 Certs.' },
    label: {
      es: 'Ruta Cisco Networking Academy / UTP · 2026',
      en: 'Cisco Networking Academy / UTP path · 2026',
    },
  },
  {
    id: 'datathon',
    icon: 'metric-trophy',
    scale: 95,
    tag: { es: '02 / IMPACTO', en: '02 / IMPACT' },
    value: { es: '2do Puesto', en: '2nd Place' },
    label: { es: 'Datathon Ambiental MINAM 2026', en: 'MINAM Environmental Datathon 2026' },
  },
  {
    id: 'cycle',
    icon: 'metric-graduation',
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
    icon: 'metric-globe',
    scale: 56,
    tag: { es: '04 / IDIOMA', en: '04 / LANGUAGE' },
    value: { es: 'Inglés B2', en: 'English B2' },
    label: { es: 'EF SET 56/100', en: 'EF SET 56/100' },
  },
];
