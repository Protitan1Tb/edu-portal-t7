import { Link } from "react-router";
import { DashboardHeader } from "../../components/layout/DashboardHeader";
import { NavTabs } from "../../components/layout/NavTabs";
import { RegistrationStats } from "../../components/ui/RegistrationStats";
import { WeeklySchedule } from "../../components/ui/WeeklySchedule";
import { RegisteredClassList } from "../../components/ui/RegisteredClassList";
import { QuestionMarkCircleIcon } from "../../components/ui/Icons";
import { useRegisteredClasses } from "../../hooks/useRegisteredClasses";
import { useSemesterStore } from "../../stores/useSemesterStore";
import "./CoursesPage.css";

export default function CoursesPage() {
  const currentSemester = useSemesterStore((state) => state.currentSemester);

  // Fetch registered classes for current user
  const { registeredClasses, isLoading, stats } = useRegisteredClasses(
    currentSemester?.id
  );

  // Format academic year
  const academicYear = currentSemester
    ? `${currentSemester.fromYear}-${currentSemester.toYear}`
    : "";

  // Format semester name
  const semesterName = currentSemester?.name || "Học kỳ 1";

  return (
    <div className="courses-page">
      {/* Background decorative elements */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      <div className="courses-container">
        {/* Header */}
        <DashboardHeader />

        {/* Navigation Tabs */}
        <NavTabs />

        {/* Main Content */}
        <main className="courses-main">
          {isLoading ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Đang tải môn học đã đăng ký...</p>
            </div>
          ) : (
            <>
              {/* Registration Stats */}
              <RegistrationStats
                semesterName={semesterName}
                academicYear={academicYear}
                totalCourses={stats.totalCourses}
                totalCredits={stats.totalCredits}
                approvedCount={stats.approvedCount}
                pendingCount={stats.pendingCount}
              />

              {/* Weekly Schedule */}
              <WeeklySchedule classes={registeredClasses} />

              {/* Registered Classes List */}
              <RegisteredClassList classes={registeredClasses} />

              {/* Empty State */}
              {registeredClasses.length === 0 && (
                <div className="empty-courses-state card">
                  <div className="empty-icon">
                    <QuestionMarkCircleIcon className="size-16" />
                  </div>
                  <h3>Chưa có môn học nào</h3>
                  <p>
                    Bạn chưa đăng ký môn học nào trong học kỳ này. Hãy đến trang
                    Đăng ký để chọn các môn học.
                  </p>
                  <Link to="/dashboard" className="btn-goto-register">
                    Đăng ký môn học
                  </Link>
                </div>
              )}
            </>
          )}
        </main>

        {/* Help Button */}
        <button className="help-button" aria-label="Trợ giúp">
          <QuestionMarkCircleIcon className="size-6" />
        </button>
      </div>
    </div>
  );
}

