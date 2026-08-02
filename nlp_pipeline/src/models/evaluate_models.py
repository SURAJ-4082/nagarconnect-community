"""
Evaluate Trained Models on Test Dataset
"""

from pathlib import Path
import sys

PROJECT_ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PROJECT_ROOT))

import joblib
import pandas as pd

from sklearn.metrics import (
    accuracy_score,
    precision_recall_fscore_support,
    classification_report,
    confusion_matrix
)

from config import MODEL_DIR


def evaluate_model(model_name, model, X_test, y_test):

    predictions = model.predict(X_test)

    accuracy = accuracy_score(y_test, predictions)

    precision, recall, f1, _ = precision_recall_fscore_support(
        y_test,
        predictions,
        average="weighted",
        zero_division=0
    )

    print("\n" + "=" * 60)
    print(f"{model_name}")
    print("=" * 60)

    print(f"Accuracy : {accuracy:.4f}")
    print(f"Precision: {precision:.4f}")
    print(f"Recall   : {recall:.4f}")
    print(f"F1 Score : {f1:.4f}")

    print("\nClassification Report")
    print(classification_report(y_test, predictions))

    print("\nConfusion Matrix")
    print(confusion_matrix(y_test, predictions))

    return {
        "Model": model_name,
        "Accuracy": accuracy,
        "Precision": precision,
        "Recall": recall,
        "F1 Score": f1,
        "Object": model
    }


def main():

    print("=" * 60)
    print("Loading Test Dataset...")
    print("=" * 60)

    X_test = joblib.load(MODEL_DIR / "X_test.pkl")
    y_test = joblib.load(MODEL_DIR / "y_test.pkl")

    models = {
        "Naive Bayes": joblib.load(MODEL_DIR / "naive_bayes.pkl"),
        "Logistic Regression": joblib.load(MODEL_DIR / "logistic_regression.pkl"),
        "Linear SVM": joblib.load(MODEL_DIR / "linear_svm.pkl")
    }

    results = []

    for name, model in models.items():
        results.append(
            evaluate_model(name, model, X_test, y_test)
        )

    results_df = pd.DataFrame([
        {
            "Model": r["Model"],
            "Accuracy": r["Accuracy"],
            "Precision": r["Precision"],
            "Recall": r["Recall"],
            "F1 Score": r["F1 Score"]
        }
        for r in results
    ])

    print("\n")
    print("=" * 60)
    print("MODEL COMPARISON")
    print("=" * 60)
    print(results_df)

    best = max(results, key=lambda x: x["Accuracy"])

    joblib.dump(best["Object"], MODEL_DIR / "best_model.pkl")

    print("\nBest Model :", best["Model"])
    print(f"Accuracy   : {best['Accuracy']:.4f}")

    print("\nSaved as:")
    print(MODEL_DIR / "best_model.pkl")

    print("=" * 60)


if __name__ == "__main__":
    main()