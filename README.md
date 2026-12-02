# The SR Chronicles

A single, portrait-first interactive engagement invitation for Sowmya and Ruthwik, celebrating both families together.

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

## Invitation

- Invitation: `https://sowmya-parsi.github.io/the-sr-chronicles/`

The invitation includes an animated temple-door entrance, the supplied Ganesha artwork, a story carousel, interactive family cards, live countdown, calendar download, venue address copy, a scannable QR code, and a tap-to-bloom blessings garden. Blessings are purely visual interactions; the site does not collect or store guest messages. The former `/bride` and `/groom` paths redirect to the single invitation.

## GitHub Pages deployment

The repository is configured for the `/the-sr-chronicles/` project-site base path. The workflow at `.github/workflows/deploy.yml` builds and deploys to GitHub Pages when a commit is pushed to `main`, or when manually started from the Actions tab.

One-time repository setup:

1. Open **Settings → Pages** in the GitHub repository.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push changes to `main` and follow the **Deploy to GitHub Pages** workflow in the **Actions** tab.

The built `404.html` fallback supports direct visits and browser refreshes with GitHub Pages hosting. No paid hosting or runtime services are used.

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

Update the invitation wording and shared event details in `src/config/invitationData.ts`. The opening and full invitation use a soft-pink, champagne-gold and glitter theme, with the Ganesha and couple illustrations in `public/ganesha-blessing.png` and `public/couple-illustration.png`. Background music attempts to autoplay from the beginning and loops without on-page playback controls. If a browser blocks autoplay, music starts on the guest’s first interaction when they open the invitation. The supplied three-minute excerpt is at `public/music/engagement-instrumental.wav`. The supplied Send Love artwork remains in `public/send-love-art.png`, but is intentionally not displayed so the blessings garden has one clear lotus interaction.
