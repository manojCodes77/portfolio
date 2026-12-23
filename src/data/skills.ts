import type { IconType } from 'react-icons'
import { FaAws } from 'react-icons/fa6'
import { LuGitCompareArrows, LuInfinity, LuListOrdered } from 'react-icons/lu'
import {
  SiCloudflareworkers,
  SiCloudinary,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGooglegemini,
  SiHono,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSqlalchemy,
  SiTailwindcss,
  SiTypescript,
  SiZod,
} from 'react-icons/si'

export const groups = ['Languages', 'Backend', 'Frontend', 'Databases', 'Cloud', 'Tools'] as const
export type Group = (typeof groups)[number]

// The grid is 7 columns on desktop and 4 on phones, so 28 skills fill every row.
// Find more logos at https://react-icons.github.io/react-icons/
// CI/CD, Alembic and RQ have no logo in the library, so they use plain symbols.
export const skills: { name: string; icon: IconType; group: Group }[] = [
  { name: 'Python', icon: SiPython, group: 'Languages' },
  { name: 'C++', icon: SiCplusplus, group: 'Languages' },
  { name: 'JavaScript', icon: SiJavascript, group: 'Languages' },
  { name: 'TypeScript', icon: SiTypescript, group: 'Languages' },
  { name: 'FastAPI', icon: SiFastapi, group: 'Backend' },
  { name: 'SQLAlchemy', icon: SiSqlalchemy, group: 'Backend' },
  { name: 'Node.js', icon: SiNodedotjs, group: 'Backend' },
  { name: 'Express.js', icon: SiExpress, group: 'Backend' },
  { name: 'Hono.js', icon: SiHono, group: 'Backend' },
  { name: 'React.js', icon: SiReact, group: 'Frontend' },
  { name: 'Next.js', icon: SiNextdotjs, group: 'Frontend' },
  { name: 'Redux Toolkit', icon: SiRedux, group: 'Frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, group: 'Frontend' },
  { name: 'MySQL', icon: SiMysql, group: 'Databases' },
  { name: 'PostgreSQL', icon: SiPostgresql, group: 'Databases' },
  { name: 'MongoDB', icon: SiMongodb, group: 'Databases' },
  { name: 'Redis', icon: SiRedis, group: 'Databases' },
  { name: 'Docker', icon: SiDocker, group: 'Cloud' },
  { name: 'AWS', icon: FaAws, group: 'Cloud' },
  { name: 'Nginx', icon: SiNginx, group: 'Cloud' },
  { name: 'Git', icon: SiGit, group: 'Cloud' },
  { name: 'CI/CD', icon: LuInfinity, group: 'Cloud' },
  { name: 'Alembic', icon: LuGitCompareArrows, group: 'Tools' },
  { name: 'Prisma', icon: SiPrisma, group: 'Tools' },
  { name: 'Cloudinary', icon: SiCloudinary, group: 'Tools' },
  { name: 'Postman', icon: SiPostman, group: 'Tools' },
  { name: 'RQ', icon: LuListOrdered, group: 'Tools' },
  { name: 'JWT', icon: SiJsonwebtokens, group: 'Tools' },
]

// Logos for technologies named in the projects. Covers every skill plus a few extras.
export const logos: Record<string, IconType> = {
  ...Object.fromEntries(skills.map((s) => [s.name, s.icon])),
  'Gemini API': SiGooglegemini,
  'Cloudflare Workers': SiCloudflareworkers,
  Zod: SiZod,
}
