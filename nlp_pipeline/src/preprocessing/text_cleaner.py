
"""
Text Cleaning Module
"""

from pathlib import Path
import sys

# Project root (nlp_pipeline/)
PROJECT_ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PROJECT_ROOT))

import re
import spacy
import pandas as pd

from config import (
    RAW_DATASET,
    CLEAN_DATASET,
    TEXT_COLUMN,
    DATE_COLUMN
)

nlp = spacy.load("en_core_web_sm", disable=["parser","ner"])
STOP_WORDS = nlp.Defaults.stop_words


def clean_text(text:str)->str:
    if pd.isna(text):
        return ""

    text = text.lower()
    text = re.sub(r"http\S+|www\S+"," ",text)
    text = re.sub(r"<.*?>"," ",text)
    text = re.sub(r"[^a-zA-Z\s]"," ",text)
    text = re.sub(r"\s+"," ",text).strip()

    doc = nlp(text)

    tokens=[
        token.lemma_
        for token in doc
        if token.lemma_ not in STOP_WORDS
        and len(token.lemma_)>1
    ]

    return " ".join(tokens)


def main():

    print("="*60)
    print("Loading dataset...")
    df=pd.read_csv(RAW_DATASET)

    print(f"Rows Loaded : {len(df):,}")

    before=len(df)
    df=df.drop_duplicates(subset=[TEXT_COLUMN])
    print(f"Duplicates Removed : {before-len(df):,}")

    before=len(df)
    df=df.dropna(subset=[TEXT_COLUMN])
    print(f"Missing Complaints Removed : {before-len(df):,}")

    print("Cleaning complaint text...")
    df[TEXT_COLUMN]=df[TEXT_COLUMN].apply(clean_text)

    df[DATE_COLUMN]=pd.to_datetime(df[DATE_COLUMN],errors="coerce")

    CLEAN_DATASET.parent.mkdir(parents=True,exist_ok=True)
    df.to_csv(CLEAN_DATASET,index=False)

    print(f"Saved : {CLEAN_DATASET}")
    print(f"Final Shape : {df.shape}")
    print("="*60)


if __name__=="__main__":
    main()
