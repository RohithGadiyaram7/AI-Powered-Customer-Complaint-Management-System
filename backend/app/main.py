from fastapi import FastAPI, Depends, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import pypdf
import io

from .database import engine, Base, get_db
from .models import Complaint
from .schemas import TextExtractRequest, ChatQueryRequest, ComplaintExtractionSchema
from .ai_agent.graph import qms_agent
from .ai_agent.nodes import get_llm

# Initialize PostgreSQL database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AIVOA Pharma QMS API")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {"status": "Active", "system": "AIVOA QMS API Online"}

@app.post("/api/extract-text")
def extract_text(request: TextExtractRequest):
    initial_state = {
        "raw_text": request.raw_text,
        "extracted_data": {},
        "completeness_score": "0%",
        "risk_classification": "Pending",
        "error": None
    }
    
    result = qms_agent.invoke(initial_state)
    
    if result.get("error"):
        raise HTTPException(status_code=500, detail=result["error"])
        
    extracted = result.get("extracted_data", {})
    extracted["completeness_score"] = result.get("completeness_score", "0%")
    extracted["risk_classification"] = result.get("risk_classification", "Pending")
    
    return extracted

@app.post("/api/extract-file")
async def extract_file(file: UploadFile = File(...)):
    contents = await file.read()
    raw_text = ""
    
    if file.filename.endswith(".pdf"):
        pdf_reader = pypdf.PdfReader(io.BytesIO(contents))
        for page in pdf_reader.pages:
            raw_text += page.extract_text() or ""
    else:
        raw_text = contents.decode("utf-8", errors="ignore")
        
    if not raw_text.strip():
        raise HTTPException(status_code=400, detail="Could not read text from file.")
        
    return extract_text(TextExtractRequest(raw_text=raw_text))

@app.post("/api/chat")
def chat_assistant(request: ChatQueryRequest):
    llm = get_llm()
    prompt = f"""
    You are an AI Intake Assistant for a Pharma QMS system.
    Current Form Data:
    {request.complaint_data}
    
    User Query: {request.user_query}
    
    Provide a concise, helpful answer assisting the Quality Assurance operator.
    """
    response = llm.invoke(prompt)
    return {"response": response.content}

@app.post("/api/save-complaint")
def save_complaint(data: ComplaintExtractionSchema, db: Session = Depends(get_db)):
    db_complaint = Complaint(**data.model_dump())
    db.add(db_complaint)
    db.commit()
    db.refresh(db_complaint)
    return {"status": "Success", "id": db_complaint.id, "message": "Complaint saved to database."}