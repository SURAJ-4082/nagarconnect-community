"""
NLP Analyzer

Combines:
1. Complaint Classification
2. Keyword Extraction
3. Location Extraction
"""

from src.services.predictor import predict_category
from src.nlp.keyword_extractor import extract_keywords
from src.nlp.location_extractor import extract_location
from src.priority.engine import analyze_priority
from pathlib import Path
import sys

PROJECT_ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PROJECT_ROOT))

def analyze_complaint(text: str) -> dict:
    """
    Perform complete NLP analysis.
    """

    prediction = predict_category(text)

    category = prediction["predicted_category"]
    confidence = prediction["confidence"]

    keywords = extract_keywords(text)
    location = extract_location(text)

    priority = analyze_priority(
        category=category,
        keywords=keywords,
        location=location,
        complaint=text,
    )

    return {
        "complaint": text,
        "predicted_category": category,
        "confidence": confidence,
        "keywords": keywords,
        "location": location,
        "priority": priority["priority"],
        "priority_score": priority["priority_score"],
        "score_breakdown": priority["score_breakdown"],
    }


if __name__ == "__main__":

    complaint = (
        "Garbage is overflowing near Ratna Park and many people are affected."
    )

    result = analyze_complaint(complaint)

    print(result)