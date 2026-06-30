import AssignmentCard from "./AssignmentCard";
import AddAssignment from "./AddAssignment";

// Main table component for displaying assignments
// Handles rendering assignment list, add form toggle, and CRUD actions
function AssignmentsTable({
    sortedAssignments,
    showAddForm,
    setShowAddForm,
    newAssignment,
    setNewAssignment,
    addAssignment,
    deleteAssignment,
    toggleCompleted,
    updateAssignmentField
}) {
    return (
        <div className="assignment-table">
            <div className="assignment-header">
                <div>Name</div>
                <div>Grade</div>
                <div>Weight</div>
                <div>Completed</div>
                <div>Due Date YYYY/MM/DD</div>
            </div>
            
            {/* Render each assignment as a card with edit, delete, and toggle handlers */}
            {sortedAssignments.map((assignment) => (
                <AssignmentCard
                    key={assignment.id}
                    name={assignment.assignmentName}
                    grade={assignment.grade}
                    weight={assignment.weight}
                    completed={assignment.completed}
                    dueDate={assignment.dueDate}
                    onDelete={() => deleteAssignment(assignment.id)}
                    onToggleCompleted={(newValue) =>
                        toggleCompleted(assignment.id, newValue)
                    }
                    onUpdateField={(field, value) =>
                        updateAssignmentField(assignment.id, field, value)
                    }
                />
            ))}

            {showAddForm ? (
                <AddAssignment
                    newAssignment={newAssignment}
                    setNewAssignment={setNewAssignment}
                    onAdd={addAssignment}
                    onCancel={() => setShowAddForm(false)}
                />
            ) : (
                <div
                    className="add-assignment"
                    onClick={() => setShowAddForm(true)}
                >
                    + Add Assignment
                </div>
            )}
        </div>
    );
}

export default AssignmentsTable;