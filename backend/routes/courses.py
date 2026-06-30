# API routes for course CRUD operations
# All routes are user-scoped and require authentication
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from models.course_models import CourseCreate, updateCourse
from services.course_service import get_course as get_course_service
from database.database_models import User, Course
from database.database import get_db
from authentication.jwt_handling import get_current_user


router = APIRouter()


# Retrieve all courses belonging to the authenticated user
@router.get("/courses")
def get_courses(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(Course)
        .filter(Course.user_id == current_user.id)
        .all()
    )


# Retrieve a specific course owned by the authenticated user
@router.get("/courses/{courseID}")
def get_course(
    courseID: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = get_course_service(courseID, current_user.id, db)
    return course


# Create a new course for the authenticated user
@router.post(
    "/courses",
    status_code=status.HTTP_201_CREATED,
)
def add_course(
    course: CourseCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = Course(
        name=course.courseName,
        user_id=current_user.id,
    )

    db.add(course)
    db.commit()
    db.refresh(course)

    return {"Message": "Course added successfully"}


# Delete a course and all related data (assignments handled via cascade)
@router.delete(
    "/courses/{courseID}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_course(
    courseID: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = get_course_service(courseID, current_user.id, db)

    db.delete(course)
    db.commit()

    return {"Message": "Course deleted successfully"}


# Update course name (partial update supported)
@router.put("/courses/{courseID}")
def update_course(
    courseID: int,
    updated_course: updateCourse,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = get_course_service(courseID, current_user.id, db)

    if updated_course.courseName is not None:
        course.name = updated_course.courseName

    db.commit()
    db.refresh(course)

    return {"Message": "Course updated successfully"}