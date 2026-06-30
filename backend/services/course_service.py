# Service layer for course retrieval with user ownership validation
# Ensures users can only access their own courses
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from database.database_models import Course


# Retrieve a course by ID ensuring it belongs to the authenticated user
# Raises 404 if course does not exist or is not owned by user
def get_course(course_id: int, user_id: int, db: Session):
    course = (
        db.query(Course)
        .filter(
            Course.id == course_id,
            Course.user_id == user_id,
        )
        .first()
    )

    if course is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
        )

    return course