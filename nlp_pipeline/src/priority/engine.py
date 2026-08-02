"""
Priority Engine
---------------------------------
Converts a priority score into:
- LOW
- MEDIUM
- HIGH
"""

from src.priority.rules import (
    MEDIUM_THRESHOLD,
    HIGH_THRESHOLD,
)

from src.priority.scorer import calculate_priority_score


def determine_priority(
    score: int,
    matched_emergency_categories: list[str] | None = None,
) -> str:
    """
    Determine the final priority level.

    Rules:
    1. If any emergency category is detected,
       immediately return HIGH.
    2. Otherwise use score thresholds.
    """

    # ----------------------------------------------------------
    # Emergency Override
    # ----------------------------------------------------------

    if matched_emergency_categories:
        return "HIGH"

    # ----------------------------------------------------------
    # Score Thresholds
    # ----------------------------------------------------------

    if score >= HIGH_THRESHOLD:
        return "HIGH"

    if score >= MEDIUM_THRESHOLD:
        return "MEDIUM"

    return "LOW"


def analyze_priority(
    category: str,
    keywords: list[str],
    location: str | None,
    complaint: str,
) -> dict:
    """
    Calculate the priority score and determine
    the final priority.

    Returns:
    {
        "priority": "HIGH",
        "priority_score": 145,
        "score_breakdown": {
            ...
        }
    }
    """

    score, breakdown = calculate_priority_score(
        category=category,
        keywords=keywords,
        location=location,
        complaint=complaint,
    )

    matched_categories = breakdown.get(
        "matched_emergency_categories",
        [],
    )

    priority = determine_priority(
        score,
        matched_categories,
    )

    return {
        "priority": priority,
        "priority_score": score,
        "score_breakdown": breakdown,
    }