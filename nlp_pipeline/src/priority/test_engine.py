from src.priority.engine import analyze_priority

result = analyze_priority(
    category="garbage",
    keywords=[
        "Ratna Park",
        "Garbage",
        "overflowing",
    ],
    location="Ratna Park",
    complaint="Garbage is overflowing near Ratna Park and many people are affected."
)

print(result)