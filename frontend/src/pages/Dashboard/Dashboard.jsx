import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

import AssignmentCalendar from "./components/AssignmentCalendar/AssignmentCalendar";
import CourseGrid from "./components/CourseGrid";

import "../Page.css";

import {
    fetchCourses,
    fetchAssignments,
    addCourse,
    deleteCourse,
    editCourse
} from "../../services/courseService";

import { calculateOverallAverage } from "./utils/calculateOverallAverage";

// Dashboard page that displays all courses, assignments, and overall progress
// Handles course management, assignment loading, and navigation
function Dashboard() {
    const nav = useNavigate();

    const token = localStorage.getItem("token");

    const [courses, setCourses] = useState([]);
    const [assignments, setAssignments] = useState({});

    const navigate = (courseID) => {
        nav(`/courses/${courseID}`);
    };

    const goHome = () => {
        nav("/");
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        nav("/login");
    };

    // Fetch all courses and their corresponding assignments
    const loadCourses = async () => {
        try {
            const response = await fetchCourses(token);

            const data = response.data;

            setCourses(data);

            for (const course of data) {
                const assignmentResponse = await fetchAssignments(course.id, token);

                setAssignments((prev) => ({
                    ...prev,
                    [course.id]: assignmentResponse.data
                }));
            }
        } catch (error) {
            console.log("Error fetching courses:", error);
        }
    };

    // Course operations: add, delete, and rename courses
    const handleAddCourse = async (courseName) => {
        try {
            await addCourse(courseName, token);
            loadCourses();
        } catch (error) {
            console.log("Error adding courses:", error);
        }
    };

    const handleDeleteCourse = async (courseID) => {
        try {
            await deleteCourse(courseID, token);
            loadCourses();
        } catch (error) {
            console.log("Error deleting course:", error);
        }
    };

    const handleEditCourse = async (courseID, newName) => {
        try {
            await editCourse(courseID, newName, token);
            loadCourses();
        } catch (error) {
            console.log("Error updating course:", error);
        }
    };

    // Redirect unauthenticated users to the login page
    useEffect(() => {
        if (!token) {
            nav("/login");
        }
    }, [token, nav]);

    // Load dashboard data after authentication
    useEffect(() => {
        if (token) {
            loadCourses();
        }
    }, [token]);

    return (
        <div className="background">
            <div className="top-buttons">
                <button onClick={goHome} className="home-button">
                    <FontAwesomeIcon icon={faHouse} />
                </button>

                <button onClick={handleLogout} className="logout-button">
                    Logout
                </button>
            </div>

            <h1 className="text">Welcome back!</h1>

            <h2 className="text">
                cumAvg: {calculateOverallAverage(courses, assignments)}%
            </h2>

            <CourseGrid
                courses={courses}
                assignments={assignments}
                navigate={navigate}
                deleteCourse={handleDeleteCourse}
                editCourse={handleEditCourse}
                addCourse={handleAddCourse}
            />

            <AssignmentCalendar
                assignments={assignments}
                courses={courses}
            />
        </div>
    );
}

export default Dashboard;