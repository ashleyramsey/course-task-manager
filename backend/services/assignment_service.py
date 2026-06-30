# Service layer for assignment retrieval with ownership validation
# Ensures assignments belong to the authenticated user's course
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from services.course_service import get_course
from database.database_models import Assignment


# Retrieve an assignment ensuring it belongs to the specified course and user
# Raises 404 if assignment does not exist or does not belong to user
def get_assignment(
    assignment_id: int,
    course_id: int,
    user_id: int,
    db: Session,
):
    course = get_course(course_id, user_id, db)

    assignment = (
        db.query(Assignment)
        .filter(
            Assignment.id == assignment_id,
            Assignment.course_id == course.id,
        )
        .first()
    )

    if assignment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Assignment not found",
        )

    return assignment