import { useState } from "react";
import "./CourseCard.css";

// Simple form component for adding a new course
// Handles course name input and submission
function AddCourse({ onAddCourse }) {
    const [courseName, setCourseName] = useState("");

    const handleSubmit = () => {
        onAddCourse(courseName);
        setCourseName("");
    }

    return (
        <div className="add-card">
            <input 
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="Course name"
            />
            
            <button onClick={handleSubmit} className="add-button">
                + Add Course
            </button>
        </div>
    );
}

export default AddCourse;