import { FunnelIcon } from "./Icons";
import { Select } from "./Select";
import type { ClassFilters, ClassStatus } from "../../types/class";
import { useEffect, useState } from "react";
import { userService, type UserItem } from "../../services/user.service";

interface FilterPanelProps {
  filters: ClassFilters;
  onFilterChange: <K extends keyof ClassFilters>(
    key: K,
    value: ClassFilters[K]
  ) => void;
  departments: string[];
}

const STATUS_OPTIONS = [
  { value: "open", label: "Còn chỗ" },
  { value: "full", label: "Đã đầy" }
];

export function FilterPanel({
  filters,
  onFilterChange,
  departments
}: FilterPanelProps) {
  const departmentOptions = departments.map((d) => ({ value: d, label: d }));
  const [teachers, setTeachers] = useState<UserItem[]>([]);

  // load teachers by user.service.getListUsers
  useEffect(() => {
    userService.getListUsers({ role: "lecturer" }).then((res) => {
      setTeachers(res.data);
    });
  }, []);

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

        {/* <div className="filter-group">
          <label className="filter-label">Khoa</label>
          <Select
            value={filters.department}
            onChange={(val) => onFilterChange("department", val)}
            options={departmentOptions}
            placeholder="Tất cả"
          />
        </div> */}

        <div className="filter-group">
          <label className="filter-label">Giảng viên</label>
          <Select
            value={filters.lecturer}
            onChange={(val) => onFilterChange("lecturer", val)}
            options={teachers.map((t) => ({
              value: String(t.id),
              label: `${t.username} - ${t.email}`
            }))}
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
      </div>
    </div>
  );
}
