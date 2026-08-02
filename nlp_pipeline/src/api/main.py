from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from config import API_TITLE, API_VERSION
from src.api.routes import router
from src.api.exceptions import (
    ModelPredictionException,
    model_exception_handler,
)
from src.utils.logger import logger


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("NLP Pipeline API started successfully")
    yield
    logger.info("NLP Pipeline API shutting down")


app = FastAPI(
    title=API_TITLE,
    version=API_VERSION,
    description=(
        "NLP microservice for complaint classification, "
        "keyword extraction, location extraction, "
        "and priority scoring."
    ),
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(
    ModelPredictionException,
    model_exception_handler,
)

app.include_router(router)