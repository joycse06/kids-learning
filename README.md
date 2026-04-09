# Eggventure Academy

A Vite + React static learning site for ages 7-10, built for mobile touch use and GitHub Pages deployment.

## Features

- Gamified sections: Math, English, Science, STEM, and Coloring.
- Global egg collection score saved in localStorage.
- Multiplication unlock flow: solve math to earn tokens, then play the tap arcade.
- Daily-style quest board with claimable egg rewards.
- Modular activity code under `src/activities/*`.

## Scripts

- `npm run dev` starts local development server.
- `npm run build` builds production assets into `dist/`.
- `npm run preview` previews the production build locally.

## Deployment

- GitHub Pages workflow: `.github/workflows/deploy.yml`.
- Vite base path uses relative assets (`base: './'`) for Pages compatibility.
