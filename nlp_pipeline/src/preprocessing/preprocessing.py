"""
Preprocessing Module

Loads raw complaint text, applies config-driven preprocessing,
and saves the cleaned dataset.
"""

import re
import pandas as pd
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

from config import (
    RAW_DATASET,
    CLEAN_DATASET,
    TEXT_COLUMN,
    LANGUAGE,
    REMOVE_PUNCTUATION,
    REMOVE_NUMBERS,
    REMOVE_STOPWORDS,
    LEMMATIZE,
    LOWERCASE,
    MIN_TEXT_LENGTH,
)

# ── Download NLTK resources (run once) ──────────────────────────────────
def ensure_nltk_data():
    """Download NLTK data if not already available."""
    resources = ["stopwords", "punkt", "wordnet"]
    for resource in resources:
        try:
            nltk.data.find(f"corpora/{resource}")
        except LookupError:
            nltk.download(resource, quiet=True)


# ── Preprocessing Pipeline ──────────────────────────────────────────────
def lowercase(text: str) -> str:
    """Convert text to lowercase."""
    return text.lower()


def remove_punctuation(text: str) -> str:
    """Remove punctuation characters, preserving internal spaces."""
    return re.sub(r"[^\w\s]", "", text)


def remove_numbers(text: str) -> str:
    """Remove digit characters."""
    return re.sub(r"\d+", "", text)


def remove_stopwords(text: str, lang: str = LANGUAGE) -> str:
    """Remove English stopwords from text."""
    stop_words = set(stopwords.words(lang))
    tokens = text.split()
    return " ".join(word for word in tokens if word not in stop_words)


def lemmatize(text: str) -> str:
    """Lemmatize each word to its base form."""
    lemmatizer = WordNetLemmatizer()
    tokens = text.split()
    return " ".join(lemmatizer.lemmatize(word) for word in tokens)


def clean_text(text: str) -> str:
    """Apply all preprocessing steps based on config flags."""

    # Ensure text is a string
    if not isinstance(text, str):
        return ""

    if LOWERCASE:
        text = lowercase(text)

    if REMOVE_PUNCTUATION:
        text = remove_punctuation(text)

    if REMOVE_NUMBERS:
        text = remove_numbers(text)

    if REMOVE_STOPWORDS:
        text = remove_stopwords(text)

    if LEMMATIZE:
        text = lemmatize(text)

    # Collapse multiple whitespace and strip
    text = re.sub(r"\s+", " ", text).strip()

    return text


# ── Main Processing Function ────────────────────────────────────────────
def preprocess_dataset(
    input_path=RAW_DATASET,
    output_path=CLEAN_DATASET,
    text_column=TEXT_COLUMN,
    min_length=MIN_TEXT_LENGTH,
) -> pd.DataFrame:
    """
    Load raw CSV, preprocess complaint text, and save cleaned dataset.

    Parameters
    ----------
    input_path : Path
        Path to raw CSV file.
    output_path : Path
        Path to save cleaned CSV.
    text_column : str
        Name of the text column to preprocess.
    min_length : int
        Minimum character length after preprocessing to keep a row.

    Returns
    -------
    pd.DataFrame
        Cleaned dataframe with an added `cleaned_text` column.
    """
    ensure_nltk_data()

    print(f"Loading raw dataset: {input_path}")
    df = pd.read_csv(input_path)
    print(f"Rows loaded: {len(df)}")

    # Check for missing text
    missing_texts = df[text_column].isnull().sum()
    if missing_texts > 0:
        print(f"Warning: {missing_texts} rows have missing complaint_text. Filling with empty string.")
        df[text_column] = df[text_column].fillna("")

    # Apply preprocessing
    print("Applying text preprocessing...")
    df["cleaned_text"] = df[text_column].apply(clean_text)

    # Filter short texts
    before = len(df)
    df = df[df["cleaned_text"].str.len() >= min_length].reset_index(drop=True)
    after = len(df)
    removed = before - after
    if removed > 0:
        print(f"Removed {removed} rows with cleaned text < {min_length} characters.")

    # Save
    output_path.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(output_path, index=False)
    print(f"Cleaned dataset saved: {output_path}")
    print(f"Rows saved: {len(df)}")

    # Quick preview
    print("\n── Preprocessing Sample ──")
    print(f"Original: {df[text_column].iloc[0][:100]}...")
    print(f"Cleaned : {df['cleaned_text'].iloc[0][:100]}...")

    return df


# ── Entry Point ─────────────────────────────────────────────────────────
if __name__ == "__main__":
    df_clean = preprocess_dataset()
