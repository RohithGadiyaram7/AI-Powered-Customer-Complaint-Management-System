# AI-Powered Customer Complaint Management System (Pharma QMS)

An enterprise-grade, AI-powered Customer Complaint Intake & Assessment Module designed for pharmaceutical companies manufacturing Active Pharmaceutical Ingredients (API) and Finished Dosage Forms (FDF).

---

## 🛠️ Tech Stack

- **Frontend:** React, Redux Toolkit, Tailwind CSS v3, Lucide Icons, Google Inter Font
- **Backend:** Python, FastAPI, SQLAlchemy, Pydantic
- **AI Agent Framework:** LangGraph
- **LLM Provider:** Groq (`llama-3.3-70b-versatile` / `gemma2-9b-it`)
- **Database:** PostgreSQL (`qms_db`)

---

## 🌟 Features Implemented

1. **AI Automated Field Extraction:** Auto-extracts 13 critical QMS fields from raw unstructured complaint emails and document uploads.
2. **Real-time Redux Form Synchronization:** Automatically populates controlled React form inputs upon AI processing.
3. **Complaint Completeness Checker (Bonus):** Calculates percentage completeness of required pharmaceutical fields.
4. **AI Risk Classification (Bonus):** Categorizes complaints into Critical, Major, or Minor regulatory risk levels.
5. **Interactive AI Assistant Chat:** Contextual Q&A bot helping QA teams query details about the loaded complaint.
6. **PostgreSQL Persistence:** Persists complaint records into PostgreSQL DB.

---

## 🚀 Local Setup & Installation

### 1. Prerequisites
- Node.js (v18 or higher)
- Python (v3.10 or higher)
- PostgreSQL Server installed and running on port 5432

### 2. Database Setup
Create a PostgreSQL database named `qms_db`:
```sql
CREATE DATABASE qms_db;

3. Backend Setup

cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt


## Code snippet

DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/qms_db
GROQ_API_KEY=gsk_your_groq_api_key_here

## RUN the Backend Server

uvicorn app.main:app --reload --port 8000

4. Frontend Setup

cd frontend
npm install
npm run dev

