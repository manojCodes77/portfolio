import type { IconType } from 'react-icons'
import { LuBadgeCheck, LuDatabase, LuFlaskConical, LuRocket } from 'react-icons/lu'

export const profile = {
  name: 'Manoj Singh Rawat',
  role: 'Full stack engineer',
  intro: 'I design APIs, build the interfaces on top of them, and ship both to production.',
  // A cutout with a transparent background (PNG or WebP), so it stands directly on the orange panel.
  // A Cloudinary URL works too. Leave it empty to show two projects instead.
  photoUrl: '/manoj-polo.webp',
  email: 'rawat.manoj2710@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manojsinghrawat/',
  github: 'https://github.com/manojCodes77/',
}

type Highlight = { icon: IconType; title: string; text: string }

export const experience: {
  company: string
  role: string
  period: string
  summary: string
  stack: string[]
  highlights: Highlight[]
} = {
  company: 'Deepvue Technologies',
  role: 'Full Stack Engineer Intern',
  period: 'May to July 2026',
  summary: 'I worked on the APIs that businesses use to verify who their customers are.',
  stack: ['FastAPI', 'SQLAlchemy', 'MySQL', 'Docker', 'AWS', 'Nginx'],
  highlights: [
    {
      icon: LuBadgeCheck,
      title: 'Identity verification',
      text: 'Built instant, asynchronous and multi-step verification APIs, including DigiLocker journeys.',
    },
    {
      icon: LuFlaskConical,
      title: 'Client sandbox',
      text: 'Led a safe copy of more than 50 production APIs for clients to test against.',
    },
    {
      icon: LuDatabase,
      title: 'Data that evolves safely',
      text: 'Improved queries and versioned every schema change across environments.',
    },
    {
      icon: LuRocket,
      title: 'Automated releases',
      text: 'Shipped containers to AWS through CI/CD pipelines.',
    },
  ],
}

export const achievement = {
  place: 'First place',
  event: "India's First Adobe Express Add-ons for Enterprise Hackathon",
  category: 'Winner of the category Most Valuable for Indian Business Users.',
  certificateUrl:
    'https://drive.google.com/file/d/1jjBhHJONoX4mpV-ZejYvY0JhFQFM-CbD/view?usp=sharing',
}

export const education = {
  school: 'Netaji Subhas University of Technology',
  course: 'B.Tech in Computer Science and Engineering',
  period: 'Delhi, 2023 to 2027',
  logo: '/nsut-logo.webp',
}
