# Armoury Group Category Page New Layout

This is a React/Vite project based on the HTML mockup for the Armoury Group Category Page, polished for deployment to GitHub Pages.

## Tasks Completed from Workflow
1. **Configured `package.json`**: Initialized with React, Vite, Tailwind CSS, and Typescript.
2. **GitHub Action Setup**: Added `.github/workflows/deploy.yml` for direct, automated deployment to GitHub Pages upon pushing to `main`.
3. **Designed `.gitignore`**: Excluded `node_modules`, `dist`, local environment variables, and IDE configuration files to prevent uploading unnecessary and sensitive data.
4. **Vite Configuration**: Configured `vite.config.ts` with `base: '/armoury-group-category-page-new-layout/'` to ensure all assets resolve correctly on GitHub Pages subpaths.
5. **README Update**: Logged all operations to this `README.md`.

## Local Development

1. Run `npm install` to install dependencies.
2. Run `npm run dev` to start the local development server.

## Deployment

Simply commit and push changes to the `main` branch. The configured GitHub Actions workflow (`deploy.yml`) will automatically build and deploy the React application to GitHub Pages.
