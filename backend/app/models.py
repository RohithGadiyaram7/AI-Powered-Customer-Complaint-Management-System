from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from .database import Base

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)
    status = Column(String(50), default="Pending Triage")
    
    # 1. Origin & Customer Details
    complaint_source = Column(String(100), nullable=True)
    customer_name = Column(String(200), nullable=True)
    
    # 2. Product & Batch Identification
    product_name = Column(String(200), nullable=True)
    product_strength = Column(String(100), nullable=True)
    batch_number = Column(String(100), nullable=True)
    mfd_date = Column(String(50), nullable=True)
    expiry_date = Column(String(50), nullable=True)
    quantity_affected = Column(String(100), nullable=True)
    
    # 3. Complaint Details
    complaint_type = Column(String(100), nullable=True)
    complaint_date = Column(String(50), nullable=True)
    description = Column(Text, nullable=True)
    
    # 4. Initial Assessment & Priority
    initial_severity = Column(String(50), nullable=True)
    priority = Column(String(50), nullable=True)
    
    # Bonus AI Features
    completeness_score = Column(String(50), nullable=True)
    risk_classification = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)