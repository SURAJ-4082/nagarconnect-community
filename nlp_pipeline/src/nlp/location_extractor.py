"""
Location Extraction Module
"""

import spacy

# Load spaCy model once
nlp = spacy.load("en_core_web_sm")


def extract_location(text: str) -> str | None:
    """
    Extract the first detected location from a complaint.
    Returns None if no location is found.
    """

    doc = nlp(text)

    # Check for location-related entities
    for ent in doc.ents:
        if ent.label_ in ("GPE", "LOC", "FAC"):
            return ent.text

    return None


if __name__ == "__main__":

    complaints = [
        "Garbage is overflowing near Ratna Park.",
        "Water leakage in Baneshwor.",
        "Street lights are not working at Jawalakhel Bus Park.",
        "Large potholes on Ring Road.",
        "The drainage is blocked."
    ]

    for complaint in complaints:
        print(f"\nComplaint: {complaint}")
        print(f"Location : {extract_location(complaint)}")