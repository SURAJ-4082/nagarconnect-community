from fastapi import APIRouter
from src.api.exceptions import ModelPredictionException
from src.utils.logger import logger
from src.api.schemas import (
    ComplaintRequest,
    PredictionResponse,
    AnalysisResponse,
)

from src.services.predictor import predict_category
from src.nlp.analyzer import analyze_complaint


router = APIRouter(
    prefix="/api/v1",
    tags=["Complaint Classification API"]
)


@router.get("/")
def home():
    return {
        "message": "Community Complaint NLP API",
        "status": "running"
    }


@router.get("/health")
def health():
    return {
        "status": "healthy"
    }


@router.post(
    "/predict",
    response_model=PredictionResponse,
)
def predict(request: ComplaintRequest):

    try:
        return predict_category(request.complaint)

    except Exception as e:
        raise ModelPredictionException(str(e))

@router.post(
    "/analyze",
    response_model=AnalysisResponse,
    summary="Analyze Complaint",
    description="Classify a complaint and extract NLP information.",
)
def analyze(request: ComplaintRequest):

    logger.info("Received analyze request")

    try:
        return analyze_complaint(request.complaint)

    except Exception as e:
        logger.exception("Error while analyzing complaint")
        raise ModelPredictionException(str(e))