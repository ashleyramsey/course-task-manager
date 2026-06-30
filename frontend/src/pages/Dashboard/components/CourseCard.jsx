import { useState } from "react";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./CourseCard.css"
import "../../Page.css";

// Displays a course summary card with assignment count and current grade
// Supports editing the course name, deletion, and navigation to the course page
function CourseCard({ id, name, assignments, grade, onClick, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState(name);

    // Save updated course name and exit edit mode
    const handleSave = () => {
        onEdit(id, newName);
        setIsEditing(false);
    };

    return (
        <div className="card" onClick={onClick}>
            <button
                className="delete-button"
                onClick={(e) => {
                    e.stopPropagation();    // Prevent opening the course while clicking the delete button

                    if (window.confirm("Delete this course?")) {
                        onDelete();
                    }
                }}
            >
                ✕
            </button>

            <button
                className="edit-button"
                onClick={(e) => {
                    e.stopPropagation();
                    setIsEditing(true);
                }}
            >
                <FontAwesomeIcon icon={faPencil} />
            </button>

            {isEditing ? (
                <div className="edit-row">
                    <input
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                    />
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleSave();
                        }}
                    >
                        Save
                    </button>
                </div>
            ) : (
                <h2 className="text">{name}</h2>
            )}
            
            <p>assignments due: {assignments.length}</p>
            <p>Grade: {grade ? `${grade}%` : "N/A"}</p>
        </div>
    );
}

export default CourseCard