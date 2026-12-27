# Ship Crest Way

Website and operations platform for Ship Crest Way (shipcrestway.com): public site with live shipment
tracking, quotes and bookings, and a private admin console for shipments, tracking events, documents,
quotes and messages.

**Stack:** React 18, TypeScript, Vite · Express 5, SQLite (`node:sqlite`) · Leaflet, jsPDF

It runs as **one Node.js server**, so it needs a host that runs Node. GitHub Pages serves static files
only and cannot run it.

## Requirements

- Node.js 22.5 or newer

## Run locally

```bash
cp .env.example .env   # then set ADMIN_PASSWORD_HASH and SESSION_SECRET (instructions in the file)
npm install            # also builds the app
npm run dev            # API on :5000, site on :3000
```

Admin console: `http://localhost:3000/admin/`

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | API and Vite dev server together |
| `npm run build` | Type-check and build into `dist/` and `dist-server/` |
| `npm start` | Run the production build |
| `npm test` | Run the tests in `scripts/` |

## Deploy

Follow [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Set secrets in the host's environment settings, and keep
the database (`DB_PATH`) and uploads (`UPLOADS_DIR`) outside the deploy folder so a redeploy does not
delete them. Never commit `.env`, a database file or uploaded files.

## Documentation

- [docs/PROJECT_TRACKER.md](docs/PROJECT_TRACKER.md): status, open questions, decisions
- [docs/BRAND_GUIDE.md](docs/BRAND_GUIDE.md), [docs/CONTENT.md](docs/CONTENT.md): brand and copy
- [docs/MOTION_3D_SPEC.md](docs/MOTION_3D_SPEC.md): motion and performance budget
