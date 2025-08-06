# main.py
# FastAPI backend for AI integration with your React app
# Run with: uvicorn main:app --reload

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel
from sklearn.linear_model import LinearRegression
import numpy as np


# Initialize FastAPI app
app = FastAPI()

# Train a simple LinearRegression model on startup (for demo)
# This model will learn: prediction = 2 * feature1 + 3 * feature2
X_train = np.array([
    [1, 2],
    [2, 1],
    [3, 4],
    [4, 3],
    [5, 5],
])
y_train = 2 * X_train[:, 0] + 3 * X_train[:, 1]
model = LinearRegression()
model.fit(X_train, y_train)

# Allow CORS for local frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, set this to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Example input schema for prediction
class PredictRequest(BaseModel):
    feature1: float
    feature2: float

# Example output schema
class PredictResponse(BaseModel):
    prediction: float

@app.get("/")
def root():
    return {"message": "AI backend is running!"}



# --- Library-Themed AI Demo ---
# Predict book popularity based on pages, year, and genre
class PopularityRequest(BaseModel):
    pages: int
    year: int
    genre: str

class PopularityResponse(BaseModel):
    popularity: float

@app.get("/")
def root():
    return {"message": "AI backend is running!"}

@app.post("/predict-popularity", response_model=PopularityResponse)
def predict_popularity(req: PopularityRequest):
    # Dummy logic: popularity = (1000 - abs(year-2020)) / 10 + pages/50 + genre_weight
    genre_weights = {"fiction": 10, "nonfiction": 8, "science": 12, "history": 9, "other": 7}
    genre_weight = genre_weights.get(req.genre.lower(), 7)
    popularity = (1000 - abs(req.year-2020)) / 10 + req.pages/50 + genre_weight
    return {"popularity": round(popularity, 2)}
