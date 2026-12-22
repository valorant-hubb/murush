# BINBOND 1853 — Emerald Edition

A cinematic, responsive product experience with a procedural Three.js watch model and an Express + SQLite backend.

## Features
- Interactive WebGL watch model: orbit, zoom and auto-rotation.
- Exploded-view mode and front/back camera presets.
- Procedural metal case, emerald dial, indices, hands, crown and articulated bracelet.
- Responsive layout and reduced-motion support.
- Express API with SQLite persistence for contact inquiries.
- Basic API rate limiting, input validation and health endpoint.

## Run locally
Requires Node.js 20+.

```bash
npm install
npm start
```

Open http://localhost:3000

## API
- GET /api/health — health check.
- POST /api/inquiries — JSON body: {"name":"...","email":"...","message":"..."}.
  Inquiries are stored in data.sqlite (created automatically).

## Deployment
This is a full-stack Node.js application. GitHub Pages can host only the static frontend and cannot run Express or SQLite. Deploy this repository to a Node-capable host (for example Render, Railway, or a VPS) to enable the API and persistent database. Use npm install as the build command and npm start as the start command. Attach persistent storage and set DB_PATH to a path on that storage if the platform uses ephemeral filesystems.

## 3D model accuracy
The watch is a procedural visual model inspired by the user-provided product photos, not a manufacturer CAD file. The exploded internal quartz mechanism is explained conceptually; the exact installed caliber and materials have not been independently verified.
