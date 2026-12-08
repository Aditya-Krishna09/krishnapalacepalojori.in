# Krishna Palace Website

Website for Krishna Palace in Palojori, Deoghar, built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Local development

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Production build

```sh
npm run build
npm run preview
```

The production files are generated in `dist/`.

## GitHub Pages deployment

Pushing to `main` runs `.github/workflows/deploy.yml` and publishes the site to:

`https://aditya-krishna09.github.io/krishnapalacepalojori.in/`

The production build uses the repository subpath as its Vite base. GitHub Pages builds use hash-based client-side routes so page navigation and refreshes work without server-side rewrite support. The workflow configures GitHub Pages for Actions deployments.
