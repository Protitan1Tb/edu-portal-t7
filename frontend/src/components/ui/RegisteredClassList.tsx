import { useState } from "react";
import {
  UserIcon,
  ClockIcon,
  MapPinIcon,
  UsersIcon,
  CalendarDaysIcon,
  CheckCircleIcon
} from "./Icons";
import { Badge } from "./Badge";
import { classService } from "../../services/class.service";
import type { RegisteredClassInfo } from "../../hooks/useRegisteredClasses";
import { useTransactionStore } from "../../stores/useTransactionStore";

interface RegisteredClassListProps {
  classes: RegisteredClassInfo[];
  onClassCancelled?: () => void;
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
function formatScheduleDisplay(
  schedule: RegisteredClassInfo["schedule"]
): string {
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
  onClassCancelled
}: RegisteredClassListProps) {
  const hasPaidCurrentSemester = useTransactionStore(
    (state) => state.hasPaidCurrentSemester
  );
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  const handleCancelClass = async (classId: number, courseTitle: string) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn huỷ đăng ký lớp "${courseTitle}"?`
    );

    if (!confirmed) return;

    try {
      setCancellingId(classId);
      await classService.cancelRegistration(classId);
      onClassCancelled?.();
    } catch (error) {
      console.error("Failed to cancel registration:", error);
      alert("Huỷ đăng ký thất bại. Vui lòng thử lại.");
    } finally {
      setCancellingId(null);
    }
  };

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
        courseCredits: cls.courseCredit,
        classes: []
      });
    }
    courseMap.get(cls.courseCode)!.classes.push(cls);
  });

  const courses = Array.from(courseMap.values());
  console.log("courses: ", courses);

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
                {!hasPaidCurrentSemester && (
                  <button
                    className="cancel-class-btn"
                    onClick={() =>
                      handleCancelClass(cls.id, course.courseTitle)
                    }
                    disabled={cancellingId === cls.id}
                  >
                    <CancelIcon className="size-4" />
                    <span>
                      {cancellingId === cls.id ? "Đang huỷ..." : "Huỷ lớp"}
                    </span>
                  </button>
                )}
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

// Cancel icon (X mark)
function CancelIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}
