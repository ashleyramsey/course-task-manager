import { useState } from "react";
import "./Assignments.css";

// Form row component for creating a new assignment
// Handles controlled inputs for assignment fields (name, grade, weight, due date)
function AddAssignment({ newAssignment, setNewAssignment, onAdd, onCancel }) {
    return (
        <div className="assignment-row">
            <div>
                <input
                    placeholder="Name"
                    value={newAssignment.assignmentName}
                    onChange={(e) =>
                        setNewAssignment({
                            ...newAssignment,
                            assignmentName: e.target.value
                        })
                    }
                />
            </div>

            <div>
                <input
                    placeholder="Grade"
                    value={newAssignment.grade}
                    onChange={(e) =>
                        setNewAssignment({
                            ...newAssignment,
                            grade: e.target.value
                        })
                    }
                />
            </div>

            <div>
                <input
                    placeholder="Weight"
                    value={newAssignment.weight}
                    onChange={(e) =>
                        setNewAssignment({
                            ...newAssignment,
                            weight: e.target.value
                        })
                    }
                />
            </div>

            <div></div>

            <div>
                <input
                    type="date"
                    value={newAssignment.dueDate}
                    onChange={(e) =>
                        setNewAssignment({
                            ...newAssignment,
                            dueDate: e.target.value
                        })
                    }
                />
            </div>

            <button onClick={onAdd}>Add</button>
            <button onClick={onCancel}>Cancel</button>
        </div>
    );
} export default AddAssignment;