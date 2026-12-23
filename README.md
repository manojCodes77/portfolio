# Portfolio of Manoj Singh Rawat

React, TypeScript, Vite and Tailwind CSS.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
```

## Editing the content

- `src/data/profile.ts`: intro, photo, links, experience, education and achievements
- `src/data/skills.ts`: skills and their logos
- `src/data/projects.ts`: the three projects and their pages
- `src/index.css`: colors and typeface

## Images

- **Photo:** `public/manoj-polo.webp`, set by `photoUrl` in `src/data/profile.ts`. A replacement needs a transparent background; a file path or a Cloudinary URL works.
- **Screenshots:** stored in `public/projects`. Each `src` in `src/data/projects.ts` also accepts a Cloudinary URL. Use a 16:10 image, ideally 1600 x 1000 px.

## Deploying

`vercel.json` sends every address to the app, so project pages open directly from a shared link.
