from sqlalchemy import Column,Integer,String,Float,Date
from .database import Base

class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True)
    full_name = Column(String(100))
    dob = Column(Date)
    email = Column(String(100))
    glucose = Column(Float)
    haemoglobin = Column(Float)
    cholesterol = Column(Float)
    remarks = Column(String(255))