# The SR Chronicles

A classic, portrait-first engagement invitation for Sowmya and Ruthwik. The bride-side and groom-side experiences share the same components and venue details, with family-specific copy at `/bride` and `/groom`.

## Local development

Requirements: Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Vite prints the local development URL. To verify the production output locally:

```sh
npm run build
npm run preview
```

The build runs the TypeScript project check and creates a `404.html` SPA fallback alongside the production site.

## Invitation routes

- Bride-side: `https://sowmya-parsi.github.io/the-sr-chronicles/bride`
- Groom-side: `https://sowmya-parsi.github.io/the-sr-chronicles/groom`

The root URL presents both invitation choices. Each invitation includes the animated double-door entrance, event countdown, family-specific names and regards, print-ready portrait PDF, WhatsApp share link, and a QR code generated from the exact Google Maps venue URL.

## GitHub Pages deployment

The repository is configured for the `/the-sr-chronicles/` project-site base path. The workflow at `.github/workflows/deploy.yml` builds and deploys to GitHub Pages when a commit is pushed to `main`, or when manually started from the Actions tab.

One-time repository setup:

1. Open **Settings → Pages** in the GitHub repository.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push changes to `main` and follow the **Deploy to GitHub Pages** workflow in the **Actions** tab.

The built `404.html` fallback lets React Router handle direct visits and browser refreshes on `/bride` and `/groom` with GitHub Pages hosting. No paid hosting or runtime services are used.

If a first deployment fails because Pages is not enabled yet, enable **GitHub Actions** as the Pages source, then rerun the failed workflow from the **Actions** tab or push a new commit to `main`.

## Project structure

```text
src/
  components/
    CountdownTimer.tsx
    InvitationCard.tsx
    LocationQRCode.tsx
    TempleEntrance.tsx
  config/
    invitationData.ts
  App.tsx
  main.tsx
  styles.css
.github/workflows/deploy.yml
```

Update the family-specific invitation wording in `src/config/invitationData.ts`. The date, time, venue address, and Maps URL are shared from the same configuration to keep both versions consistent.
