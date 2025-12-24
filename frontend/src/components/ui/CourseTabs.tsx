import {
  CheckCircleIcon,
  BookOpenIcon,
  AdjustmentsHorizontalIcon
} from "./Icons";
import type { CourseType } from "../../types/class";

interface CourseTabsProps {
  activeType: CourseType;
  onTypeChange: (type: CourseType) => void;
  counts: Record<CourseType, number>;
}

interface TabConfig {
  id: CourseType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabConfig[] = [
  { id: "required", label: "Môn bắt buộc", icon: CheckCircleIcon },
  { id: "general", label: "Môn chung", icon: BookOpenIcon },
  { id: "elective", label: "Môn tự chọn", icon: AdjustmentsHorizontalIcon }
];

export function CourseTabs({
  activeType,
  onTypeChange,
  counts
}: CourseTabsProps) {
  return (
    <div className="course-tabs">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeType === tab.id;
        const count = counts[tab.id];

        return (
          <button
            key={tab.id}
            onClick={() => onTypeChange(tab.id)}
            className={`course-tab ${isActive ? "course-tab--active" : ""}`}
          >
            <Icon className="size-5" />
            <span>{tab.label}</span>
            <span className="tab-count">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
