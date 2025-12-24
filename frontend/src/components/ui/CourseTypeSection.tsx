import { CheckCircleIcon } from "./Icons";
import type { CourseType } from "../../types/class";

interface CourseTypeSectionProps {
  type: CourseType;
}

const SECTION_CONFIG: Record<
  CourseType,
  { title: string; description: string; color: string }
> = {
  required: {
    title: "Môn bắt buộc",
    description: "Các môn học bắt buộc trong chương trình đào tạo",
    color: "bg-red-50 border-red-200 text-red-600"
  },
  general: {
    title: "Môn chung",
    description: "Các môn học đại cương và kỹ năng mềm",
    color: "bg-blue-50 border-blue-200 text-blue-600"
  },
  elective: {
    title: "Môn tự chọn",
    description: "Các môn học tự chọn theo chuyên ngành",
    color: "bg-emerald-50 border-emerald-200 text-emerald-600"
  }
};

export function CourseTypeSection({ type }: CourseTypeSectionProps) {
  const config = SECTION_CONFIG[type];

  return (
    <div className={`course-type-section ${config.color}`}>
      <div className="section-icon">
        <CheckCircleIcon className="size-5" />
      </div>
      <div className="section-text">
        <h3 className="section-title">{config.title}</h3>
        <p className="section-description">{config.description}</p>
      </div>
    </div>
  );
}
