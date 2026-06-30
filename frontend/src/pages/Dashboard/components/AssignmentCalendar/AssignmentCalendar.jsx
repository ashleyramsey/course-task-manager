import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import "./AssignmentCalendar.css";

// Calendar view that visualizes assignments across courses
// Displays due dates, completion status, and overdue highlighting
function AssignmentCalendar({ assignments, courses }) {

    // Convert assignments into FullCalendar event format
    // Includes course name, due date, and color-coding based on status
    const getCalendarEvents = () => {
        let events = [];

        Object.entries(assignments || {}).forEach(([courseID, courseAssignments]) => {
            const course = courses.find(c => c.id === Number(courseID));

            courseAssignments.forEach(assignment => {
                const today = new Date().toISOString().split("T")[0];

                events.push({
                    title: course
                        ? `${assignment.assignmentName} (${course.name})`
                        : assignment.assignmentName,

                    date: assignment.dueDate,

                    color: assignment.completed
                        ? "#9e91b0"   // completed
                        : assignment.dueDate < today
                            ? "#70436f" // overdue
                            : "#d1be6d" // due
                });
            });
        });

        return events;
    };

    return (
        <div className="calendar-wrapper">

            {/* Calendar */}
            <div className="calendar-box">
                <FullCalendar
                    plugins={[dayGridPlugin]}
                    initialView="dayGridMonth"
                    events={getCalendarEvents()}
                    height="auto"
                />
            </div>

            {/* Legend */}
            <div className="calendar-legend">
                <h3>Legend</h3>

                <div className="legend-item">
                    <span className="legend-color completed"></span>
                    <span>Completed</span>
                </div>

                <div className="legend-item">
                    <span className="legend-color overdue"></span>
                    <span>Overdue</span>
                </div>

                <div className="legend-item">
                    <span className="legend-color due"></span>
                    <span>Due</span>
                </div>
            </div>

        </div>
    );
}

export default AssignmentCalendar;