# API routes for assignment CRUD operations
# All routes are protected and require authenticated user ownership of course
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from models.assignment_models import AssignmentCreate, updateAssignment
from services.course_service import get_course
from services.assignment_service import get_assignment as get_assignment_service
from database.database_models import User, Assignment
from database.database import get_db
from authentication.jwt_handling import get_current_user


router = APIRouter()


# Retrieve all assignments for a specific course owned by the current user
@router.get("/courses/{courseID}/assignments")
def get_assignments(
    courseID: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = get_course(courseID, current_user.id, db)      # Ensure course is known by the current user
    return course.assignments


# Retrieve a single assignment by ID within a course (user-scoped access)
@router.get("/courses/{courseID}/assignments/{assignmentID}")
def get_assignment(
    courseID: int,
    assignmentID: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    assignment = get_assignment_service(
        assignmentID,
        courseID,
        current_user.id,
        db,
    )
    return assignment


# Create a new assignment under a course owned by the current user
@router.post(
    "/courses/{courseID}/assignments",
    status_code=status.HTTP_201_CREATED,
)
def add_assignment(
    courseID: int,
    assignment: AssignmentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = get_course(courseID, current_user.id, db)

    assignment = Assignment(
        assignmentName=assignment.assignmentName,
        dueDate=assignment.dueDate,
        weight=assignment.weight,
        completed=assignment.completed,
        grade=assignment.grade,
        course_id=course.id,
    )

    db.add(assignment)
    db.commit()
    db.refresh(assignment)
    db.commit()

    return {"Message": "Assignment added successfully"}


# Update assignment fields (partial update supported via optional schema)
@router.put("/courses/{courseID}/assignments/{assignmentID}")
def update_assignment(
    courseID: int,
    assignmentID: int,
    updated_assignment: updateAssignment,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = get_course(courseID, current_user.id, db)

    toUpdate = get_assignment_service(
        assignmentID,
        courseID,
        current_user.id,
        db,
    )

    if updated_assignment.assignmentName is not None:
        toUpdate.assignmentName = updated_assignment.assignmentName

    if updated_assignment.dueDate is not None:
        toUpdate.dueDate = updated_assignment.dueDate

    if updated_assignment.weight is not None:
        toUpdate.weight = updated_assignment.weight

    if updated_assignment.grade is not None:
        toUpdate.grade = updated_assignment.grade

    if updated_assignment.completed is not None:
        toUpdate.completed = updated_assignment.completed

    db.commit()
    db.refresh(toUpdate)
    db.commit()

    return {"Message": "Assignment updated successfully"}


# Delete an assignment from a course owned by the current user
@router.delete(
    "/courses/{courseID}/assignments/{assignmentID}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_assignment(
    courseID: int,
    assignmentID: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = get_course(courseID, current_user.id, db)
    to_delete = get_assignment_service(
        assignmentID,
        courseID,
        current_user.id,
        db,
    )

    db.delete(to_delete)
    db.commit()
    db.commit()

    return {"Message": "Assignment removed successfully"}