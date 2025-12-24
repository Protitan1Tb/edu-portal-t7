import { FunnelIcon } from "./Icons";
import { Select } from "./Select";
import type { ClassFilters, ClassStatus, SessionTime } from "../../types/class";

interface FilterPanelProps {
  filters: ClassFilters;
  onFilterChange: <K extends keyof ClassFilters>(
    key: K,
    value: ClassFilters[K]
  ) => void;
  departments: string[];
  lecturers: { id: number; name: string }[];
}

const STATUS_OPTIONS = [
  { value: "open", label: "Còn chỗ" },
  { value: "full", label: "Đã đầy" }
];

const SESSION_OPTIONS = [
  { value: "morning", label: "Buổi sáng" },
  { value: "afternoon", label: "Buổi chiều" },
  { value: "evening", label: "Buổi tối" }
];

export function FilterPanel({
  filters,
  onFilterChange,
  departments,
  lecturers
}: FilterPanelProps) {
  const departmentOptions = departments.map((d) => ({ value: d, label: d }));
  const lecturerOptions = lecturers.map((l) => ({
    value: String(l.id),
    label: l.name
  }));

  return (
    <div className="filter-panel card">
      <div className="filter-header">
        <div className="filter-title">
          <FunnelIcon className="size-5 text-fuchsia-500" />
          <span>Bộ lọc thông minh</span>
        </div>
        <p className="filter-subtitle">Tìm kiếm môn học phù hợp với bạn</p>
      </div>

      <div className="filter-grid">
        <div className="filter-group">
          <label className="filter-label">Tìm kiếm</label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange("search", e.target.value)}
            placeholder="Tên, mã môn..."
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label className="filter-label">Khoa</label>
          <Select
            value={filters.department}
            onChange={(val) => onFilterChange("department", val)}
            options={departmentOptions}
            placeholder="Tất cả"
          />
        </div>

        <div className="filter-group">
          <label className="filter-label">Giảng viên</label>
          <Select
            value={filters.lecturer}
            onChange={(val) => onFilterChange("lecturer", val)}
            options={lecturerOptions}
            placeholder="Tất cả"
          />
        </div>

        <div className="filter-group">
          <label className="filter-label">Tình trạng</label>
          <Select
            value={filters.status}
            onChange={(val) =>
              onFilterChange("status", val as ClassStatus | "")
            }
            options={STATUS_OPTIONS}
            placeholder="Tất cả"
          />
        </div>

        <div className="filter-group">
          <label className="filter-label">Buổi học</label>
          <Select
            value={filters.sessionTime}
            onChange={(val) =>
              onFilterChange("sessionTime", val as SessionTime | "")
            }
            options={SESSION_OPTIONS}
            placeholder="Tất cả"
          />
        </div>
      </div>
    </div>
  );
}
