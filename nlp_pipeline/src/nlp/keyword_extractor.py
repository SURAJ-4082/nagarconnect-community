import yake

keyword_extractor = yake.KeywordExtractor(
    lan="en",
    n=2,
    dedupLim=0.9,
    top=8,
    features=None
)

# Words that don't add much value for complaint analysis
STOP_KEYWORDS = {
    "affected",
    "people",
    "problem",
    "issue",
    "area",
    "place",
    "thing",
    "many",
    "someone"
}


def extract_keywords(text: str) -> list[str]:

    keywords = keyword_extractor.extract_keywords(text)

    keyword_list = [keyword.strip() for keyword, _ in keywords]

    filtered = []

    for keyword in keyword_list:

        if keyword.lower() in STOP_KEYWORDS:
            continue

        if any(
            keyword.lower() != existing.lower()
            and keyword.lower() in existing.lower()
            for existing in filtered
        ):
            continue

        filtered.append(keyword)

    return filtered

if __name__ == "__main__":

    complaint = (
        "Garbage is overflowing near Ratna Park and many people "
        "are affected."
    )

    print(extract_keywords(complaint))