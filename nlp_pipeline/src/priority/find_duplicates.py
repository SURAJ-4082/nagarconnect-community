import pandas as pd
from collections import defaultdict

from medium_keywords import MEDIUM_PRIORITY_KEYWORDS
from emergency_keywords import EMERGENCY_KEYWORDS


# =====================================================
# Collect Medium Keywords
# =====================================================

medium_map = defaultdict(list)

for category, keywords in MEDIUM_PRIORITY_KEYWORDS.items():
    for keyword in keywords:
        medium_map[keyword.lower().strip()].append(category)


# =====================================================
# Collect Emergency Keywords
# =====================================================

emergency_map = defaultdict(list)

for emergency_category, data in EMERGENCY_KEYWORDS.items():
    for keyword in data["keywords"]:
        emergency_map[keyword.lower().strip()].append(emergency_category)


# =====================================================
# 1. Duplicate Between Medium & Emergency
# =====================================================

between = []

common = sorted(set(medium_map.keys()) & set(emergency_map.keys()))

for keyword in common:
    between.append({
        "Keyword": keyword,
        "Medium Category": ", ".join(medium_map[keyword]),
        "Emergency Category": ", ".join(emergency_map[keyword])
    })

between_df = pd.DataFrame(between)

print("=" * 60)
print("Duplicate Between Medium & Emergency")
print("=" * 60)
print(between_df)

between_df.to_csv(
    "duplicates_between_medium_and_emergency.csv",
    index=False
)


# =====================================================
# 2. Duplicate Inside Medium
# =====================================================

inside_medium = []

for keyword, categories in medium_map.items():

    if len(categories) > 1:

        inside_medium.append({
            "Keyword": keyword,
            "Categories": ", ".join(categories),
            "Count": len(categories)
        })

inside_medium_df = pd.DataFrame(inside_medium)

print("\n")
print("=" * 60)
print("Duplicate Inside Medium")
print("=" * 60)
print(inside_medium_df)

inside_medium_df.to_csv(
    "duplicates_inside_medium.csv",
    index=False
)

print("\nDone!")
print("CSV files created successfully.")
