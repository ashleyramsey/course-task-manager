# Pydantic models for user authentication and validation
# Includes custom validation rules for usernames and passwords
from typing import Optional

from pydantic import BaseModel, Field, field_validator


# Schema for user registration with strict validation rules
class UserCreate(BaseModel):
    username: str = Field(max_length=100, min_length=1)
    password: str = Field(min_length=8)

    # Password validation rules:
    # - At least 8 characters
    # - Must contain at least one number
    # - Must contain at least one letter
    # - Must contain at least one uppercase letter
    @field_validator("password")
    @classmethod
    def validate_password(cls, value):
        if not any(char.isdigit() for char in value):
            raise ValueError("Password must contain at least one number")

        if not any(char.isalpha() for char in value):
            raise ValueError("Password must contain at least one letter")

        if not any(char.isupper() for char in value):
            raise ValueError("Password must contain at least one uppercase letter")

        return value

    # Username validation rules:
    # - No spaces allowed
    # - Must contain only letters, numbers, or underscores
    @field_validator("username")
    @classmethod
    def validate_username(cls, value):
        if " " in value:
            raise ValueError("Username must not contain spaces")

        if not any(char.isalnum() or char == "_" for char in value):
            raise ValueError(
                "Username must contain only letters, numbers, or underscores"
            )

        return value


# Schema for user login (no validation rules, just credentials)
class UserLogin(BaseModel):
    username: str
    password: str


# Schema for partial user updates (all fields optional)
class updateUser(BaseModel):
    username: Optional[str] = Field(
        default=None,
        max_length=100,
        min_length=1,
    )
    password: Optional[str] = Field(default=None, min_length=8)

    @field_validator("password")
    @classmethod
    def validate_password(cls, value):
        if value is not None:
            if not any(char.isdigit() for char in value):
                raise ValueError("Password must contain at least one number")

            if not any(char.isalpha() for char in value):
                raise ValueError("Password must contain at least one letter")

            if not any(char.isupper() for char in value):
                raise ValueError("Password must contain at least one uppercase letter")

        return value

    @field_validator("username")
    @classmethod
    def validate_username(cls, value):
        if value is not None:
            if " " in value:
                raise ValueError("Username must not contain spaces")

            if not any(char.isalnum() or char == "_" for char in value):
                raise ValueError(
                    "Username must contain only letters, numbers, or underscores"
                )

        return value