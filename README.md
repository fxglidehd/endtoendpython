# Freelancer Tools Portal — React + Python mock API

A purple/pink re-skin of the NewsNow "Content manager" dashboard.
Light purple replaces green (sidebar, rows, status pills); pink is the accent (buttons, rings, active tab, badges).

```
backend/    Flask mock API  (port 5001)   -> see backend/README.md
frontend/   React + Vite app (port 5173)  -> proxies /api to the backend
```

## Run
```bash
# terminal 1
cd backend && python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && python app.py
# terminal 2
cd frontend && npm install && npm run dev      # open http://localhost:5173
```

## Frontend code summary (`frontend/src`)
| File | Role |
|---|---|
| `main.jsx` | Mounts `<App/>` and loads `styles/app.css`. |
| `App.jsx` | Page layout: sidebar + main column (header, top panel, content table). Fetches the profile once and tracks the active nav item. |
| `api.js` | `fetch` wrappers for each backend endpoint (`/api/...`). |
| `hooks.js` | `useAsync(loader, deps)` returns `{data, loading, error}`, ignoring stale responses. |
| `components/Sidebar.jsx` | Logo, nav (Calendar, Content manager, Content performance, Payroll), help/feedback/notifications with pink badge, user card. |
| `components/Header.jsx` | Title, company, and formatted date/time from the API. |
| `components/CriticalDates.jsx` | Deadlines / Editorial / Newsroom tabs; each re-fetches and renders a timeline (urgent dates get a pink dot). |
| `components/PerformanceStats.jsx` | Four SVG progress rings (`stroke-dashoffset` driven by the percent). |
| `components/ContentTable.jsx` | Debounced search, server-side pagination (12/page), status pills, views column, refresh, and "Submit new" (POSTs a draft). |
| `components/Icons.jsx` | Inline SVG icon set. |
| `styles/app.css` | Theme tokens in `:root` (`--purple-*`, `--pink*`); change these to re-theme. |

Vite config proxies `/api` to `http://localhost:5001`, so no CORS or base URL setup is needed in the browser.
