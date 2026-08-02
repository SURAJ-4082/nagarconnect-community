"""
Project Configuration

Centralized configuration for the NLP Pipeline.
"""

from pathlib import Path
import os

from dotenv import load_dotenv

# =============================================================================
# BASE DIRECTORY
# =============================================================================

BASE_DIR = Path(__file__).resolve().parent

ENV_PATH = BASE_DIR / ".env"

load_dotenv(dotenv_path=ENV_PATH)

# =============================================================================
# API CONFIGURATION
# =============================================================================

HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", 8000))

API_TITLE = os.getenv(
    "API_TITLE",
    "Community Complaint NLP API",
)

API_VERSION = os.getenv(
    "API_VERSION",
    "1.0.0",
)

# =============================================================================
# DIRECTORIES
# =============================================================================

DATA_DIR = BASE_DIR / "data"

RAW_DATA_DIR = DATA_DIR / "raw"

PROCESSED_DATA_DIR = DATA_DIR / "processed"

MODELS_DIR = BASE_DIR / "models_saved"

# =============================================================================
# DATASETS
# =============================================================================

RAW_DATASET = RAW_DATA_DIR / "nepal_complaints_11000.csv"

CLEAN_DATASET = PROCESSED_DATA_DIR / "cleaned_dataset.csv"

TRAIN_DATA = PROCESSED_DATA_DIR / "train.csv"

VALIDATION_DATA = PROCESSED_DATA_DIR / "val.csv"

TEST_DATA = PROCESSED_DATA_DIR / "test.csv"

# =============================================================================
# MODEL PATHS
# =============================================================================

MODEL_PATH = BASE_DIR / os.getenv(
    "MODEL_PATH",
    "models_saved/best_model.pkl",
)

VECTORIZER_PATH = BASE_DIR / os.getenv(
    "VECTORIZER_PATH",
    "models_saved/tfidf_vectorizer.pkl",
)

# =============================================================================
# DATASET COLUMNS
# =============================================================================

TEXT_COLUMN = "complaint_text"

CATEGORY_COLUMN = "category"

# =============================================================================
# DATA SPLIT
# =============================================================================

RANDOM_STATE = 42

TRAIN_SIZE = 0.80

VALIDATION_SIZE = 0.10

TEST_SIZE = 0.10

# =============================================================================
# TEXT PREPROCESSING
# =============================================================================

LANGUAGE = "english"

LOWERCASE = True

REMOVE_PUNCTUATION = True

REMOVE_NUMBERS = True

REMOVE_STOPWORDS = True

LEMMATIZE = True

MIN_TEXT_LENGTH = 5

# =============================================================================
# TF-IDF
# =============================================================================

MAX_FEATURES = 5000

NGRAM_RANGE = (1, 2)

MIN_DF = 2

MAX_DF = 0.95

# =============================================================================
# PRIORITY ENGINE
# =============================================================================

SEVERITY_WEIGHT = 3

PUBLIC_IMPACT_WEIGHT = 2

URGENCY_WEIGHT = 3

# =============================================================================
# CREATE DIRECTORIES
# =============================================================================

for directory in (
    DATA_DIR,
    RAW_DATA_DIR,
    PROCESSED_DATA_DIR,
    MODELS_DIR,
):
    directory.mkdir(parents=True, exist_ok=True)

# =============================================================================
# VERIFY CONFIGURATION
# =============================================================================

if __name__ == "__main__":

    print("=" * 60)
    print(API_TITLE)
    print("=" * 60)

    print(f"Project Root : {BASE_DIR}")
    print(f"Dataset      : {RAW_DATASET}")
    print(f"Models       : {MODELS_DIR}")
    print(f"Host         : {HOST}")
    print(f"Port         : {PORT}")

    print("=" * 60)