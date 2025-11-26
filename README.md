# AlienSoft Product Manager (Vue 3)

A mini Product Management App built with Vue 3, Vue Router, Pinia, Tailwind CSS, and Axios. It integrates with DummyJSON for authentication and product CRUD.

## Features
- User authentication (login + token persistence)
- Product listing with search
- View product details
- Add product (optional update/delete via DummyJSON)
- State management with Pinia

## Tech Stack
- Vue 3 (Composition API)
- Vue Router (hash mode for GitHub Pages)
- Pinia
- Tailwind CSS (primary color `#000080`)
- Axios

## Setup
```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Login
Use any valid DummyJSON user, e.g.:
- Username: `emilys`
- Password: `emilyspass`

## Scripts
- `npm run dev` – start development server
- `npm run build` – build for production
- `npm run preview` – preview built app locally

## Project Structure
- `src/router/` – routes (`/login`, `/products`, `/products/:id`, `/products/new`)
- `src/stores/` – Pinia stores (`auth`, `products`)
- `src/pages/` – page components
- `src/api/client.js` – Axios client with token injection

## Deployment (GitHub Pages)
This project is configured with hash-based routing for GitHub Pages.

1. Create a public GitHub repository and push this project.
2. Configure Vite base path if your repo name is not root hosting:
   - In `vite.config.js`, set `base: '/<your-repo>/'`.
3. Add a GitHub Actions workflow to deploy `dist` to `gh-pages` (example):
```yaml
name: Deploy
on:
  push:
    branches: [ main ]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```
4. Enable GitHub Pages on the `gh-pages` branch in repository settings.

## Assumptions
- DummyJSON endpoints are publicly accessible.
- Auth token is stored in `localStorage` for simplicity.
- Minimal error handling; extend as needed.
