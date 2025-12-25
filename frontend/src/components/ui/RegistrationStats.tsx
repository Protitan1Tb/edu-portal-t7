import { ClipboardDocumentListIcon } from "./Icons";

interface RegistrationStatsProps {
  semesterName: string;
  academicYear: string;
  totalCourses: number;
  totalCredits: number;
}

export function RegistrationStats({
  semesterName,
  academicYear,
  totalCourses,
  totalCredits
}: RegistrationStatsProps) {
  return (
    <div className="registration-stats">
      <div className="stats-header">
        <div className="stats-info">
          <h2 className="stats-title">Môn học đã đăng ký</h2>
          <p className="stats-subtitle">
            {semesterName} năm học {academicYear}
          </p>
        </div>
        <div className="stats-badge">
          <span className="stats-count">{totalCourses}</span>
          <span className="stats-label">môn học</span>
        </div>
      </div>

      <div className="stats-cards">
        <div className="stat-card stat-card--credits">
          <div className="stat-card-icon">
            <ClipboardDocumentListIcon className="size-5" />
          </div>
          <div className="stat-card-content">
            <span className="stat-card-label">Tổng tín chỉ</span>
            <span className="stat-card-value">{totalCredits}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
