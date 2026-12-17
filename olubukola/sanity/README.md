# Olubukola portfolio: Sanity Studio

The editor for www.olubukola.com. Everything on the site (text, images, case
studies, testimonials, certificates) is edited here.

## First-time setup (once)

1. Set the project ID from sanity.io/manage:
   - Studio: copy `sanity/.env.example` to `sanity/.env` and fill in `SANITY_STUDIO_PROJECT_ID`.
   - Website: add `VITE_SANITY_PROJECT_ID` in Vercel → Project → Settings →
     Environment Variables (and in `.env` for local dev), then redeploy.
2. In sanity.io/manage → **API**:
   - **Datasets**: make `production` **Public** (the site reads without a key).
   - **CORS origins**: add `http://localhost:3333` (Studio dev), plus
     `http://localhost:3000` and `https://www.olubukola.com` (the website).
3. Install and log in:
   ```sh
   cd sanity
   npm install
   npx sanity login
   ```
4. Copy the site's current content and images into Sanity:
   ```sh
   npm run import-content
   ```
   Safe to re-run: it only creates what's missing. `npm run import-content:replace`
   overwrites existing documents (and loses edits made in the Studio).
5. Publish the Studio (free hosting by Sanity):
   ```sh
   npm run deploy
   ```
   Pick a name such as `olubukola-portfolio` → https://olubukola-portfolio.sanity.studio

## Day to day

- Run locally: `npm run dev` → http://localhost:3333
- Changes appear on the site within a few minutes of **Publish** (no redeploy).
- Headings: wrap words in `*asterisks*` for the purple italic accent.
- Case studies: order with the **Order** field (lower first). The web address
  is `/work/<web address>`.
- If Sanity is ever unreachable, the site falls back to the content in
  `src/content/fallback.ts`.

## Changing the content model

Schemas are in `schemas/`. Field names match `src/content/types.ts`, and the
website's queries are in `src/content/queries.ts`: change all three together.
