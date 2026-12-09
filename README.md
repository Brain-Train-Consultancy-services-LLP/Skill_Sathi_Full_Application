# SkillSaathi AI

SkillSaathi AI is a browser-based career planning MVP for students exploring Java Backend, Android with Kotlin, Python Data, and React Frontend.

- **Discover** a track based on the work you want to do and your experience.
- **Assess** your skills and prioritize the gaps you report.
- **Build** track-specific projects and record milestone progress and evidence links.
- **Plan** your learning with a 4-, 8-, or 12-week roadmap.
- **Prove** your skills with an automatically generated portfolio and a Markdown download.

Recommendations use curated track data and self-assessments. The workspace saves progress and theme in local browser storage. Clearing that storage resets the workspace.

## Project layout

- `frontend/` contains the Next.js app, workspace UI, browser storage, and portfolio export.
- `backend/` contains the standalone Node.js HTTP API and curated tracks, projects, rating levels, and roadmap phases. `GET /api/catalog` returns the workspace catalog. `GET /health` reports service health.
- `render.yaml` configures the backend as a Render web service.

## Run locally

Use Node.js 22. From the repository root, start the API in one terminal.

```bash
cd backend
npm ci
npm run dev
```

Start the frontend in a second terminal.

```bash
cd frontend
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The frontend server reads the API at `http://127.0.0.1:4000` by default. To override it, copy `frontend/.env.example` to `frontend/.env.local`, edit `API_BASE_URL`, and restart Next.js.

To check the frontend production build, run `npm run lint` and `npm run build` inside `frontend/`, then `npm start` with the API running.

## Deploy

1. Push this directory structure to your Git repository.
2. In Render, create a Blueprint from that repository and apply the root `render.yaml`. For manual Web Service setup, select Node, set the root directory to `backend`, build command to `npm ci`, start command to `npm start`, and health check path to `/health`.
3. Visit `/health` on the assigned Render URL and confirm it returns `{"status":"ok"}`.
4. In the existing Vercel project, set the Root Directory to `frontend` and use the Next.js preset. Set `API_BASE_URL` to the Render service origin (for example, `https://your-service.onrender.com`) and redeploy. Keeping the existing frontend domain preserves access to browser-saved progress.

## Contributing

For substantial changes, open an issue first to discuss the proposal.

## License

No license has been specified.
