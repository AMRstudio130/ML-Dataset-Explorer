from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional

from . import models
from .database import engine, get_db, SessionLocal


models.Base.metadata.create_all(bind=engine)

# Seed sample ML datasets if DB is empty
def seed_db():
    db = SessionLocal()
    try:
        if db.query(models.Dataset).count() == 0:
            samples = [
                {
                    "name": "Iris Dataset",
                    "description": "Flower classification dataset",
                    "type": "Tabular",
                    "rows": 150,
                    "features": 4,
                    "status": "Ready for Training",
                },
                {
                    "name": "MNIST",
                    "description": "Handwritten digits dataset",
                    "type": "Image",
                    "rows": 70000,
                    "features": 784,
                    "status": "Ready for Training",
                },
                {
                    "name": "CIFAR-10",
                    "description": "Small RGB images for object recognition",
                    "type": "Image",
                    "rows": 60000,
                    "features": 3072,
                    "status": "Not Explored",
                },
                {
                    "name": "IMDB Reviews",
                    "description": "Movie reviews for sentiment analysis",
                    "type": "Text",
                    "rows": 50000,
                    "features": 1,
                    "status": "Exploring",
                },
            ]
            for s in samples:
                db_item = models.Dataset(
                    name=s["name"],
                    description=s["description"],
                    type=s["type"],
                    rows=s["rows"],
                    features=s["features"],
                    status=s["status"],
                )
                db.add(db_item)
            db.commit()
    finally:
        db.close()


seed_db()

app = FastAPI(title="ML Dataset Explorer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/datasets", response_model=models.DatasetOut)
def create_dataset(payload: models.DatasetCreate, db: Session = Depends(get_db)):
    db_item = models.Dataset(
        name=payload.name,
        description=payload.description or "",
        type=payload.type or "Tabular",
        rows=payload.rows or 0,
        features=payload.features or 0,
        status=payload.status or "Not Explored",
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


@app.get("/datasets", response_model=List[models.DatasetOut])
def list_datasets(search: Optional[str] = Query(None), db: Session = Depends(get_db)):
    q = db.query(models.Dataset)
    if search:
        q = q.filter(models.Dataset.name.ilike(f"%{search}%"))
    return q.order_by(models.Dataset.id.desc()).all()


@app.get("/datasets/{dataset_id}", response_model=models.DatasetOut)
def get_dataset(dataset_id: int, db: Session = Depends(get_db)):
    item = db.query(models.Dataset).filter(models.Dataset.id == dataset_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Dataset not found")
    return item


@app.put("/datasets/{dataset_id}", response_model=models.DatasetOut)
def update_dataset(dataset_id: int, payload: models.DatasetUpdate, db: Session = Depends(get_db)):
    item = db.query(models.Dataset).filter(models.Dataset.id == dataset_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Dataset not found")
    for field, value in payload.dict(exclude_unset=True).items():
        setattr(item, field, value)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.delete("/datasets/{dataset_id}")
def delete_dataset(dataset_id: int, db: Session = Depends(get_db)):
    item = db.query(models.Dataset).filter(models.Dataset.id == dataset_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Dataset not found")
    db.delete(item)
    db.commit()
    return {"ok": True}


@app.get("/datasets/stats")
def stats(db: Session = Depends(get_db)):
    total = db.query(models.Dataset).count()
    types = {"Tabular": 0, "Image": 0, "Text": 0, "Audio": 0}
    rows = db.query(models.Dataset).all()
    for r in rows:
        t = r.type or "Tabular"
        types[t] = types.get(t, 0) + 1
    return {"total": total, "counts": types}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
