# Pydantic models for course validation
# Used for creating and updating course data in API requests
from typing import Optional

from pydantic import BaseModel, Field

# Schema for creating a new course
class CourseCreate(BaseModel):
    courseName: str = Field(max_length=100, min_length=1)

# Schema for updating an existing course (partial update)
class updateCourse(BaseModel):
    courseName: Optional[str] = Field(
        default=None,
        max_length=100,
        min_length=1,
    )