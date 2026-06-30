import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

import "./CoursePage.css";
import "./components/Assignments.css";
import "../Page.css";

import {
    fetchCourse,
    fetchAssignments,
    deleteAssignment,
    toggleCompleted,
    updateAssignmentField,
    addAssignment
} from "../../services/courseService";

import { calculateNeededGrade } from "./utils/calculateNeededGrade";
import { calculateAverage } from "../../utils/calculateAverage";

import AssignmentsTable from "./components/AssignmentsTable";

// Main course page that manages assignments, grading logic, and course data
// Handles fetching data, CRUD operations, filtering/sorting, and grade calculations
function CoursePage() {
    const [assignments, setAssignments] = useState([]);
    const [course, setCourse] = useState(null);

    const [wantedGrade, setWantedGrade] = useState("");
    const [neededGrade, setNeededGrade] = useState("");

    const [newAssignment, setNewAssignment] = useState({
        assignmentName: "",
        grade: "",
        weight: "",
        dueDate: ""
    });

    const [showAddForm, setShowAddForm] = useState(false);
    const [showCompleted, setShowCompleted] = useState(true);

    const nav = useNavigate();
    const { courseID } = useParams();
    const token = localStorage.getItem("token");

    const goHome = () => nav("/");
    const handleLogout = () => {
        localStorage.removeItem("token");
        nav("/login");
    };

    // Fetch course info and assignments in parallel when page loads or course changes
    const loadData = async () => {
        try {
            const [courseRes, assignmentRes] = await Promise.all([
                fetchCourse(courseID, token),
                fetchAssignments(courseID, token)
            ]);

            setCourse(courseRes.data);
            setAssignments(assignmentRes.data);
        } catch (err) {
            console.log(err);
        }
    };

    // Assignment operations: delete, toggle completion, and field updates
    const handleDelete = async (id) => {
        await deleteAssignment(courseID, id, token);
        loadData();
    };

    const handleToggle = async (id, value) => {
        await toggleCompleted(courseID, id, value, token);
        loadData();
    };

    const handleFieldUpdate = async (id, field, value) => {
        await updateAssignmentField(courseID, id, field, value, token);
        loadData();
    };

    // Create new assignment payload and reset form after successful submission
    const handleAdd = async () => {
        const payload = {
            assignmentName: newAssignment.assignmentName,
            weight: Number(newAssignment.weight),
            dueDate: newAssignment.dueDate,
            completed: false
        };

        if (newAssignment.grade !== "") {
            payload.grade = newAssignment.grade;
        }

        await addAssignment(courseID, payload, token);

        setNewAssignment({
            assignmentName: "",
            grade: "",
            weight: "",
            dueDate: ""
        });

        setShowAddForm(false);
        loadData();
    };

    useEffect(() => {
        if (!token) nav("/login");
    }, [token]);

    useEffect(() => {
        if (token) loadData();
    }, [courseID, token]);

    // Filter assignments based on completion toggle and sort by due date
    const filtered = assignments.filter((a) =>
        showCompleted ? true : !a.completed
    );

    const sortedAssignments = [...filtered].sort(
        (a, b) =>
            new Date(a.dueDate || Infinity) -
            new Date(b.dueDate || Infinity)
    );

    // Calculate current average grade for the course
    const average = calculateAverage(assignments);

    // Calculate required grade to reach user-defined target average
    const computeNeededGrade = () => {
        const result = calculateNeededGrade(
            wantedGrade,
            assignments,
            calculateAverage
        );
        setNeededGrade(result);
    };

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

            <h1 className="text">{course ? course.name : "Loading..."}</h1>

            <p className="course-average">Average: {average}%</p>

            <div className="wanted-grade-container">
                <label>Wanted Grade:</label>

                <input
                    type="number"
                    value={wantedGrade}
                    onChange={(e) => setWantedGrade(e.target.value)}
                />

                <button onClick={computeNeededGrade}>
                    Calculate
                </button>

                <span>Grade Needed: {neededGrade}</span>
            </div>

            <button
                className="toggle-completed-button"
                onClick={() => setShowCompleted((p) => !p)}
            >
                {showCompleted ? "Hide Completed" : "Show Completed"}
            </button>

            <AssignmentsTable
                sortedAssignments={sortedAssignments}
                showAddForm={showAddForm}
                setShowAddForm={setShowAddForm}
                newAssignment={newAssignment}
                setNewAssignment={setNewAssignment}
                addAssignment={handleAdd}
                deleteAssignment={handleDelete}
                toggleCompleted={handleToggle}
                updateAssignmentField={handleFieldUpdate}
            />
        </div>
    );
}

export default CoursePage;