from langgraph.graph import StateGraph, END
from .state import GraphState
from .nodes import extract_fields_node, evaluate_completeness_node, evaluate_risk_node

def build_qms_graph():
    workflow = StateGraph(GraphState)

    # Add processing nodes
    workflow.add_node("extract", extract_fields_node)
    workflow.add_node("completeness", evaluate_completeness_node)
    workflow.add_node("risk", evaluate_risk_node)

    # Set flow sequence
    workflow.set_entry_point("extract")
    workflow.add_edge("extract", "completeness")
    workflow.add_edge("completeness", "risk")
    workflow.add_edge("risk", END)

    return workflow.compile()

qms_agent = build_qms_graph()