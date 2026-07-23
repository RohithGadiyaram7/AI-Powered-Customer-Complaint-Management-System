from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ComplaintExtractionSchema(BaseModel):
    complaint_source: Optional[str] = "Awaiting AI extraction..."
    customer_name: Optional[str] = "Awaiting AI extraction..."
    product_name: Optional[str] = "Awaiting AI extraction..."
    product_strength: Optional[str] = "Awaiting AI extraction..."
    batch_number: Optional[str] = "Awaiting AI extraction..."
    mfd_date: Optional[str] = "Awaiting AI extraction..."
    expiry_date: Optional[str] = "Awaiting AI extraction..."
    quantity_affected: Optional[str] = "Awaiting AI extraction..."
    complaint_type: Optional[str] = "Awaiting AI extraction..."
    complaint_date: Optional[str] = "Awaiting AI extraction..."
    description: Optional[str] = "Awaiting AI extraction..."
    initial_severity: Optional[str] = "Low"
    priority: Optional[str] = "Medium"
    completeness_score: Optional[str] = "0%"
    risk_classification: Optional[str] = "Not Evaluated"

class TextExtractRequest(BaseModel):
    raw_text: str

class ChatQueryRequest(BaseModel):
    complaint_data: dict
    user_query: str

class ComplaintResponse(ComplaintExtractionSchema):
    id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True