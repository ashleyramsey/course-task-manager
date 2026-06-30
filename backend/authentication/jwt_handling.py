# JWT authentication utilities
# Handles token creation and current user retrieval from Authorization header
import os
import jwt
from datetime import datetime, timezone, timedelta
from fastapi import status, HTTPException, Depends
from fastapi.security import OAuth2PasswordBearer
from dotenv import load_dotenv
from sqlalchemy.orm import Session

from database.database_models import User
from database.database import get_db

# Load environment variables for JWT configuration
load_dotenv()

key = os.getenv("SECRET_KEY")
algo = os.getenv("ALGORITHM")

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# Create JWT access token with 1-hour expiry
# Stores user ID in the "sub" claim
def create_token(user_id: str) -> dict:
    expiry = datetime.now(timezone.utc) + timedelta(hours=1)

    payload = {
        "sub": user_id,
        "exp": expiry,
    }

    token = jwt.encode(payload, key, algorithm=algo)
    return {
        "access_token": token,
        "token_type": "bearer",
    }

# Validates JWT token and retrieves the current authenticated user
# Used as a FastAPI dependency in protected routes
def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
) -> User:
    try:
        payload = jwt.decode(token, key, algorithms=[algo])
        user_id = int(payload.get("sub"))

        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Cannot validate credentials"
            )

        user = db.query(User).filter(User.id == user_id).first()

        if user is None:
            raise HTTPException(
                status_code=status.HTTP_401_NOT_FOUND,
                detail="User not found"
            )

        return user

    # Handle expired JWT tokens
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Expired token"
        )

    # Handle malformed or invalid tokens
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )