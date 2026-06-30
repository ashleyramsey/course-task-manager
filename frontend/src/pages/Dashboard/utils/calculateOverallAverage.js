import { calculateAverage } from "../../../utils/calculateAverage";

// Calculates the average grade across all courses with valid grades
// Courses without graded assignments are excluded from the calculation
export function calculateOverallAverage(courses, assignments) {
    let sum = 0;
    let count = 0;

    courses.forEach((course) => {
        const avg = Number(
            calculateAverage(assignments[course.id] ?? [])
        );

        // Ignore courses that don't have a calculated average yet
        if (!isNaN(avg) && avg > 0) {
            sum += avg;
            count++;
        }
    });

    if (count === 0) {
        return 0;
    }

    return (sum / count).toFixed(1);
}