# Pydantic models for assignment validation
# Used for request bodies in create and update endpoints
from datetime import date
from typing import Optional

from pydantic import BaseModel, Field

# Schema for creating a new assignment (all required except defaults)
class AssignmentCreate(BaseModel):
    assignmentName: str = Field(max_length=100, min_length=1)
    dueDate: date
    weight: float = Field(ge=0.0, le=100.0)
    grade: float = Field(default=0, ge=0.0, le=100.0)
    completed: bool = Field(default=False)

# Schema for partial assignment updates (all fields optional)
class updateAssignment(BaseModel):
    assignmentName: Optional[str] = Field(
        default=None,
        max_length=100,
        min_length=1,
    )
    dueDate: Optional[date] = None
    weight: Optional[float] = Field(default=None, ge=0.0, le=100.0)
    grade: Optional[float] = Field(default=None, ge=0.0, le=100.0)
    completed: Optional[bool] = None