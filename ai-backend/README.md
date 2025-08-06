# AI Backend (FastAPI)

This is a minimal FastAPI backend for AI integration with your React app.

## Setup

1. (Recommended) Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn main:app --reload
   ```

## Endpoints

- `GET /` — Health check
- `POST /predict` — Example prediction endpoint. Send JSON:
  ```json
  { "feature1": 1.0, "feature2": 2.0 }
  ```
  Returns:
  ```json
  { "prediction": 3.0 }
  ```

## CORS
CORS is enabled for all origins for local development. Restrict this in production.

## Next Steps
- Replace the dummy logic in `main.py` with your AI model (scikit-learn, TensorFlow, etc).
- Call this API from your React app using fetch/axios.
