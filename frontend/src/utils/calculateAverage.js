// Calculates weighted average grade from completed assignments
// Weights are capped at 100 total to account for extra credit assignments
export const calculateAverage = (assignments) => {
    let total = 0;
    let grade = 0;

    const assignmentsCompleted = assignments || [];

    for (const assignment of assignmentsCompleted) {
        if (assignment.completed) {
            const weight = Number(assignment.weight);
            const assignmentGrade = Number(assignment.grade);

            // Ensure total weight does not exceed 100%
            if (total + weight > 100) {
                total = 100;
            } else {
                total += weight;
            }

            grade += assignmentGrade * weight;
        }
    }

    // Return weighted average; 0 if no assignments are counted
    if (total === 0) return 0;

    return (grade / total).toFixed(2);
};