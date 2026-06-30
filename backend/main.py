# FastAPI application entry point
# Configures middleware, routes, and database initialization
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.database import Base, engine
import database.database_models

from routes.courses import router as courses_router
from routes.assignments import router as assignments_router
from routes.register import router as register_router
from routes.login import router as login_router


app = FastAPI()


# Configure CORS to allow frontend (Vite dev server) to communicate with backend
origins = [
    "http://localhost:5173",
]


# Enable Cross-Origin Resource Sharing for frontend-backend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(courses_router)
app.include_router(assignments_router)
app.include_router(register_router)
app.include_router(login_router)


Base.metadata.create_all(bind=engine)