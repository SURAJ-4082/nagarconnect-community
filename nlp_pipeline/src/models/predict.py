"""
Predict Complaint Category

Compatibility wrapper.
"""

from src.services.predictor import predict_category

__all__ = ["predict_category"]


if __name__ == "__main__":

    while True:

        complaint = input("\nEnter Complaint (or type 'exit'): ")

        if complaint.lower() == "exit":
            break

        result = predict_category(complaint)

        print(result)