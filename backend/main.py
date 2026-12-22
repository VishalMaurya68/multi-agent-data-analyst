from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import load_file_to_db, get_db_schema
from agent import ask_data_agent

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    question: str

@app.get("/")
def home():
    return {"status": "Backend is running!"}

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        info = load_file_to_db(file.file, file.filename)
        return {"message": "File uploaded successfully", "info": info}
    except Exception as e:
        return {"error": str(e)}

@app.get("/schema")
def schema():
    return get_db_schema()

@app.post("/chat")
def chat(req: ChatRequest):
    try:
        return ask_data_agent(req.question)
    except Exception as e:
        return {"error": f"Agent Error: {str(e)}"}