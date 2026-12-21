import type { StatMetric } from '../types/portfolio';

export const metrics: StatMetric[] = [
  {
    id: 'cybersecurity',
    icon: 'metric-cert',
    tag: { es: 'CIBERSEGURIDAD', en: 'CYBERSECURITY' },
    value: { es: '4 Certif.', en: '4 Certs.' },
    label: {
      es: 'Cisco Networking Academy, UTP (2026)',
      en: 'Cisco Networking Academy, UTP (2026)',
    },
  },
  {
    id: 'datathon',
    icon: 'metric-trophy',
    tag: { es: 'IMPACTO', en: 'IMPACT' },
    value: { es: '2do Puesto', en: '2nd Place' },
    label: { es: 'Datathon Ambiental MINAM 2026', en: 'MINAM Environmental Datathon 2026' },
  },
  {
    id: 'cycle',
    icon: 'metric-graduation',
    tag: { es: 'FORMACIÓN', en: 'EDUCATION' },
    value: { es: '8vo Ciclo', en: '8th Cycle' },
    label: {
      es: 'Concluido, egreso est. Dic. 2027',
      en: 'Completed, expected grad. Dec 2027',
    },
  },
  {
    id: 'english',
    icon: 'metric-globe',
    tag: { es: 'IDIOMA', en: 'LANGUAGE' },
    value: { es: 'Inglés B2', en: 'English B2' },
    label: { es: 'EF SET 56/100', en: 'EF SET 56/100' },
  },
];
