# 🧠 Community Complaint NLP Pipeline

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-0.116-green?logo=fastapi)
![scikit--learn](https://img.shields.io/badge/scikit--learn-ML-orange?logo=scikitlearn)
![spaCy](https://img.shields.io/badge/spaCy-NLP-09A3D5)
![License](https://img.shields.io/badge/Status-Capstone_Project-success)

A standalone Natural Language Processing (NLP) microservice developed for the **Smart Community Issue Reporting and Priority-Based Management System**.

The service receives a citizen's complaint, performs multiple NLP tasks, and returns structured information that helps the backend automatically categorize, prioritize, and route complaints.

Unlike traditional keyword-based systems, this service combines machine learning and rule-based NLP techniques to provide richer information for decision-making.

---

# 📌 Features

The NLP pipeline provides the following capabilities:

- Complaint category prediction using a trained Machine Learning model
- Confidence score for each prediction
- Automatic keyword extraction
- Named location extraction
- Rule-based priority scoring
- Priority level classification (LOW / MEDIUM / HIGH)
- REST API built with FastAPI
- Interactive Swagger API documentation
- Health check endpoint
- Structured JSON responses
- Logging and centralized configuration
- Environment variable support (.env)

---

# 🏗 System Architecture

```text
                    Citizen Complaint
                           │
                           ▼
                    FastAPI REST API
                           │
                           ▼
                Text Preprocessing
                           │
                           ▼
              TF-IDF Vectorization
                           │
                           ▼
        Trained Machine Learning Model
                           │
                           ▼
          Predicted Complaint Category
                           │
                           ├──────────────► Keyword Extraction
                           │
                           ├──────────────► Location Extraction
                           │
                           └──────────────► Priority Engine
                                              │
                                              ▼
                           Structured JSON Response
```

---

# 📂 Project Structure

```text
nlp_pipeline/
│
├── data/
│   ├── raw/
│   └── processed/
│
├── models_saved/
│   ├── best_model.pkl
│   └── tfidf_vectorizer.pkl
│
├── src/
│   ├── api/
│   ├── models/
│   ├── nlp/
│   ├── preprocessing/
│   ├── priority/
│   ├── services/
│   └── utils/
│
├── requirements.txt
├── config.py
├── .env
├── README.md
└── main.py
```

---

# ⚙ Technology Stack

| Component | Technology |
|------------|------------|
| Language | Python 3.11 |
| API Framework | FastAPI |
| Machine Learning | scikit-learn |
| NLP | spaCy |
| Keyword Extraction | YAKE |
| Data Processing | Pandas |
| Numerical Computing | NumPy |
| Environment Variables | python-dotenv |
| API Documentation | Swagger UI |
| Model Serialization | Joblib |