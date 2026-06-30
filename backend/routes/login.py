# Authentication route for user login
# Validates credentials and returns JWT access token
from fastapi import APIRouter, Depends, status, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from database.database_models import User
from database.database import get_db
from authentication.hashing import check_password
from authentication.jwt_handling import create_token


router = APIRouter()


# Authenticate user and return JWT token if credentials are valid
@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
):
    user = (
        db.query(User)
        .filter(User.username == form_data.username)
        .first()
    )

    if user and check_password(form_data.password, user.password):
        return create_token(str(user.id))

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid username or password",
    )