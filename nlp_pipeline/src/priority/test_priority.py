from src.priority.scorer import calculate_priority_score

category = "garbage"

keywords = [
    "Ratna Park",
    "Garbage",
    "overflowing",
]

location = "Ratna Park"

complaint = (
    "Garbage is overflowing near Ratna Park "
    "and many people are affected."
)

score, breakdown = calculate_priority_score(
    category,
    keywords,
    location,
    complaint,
)

print("\nPriority Score:", score)
print("\nBreakdown:")

for key, value in breakdown.items():
    print(f"{key}: {value}")