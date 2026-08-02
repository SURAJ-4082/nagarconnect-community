from fastapi import Request
from fastapi.responses import JSONResponse

from src.utils.logger import logger


class ModelPredictionException(Exception):
    def __init__(self, message: str):
        self.message = message


async def model_exception_handler(
    request: Request,
    exc: ModelPredictionException,
):
    logger.error(f"Prediction Error: {exc.message}")

    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error": exc.message,
        },
    )