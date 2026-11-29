# S. Varsha & M. Siva Prasanth — Wedding Invitation

Interactive bilingual (English & தமிழ்) wedding invitation website built with React, Vite, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This repository is preconfigured for GitHub Pages with relative asset paths (`base: './'`), `.nojekyll`, `404.html` SPA fallback, and a GitHub Actions workflow (`.github/workflows/deploy.yml`).

1. Push this repository to GitHub on the `main` branch.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow will automatically build and publish your site to `https://<your-username>.github.io/<repo-name>/` (or your custom domain).
