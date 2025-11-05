from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import joblib

app = FastAPI()

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for dev; restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("model.pkl")

@app.get("/")
def home():
    return {"message": "House Price Predictor API is running!"}

@app.post("/predict")
def predict(data: dict):
    sqft = data.get("sqft", 0)
    bedrooms = data.get("bedrooms", 1)
    bathrooms = data.get("bathrooms", 1)
    prediction = model.predict([[sqft, bedrooms, bathrooms]])[0]
    return {"predicted_price": round(prediction, 2)}
