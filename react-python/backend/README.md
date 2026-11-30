# Mock API (Flask)

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python app.py          # http://localhost:5001
```

## Code summary — `app.py`
| Piece | Purpose |
|---|---|
| `build_content()` | Creates 168 content rows: 7 hand-written rows matching the design, the rest generated with a seeded RNG so data is stable across restarts. |
| `USER`, `PERFORMANCE`, `CRITICAL_DATES` | Static in-memory fixtures. |
| `GET /api/profile` | Signed-in user, company name, "current" timestamp, notification count. |
| `GET /api/performance` | Four percentage stats for the ring charts. |
| `GET /api/critical-dates?tab=` | Upcoming dates for `deadlines`, `editorial` or `newsroom`. |
| `GET /api/content?page=&per_page=&search=` | Paginated, case-insensitive name search; returns `items, page, pages, total`. |
| `POST /api/content` | Mock "Submit new": adds a Draft to the in-memory list (resets on restart). |
| `GET /api/health` | Liveness check. |

CORS is enabled via `flask-cors` so the Vite dev server can call it. There is no database or auth.
