import angular from '../assets/icons/Angular-Dark.svg';
import astro from '../assets/icons/Astro.svg';
import docker from '../assets/icons/Docker.svg';
import git from '../assets/icons/Git.svg';
import github from '../assets/icons/Github-Dark.svg';
import golang from '../assets/icons/Golang.svg';
import java from '../assets/icons/Java.svg';
import linux from '../assets/icons/Linux-Dark.svg';
import nodejs from '../assets/icons/NodeJS-Dark.svg';
import postgresql from '../assets/icons/PostgreSQL-Dark.svg';
import python from '../assets/icons/Python-Dark.svg';
import react from '../assets/icons/React-Dark.svg';
import springboot from '../assets/icons/Spring-Dark.svg';
import tailwindcss from '../assets/icons/TailwindCSS-Dark.svg';
import typescript from '../assets/icons/TypeScript.svg';
import type { IconName } from '../types/portfolio';

/** Mapa tipado de íconos: única vía de acceso a los SVG. */
export const icons: Record<IconName, ImageMetadata> = {
  angular,
  astro,
  docker,
  git,
  github,
  golang,
  java,
  linux,
  nodejs,
  postgresql,
  python,
  react,
  springboot,
  tailwindcss,
  typescript,
};
