# ML Dataset Explorer

ML Dataset Explorer is a beginner full-stack application demonstrating CRUD-driven dataset metadata management. The frontend is a React + TypeScript + Tailwind app and the backend is a FastAPI service using SQLite. The project is intended for learning REST APIs, frontend-backend integration, and simple dataset analysis concepts.

Contents
- `frontend/` — Vite + React + TypeScript + Tailwind frontend
- `backend/` — FastAPI backend, Pydantic schemas, SQLite persistence

Project Overview
----------------
This app allows users to create, view, edit, delete, and inspect basic statistics for machine learning datasets (metadata only). The backend exposes REST endpoints and seeds realistic example datasets (Iris, MNIST, CIFAR-10, IMDB Reviews) on first run.

Technologies Used
-----------------
- Frontend: React, TypeScript, Vite, Tailwind CSS v3, Axios
- Backend: FastAPI, Pydantic, Uvicorn, SQLAlchemy, SQLite
- Optional: Pandas (for future CSV parsing)

Project layout (top-level)

- [backend](backend)
	- [backend/main.py](backend/main.py) — FastAPI app, CRUD routes, stats, DB seeding
	- [backend/models.py](backend/models.py) — SQLAlchemy model + Pydantic schemas
	- [backend/database.py](backend/database.py) — SQLite engine and session
	- [backend/requirements.txt](backend/requirements.txt)
- [frontend](frontend)
	- [frontend/src/App.tsx](frontend/src/App.tsx) — main React app
	- [frontend/src/api.ts](frontend/src/api.ts) — Axios instance
	- [frontend/src/components/DatasetCard.tsx](frontend/src/components/DatasetCard.tsx)
	- [frontend/src/components/DatasetForm.tsx](frontend/src/components/DatasetForm.tsx)
	- [frontend/src/components/Stats.tsx](frontend/src/components/Stats.tsx)
	- [frontend/package.json](frontend/package.json)

Features Implemented
--------------------
- Create Dataset (POST `/datasets`) via UI form
- View Datasets (GET `/datasets`) in a card-based layout
- Update Dataset (PUT `/datasets/{id}`) — partial updates supported
- Delete Dataset (DELETE `/datasets/{id}`)
- Dataset Status field with multiple states
- Dataset statistics endpoint (GET `/datasets/stats`) and client-side fallback
- Seeded example datasets: Iris, MNIST, CIFAR-10, IMDB Reviews

Run the project from scratch (Windows)
-----------------------------------
1) Backend

```powershell
cd "C:\Users\anwar\OneDrive\Desktop\ML Explorer"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r "backend/requirements.txt"
# start backend server
uvicorn backend.main:app --reload
```

Open API docs: http://127.0.0.1:8000/docs

2) Frontend

Prerequisite: install Node.js (LTS) / npm

```powershell
cd "C:\Users\anwar\OneDrive\Desktop\ML Explorer\frontend"
npm install
npm run dev
```

Vite will print the local dev URL (commonly http://127.0.0.1:5173). Open it in a browser.

API Documentation
-----------------
The API uses JSON bodies. `Dataset` fields:

- `id` (int) — server-assigned
- `name` (string) — required when creating
- `description` (string)
- `type` (string) — `Tabular` | `Image` | `Text` | `Audio`
- `rows` (int)
- `features` (int)
- `status` (string) — `Not Explored` | `Exploring` | `Ready for Training` | `Trained`

1) List Datasets
- Method: `GET`
- Path: `/datasets`
- Query: `search` (optional)
- Response: `200` JSON array of `Dataset` objects

Example response:
```
[
	{
		"id": 1,
		"name": "Iris Dataset",
		"description": "Flower classification dataset",
		"type": "Tabular",
		"rows": 150,
		"features": 4,
		"status": "Ready for Training"
	}
]
```

2) Get Dataset by ID
- Method: `GET`
- Path: `/datasets/{id}`
- Response: `200` JSON `Dataset`

3) Create Dataset
- Method: `POST`
- Path: `/datasets`
- Body (JSON):
```
{
	"name": "Iris Dataset",
	"description": "Flower classification dataset",
	"type": "Tabular",
	"rows": 150,
	"features": 4,
	"status": "Ready for Training"
}
```
- Response: `200` JSON created `Dataset` (with `id`)

4) Update Dataset (partial)
- Method: `PUT`
- Path: `/datasets/{id}`
- Body: any subset of `description`, `type`, `rows`, `features`, `status`
- Response: `200` JSON updated `Dataset`

5) Delete Dataset
- Method: `DELETE`
- Path: `/datasets/{id}`
- Response: `200` JSON `{ "ok": true }`

6) Dataset Statistics
- Method: `GET`
- Path: `/datasets/stats`
- Response: `200` JSON
```
{
	"total": 4,
	"counts": { "Tabular": 1, "Image": 2, "Text": 1, "Audio": 0 }
}
```

Screenshots (placeholders)
-------------------------
Add images under `screenshots/` and update paths below before final submission:

- `screenshots/main_view.png` — Main dashboard with dataset cards
- `screenshots/create_dataset.png` — New Dataset form and created card
- `screenshots/edit_dataset.png` — Edit Dataset showing updated values
- `screenshots/delete_dataset.png` — Post-delete view
- `screenshots/stats_dashboard.png` — Statistics panel with counts
- `screenshots/api_docs.png` — FastAPI docs page (`/docs`)

Final submission checklist
-------------------------
- [ ] Include `frontend/` and `backend/` folders
- [ ] Include `backend/requirements.txt` and `frontend/package.json`
- [ ] Include `README.md` (this file)
- [ ] Add screenshots to `screenshots/`
- [ ] Optional: include short demo video or test logs

Recommended ZIP structure for submission
---------------------------------------
ML-Dataset-Explorer.zip
|- frontend/
|- backend/
|- README.md
|- screenshots/

Notes and remaining improvements
------------------------------
- The frontend `api.ts` points to `http://127.0.0.1:8000`; ensure the backend is running.
- CSV upload and Pandas parsing are not implemented but can be added under `backend/` and a frontend `Upload` component.
- Consider adding tests and small CI pipeline for automated verification.

If you'd like, I can prepare the ZIP and populate `screenshots/` if you run the frontend and allow me to capture pages. Paste any terminal errors and I'll fix them.
