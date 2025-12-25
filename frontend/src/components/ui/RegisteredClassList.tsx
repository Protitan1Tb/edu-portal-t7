import {
  UserIcon,
  ClockIcon,
  MapPinIcon,
  UsersIcon,
  CalendarDaysIcon,
  CheckCircleIcon
} from "./Icons";
import { Badge } from "./Badge";
import type { RegisteredClassInfo } from "../../hooks/useRegisteredClasses";

interface RegisteredClassListProps {
  classes: RegisteredClassInfo[];
  onSwitchClass?: (classId: number) => void;
}

// Get course type label and variant
function getCourseTypeInfo(courseCode: string): {
  label: string;
  variant: "danger" | "info" | "warning";
} {
  if (courseCode.startsWith("CS4") || courseCode.startsWith("CS3")) {
    return { label: "Tự chọn", variant: "info" };
  }
  if (courseCode.startsWith("ENG") || courseCode.startsWith("PE")) {
    return { label: "Đại cương", variant: "warning" };
  }
  return { label: "Bắt buộc", variant: "danger" };
}

// Check if course is practical/lab
function isPracticalCourse(courseCode: string): boolean {
  return (
    courseCode.toLowerCase().includes("lab") ||
    courseCode.toLowerCase().includes("th") ||
    courseCode.includes("103")
  );
}

// Format schedule display
function formatScheduleDisplay(schedule: RegisteredClassInfo["schedule"]): string {
  return `${schedule.dayName} (${schedule.startTime}-${schedule.endTime})`;
}

// Mock data for demo - registration and approval dates
function getRegistrationDates(): { registered: string; approved: string } {
  const now = new Date();
  const regDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const approvedDate = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000);

  const formatDate = (d: Date) =>
    `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;

  return {
    registered: formatDate(regDate),
    approved: formatDate(approvedDate)
  };
}

export function RegisteredClassList({
  classes,
  onSwitchClass
}: RegisteredClassListProps) {
  if (classes.length === 0) return null;

  // Group classes by course
  const courseMap = new Map<
    string,
    {
      courseCode: string;
      courseTitle: string;
      courseCredits: number;
      classes: RegisteredClassInfo[];
    }
  >();

  classes.forEach((cls) => {
    if (!courseMap.has(cls.courseCode)) {
      courseMap.set(cls.courseCode, {
        courseCode: cls.courseCode,
        courseTitle: cls.courseTitle,
        courseCredits: cls.courseCredits,
        classes: []
      });
    }
    courseMap.get(cls.courseCode)!.classes.push(cls);
  });

  const courses = Array.from(courseMap.values());

  return (
    <div className="registered-class-list card">
      <div className="class-list-header">
        <h3 className="class-list-title">Danh sách môn học</h3>
        <p className="class-list-subtitle">
          Bạn có thể chuyển sang lớp khác nếu muốn thay đổi thời gian học
        </p>
      </div>

      <div className="class-list-items">
        {courses.map((course) => {
          const typeInfo = getCourseTypeInfo(course.courseCode);
          const isPractical = isPracticalCourse(course.courseCode);
          const dates = getRegistrationDates();

          return course.classes.map((cls) => (
            <div key={cls.id} className="registered-class-card">
              <div className="class-card-header">
                <div className="class-card-badges">
                  <span className="class-code-badge">{course.courseCode}</span>
                  <Badge variant={typeInfo.variant} size="sm">
                    {typeInfo.label}
                  </Badge>
                  <span className="credits-badge">
                    {course.courseCredits} tín chỉ
                  </span>
                  {isPractical && (
                    <Badge variant="info" size="sm">
                      Thực hành
                    </Badge>
                  )}
                </div>
                <button
                  className="switch-class-btn"
                  onClick={() => onSwitchClass?.(cls.id)}
                  disabled={!onSwitchClass}
                >
                  <SwitchIcon className="size-4" />
                  <span>Chuyển lớp</span>
                </button>
              </div>

              <div className="class-card-content">
                <h4 className="class-course-title">{course.courseTitle}</h4>
                <p className="class-department">Khoa Công nghệ Thông tin</p>

                <div className="class-info-grid">
                  <div className="class-info-item">
                    <UserIcon className="size-4 text-slate-400" />
                    <div className="class-info-text">
                      <span className="info-label">Giảng viên</span>
                      <span className="info-value">{cls.lecturerName}</span>
                    </div>
                  </div>

                  <div className="class-info-item">
                    <ClockIcon className="size-4 text-slate-400" />
                    <div className="class-info-text">
                      <span className="info-label">Lịch học</span>
                      <span className="info-value">
                        {formatScheduleDisplay(cls.schedule)}
                      </span>
                    </div>
                  </div>

                  <div className="class-info-item">
                    <MapPinIcon className="size-4 text-slate-400" />
                    <div className="class-info-text">
                      <span className="info-label">Địa điểm</span>
                      <span className="info-value">
                        {cls.room.block
                          ? `Toà nhà ${cls.room.block} - Phòng ${cls.room.code}`
                          : cls.room.code}
                      </span>
                    </div>
                  </div>

                  <div className="class-info-item">
                    <UsersIcon className="size-4 text-slate-400" />
                    <div className="class-info-text">
                      <span className="info-label">Sĩ số</span>
                      <span className="info-value">25/30</span>
                    </div>
                  </div>
                </div>

                <div className="class-dates">
                  <div className="date-item">
                    <CalendarDaysIcon className="size-4 text-slate-400" />
                    <span>Đăng ký: {dates.registered}</span>
                  </div>
                  <div className="date-item date-item--approved">
                    <CheckCircleIcon className="size-4 text-emerald-500" />
                    <span className="text-emerald-600">
                      Đã duyệt: {dates.approved}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ));
        })}
      </div>
    </div>
  );
}

// Switch icon
function SwitchIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M15.97 2.47a.75.75 0 011.06 0l4.5 4.5a.75.75 0 010 1.06l-4.5 4.5a.75.75 0 11-1.06-1.06l3.22-3.22H7.5a.75.75 0 010-1.5h11.69l-3.22-3.22a.75.75 0 010-1.06zm-7.94 9a.75.75 0 010 1.06l-3.22 3.22H16.5a.75.75 0 010 1.5H4.81l3.22 3.22a.75.75 0 11-1.06 1.06l-4.5-4.5a.75.75 0 010-1.06l4.5-4.5a.75.75 0 011.06 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

