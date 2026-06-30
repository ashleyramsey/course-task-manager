import CourseCard from "./CourseCard";
import AddCourse from "./AddCourse";
import { calculateAverage } from "../../../utils/calculateAverage";

// Displays all course cards and the add-course card
// Calculates each course's current grade and incomplete assignment count
function CourseGrid({
    courses,
    assignments,
    navigate,
    deleteCourse,
    editCourse,
    addCourse
}) {
    return (
        <div className="grid-container">
            {courses.map((course) => {
                const courseAssignments =
                    assignments[course.id] ?? [];

                const incompleteAssignments =
                    courseAssignments.filter(a => !a.completed);

                const grade =
                    calculateAverage(courseAssignments);

                return (
                    <CourseCard
                        key={course.id}
                        id={course.id}
                        name={course.name}
                        assignments={incompleteAssignments}
                        grade={grade}
                        onClick={() => navigate(course.id)}
                        onDelete={() => deleteCourse(course.id)}
                        onEdit={editCourse}
                    />
                );
            })}

            <AddCourse onAddCourse={addCourse} />
        </div>
    );
}

export default CourseGrid;