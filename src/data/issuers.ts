import type { IssuerId } from '../types/portfolio';

export interface IssuerBadgeData {
  /** Emblema tipográfico de respaldo cuando aún no existe el logo en disco. */
  monogram: string;
  /** Logo opcional: `src/assets/issuers/<issuerId>.(svg|png)`. */
  logo?: ImageMetadata;
}

const logoFiles = import.meta.glob<ImageMetadata>('../assets/issuers/*.{svg,png}', {
  eager: true,
  import: 'default',
});

const findLogo = (id: IssuerId): ImageMetadata | undefined =>
  Object.entries(logoFiles).find(([path]) => path.split('/').pop()?.replace(/\.(svg|png)$/, '') === id)?.[1];

const monograms: Record<IssuerId, string> = {
  minam: 'MN',
  'utp-comercio': 'UC',
  efset: 'EF',
  cisco: 'CI',
  utp: 'UTP',
};

export const issuers: Record<IssuerId, IssuerBadgeData> = {
  minam: { monogram: monograms.minam, logo: findLogo('minam') },
  'utp-comercio': { monogram: monograms['utp-comercio'], logo: findLogo('utp-comercio') },
  efset: { monogram: monograms.efset, logo: findLogo('efset') },
  cisco: { monogram: monograms.cisco, logo: findLogo('cisco') },
  utp: { monogram: monograms.utp, logo: findLogo('utp') },
};
