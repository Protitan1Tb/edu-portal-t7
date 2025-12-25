import { CalendarDaysIcon } from "./Icons";
import type { RegisteredClassInfo } from "../../hooks/useRegisteredClasses";

interface WeeklyScheduleProps {
  classes: RegisteredClassInfo[];
}

// Time slots from 7:00 to 18:00
const TIME_SLOTS = [
  "7:00",
  "8:00",
  "9:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00"
];

// Weekdays
const WEEKDAYS = [
  { id: 2, label: "Thứ 2" },
  { id: 3, label: "Thứ 3" },
  { id: 4, label: "Thứ 4" },
  { id: 5, label: "Thứ 5" },
  { id: 6, label: "Thứ 6" },
  { id: 7, label: "Thứ 7" },
  { id: 8, label: "CN" }
];

// Session to hour mapping (approximate)
const SESSION_TO_HOUR: Record<number, number> = {
  1: 7,
  2: 8,
  3: 9,
  4: 10,
  5: 11,
  6: 12,
  7: 13,
  8: 14,
  9: 15,
  10: 16,
  11: 17,
  12: 18
};

// Cell height in pixels
const CELL_HEIGHT = 48;
const HEADER_HEIGHT = 44;

export function WeeklySchedule({ classes }: WeeklyScheduleProps) {
  // Calculate position and height for a class block
  const getClassStyle = (classItem: RegisteredClassInfo) => {
    const startHour = SESSION_TO_HOUR[classItem.schedule.fromSession] || 7;
    const endHour = SESSION_TO_HOUR[classItem.schedule.toSession] || 7;
    const duration = endHour - startHour + 1;
    
    // Calculate row position (0-indexed from first time slot)
    const rowIndex = startHour - 7;
    
    // Calculate column position (0-indexed from first weekday)
    const colIndex = WEEKDAYS.findIndex((d) => d.id === classItem.schedule.day);
    
    return {
      top: `${HEADER_HEIGHT + rowIndex * CELL_HEIGHT + 4}px`,
      left: `calc(60px + ${colIndex} * ((100% - 60px) / 7) + 4px)`,
      width: `calc((100% - 60px) / 7 - 8px)`,
      height: `${duration * CELL_HEIGHT - 8}px`,
      backgroundColor: `${classItem.color}15`,
      borderLeft: `3px solid ${classItem.color}`
    };
  };

  return (
    <div className="weekly-schedule card">
      <div className="schedule-header">
        <div className="schedule-title-wrapper">
          <CalendarDaysIcon className="size-6 text-blue-500" />
          <div>
            <h3 className="schedule-title">Lịch học tuần</h3>
            <p className="schedule-subtitle">
              Xem trực quan thời khóa biểu của bạn
            </p>
          </div>
        </div>
      </div>

      <div className="schedule-grid-wrapper">
        <div className="schedule-container">
          {/* Grid background */}
          <div className="schedule-grid">
            {/* Header row */}
            <div className="schedule-row schedule-row--header">
              <div className="schedule-cell schedule-cell--time">Giờ</div>
              {WEEKDAYS.map((day) => (
                <div key={day.id} className="schedule-cell schedule-cell--day">
                  {day.label}
                </div>
              ))}
            </div>

            {/* Time slots */}
            {TIME_SLOTS.map((time) => (
              <div key={time} className="schedule-row">
                <div className="schedule-cell schedule-cell--time">{time}</div>
                {WEEKDAYS.map((day) => (
                  <div
                    key={day.id}
                    className="schedule-cell schedule-cell--empty"
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Class blocks overlay */}
          <div className="schedule-classes-overlay">
            {classes.map((classItem) => (
              <div
                key={classItem.id}
                className="schedule-class-block"
                style={getClassStyle(classItem)}
              >
                <div className="schedule-class-content">
                  <span
                    className="schedule-class-code"
                    style={{ color: classItem.color }}
                  >
                    {classItem.courseCode}
                  </span>
                  <span className="schedule-class-room">
                    {classItem.room.code}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      {classes.length > 0 && (
        <div className="schedule-legend">
          <span className="legend-label">Chú thích:</span>
          <div className="legend-items">
            {getUniqueCourses(classes).map((course) => (
              <div key={course.code} className="legend-item">
                <span
                  className="legend-color"
                  style={{ backgroundColor: course.color }}
                />
                <span className="legend-text">
                  {course.code} - {course.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Helper to get unique courses for legend
function getUniqueCourses(
  classes: RegisteredClassInfo[]
): { code: string; title: string; color: string }[] {
  const courseMap = new Map<
    string,
    { code: string; title: string; color: string }
  >();

  classes.forEach((c) => {
    if (!courseMap.has(c.courseCode)) {
      courseMap.set(c.courseCode, {
        code: c.courseCode,
        title: c.courseTitle,
        color: c.color
      });
    }
  });

  return Array.from(courseMap.values());
}
