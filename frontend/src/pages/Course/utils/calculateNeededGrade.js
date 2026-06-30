// Calculates the grade needed on remaining assignments to reach a target course average
// Uses weighted average based on completed assignment weights
export const calculateNeededGrade = (
    wantedGrade,
    assignments,
    calculateAverageFn
) => {
    const desired = Number(wantedGrade);

    // Validate target grade input (must be between 0 and 100)
    if (isNaN(desired) || desired < 0 || desired > 100) {
        return "Invalid grade";
    }

    let completedWeight = 0;

    // Calculate total completed weight
    for (const assignment of assignments) {
        if (assignment.completed) {
            completedWeight += Number(assignment.weight);
        }
    }

    // If all weight is already completed, no remaining assignments exist
    if (completedWeight >= 100) {
        return "No remaining assignments";
    }

    const remainingWeight = 100 - completedWeight;

    const currentAverage = Number(calculateAverageFn(assignments));

    // Weighted grade formula to determine required future average
    const required =
        (desired * 100 - currentAverage * completedWeight) /
        remainingWeight;

    return required.toFixed(2) + "%";
};