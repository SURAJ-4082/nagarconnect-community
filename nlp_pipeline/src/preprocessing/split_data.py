
"""
Train / Validation / Test Split
"""
from pathlib import Path
import sys

PROJECT_ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PROJECT_ROOT))

import pandas as pd
from sklearn.model_selection import train_test_split

from config import (
    CLEAN_DATASET,
    TRAIN_DATA,
    VALIDATION_DATA,
    TEST_DATA,
    CATEGORY_COLUMN,
    RANDOM_STATE
)


def main():

    df=pd.read_csv(CLEAN_DATASET)

    train_df,temp_df=train_test_split(
        df,
        test_size=0.20,
        stratify=df[CATEGORY_COLUMN],
        random_state=RANDOM_STATE
    )

    val_df,test_df=train_test_split(
        temp_df,
        test_size=0.50,
        stratify=temp_df[CATEGORY_COLUMN],
        random_state=RANDOM_STATE
    )

    train_df.to_csv(TRAIN_DATA,index=False)
    val_df.to_csv(VALIDATION_DATA,index=False)
    test_df.to_csv(TEST_DATA,index=False)

    print("="*60)
    print("Dataset Split Complete")
    print("="*60)
    print(f"Train      : {train_df.shape}")
    print(f"Validation : {val_df.shape}")
    print(f"Test       : {test_df.shape}")
    print("="*60)

    print("\nCategory Distribution")
    print(train_df[CATEGORY_COLUMN].value_counts())


if __name__=="__main__":
    main()
