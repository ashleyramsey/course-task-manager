import { useState } from "react";
import "./Assignments.css";

// Card component for displaying and editing an assignment
// Supports inline editing for name, grade, weight, and due date
// Also handles completion toggle and deletion
function AssignmentCard({
    name,
    grade,
    weight,
    completed,
    dueDate,
    onDelete,
    onToggleCompleted,
    onUpdateField
}) {

    const [isEditingName, setIsEditingName] = useState(false);
    const [isEditingGrade, setIsEditingGrade] = useState(false);
    const [isEditingWeight, setIsEditingWeight] = useState(false);
    const [isEditingDate, setIsEditingDate] = useState(false);

    const [nameValue, setNameValue] = useState(name);
    const [gradeValue, setGradeValue] = useState(grade);
    const [weightValue, setWeightValue] = useState(weight);
    const [dateValue, setDateValue] = useState(dueDate);

    // Saves edited field and exits edit mode (inline edit behavior)
    const saveName = () => {
        setIsEditingName(false);
        onUpdateField("assignmentName", nameValue);
    };

    const saveGrade = () => {
        setIsEditingGrade(false);
        onUpdateField("grade", gradeValue);
    };

    const saveWeight = () => {
        setIsEditingWeight(false);
        onUpdateField("weight", weightValue);
    };

    const saveDate = () => {
        setIsEditingDate(false);
        onUpdateField("dueDate", dateValue);
    };

    return (
        <div className="assignment-row">

            <div className="assignment-actions">
                <button
                    className="assignment-button assignment-delete-button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete();
                    }}
                >
                    ×
                </button>
            </div>

            <div>
                {isEditingName ? (
                    <input
                        value={nameValue}
                        onChange={(e) => setNameValue(e.target.value)}
                        onBlur={saveName}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") saveName();
                        }}
                        autoFocus
                    />
                ) : (
                    <span onClick={() => setIsEditingName(true)}>
                        {name}
                    </span>
                )}
            </div>

            <div>
                {isEditingGrade ? (
                    <input
                        value={gradeValue}
                        onChange={(e) => setGradeValue(e.target.value)}
                        onBlur={saveGrade}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") saveGrade();
                        }}
                        autoFocus
                    />
                ) : (
                    <span onClick={() => setIsEditingGrade(true)}>
                        {grade}%
                    </span>
                )}
            </div>

            <div>
                {isEditingWeight ? (
                    <input
                        value={weightValue}
                        onChange={(e) => setWeightValue(e.target.value)}
                        onBlur={saveWeight}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") saveWeight();
                        }}
                        autoFocus
                    />
                ) : (
                    <span onClick={() => setIsEditingWeight(true)}>
                        {weight}%
                    </span>
                )}
            </div>

            <div>
                <input
                    type="checkbox"
                    checked={completed}
                    onChange={(e) =>
                        onToggleCompleted(e.target.checked)
                    }
                />
            </div>

            <div>
                {isEditingDate ? (
                    <input
                        type="date"
                        value={dateValue}
                        onChange={(e) => setDateValue(e.target.value)}
                        onBlur={saveDate}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") saveDate();
                        }}
                        autoFocus
                    />
                ) : (
                    <span onClick={() => setIsEditingDate(true)}>
                        {dueDate}
                    </span>
                )}
            </div>
        </div>
    );
}

export default AssignmentCard;