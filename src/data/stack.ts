import type { Skill, SkillCategory } from '../types/portfolio';

const profileSkills = {
  java: { name: 'Java', icon: 'java' },
  springboot: { name: 'Spring Boot', icon: 'springboot' },
  golang: { name: 'Go', icon: 'golang' },
  angular: { name: 'Angular', icon: 'angular' },
} satisfies Record<string, Skill>;

export const profileStack = [profileSkills.java, profileSkills.springboot, profileSkills.golang, profileSkills.angular];

export const stack: SkillCategory[] = [
  {
    id: 'core',
    skills: [
      profileSkills.java,
      profileSkills.springboot,
      profileSkills.angular,
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
    ],
  },
  {
    id: 'applied',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'FastAPI', icon: 'fastapi' },
      profileSkills.golang,
      { name: 'React', icon: 'react' },
      { name: 'SvelteKit', icon: 'svelte' },
      { name: 'Astro', icon: 'astro' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Electron', icon: 'electron' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
  {
    id: 'infra',
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'GitHub Actions', icon: 'githubActions' },
      { name: 'Linux', icon: 'linux' },
      { name: { es: 'Excel y Power BI', en: 'Excel and Power BI' }, icon: 'powerbi' },
    ],
  },
];
