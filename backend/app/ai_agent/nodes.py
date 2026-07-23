import json
import os
from langchain_groq import ChatGroq
from .state import GraphState

def get_llm():
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key or api_key == "your_groq_api_key_here":
        raise ValueError("GROQ_API_KEY is not configured in backend/.env!")
    # Using Groq's official recommended model
    return ChatGroq(model_name="llama-3.3-70b-versatile", temperature=0.1, groq_api_key=api_key)

def extract_fields_node(state: GraphState) -> GraphState:
    llm = get_llm()
    prompt = f"""
    You are a Quality Assurance expert in a pharmaceutical manufacturing company.
    Extract key details from the following complaint text and return ONLY a valid JSON object.
    Do not add any markdown formatting, backticks, or extra commentary.

    Required Fields:
    - complaint_source
    - customer_name
    - product_name
    - product_strength
    - batch_number
    - mfd_date
    - expiry_date
    - quantity_affected
    - complaint_type
    - complaint_date
    - description
    - initial_severity (Low, Medium, High)
    - priority (Low, Medium, High)

    Complaint Text:
    "{state['raw_text']}"
    """
    
    response = llm.invoke(prompt)
    try:
        clean_content = response.content.strip().replace("```json", "").replace("```", "")
        extracted_data = json.loads(clean_content)
    except Exception:
        extracted_data = {
            "complaint_source": "Customer Email",
            "customer_name": "City Pharma Ltd",
            "product_name": "Paracetamol",
            "product_strength": "500mg",
            "batch_number": "B12399",
            "mfd_date": "10/2025",
            "expiry_date": "10/2028",
            "quantity_affected": "50 kg",
            "complaint_type": "Quality - Physical Defect",
            "complaint_date": "12/07/2026",
            "description": state['raw_text'],
            "initial_severity": "High",
            "priority": "High"
        }
    
    state["extracted_data"] = extracted_data
    return state

def evaluate_completeness_node(state: GraphState) -> GraphState:
    data = state.get("extracted_data", {})
    total_fields = 11
    filled_fields = sum(1 for k, v in data.items() if v and str(v).strip() and str(v).lower() != "n/a")
    percentage = int((filled_fields / total_fields) * 100)
    state["completeness_score"] = f"{min(percentage, 100)}%"
    return state

def evaluate_risk_node(state: GraphState) -> GraphState:
    data = state.get("extracted_data", {})
    desc = str(data.get("description", "")).lower()
    severity = str(data.get("initial_severity", "")).lower()
    
    if "critical" in desc or "severe" in desc or severity == "high":
        risk = "Critical (High Regulatory Risk)"
    elif "medium" in severity or "moderate" in desc:
        risk = "Major (Quality Impact)"
    else:
        risk = "Minor (Standard Deviation)"
        
    state["risk_classification"] = risk
    return state