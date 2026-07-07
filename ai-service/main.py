from fastapi import FastAPI
import uvicorn

app = FastAPI(title="AgroVision AI Service")

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "AgroVision AI Inference"}

@app.post("/predict")
def predict():
    # Placeholder for actual model inference
    return {"class": "Tomato_Early_blight", "confidence": 0.94}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
