from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import date
from . import models, schemas
from .database import SessionLocal, engine
# import models, backend.app.schemas as schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# AI Logic
def predict(patient):
    if patient.glucose > 140:
        return "High Diabetes Risk"
    elif patient.cholesterol > 200:
        return "Heart Risk"
    else:
        return "Normal"

# CREATE
@app.post("/patients")
def create(patient: schemas.PatientCreate, db: Session = Depends(get_db)):
    if patient.dob > date.today():
        raise HTTPException(400, "DOB cannot be future")

    remark = predict(patient)

    new_patient = models.Patient(**patient.dict(), remarks=remark)

    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)

    return new_patient

# READ
@app.get("/patients")
def read(db: Session = Depends(get_db)):
    return db.query(models.Patient).all()

# UPDATE
@app.put("/patients/{id}")
def update(id: int, patient: schemas.PatientCreate, db: Session = Depends(get_db)):
    db_patient = db.query(models.Patient).filter(models.Patient.id == id).first()

    if not db_patient:
        raise HTTPException(404, "Not found")

    for key, value in patient.dict().items():
        setattr(db_patient, key, value)

    db_patient.remarks = predict(patient)

    db.commit()
    return db_patient

# DELETE
@app.delete("/patients/{id}")
def delete(id: int, db: Session = Depends(get_db)):
    patient = db.query(models.Patient).filter(models.Patient.id == id).first()

    if not patient:
        raise HTTPException(404, "Not found")

    db.delete(patient)
    db.commit()

    return {"message": "Deleted"}