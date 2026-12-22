# BINBOND 1853 — Emerald Edition

A cinematic, responsive product experience with a procedural Three.js watch model and an optional Express + SQLite backend.

## Features
- Interactive WebGL watch model: orbit, zoom and auto-rotation.
- Exploded-view mode and front/back camera presets.
- Procedural metal case, emerald dial, indices, hands, crown and articulated bracelet.
- Responsive layout and reduced-motion support.
- Express API with SQLite persistence for contact inquiries when run on a Node.js host.

## Free static hosting: GitHub Pages
The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Pushes to `main` automatically publish the static site.
4. Check the **Actions** tab for the deployment result.

Expected URL: https://valorant-hubb.github.io/murush/

See [DEPLOYMENT.md](DEPLOYMENT.md) for details.

**Important:** GitHub Pages serves static files only. It does not run Express, Node.js or SQLite. The 3D frontend can work there, but `POST /api/inquiries` will not save inquiries until a separate backend/form service is configured.

## Run the full application locally
Requires Node.js 20+.

```bash
npm install
npm start
```

Open http://localhost:3000

## API (Node.js hosting only)
- GET `/api/health` — health check.
- POST `/api/inquiries` — JSON body: `{"name":"...","email":"...","message":"..."}`.
- Inquiries are stored in `data.sqlite` (created automatically).

## 3D model accuracy
The watch is a procedural visual model inspired by the user-provided product photos, not a manufacturer CAD file. The exploded internal quartz mechanism is explained conceptually; the exact installed caliber and materials have not been independently verified.
