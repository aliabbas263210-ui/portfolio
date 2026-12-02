# Ali Abbas Portfolio

A responsive portfolio built with Next.js, React, Tailwind CSS, and Lucide icons.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## MongoDB Atlas contact form

The contact form stores submissions in the `contact_messages` collection in the `ali_portfolio` database by default.

1. Create a free MongoDB Atlas cluster and a database user.
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI` to your Atlas connection string. Set `MONGODB_DB` only if you want a different database name.
3. Configure Atlas network access for your development machine and Vercel deployment.
4. Add `MONGODB_URI` and `MONGODB_DB` as environment variables in the Vercel project settings.

Never commit `.env.local` or paste database credentials into source files. The contact form validates and limits submissions; until MongoDB is configured, it displays an error and offers the direct email address.

## Checks

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Import this project’s Git repository in Vercel.
2. Select **Next.js** as the framework preset. Vercel detects the build command (`npm run build`) and output settings automatically.
3. Add `MONGODB_URI` and `MONGODB_DB` in the Vercel project’s environment-variable settings.
4. Deploy and confirm the Atlas network-access rules allow the Vercel deployment to connect.

Keep the profile image at `public/PHOTO.jpeg`. The printable résumé is maintained in `app/resume/page.js` with styles in `app/resume/resume.module.css`; regenerate `public/Ali_Abbas_Resume.pdf` from the `/resume` page using your browser's **Print → Save as PDF** whenever you update it. Update personal details and project information in `app/page.js` before publishing.
