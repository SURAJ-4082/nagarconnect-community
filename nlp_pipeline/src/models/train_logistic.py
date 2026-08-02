"""
Train Logistic Regression Classifier
"""

from pathlib import Path
import sys

# Add project root to Python path
PROJECT_ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PROJECT_ROOT))

import joblib

from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

from config import MODEL_DIR


def main():

    print("=" * 60)
    print("Loading TF-IDF Features...")

    X_train = joblib.load(MODEL_DIR / "X_train.pkl")
    X_val = joblib.load(MODEL_DIR / "X_val.pkl")

    y_train = joblib.load(MODEL_DIR / "y_train.pkl")
    y_val = joblib.load(MODEL_DIR / "y_val.pkl")

    print("Training Logistic Regression...")

    model = LogisticRegression(
    max_iter=1000,
    random_state=42,
    solver="lbfgs"
)

    model.fit(X_train, y_train)

    predictions = model.predict(X_val)

    accuracy = accuracy_score(y_val, predictions)

    print("\nValidation Accuracy")
    print(f"{accuracy:.4f}")

    print("\nClassification Report")
    print(classification_report(y_val, predictions))

    print("\nConfusion Matrix")
    print(confusion_matrix(y_val, predictions))

    joblib.dump(model, MODEL_DIR / "logistic_regression.pkl")

    print("\nModel Saved Successfully")
    print("=" * 60)


if __name__ == "__main__":
    main()