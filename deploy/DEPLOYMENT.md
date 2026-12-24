# DWP Solutions — Deployment Guide

## Architecture Overview
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query, React Router (`HashRouter`).
- **Authentication**: Firebase Authentication (Google Sign-In). Admin access is strictly enforced via verified email allowlist and the `/admins` collection.
- **Database**: Cloud Firestore (configured in `firebase-applet-config.json` and protected by `firestore.rules`).
- **Themes**: Adaptive Dark and Light themes stored in `localStorage` (`dwp_solutions_theme`).

## 1. Local Verification & Build
```bash
npm install
npm run lint
npm run build
```

## 2. First-Time Admin Setup
1. Open the deployed site and navigate to `/#/admin`.
2. Sign in with the primary owner Google account (`dwilpras@gmail.com`).
3. On the **Dashboard** tab, click **Initialize Starter Data** once to write the initial solutions, applications, portfolio projects, technologies, founder profile, and insights into Firestore.
4. Review `firestore.rules` before sharing the platform publicly.

## 3. Container Deployment (Docker)
```bash
docker compose -f deploy/docker-compose.yml up -d --build
```
The application will serve on `http://localhost:8080`. Place it behind an HTTPS reverse proxy (Caddy, Nginx, Traefik, or Cloud Run) in production.

## 4. Security Rules Deployment
Whenever `firestore.rules` is updated:
```bash
npx eslint firestore.rules
firebase deploy --only firestore:rules
```
