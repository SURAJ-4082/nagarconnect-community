"""
TF-IDF Feature Engineering
"""

from pathlib import Path
import sys

# Add project root to Python path
PROJECT_ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PROJECT_ROOT))

import joblib
import pandas as pd

from sklearn.feature_extraction.text import TfidfVectorizer

from config import (
    TRAIN_DATA,
    VALIDATION_DATA,
    TEST_DATA,
    TEXT_COLUMN,
    TARGET_COLUMN,
    TFIDF_MAX_FEATURES,
    TFIDF_NGRAM_RANGE,
    MODEL_DIR
)


def main():

    print("=" * 60)
    print("Loading datasets...")

    train_df = pd.read_csv(TRAIN_DATA)
    val_df = pd.read_csv(VALIDATION_DATA)
    test_df = pd.read_csv(TEST_DATA)

    print(f"Train      : {train_df.shape}")
    print(f"Validation : {val_df.shape}")
    print(f"Test       : {test_df.shape}")

    print("\nCreating TF-IDF Vectorizer...")

    vectorizer = TfidfVectorizer(
        max_features=TFIDF_MAX_FEATURES,
        ngram_range=TFIDF_NGRAM_RANGE
    )

    X_train = vectorizer.fit_transform(train_df[TEXT_COLUMN])

    X_val = vectorizer.transform(val_df[TEXT_COLUMN])

    X_test = vectorizer.transform(test_df[TEXT_COLUMN])

    y_train = train_df[TARGET_COLUMN]
    y_val = val_df[TARGET_COLUMN]
    y_test = test_df[TARGET_COLUMN]

    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    joblib.dump(vectorizer, MODEL_DIR / "tfidf_vectorizer.pkl")

    joblib.dump(X_train, MODEL_DIR / "X_train.pkl")
    joblib.dump(X_val, MODEL_DIR / "X_val.pkl")
    joblib.dump(X_test, MODEL_DIR / "X_test.pkl")

    joblib.dump(y_train, MODEL_DIR / "y_train.pkl")
    joblib.dump(y_val, MODEL_DIR / "y_val.pkl")
    joblib.dump(y_test, MODEL_DIR / "y_test.pkl")

    print("\nVocabulary Size :", len(vectorizer.vocabulary_))
    print("X_train :", X_train.shape)
    print("X_val   :", X_val.shape)
    print("X_test  :", X_test.shape)

    print("\nTF-IDF Vectorizer Saved Successfully")
    print("=" * 60)


if __name__ == "__main__":
    main()