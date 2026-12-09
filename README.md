<div align="center">
  <img src="frontend/src/app/icon.svg" alt="SkillSaathi AI logo" width="84" height="84" />
  <h1>SkillSaathi AI</h1>
  <p><strong>Build skills. Show your work.</strong></p>
  <p>A full-stack career planning workspace that turns learning goals into practical projects and portfolio evidence.</p>
  <p>
    <a href="https://skill-sathi-full-application.vercel.app"><img alt="Live demo" src="https://img.shields.io/badge/Live_Demo-Open_App-2563eb?style=for-the-badge&logo=vercel" /></a>
    <a href="https://skillsaathi-api.onrender.com/health"><img alt="Backend health" src="https://img.shields.io/badge/Backend-Health_Check-46E3B7?style=for-the-badge&logo=render&logoColor=black" /></a>
  </p>
  <p>
    <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" />
    <img alt="React 19" src="https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white" />
    <img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
    <img alt="Node.js 22" src="https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs&logoColor=white" />
    <img alt="Version 0.1.0" src="https://img.shields.io/badge/version-0.1.0-blue" />
  </p>
  <p><a href="#features">Features</a> · <a href="#architecture">Architecture</a> · <a href="#getting-started">Getting Started</a> · <a href="#api-reference">API</a> · <a href="#deployment">Deployment</a></p>
</div>

---

## Overview

Students often know which technology they want to learn but struggle to decide what to study next, how to practice it, and how to demonstrate their progress. SkillSaathi AI brings those steps together in one interactive workspace: select a career track, assess your skills, build projects, follow a structured roadmap, and export a portfolio.

The current release is a minimum viable product (MVP) with curated career content and deterministic recommendations based on self-assessment. Despite the product name, this version does not call an LLM or require an AI API key.

## Live application

| Component | Hosting | Link |
| --- | --- | --- |
| Frontend | Vercel | [Launch SkillSaathi AI](https://skill-sathi-full-application.vercel.app) |
| Backend | Render | [API health check](https://skillsaathi-api.onrender.com/health) |
| Catalog | Render | [View catalog JSON](https://skillsaathi-api.onrender.com/api/catalog) |

> The backend uses a free Render instance. After inactivity, the first request may take longer while the service starts. If the catalog is temporarily unavailable, retry from the frontend.

## Features

| Module | What it does |
| --- | --- |
| Career Discovery | Select a technical career track and your experience level. |
| Skill Gap Analysis | Rate skills on three levels, calculate readiness, and identify learning priorities. |
| Project Lab | Choose track-specific projects, track milestones, and attach evidence links. |
| Roadmap Builder | Follow a 4-, 8-, or 12-week learning plan and mark progress. |
| Portfolio Builder | Collect completed projects and skills marked ready to apply; download a Markdown portfolio. |
| Personal Workspace | Save progress and theme preferences in browser storage, with light and dark modes. |

### Supported career tracks

| Track | Skills covered | Example projects |
| --- | --- | --- |
| Java Backend | Java, SQL, Spring Boot, REST, testing and deployment | Job Application Tracker; Inventory Service |
| Android with Kotlin | Kotlin, Jetpack Compose, Room, app state, testing and release | Habit Tracker; Expense Log |
| Python Data | Python, pandas, SQL, visualization and reporting | Mobility Demand Dashboard; Sales Data Quality Report |
| React Frontend | HTML, CSS, accessibility, JavaScript, TypeScript and React | Study Planner; Open Library Explorer |

Four tracks, sixteen skill entries, eight suggested projects, and three roadmap durations are included in the curated catalog.

### How it works

1. Choose a career track and experience level.
2. Assess each skill as **New to it**, **Practicing**, or **Can apply it**.
3. Review learning priorities and the readiness score.
4. Save projects, complete milestones, and attach evidence links.
5. Choose a roadmap duration and track learning progress.
6. Export your completed work as `skillsaathi-portfolio.md`.

The readiness score is the sum of self-assessment ratings divided by the maximum possible score, expressed as a rounded percentage. It is a personal progress indicator, not a verified hiring assessment.

## Architecture

```mermaid
flowchart TD
    U["Student / browser"] --> F["Next.js frontend on Vercel"]
    F -->|"Server-side GET /api/catalog"| B["Node.js HTTP API on Render"]
    B --> C["Curated career catalog"]
    U <-->|"Read / write progress"| L["Browser localStorage"]
    U --> P["Markdown portfolio export"]
```

The frontend and backend are independently deployable from a single GitHub repository. Next.js loads the catalog server-side using `API_BASE_URL`, so the browser does not need to call the Render service directly. The frontend handles interaction, progress calculations and portfolio export; the backend serves the read-only catalog.

### Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js App Router, React, TypeScript |
| Styling | CSS and Tailwind CSS tooling |
| Backend | Node.js 22, native `node:http`, JavaScript ES modules |
| Persistence | Browser localStorage |
| API format | JSON over HTTP/HTTPS |
| Deployment | Vercel (frontend), Render (backend) |
| Tooling | npm, ESLint, Git and GitHub |

## Repository structure

```text
Skill_Sathi_Full_Application/
├── frontend/
│   ├── src/app/
│   │   ├── page.tsx         # Server-side catalog loading
│   │   ├── workspace.tsx    # Interactive career workspace
│   │   ├── catalog.ts       # Catalog TypeScript types
│   │   ├── layout.tsx       # Root layout
│   │   ├── globals.css      # Global styles
│   │   └── icon.svg         # Application icon
│   ├── .env.example         # Example API configuration
│   ├── next.config.ts
│   ├── package.json
│   └── package-lock.json
├── backend/
│   ├── catalog.mjs          # Tracks, skills, projects and roadmap phases
│   ├── server.mjs           # HTTP server and endpoints
│   ├── Dockerfile           # Standalone backend container
│   ├── package.json
│   └── package-lock.json
├── .github/workflows/       # Versioned releases and container publishing
├── render.yaml              # Render Blueprint
└── README.md
```

## Getting started

### Prerequisites

- Node.js **22.x** and npm
- Git
- Two terminal sessions (one for each service)

### 1. Clone the repository

```bash
git clone https://github.com/msm2314/Skill_Sathi_Full_Application.git
cd Skill_Sathi_Full_Application
```

### 2. Start the backend

```bash
cd backend
npm ci
npm run dev
```

The backend listens on `http://127.0.0.1:4000` by default.

### 3. Start the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment variables

| Variable | Service | Local default | Purpose |
| --- | --- | --- | --- |
| `API_BASE_URL` | Frontend | `http://127.0.0.1:4000` | Origin of the backend API |
| `PORT` | Backend | `4000` | HTTP server listening port; supplied by Render in production |

For the frontend, use the backend origin without an endpoint suffix. No database credentials, third-party API keys or authentication secrets are required by this MVP.

## API reference

Production base URL: `https://skillsaathi-api.onrender.com`

Local base URL: `http://127.0.0.1:4000`

| Method | Endpoint | Description |
| --- | --- | --- |
| GET / HEAD | `/health` | Service health |
| GET / HEAD | `/api/catalog` | Career tracks, projects, durations, rating levels and roadmap phases |

### Health check

```bash
curl -fsS https://skillsaathi-api.onrender.com/health
```

```json
{"status":"ok"}
```

### Career catalog

```bash
curl -fsS https://skillsaathi-api.onrender.com/api/catalog
```

| Response field | Type | Meaning |
| --- | --- | --- |
| `tracks` | Array of objects | Track IDs, titles, icons, focus areas, skills and projects |
| `durations` | Number array | Available roadmap durations: 4, 8, 12 |
| `levels` | String array | Three skill self-assessment levels |
| `phases` | Array of string pairs | Roadmap phase titles and descriptions |

Responses use JSON. Unknown endpoints return HTTP `404`; unsupported methods return HTTP `405`.

## Build and verification

With the backend running, open a terminal in `frontend/`:

```bash
npm ci
npm run lint
npm run build
npm start
```

Verify local endpoints from another terminal:

```bash
curl -fsS http://127.0.0.1:4000/health
curl -fsS http://127.0.0.1:4000/api/catalog
```

For a manual end-to-end check, select a track, update skill ratings, save and complete a project, change roadmap duration, reload the page, and export the portfolio. Confirm that progress persists in the same browser.

## Deployment

### Backend — Render

Create a Blueprint from this repository using the root `render.yaml`, or create a Web Service with the following configuration:

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Runtime | Node.js |
| Root directory | `backend` |
| Build command | `npm ci` |
| Start command | `npm start` |
| Health check path | `/health` |
| Instance type | Free |

The server uses the platform-provided port and binds to `0.0.0.0`.

### Frontend — Vercel

Import this repository as a single Next.js project with the following settings:

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Framework | Next.js |
| Root directory | `frontend` |
| Build and output settings | Next.js defaults |
| Environment variable | `API_BASE_URL=https://skillsaathi-api.onrender.com` |

Set the environment variable for Production and Preview. Redeploy after any environment variable change. If deploying a fork, replace the URL with your own Render service origin.

When Git-based auto-deployment is enabled, pushes to the production branch trigger deployments. Keep the same frontend origin if you want to preserve access to existing browser-stored progress.

## Current limitations

- Recommendations use a curated catalog and self-reported ratings, not a generative AI model.
- Progress is stored on the current browser and origin; there is no account system, cloud synchronization or server-side user database.
- Clearing site storage removes saved progress. Export completed work before clearing storage.
- The free backend can experience cold starts.

## Roadmap

Potential future enhancements (not implemented in this release):

- User accounts and persistent, cross-device progress.
- AI-assisted career guidance and personalized learning recommendations.
- More career tracks, projects and resource links.
- Automated integration and end-to-end tests.
- Enhanced portfolio sharing and export options.

## Releases and packages

- [GitHub releases](https://github.com/msm2314/Skill_Sathi_Full_Application/releases) — versioned source releases and release notes.
- [GitHub packages](https://github.com/msm2314?tab=packages) — container registry packages.
- [GitHub Actions](https://github.com/msm2314/Skill_Sathi_Full_Application/actions) — release and container publishing workflow status.

Both application manifests currently use version `0.1.0` and are marked private; the app is intended to be deployed as a web service rather than installed as a public npm library. The release workflow creates a GitHub release when both manifest versions match and the corresponding release does not already exist.

### Backend container

Build and run the backend independently from the repository root:

```bash
docker build -t skillsaathi-backend backend
docker run --rm -p 127.0.0.1:4000:4000 skillsaathi-backend
```

The publishing workflow tests the health and catalog endpoints before pushing the image to `ghcr.io/msm2314/skillsaathi-backend`. Successful main-branch builds publish a `latest` tag and a commit-specific tag. Pull the registry image after publishing succeeds and you have access to the package:

```bash
docker pull ghcr.io/msm2314/skillsaathi-backend:latest
docker run --rm -p 127.0.0.1:4000:4000 ghcr.io/msm2314/skillsaathi-backend:latest
```

These workflows do not replace the existing Vercel and Render deployments.

## Contributing

1. Fork the repository and create a feature branch.
2. Make focused changes and run the lint/build checks.
3. Test the affected workflow and open a pull request with a clear description.

Report bugs and suggest enhancements using [GitHub Issues](https://github.com/msm2314/Skill_Sathi_Full_Application/issues).

## Author

**Shreyas Mahajan** · [GitHub](https://github.com/msm2314) · [LinkedIn](https://www.linkedin.com/in/shreyas-mahajan-0135372b0)

## License

No explicit license has been added to this repository. Public visibility does not itself grant permission to reuse or redistribute the source.

---

<div align="center">
  <strong>Learn with purpose. Build with confidence. Show what you can do.</strong>
</div>
