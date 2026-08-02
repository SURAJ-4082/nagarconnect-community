from pathlib import Path
import joblib

from config import MODEL_PATH, VECTORIZER_PATH

print("=" * 60)
print("MODEL_PATH      :", MODEL_PATH)
print("MODEL EXISTS    :", Path(MODEL_PATH).exists())
print("MODEL SIZE      :", Path(MODEL_PATH).stat().st_size if Path(MODEL_PATH).exists() else "Missing")

print("VECTORIZER_PATH :", VECTORIZER_PATH)
print("VECTORIZER EXISTS:", Path(VECTORIZER_PATH).exists())
print("VECTORIZER SIZE :", Path(VECTORIZER_PATH).stat().st_size if Path(VECTORIZER_PATH).exists() else "Missing")
print("=" * 60)

vectorizer = joblib.load(VECTORIZER_PATH)
model = joblib.load(MODEL_PATH)


def predict_category(text: str):

    try:

        vector = vectorizer.transform([text])

        prediction = model.predict(vector)[0]

        confidence = None

        if hasattr(model, "predict_proba"):
            confidence = float(model.predict_proba(vector).max())

        return {
            "complaint": text,
            "predicted_category": prediction,
            "confidence": round(confidence, 4)
            if confidence is not None
            else None
        }

    except Exception as e:
        raise ModelPredictionException(str(e))