import { useState, useMemo } from "react";
import { DashboardHeader } from "../../components/layout/DashboardHeader";
import { NavTabs, type TabId } from "../../components/layout/NavTabs";
import { FilterPanel } from "../../components/ui/FilterPanel";
import { CourseTabs } from "../../components/ui/CourseTabs";
import { CourseTypeSection } from "../../components/ui/CourseTypeSection";
import { CourseCard } from "../../components/ui/CourseCard";
import {
  QuestionMarkCircleIcon,
  XCircleIcon,
  CheckIcon
} from "../../components/ui/Icons";
import { useClasses, extractDepartments } from "../../hooks/useClasses";
import { useClassFilters } from "../../hooks/useClassFilters";
import { useClassRegistration } from "../../hooks/useClassRegistration";
import { useAuthStore } from "../../stores/useAuthStore";
import { classService } from "../../services/class.service";
import type { CourseType } from "../../types/class";
import "./DashboardPage.css";
import { useSemesterStore } from "../../stores/useSemesterStore";

export default function DashboardPage() {
  // get semester from store
  const currentSemester = useSemesterStore((state) => state.currentSemester);
  const [activeTab, setActiveTab] = useState<TabId>("register");
  const [activeCourseType, setActiveCourseType] =
    useState<CourseType>("required");

  // Fetch classes data
  const { courses, isLoading } = useClasses(currentSemester?.id);

  // Filter management
  const { filters, setFilter, coursesByType, courseCounts } =
    useClassFilters(courses);

  // Class selection management
  const {
    toggleClass,
    getSelectedClassForCourse,
    selectedCount,
    clearAll,
    selectedClasses,
    getSelectedList
  } = useClassRegistration();

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const user = useAuthStore((state) => state.user);

  // Calculate total credits for selected classes
  const selectedCredits = useMemo(() => {
    let totalCredits = 0;
    selectedClasses.forEach((_, courseId) => {
      const course = courses.find((c) => c.id === courseId);
      if (course) {
        totalCredits += course.credits;
      }
    });
    return totalCredits;
  }, [selectedClasses, courses]);

  // Simulated current credits and max credits
  const currentCredits = 5;
  const maxCredits = 24;

  // Extract filter options from data
  const departments = useMemo(() => extractDepartments(courses), [courses]);

  // Get courses for current type
  const currentCourses = coursesByType[activeCourseType];

  // Handle class selection
  const handleSelectClass = (courseId: number, classId: number) => {
    toggleClass(courseId, classId);
  };

  // Handle submit registration
  const handleSubmitRegistration = async () => {
    if (!user) {
      alert("Vui lòng đăng nhập để đăng ký lớp học");
      return;
    }

    const selectedList = getSelectedList();
    if (selectedList.length === 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const results = await Promise.allSettled(
        selectedList.map((item) =>
          classService.registerClass({
            student_id: Number(user.id),
            class_id: item.classId
          })
        )
      );

      const successCount = results.filter(
        (r) => r.status === "fulfilled"
      ).length;
      const failCount = results.filter((r) => r.status === "rejected").length;

      if (failCount === 0) {
        alert(`Đăng ký thành công ${successCount} lớp học!`);
        clearAll();
      } else if (successCount > 0) {
        alert(
          `Đăng ký thành công ${successCount} lớp học. ${failCount} lớp đăng ký thất bại.`
        );
      } else {
        alert("Đăng ký thất bại. Vui lòng thử lại sau.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Có lỗi xảy ra khi đăng ký. Vui lòng thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render content based on active tab
  const renderContent = () => {
    if (activeTab !== "register") {
      return (
        <div className="empty-content">
          <div className="empty-icon">
            <QuestionMarkCircleIcon className="size-16" />
          </div>
          <h3>Chức năng đang phát triển</h3>
          <p>
            Tính năng này sẽ sớm được cập nhật trong các phiên bản tiếp theo.
          </p>
        </div>
      );
    }

    return (
      <>
        {/* Filter Panel */}
        <FilterPanel
          filters={filters}
          onFilterChange={setFilter}
          departments={departments}
        />

        {/* Course List Section */}
        <section className="course-list-section card">
          <div className="section-header">
            <h2 className="section-title">Danh sách môn học</h2>
            <p className="section-subtitle">
              Chọn loại môn học và chọn lớp bằng checkbox
            </p>
          </div>

          {/* Course Type Tabs */}
          <CourseTabs
            activeType={activeCourseType}
            onTypeChange={setActiveCourseType}
            counts={courseCounts}
          />

          {/* Course Type Banner */}
          <CourseTypeSection type={activeCourseType} />

          {/* Course Cards */}
          {isLoading ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Đang tải danh sách môn học...</p>
            </div>
          ) : currentCourses.length === 0 ? (
            <div className="empty-courses">
              <p>Không tìm thấy môn học phù hợp với bộ lọc.</p>
            </div>
          ) : (
            <div>
              <div className="course-cards">
                {currentCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    selectedClassId={getSelectedClassForCourse(course.id)}
                    onSelectClass={(classId) =>
                      handleSelectClass(course.id, classId)
                    }
                  />
                ))}
              </div>
              {/* Registration Summary Bar */}
              {selectedCount > 0 && (
                <div className="register-button-container">
                  <div className="register-summary">
                    <p className="register-summary-primary">
                      Đã chọn:{" "}
                      <span className="register-highlight">
                        {selectedCount} lớp học
                      </span>{" "}
                      ({selectedCredits} tín chỉ)
                    </p>
                    <p className="register-summary-secondary">
                      Tổng số tín chỉ sau khi đăng ký:{" "}
                      {currentCredits + selectedCredits}/{maxCredits} TC
                    </p>
                  </div>
                  <div className="register-actions">
                    <button
                      type="button"
                      className="register-btn register-btn--secondary"
                      onClick={clearAll}
                    >
                      <XCircleIcon className="size-5" />
                      <span>Bỏ chọn tất cả</span>
                    </button>
                    <button
                      type="button"
                      className="register-btn register-btn--primary"
                      onClick={handleSubmitRegistration}
                      disabled={isSubmitting}
                    >
                      <CheckIcon className="size-5" />
                      <span>
                        {isSubmitting ? "Đang xử lý..." : "Gửi phiếu đăng ký"}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </>
    );
  };

  return (
    <div className="dashboard-page">
      {/* Background decorative elements */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      <div className="dashboard-container">
        {/* Header */}
        <DashboardHeader />

        {/* Navigation Tabs */}
        <NavTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Content */}
        <main className="dashboard-main">{renderContent()}</main>

        {/* Help Button */}
        <button className="help-button" aria-label="Trợ giúp">
          <QuestionMarkCircleIcon className="size-6" />
        </button>
      </div>
    </div>
  );
}
