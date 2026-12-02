# Basil & Brick — Modern Casual Dining

Independent concept website for **Basil & Brick** (*Good food. Great company.*), built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and self-hosted `@fontsource-variable` fonts.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Scripts

```bash
npm run lint
npm run typecheck
npm run build
```

## Deploying to Vercel

1. Push the `basil-and-brick` directory to its own GitHub repository (or select `basil-and-brick` as the **Root Directory** if deploying from a parent repo).
2. In Vercel, keep the default **Next.js** framework preset (`npm run build`).
3. Optional environment variable:
   - `NEXT_PUBLIC_SITE_URL`: Custom canonical URL (defaults automatically to `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL` on Vercel).
4. All fonts (`@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/dm-sans`) and images (`public/images/`) are bundled locally—no external database or API keys are required.
