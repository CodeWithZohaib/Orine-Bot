from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from groq import Groq

# ---------------- APP ----------------
app = FastAPI(title="ORINE Chatbot API")

# ---------------- CORS ----------------
origins = ["*"]  # change to your frontend domain in production

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- GROQ CLIENT ----------------
groq_api_key = os.getenv("GROQ_API_KEY")

client = Groq(api_key=groq_api_key)

# ---------------- REQUEST MODEL ----------------
class ChatRequest(BaseModel):
    message: str

# ---------------- SYSTEM PROMPT ----------------
SYSTEM_PROMPT = """
You are ORINE, a smart, friendly, and slightly futuristic AI assistant.
You give clear, helpful, and concise answers.
You can help with coding, general knowledge, and daily questions.
Keep responses clean and human-like.
"""

# ---------------- ROUTE ----------------
@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": request.message}
            ],
            temperature=0.7
        )

        reply = response.choices[0].message.content

        return {
            "bot": reply
        }

    except Exception as e:
        return {
            "error": str(e)
        }

# ---------------- ROOT ----------------
@app.get("/")
def root():
    return {"message": "ORINE API is running 🚀"}