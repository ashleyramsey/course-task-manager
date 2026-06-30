from sqlalchemy import (
    Column,
    ForeignKey,
    String,
    Integer,
    Numeric,
    Date,
    Boolean,
)
from sqlalchemy.orm import relationship

from database.database import Base


class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    name = Column(String)

    user = relationship("User", back_populates="courses")
    # Automatically delete assignments when a course is deleted
    assignments = relationship(
        "Assignment",
        back_populates="course",
        cascade="all, delete-orphan",
    )


class Assignment(Base):
    __tablename__ = "assignments"

    id = Column(Integer, primary_key=True)
    course_id = Column(Integer, ForeignKey("courses.id"))

    dueDate = Column(Date)
    assignmentName = Column(String)
    weight = Column(Numeric(5, 2))
    completed = Column(Boolean)
    grade = Column(Numeric(5, 2))

    course = relationship("Course", back_populates="assignments")


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)

    username = Column(String, unique=True)
    password = Column(String)

    # Automatically delete courses when a user is deleted
    courses = relationship(
        "Course",
        back_populates="user",
        cascade="all, delete-orphan",
    )