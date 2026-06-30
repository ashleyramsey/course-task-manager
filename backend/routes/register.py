# User registration route
# Creates new users with hashed password and ensures unique usernames
from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

from models.user_models import UserCreate
from database.database_models import User
from database.database import get_db
from authentication.hashing import hash_password


router = APIRouter()


# Register a new user account (username must be unique)
@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(
    user: UserCreate,
    db: Session = Depends(get_db),
):
    existing_user = (
        db.query(User)
        .filter(User.username == user.username)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already exists",
        )

    # Hash password before storing it in the database
    hashed_password = hash_password(user.password)

    new_user = User(
        username=user.username,
        password=hashed_password,
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"Message": "User registered successfully"}