"""
Priority Score Calculator
---------------------------------
Calculates the overall priority score based on:
1. Predicted Category
2. Emergency Keywords
3. Sensitive Location
4. Public Impact
"""

import re

from src.priority.rules import (
    CATEGORY_WEIGHTS,
    LOCATION_WEIGHTS,
    PUBLIC_IMPACT,
)

from .emergency_keywords import EMERGENCY_KEYWORDS
from .medium_keywords import MEDIUM_PRIORITY_KEYWORDS



# =============================================================================
# CATEGORY MAPPING
#
# Maps classifier labels to priority rule labels.
# =============================================================================

CATEGORY_MAPPING = {

    # Water
    "water_supply": "water",
    "water": "water",

    # Road
    "road_damage": "road",
    "road": "road",

    # Electricity
    "power_supply": "electricity",
    "electric": "electricity",
    "electricity": "electricity",

    # Streetlight
    "street_light": "streetlight",
    "streetlight": "streetlight",

    # Garbage
    "garbage_collection": "garbage",
    "garbage": "garbage",

    # Drainage
    "drainage": "drainage",

    # Sanitation
    "sanitation": "sanitation",

    # Health
    "health": "health", 

    # Public Safety
    "public_safety": "public_safety",

    # Other
    "other": "other",
}


def calculate_priority_score(
    category: str,
    keywords: list[str],
    location: str | None,
    complaint: str,
) -> tuple[int, dict]:
    """
    Calculate the total priority score and return score breakdown.
    """

    score = 0

    complaint_lower = complaint.lower().strip()

    # -------------------------------------------------------------------------
    # Normalize predicted category
    # -------------------------------------------------------------------------

    category = CATEGORY_MAPPING.get(
        category.lower().strip(),
        category.lower().strip(),
    )

    breakdown = {
    "category": 0,
    "keywords": 0,
    "location": 0,
    "public_impact": 0,
    "matched_emergency_categories": [],
    "matched_medium_categories": [],

}

    # =========================================================================
    # 1. CATEGORY SCORE
    # =========================================================================

    category_score = CATEGORY_WEIGHTS.get(category, 0)

    score += category_score

    breakdown["category"] = category_score

    # =========================================================================
    # 2. EMERGENCY KEYWORD SCORE
    # =========================================================================

    keyword_score = 0

    matched_categories = set()

    for emergency_category, data in EMERGENCY_KEYWORDS.items():

        emergency_score = data.get("score", 0)

        for keyword in data.get("keywords", []):

            pattern = rf"\b{re.escape(keyword.lower())}\b"

            if re.search(pattern, complaint_lower):

                if emergency_category not in matched_categories:

                    matched_categories.add(emergency_category)

                    keyword_score += emergency_score

                break

    score += keyword_score

    breakdown["keywords"] = keyword_score

    breakdown["matched_emergency_categories"] = sorted(
        matched_categories
    )
    
        # =========================================================================
    # 3. MEDIUM PRIORITY KEYWORD SCORE
    # =========================================================================

    medium_keyword_score = 0

    matched_medium_categories = set()

    for medium_category, keyword_list in MEDIUM_PRIORITY_KEYWORDS.items():

        for keyword in keyword_list:

            pattern = rf"\b{re.escape(keyword.lower())}\b"

            if re.search(pattern, complaint_lower):

                if medium_category not in matched_medium_categories:

                    matched_medium_categories.add(medium_category)

                    # Add 30 points for each matched medium category
                    medium_keyword_score += 20

                break

    score += medium_keyword_score

    breakdown["keywords"] += medium_keyword_score

    breakdown["matched_medium_categories"] = sorted(
        matched_medium_categories
    )

    # =========================================================================
    # 4. LOCATION SCORE
    # =========================================================================

    location_score = 0

    if location:

        location_clean = location.strip()

        # Try exact match first
        location_score = LOCATION_WEIGHTS.get(location_clean, 0)

        # Fallback (case-insensitive)
        if location_score == 0:

            for loc_name, value in LOCATION_WEIGHTS.items():

                if loc_name.lower() == location_clean.lower():

                    location_score = value

                    break

    score += location_score

    breakdown["location"] = location_score

    # =========================================================================
    # 5. PUBLIC IMPACT SCORE
    # =========================================================================

    public_score = 0

    matched_public = []

    for phrase, value in PUBLIC_IMPACT.items():

        pattern = rf"\b{re.escape(phrase.lower())}\b"

        if re.search(pattern, complaint_lower):

            public_score += value

            matched_public.append(phrase)

    score += public_score

    breakdown["public_impact"] = public_score
    breakdown["matched_public_impact"] = matched_public

    # =========================================================================
    # FINAL SCORE
    # =========================================================================

    return score, breakdown