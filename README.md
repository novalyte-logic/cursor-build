# Novalyte Cloud Run App

Enterprise-grade single-page application powered by **Vite + React 18** on the frontend and a lightweight **Express** server for production. The project is containerized and ready for Google Cloud Run.

## Tech Stack

- React 18, React Router 6, TypeScript
- Vite build & dev tooling
- Express + compression for serving the production build
- Docker & Cloud Build for CI/CD into Cloud Run

## Local Development

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`. Hot reloading is enabled out of the box.

## Production Build & Preview

```bash
npm run build         # Generates dist/
npm start             # Serves the optimized build via Express (uses PORT or 8080)
```

If you need to preview without the Node server you can still run `npm run preview`.

## Docker

```bash
docker build -t novalyte-app:latest .
docker run --rm -p 8080:8080 -e PORT=8080 novalyte-app:latest
```

The container image matches what is deployed to Cloud Run (multi-stage Node 18 Alpine build).

## Google Cloud Run Deployment

### Cloud Build pipeline

```bash
gcloud builds submit --config=cloudbuild.yaml --project=$PROJECT_ID
```

### Manual push + deploy

```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/novalyte-app
gcloud run deploy novalyte-app \
  --image gcr.io/PROJECT_ID/novalyte-app \
  --region=us-west1 \
  --allow-unauthenticated
```

Cloud Run automatically injects `PORT`; the Express server binds to it (`0.0.0.0:${PORT}`).

## Configuration Files

- `Dockerfile`: Multi-stage build using `node:18-alpine`
- `cloudbuild.yaml`: Build, push, and deploy via Cloud Build
- `cloudrun.yaml`: Service manifest for `us-west1`

## Useful Commands

- `npm run lint` – _(add when linting is introduced)_
- `npm run test` – _(add when automated tests are introduced)_

Feel free to extend the stack with your preferred tooling; the base project is intentionally lightweight and production-ready for Cloud Run.
