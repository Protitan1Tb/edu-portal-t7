import { useState, useMemo } from "react";
import { DashboardHeader } from "../../components/layout/DashboardHeader";
import { NavTabs, type TabId } from "../../components/layout/NavTabs";
import { FilterPanel } from "../../components/ui/FilterPanel";
import { CourseTabs } from "../../components/ui/CourseTabs";
import { CourseTypeSection } from "../../components/ui/CourseTypeSection";
import { CourseCard } from "../../components/ui/CourseCard";
import { QuestionMarkCircleIcon } from "../../components/ui/Icons";
import {
  useClasses,
  extractLecturers,
  extractDepartments
} from "../../hooks/useClasses";
import { useClassFilters } from "../../hooks/useClassFilters";
import { useClassRegistration } from "../../hooks/useClassRegistration";
import type { CourseType } from "../../types/class";
import "./DashboardPage.css";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>("register");
  const [activeCourseType, setActiveCourseType] =
    useState<CourseType>("required");

  // Fetch classes data
  const { courses, isLoading } = useClasses();

  // Filter management
  const { filters, setFilter, coursesByType, courseCounts } =
    useClassFilters(courses);

  // Class selection management
  const { toggleClass, isClassSelected, getSelectedClassForCourse } =
    useClassRegistration();

  // Extract filter options from data
  const lecturers = useMemo(() => extractLecturers(courses), [courses]);
  const departments = useMemo(() => extractDepartments(courses), [courses]);

  // Get courses for current type
  const currentCourses = coursesByType[activeCourseType];

  // Handle class selection
  const handleSelectClass = (courseId: number, classId: number) => {
    toggleClass(courseId, classId);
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
          lecturers={lecturers}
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
