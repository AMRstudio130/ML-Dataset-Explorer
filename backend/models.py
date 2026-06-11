from typing import Optional
from pydantic import BaseModel, Field
from sqlalchemy import Column, Integer, String
from .database import Base


class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    description = Column(String, default="")
    type = Column(String, default="Tabular")
    rows = Column(Integer, default=0)
    features = Column(Integer, default=0)
    status = Column(String, default="Not Explored")


class DatasetCreate(BaseModel):
    name: str = Field(..., example="Iris Dataset")
    description: Optional[str] = Field(None, example="Flower classification dataset")
    type: Optional[str] = Field("Tabular", example="Tabular")
    rows: Optional[int] = Field(0, example=150)
    features: Optional[int] = Field(0, example=4)
    status: Optional[str] = Field("Not Explored", example="Ready for Training")


class DatasetUpdate(BaseModel):
    description: Optional[str] = None
    type: Optional[str] = None
    rows: Optional[int] = None
    features: Optional[int] = None
    status: Optional[str] = None


class DatasetOut(BaseModel):
    id: int
    name: str
    description: Optional[str]
    type: str
    rows: int
    features: int
    status: str

    class Config:
        orm_mode = True
