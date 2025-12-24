import { Badge } from "./Badge";
import { ClassOption } from "./ClassOption";
import type { CourseWithClasses, CourseType } from "../../types/class";

interface CourseCardProps {
  course: CourseWithClasses;
  selectedClassId?: number;
  onSelectClass: (classId: number) => void;
}

const TYPE_LABELS: Record<CourseType, string> = {
  required: "Lý thuyết",
  general: "Đại cương",
  elective: "Tự chọn"
};

export function CourseCard({
  course,
  selectedClassId,
  onSelectClass
}: CourseCardProps) {
  const classCount = course.classes.length;

  return (
    <div className="course-card card">
      <div className="course-header">
        <div className="course-meta">
          <span className="course-code">{course.code}</span>
          <Badge variant="primary" size="sm">
            {TYPE_LABELS[course.type]} • {course.credits} TC
          </Badge>
          <span className="course-class-count">{classCount} lớp</span>
        </div>

        <h3 className="course-title">{course.title}</h3>
        <p className="course-department">{course.department}</p>
        <p className="course-description">{course.description}</p>
      </div>

      <div className="course-classes">
        <p className="classes-label">Các lớp học:</p>
        <div className="classes-list">
          {course.classes.map((classInfo) => (
            <ClassOption
              key={classInfo.id}
              classInfo={classInfo}
              isSelected={selectedClassId === classInfo.id}
              onSelect={() => onSelectClass(classInfo.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
