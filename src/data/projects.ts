import type { IconType } from 'react-icons'
import {
  LuBadgeCheck,
  LuCloudUpload,
  LuImage,
  LuKeyRound,
  LuListChecks,
  LuMail,
  LuPenLine,
  LuRefreshCw,
  LuScale,
  LuScanText,
  LuUpload,
} from 'react-icons/lu'

export type Project = {
  slug: string
  name: string
  kind: string
  date: string
  summary: string
  overview: string
  stack: string[]
  liveUrl: string
  source: { label: string; url: string }[]
  // Local files in /public/projects. A Cloudinary URL works here too.
  cover: { src: string; alt: string }
  phone: { src: string; alt: string }
  detail?: { src: string; alt: string; caption: string }
  flowTitle: string
  flow: { title: string; text: string; icon: IconType }[]
  decisions: { title: string; text: string }[]
}

export const projects: Project[] = [
  {
    slug: 'pramaan',
    name: 'Pramaan',
    kind: 'AI document verification service',
    date: 'August 2026',
    summary:
      'Upload a PAN or Aadhaar card. AI reads it, fixed rules check it, and you get a clear decision.',
    overview:
      'Pramaan separates reading from trusting. A vision model turns a photographed ID into structured fields, which can go wrong. The backend then decides whether to trust the result, using rules that give the same answer every time.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'SQLAlchemy', 'Gemini API', 'Docker', 'AWS', 'React.js'],
    liveUrl: 'https://pramaan.tech',
    source: [{ label: 'Source code', url: 'https://github.com/manojCodes77/Pramaan' }],
    cover: {
      src: '/projects/pramaan.webp',
      alt: 'Pramaan result screen showing a synthetic PAN card marked verified with a 97% confidence score',
    },
    phone: { src: '/projects/pramaan-phone.webp', alt: 'Pramaan on a phone, showing a verified result' },
    flowTitle: 'From upload to decision',
    flow: [
      { title: 'Submit', icon: LuUpload, text: 'The API validates and stores the file, queues a job, and returns a requestId straight away.' },
      { title: 'Extract', icon: LuScanText, text: 'A Redis and RQ worker sends the document to Gemini and repairs the JSON once if it is malformed.' },
      { title: 'Validate', icon: LuListChecks, text: 'Fixed rules check the PAN format, Aadhaar Verhoeff checksum, date of birth and name match.' },
      { title: 'Decide', icon: LuScale, text: 'A published formula scores the result as verified, needs review or rejected.' },
    ],
    decisions: [
      {
        title: 'Slow work stays off the request path',
        text: 'Clients submit and then poll, so no request waits on the model. Workers run separately from the API.',
      },
      {
        title: 'The model is allowed to fail',
        text: 'Malformed output becomes a typed error on that job and does not crash the worker. The model sits behind a provider interface, so replacing Gemini does not touch business logic.',
      },
      {
        title: 'The trust layer is measured',
        text: 'A custom evaluation harness runs the decision rules against 22 synthetic documents, and all 22 decisions were correct. This measures the rules, not how accurately the model reads fields.',
      },
      {
        title: 'No stored cloud credentials',
        text: 'It runs with Docker Compose on AWS EC2, with RDS and S3, behind Nginx with TLS. Access to S3 comes from an IAM instance role.',
      },
    ],
  },
  {
    slug: 'bharatconnect',
    name: 'BharatConnect',
    kind: 'Professional networking platform',
    date: 'November 2025',
    summary:
      'A LinkedIn-inspired network for sharing posts and images with professionals across India.',
    overview:
      'BharatConnect is a full stack social platform with a React frontend and a TypeScript API. Anyone can read the feed. Signed-in members can publish, edit and interact with posts.',
    stack: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Tailwind CSS', 'Cloudinary'],
    liveUrl: 'https://bharat-connect-frontend.vercel.app/',
    source: [
      { label: 'Frontend code', url: 'https://github.com/manojCodes77/BharatConnect-Frontend' },
      { label: 'Backend code', url: 'https://github.com/manojCodes77/BharatConnect-Backend' },
    ],
    cover: {
      src: '/projects/bharatconnect.webp',
      alt: 'BharatConnect home page with an orange welcome banner above the post feed',
    },
    phone: { src: '/projects/bharatconnect-phone.webp', alt: 'BharatConnect feed on a phone' },
    detail: {
      src: '/projects/bharatconnect-feed.webp',
      alt: 'BharatConnect feed showing two posts with like, comment, share and save actions',
      caption: 'The public feed, shown with sample posts.',
    },
    flowTitle: 'How a post is published',
    flow: [
      { title: 'Authenticate', icon: LuKeyRound, text: 'Middleware verifies the JSON Web Token before any protected route runs.' },
      { title: 'Check files', icon: LuImage, text: 'Uploads are limited to five images per post, 5 MB each, in accepted formats only.' },
      { title: 'Store', icon: LuCloudUpload, text: 'Cloudinary resizes and hosts the images, and MongoDB stores the post.' },
      { title: 'Update', icon: LuRefreshCw, text: 'Redux Toolkit keeps the feed and profile in step as posts change.' },
    ],
    decisions: [
      {
        title: 'More than 20 REST endpoints',
        text: 'They cover accounts, posts, comments, likes, saves, shares and image uploads.',
      },
      {
        title: 'Protected accounts',
        text: 'Passwords are hashed with bcryptjs, and members can edit or delete only their own posts.',
      },
      {
        title: 'Separate collections',
        text: 'Likes, comments and images live in their own MongoDB collections, so a post does not grow with every interaction.',
      },
      {
        title: 'Responsive throughout',
        text: 'The interface adapts from phone to desktop. It is deployed on Vercel with MongoDB Atlas.',
      },
    ],
  },
  {
    slug: 'lekhak',
    name: 'Lekhak',
    kind: 'Blogging platform',
    date: 'December 2024 to December 2025',
    summary:
      'A calm place to write and read stories, inspired by Medium.',
    overview:
      'Lekhak is a blogging application written in TypeScript from end to end. Writers confirm their email with a one-time code, then publish, edit and manage their own stories.',
    stack: ['React.js', 'TypeScript', 'Redux Toolkit', 'Hono.js', 'Cloudflare Workers', 'Prisma', 'PostgreSQL', 'Zod'],
    liveUrl: 'https://online-blogging-application.vercel.app',
    source: [{ label: 'Source code', url: 'https://github.com/manojCodes77/Online-Blogging-Application' }],
    cover: {
      src: '/projects/lekhak.webp',
      alt: 'Lekhak story list with author names, reading times and excerpts',
    },
    phone: { src: '/projects/lekhak-phone.webp', alt: 'Lekhak story list on a phone' },
    detail: {
      src: '/projects/lekhak-post.webp',
      alt: 'A single story open in Lekhak',
      caption: 'The reading view, shown with a sample story.',
    },
    flowTitle: 'How a writer signs up',
    flow: [
      { title: 'Request a code', icon: LuMail, text: 'The API emails a six-digit code through Resend and limits repeated requests.' },
      { title: 'Confirm', icon: LuBadgeCheck, text: 'The code must match and expires after ten minutes.' },
      { title: 'Start a session', icon: LuKeyRound, text: 'A signed JSON Web Token identifies the writer on later requests.' },
      { title: 'Publish', icon: LuPenLine, text: 'Stories are saved to PostgreSQL through Prisma and appear in the shared list.' },
    ],
    decisions: [
      {
        title: 'One set of validation rules',
        text: 'Zod schemas and their TypeScript types are published as an npm package, which both the frontend and the API import.',
      },
      {
        title: 'An API without a server to manage',
        text: 'Hono runs on Cloudflare Workers. Prisma Accelerate pools the database connections that short-lived workers would otherwise exhaust.',
      },
      {
        title: 'Ownership checked in the query',
        text: 'Deleting a story matches on both its ID and its author, so a writer can remove only their own work.',
      },
    ],
  },
]
