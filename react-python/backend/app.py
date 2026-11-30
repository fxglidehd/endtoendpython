"""Mock Freelancer Tools Portal API (Flask).

Serves deterministic fake data for the React front end. No database: everything
is generated in memory at import time.
"""
import random
from datetime import date, timedelta

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow the Vite dev server (different origin) to call us

TODAY = date(2023, 10, 6)  # fixed "today" so the demo matches the design
TOTAL_ITEMS = 168


def fmt(d):
    return d.strftime("%m/%d/%Y") if d else None


# ---------------------------------------------------------------- content ---
SEED_ROWS = [
    ("[working title] Wants and Needs of an American Worker", "Draft", date(2023, 10, 22), None, None),
    ("Riding the World's Tallest Elevator", "Draft", date(2023, 10, 18), None, None),
    ("The Sweet Science", "Draft", date(2023, 10, 12), None, None),
    ("Hula Hoop Summer", "Draft", date(2023, 10, 9), date(2023, 10, 22), None),
    ("Runners of the Deep: A Profile of Scuba Divers", "Published", date(2023, 9, 24), date(2023, 10, 5), 66.14),
    ("The 10 Surprising Benefits of Sunlight", "Published", date(2023, 9, 23), date(2023, 5, 5), 76.98),
    ("You Already Know the Best Way to Dance", "Published", date(2023, 9, 21), date(2023, 2, 5), 34.35),
]
TOPICS = ["Urban Beekeeping", "The Return of Vinyl", "Night Markets of Asia", "Remote Work Myths",
          "Inside a Pastry Lab", "Cycling the Alps", "Quiet Luxury", "Tiny Homes, Big Dreams",
          "The Science of Sleep", "Retro Game Revival", "Coffee Beyond Espresso", "Wild Swimming Guide",
          "Mapping the Deep Sea", "Street Art Cities", "Modern Chess Boom"]


def build_content():
    rng = random.Random(42)  # seeded -> stable data between restarts
    rows = [
        {"name": n, "status": s, "submit_by": fmt(sb), "publish_date": fmt(pd) if pd else "TBD", "views_k": v}
        for n, s, sb, pd, v in SEED_ROWS
    ]
    d = date(2023, 9, 20)
    while len(rows) < TOTAL_ITEMS:
        d -= timedelta(days=rng.randint(1, 3))
        published = rng.random() > 0.2
        rows.append({
            "name": f"{rng.choice(TOPICS)} #{len(rows)}",
            "status": "Published" if published else "Draft",
            "submit_by": fmt(d),
            "publish_date": fmt(d + timedelta(days=rng.randint(3, 20))) if published else "TBD",
            "views_k": round(rng.uniform(5, 120), 2) if published else None,
        })
    for i, r in enumerate(rows, 1):
        r["id"] = i
    return rows


CONTENT = build_content()

# ------------------------------------------------------------ static data ---
USER = {"name": "Henning Drummond", "email": "hdrummond@mdb.co", "avatar": "https://i.pravatar.cc/80?img=12"}
COMPANY = "NewsNow, Inc: A MediaBlast Company"
PERFORMANCE = [
    {"label": "On time", "value": 94},
    {"label": "Approved", "value": 74},
    {"label": "Quality", "value": 78},
    {"label": "Rating", "value": 63},
]
CRITICAL_DATES = {
    "deadlines": [
        {"date": "10/12", "note": "6 days", "title": "The Sweet Science", "urgent": True},
        {"date": "10/18", "note": None, "title": "Riding the World's Tallest Elevator", "urgent": False},
        {"date": "10/22", "note": None, "title": "Wants and Needs of an American Worker", "urgent": False},
    ],
    "editorial": [
        {"date": "10/10", "note": "4 days", "title": "Editorial planning meeting", "urgent": True},
        {"date": "10/25", "note": None, "title": "Q4 style guide review", "urgent": False},
    ],
    "newsroom": [
        {"date": "10/13", "note": "7 days", "title": "Newsroom all-hands", "urgent": True},
        {"date": "10/30", "note": None, "title": "Freelancer onboarding webinar", "urgent": False},
    ],
}


# -------------------------------------------------------------- endpoints ---
@app.get("/api/health")
def health():
    return jsonify(status="ok")


@app.get("/api/profile")
def profile():
    return jsonify(user=USER, company=COMPANY, now="2023-10-06T20:34:00", notifications=5)


@app.get("/api/performance")
def performance():
    return jsonify(PERFORMANCE)


@app.get("/api/critical-dates")
def critical_dates():
    tab = request.args.get("tab", "deadlines")
    return jsonify(CRITICAL_DATES.get(tab, []))


@app.get("/api/content")
def content():
    """Paginated, searchable list. Query: page, per_page, search."""
    page = max(int(request.args.get("page", 1)), 1)
    per_page = min(max(int(request.args.get("per_page", 12)), 1), 100)
    q = request.args.get("search", "").strip().lower()
    items = [c for c in CONTENT if q in c["name"].lower()] if q else CONTENT
    pages = max(-(-len(items) // per_page), 1)
    start = (page - 1) * per_page
    return jsonify(items=items[start:start + per_page], page=page, pages=pages,
                   total=len(items), per_page=per_page)


@app.post("/api/content")
def submit_content():
    """Mock 'Submit new': prepends a draft to the in-memory list."""
    body = request.get_json(silent=True) or {}
    name = (body.get("name") or "").strip()
    if not name:
        return jsonify(error="name is required"), 400
    item = {"id": max(c["id"] for c in CONTENT) + 1, "name": name, "status": "Draft",
            "submit_by": fmt(TODAY + timedelta(days=14)), "publish_date": "TBD", "views_k": None}
    CONTENT.insert(0, item)
    return jsonify(item), 201


if __name__ == "__main__":
    app.run(port=5001, debug=True)
