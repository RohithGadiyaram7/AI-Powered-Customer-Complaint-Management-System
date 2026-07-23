from typing import TypedDict, Dict, Any, Optional

class GraphState(TypedDict):
    raw_text: str
    extracted_data: Dict[str, Any]
    completeness_score: str
    risk_classification: str
    error: Optional[str]