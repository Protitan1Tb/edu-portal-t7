import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../../stores/useAuthStore";
import { courseService } from "../../services/course.service";
import type {
  Course,
  CourseType,
  CreateCourseRequest
} from "../../services/course.service";
import {
  BookOpenIcon,
  ArrowRightOnRectangleIcon,
  MagnifyingGlassIcon,
  QuestionMarkCircleIcon,
  CheckCircleIcon
} from "../../components/ui/Icons";
import "./AcademicDashboardPage.css";

// Icons for this page
function PlusIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function PencilIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M21.731 2.269a2.625 2.625 0 00-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 000-3.712zM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 00-1.32 2.214l-.8 2.685a.75.75 0 00.933.933l2.685-.8a5.25 5.25 0 002.214-1.32L19.513 8.2z" />
    </svg>
  );
}

function TrashIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M16.5 4.478v.227a48.816 48.816 0 013.878.512.75.75 0 11-.256 1.478l-.209-.035-1.005 13.07a3 3 0 01-2.991 2.77H8.084a3 3 0 01-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 01-.256-1.478A48.567 48.567 0 017.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 013.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 013.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 00-6 0v-.113c0-.794.609-1.428 1.364-1.452zm-.355 5.945a.75.75 0 10-1.5.058l.347 9a.75.75 0 101.499-.058l-.346-9zm5.48.058a.75.75 0 10-1.498-.058l-.347 9a.75.75 0 001.5.058l.345-9z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function XMarkIcon({ className = "size-6" }: { className?: string }) {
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

function ExclamationTriangleIcon({
  className = "size-6"
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function AcademicCapIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M11.7 2.805a.75.75 0 01.6 0A60.65 60.65 0 0122.83 8.72a.75.75 0 01-.231 1.337 49.949 49.949 0 00-9.902 3.912l-.003.002-.34.18a.75.75 0 01-.707 0A50.009 50.009 0 007.5 12.174v-.224c0-.131.067-.248.172-.311a54.614 54.614 0 014.653-2.52.75.75 0 00-.65-1.352 56.129 56.129 0 00-4.78 2.589 1.858 1.858 0 00-.859 1.228 49.803 49.803 0 00-4.634-1.527.75.75 0 01-.231-1.337A60.653 60.653 0 0111.7 2.805z" />
      <path d="M13.06 15.473a48.45 48.45 0 017.666-3.282c.134 1.414.22 2.843.255 4.285a.75.75 0 01-.46.71 47.878 47.878 0 00-8.105 4.342.75.75 0 01-.832 0 47.877 47.877 0 00-8.104-4.342.75.75 0 01-.461-.71c.035-1.442.121-2.87.255-4.286A48.4 48.4 0 016 13.18v1.27a1.5 1.5 0 00-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.661a6.729 6.729 0 00.551-1.608 1.5 1.5 0 00.14-2.67v-.645a48.549 48.549 0 013.44 1.668 2.25 2.25 0 002.12 0z" />
    </svg>
  );
}

// Type labels in Vietnamese
const COURSE_TYPE_LABELS: Record<CourseType, string> = {
  required: "Bắt buộc",
  general: "Đại cương",
  elective: "Tự chọn"
};

// Form data interface
interface CourseFormData {
  code: string;
  title: string;
  content: string;
  credit: string;
  type: CourseType;
  parentCourseId: string;
}

// Initial form state
const INITIAL_FORM_DATA: CourseFormData = {
  code: "",
  title: "",
  content: "",
  credit: "",
  type: "general",
  parentCourseId: ""
};

// Toast component
function Toast({
  message,
  type,
  onClose
}: {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast toast--${type}`}>
      {type === "success" ? (
        <CheckCircleIcon className="size-5" />
      ) : (
        <ExclamationTriangleIcon className="size-5" />
      )}
      <span>{message}</span>
    </div>
  );
}

export function AcademicDashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  // State
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<CourseType | "all">("all");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [deletingCourse, setDeletingCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState<CourseFormData>(INITIAL_FORM_DATA);
  const [formErrors, setFormErrors] = useState<Partial<CourseFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast state
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Show toast
  const showToast = useCallback(
    (message: string, type: "success" | "error") => {
      setToast({ message, type });
    },
    []
  );

  // Fetch courses
  const fetchCourses = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await courseService.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
      showToast("Không thể tải danh sách môn học", "error");
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // Filter courses
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.content.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType = typeFilter === "all" || course.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [courses, searchQuery, typeFilter]);

  // Stats
  const stats = useMemo(() => {
    return {
      total: courses.length,
      required: courses.filter((c) => c.type === "required").length,
      general: courses.filter((c) => c.type === "general").length,
      elective: courses.filter((c) => c.type === "elective").length
    };
  }, [courses]);

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Open create modal
  const openCreateModal = () => {
    setEditingCourse(null);
    setFormData(INITIAL_FORM_DATA);
    setFormErrors({});
    setIsModalOpen(true);
  };

  // Open edit modal
  const openEditModal = (course: Course) => {
    setEditingCourse(course);
    setFormData({
      code: course.code,
      title: course.title,
      content: course.content,
      credit: course.credit.toString(),
      type: course.type,
      parentCourseId: course.parentCourseId?.toString() || ""
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  // Open delete modal
  const openDeleteModal = (course: Course) => {
    setDeletingCourse(course);
    setIsDeleteModalOpen(true);
  };

  // Close modals
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCourse(null);
    setFormData(INITIAL_FORM_DATA);
    setFormErrors({});
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingCourse(null);
  };

  // Validate form
  const validateForm = (): boolean => {
    const errors: Partial<CourseFormData> = {};

    if (!formData.code.trim()) {
      errors.code = "Mã môn học là bắt buộc";
    } else if (!/^[A-Z]{4}[0-9]+$/.test(formData.code.trim())) {
      errors.code = "Mã môn phải có 4 chữ in hoa + số (VD: COMP1234)";
    }

    if (!formData.title.trim()) {
      errors.title = "Tên môn học là bắt buộc";
    } else if (formData.title.trim().length < 5) {
      errors.title = "Tên môn học phải có ít nhất 5 ký tự";
    }

    if (!formData.content.trim()) {
      errors.content = "Nội dung là bắt buộc";
    } else if (formData.content.trim().length < 5) {
      errors.content = "Nội dung phải có ít nhất 5 ký tự";
    }

    if (!formData.credit) {
      errors.credit = "Số tín chỉ là bắt buộc";
    } else {
      const credit = parseInt(formData.credit);
      if (isNaN(credit) || credit < 1 || credit > 10) {
        errors.credit = "Số tín chỉ phải từ 1-10";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form input change
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (formErrors[name as keyof CourseFormData]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const payload: CreateCourseRequest = {
        code: formData.code.trim().toUpperCase(),
        title: formData.title.trim(),
        content: formData.content.trim().toUpperCase(),
        credit: parseInt(formData.credit),
        type: formData.type
      };

      if (formData.parentCourseId) {
        payload.parentCourseId = parseInt(formData.parentCourseId);
      }

      if (editingCourse) {
        await courseService.update(editingCourse.id, payload);
        showToast("Cập nhật môn học thành công!", "success");
      } else {
        await courseService.create(payload);
        showToast("Thêm môn học thành công!", "success");
      }

      closeModal();
      fetchCourses();
    } catch (error: unknown) {
      console.error("Error saving course:", error);
      const errMessage =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || "Có lỗi xảy ra";
      showToast(errMessage, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete
  const handleDelete = async () => {
    if (!deletingCourse) return;

    setIsSubmitting(true);

    try {
      await courseService.delete(deletingCourse.id);
      showToast("Xóa môn học thành công!", "success");
      closeDeleteModal();
      fetchCourses();
    } catch (error: unknown) {
      console.error("Error deleting course:", error);
      const errMessage =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || "Có lỗi xảy ra khi xóa";
      showToast(errMessage, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="academic-dashboard">
      {/* Background decorative elements */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      <div className="academic-container">
        {/* Header */}
        <header className="academic-header">
          <div className="header-brand">
            <div className="brand-logo">
              <AcademicCapIcon className="size-6" />
            </div>
            <div className="brand-text">
              <h1 className="brand-name">Phòng Đào tạo</h1>
              <span className="brand-subtitle">Quản lý môn học</span>
            </div>
          </div>

          <div className="header-actions">
            <div className="user-badge">
              <div className="user-avatar">
                <AcademicCapIcon className="size-5" />
              </div>
              <div className="user-details">
                <span className="user-status">Đang đăng nhập</span>
                <span className="user-name">{user?.username || "Admin"}</span>
              </div>
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              <ArrowRightOnRectangleIcon className="size-5" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="academic-main">
          {/* Page Header */}
          <div className="page-header">
            <div className="page-title-section">
              <h2 className="page-title">Quản lý môn học</h2>
              <p className="page-subtitle">
                Thêm, sửa, xóa các môn học trong chương trình đào tạo
              </p>
            </div>
            <button className="add-course-btn" onClick={openCreateModal}>
              <PlusIcon className="size-5" />
              <span>Thêm môn học</span>
            </button>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon stat-icon--total">
                <BookOpenIcon className="size-6" />
              </div>
              <div className="stat-content">
                <span className="stat-value">{stats.total}</span>
                <span className="stat-label">Tổng môn học</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon stat-icon--required">
                <BookOpenIcon className="size-6" />
              </div>
              <div className="stat-content">
                <span className="stat-value">{stats.required}</span>
                <span className="stat-label">Môn bắt buộc</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon stat-icon--general">
                <BookOpenIcon className="size-6" />
              </div>
              <div className="stat-content">
                <span className="stat-value">{stats.general}</span>
                <span className="stat-label">Môn đại cương</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon stat-icon--elective">
                <BookOpenIcon className="size-6" />
              </div>
              <div className="stat-content">
                <span className="stat-value">{stats.elective}</span>
                <span className="stat-label">Môn tự chọn</span>
              </div>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="search-filter-bar">
            <div className="search-input-wrapper">
              <MagnifyingGlassIcon className="size-5 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm kiếm theo mã, tên môn học..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="filter-select"
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as CourseType | "all")
              }
            >
              <option value="all">Tất cả loại môn</option>
              <option value="required">Môn bắt buộc</option>
              <option value="general">Môn đại cương</option>
              <option value="elective">Môn tự chọn</option>
            </select>
          </div>

          {/* Course Table */}
          <div className="course-table-container">
            <div className="course-table-header">
              <h3 className="table-title">Danh sách môn học</h3>
              <span className="table-count">
                {filteredCourses.length} môn học
              </span>
            </div>

            {isLoading ? (
              <div className="loading-state">
                <div className="loading-spinner" />
                <p>Đang tải danh sách môn học...</p>
              </div>
            ) : filteredCourses.length === 0 ? (
              <div className="empty-state">
                <BookOpenIcon className="size-16 empty-icon" />
                <h4 className="empty-title">Không tìm thấy môn học</h4>
                <p className="empty-description">
                  {searchQuery || typeFilter !== "all"
                    ? "Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm"
                    : "Bắt đầu thêm môn học mới"}
                </p>
              </div>
            ) : (
              <table className="course-table">
                <thead>
                  <tr>
                    <th>Mã môn</th>
                    <th>Tên môn học</th>
                    <th>Loại</th>
                    <th>Tín chỉ</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map((course) => (
                    <tr key={course.id}>
                      <td>
                        <span className="course-code">{course.code}</span>
                      </td>
                      <td className="course-title-cell">{course.title}</td>
                      <td>
                        <span
                          className={`course-type-badge course-type-badge--${course.type}`}
                        >
                          {COURSE_TYPE_LABELS[course.type]}
                        </span>
                      </td>
                      <td className="course-credit">{course.credit} TC</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="action-btn action-btn--edit"
                            onClick={() => openEditModal(course)}
                            title="Chỉnh sửa"
                          >
                            <PencilIcon className="size-4" />
                          </button>
                          <button
                            className="action-btn action-btn--delete"
                            onClick={() => openDeleteModal(course)}
                            title="Xóa"
                          >
                            <TrashIcon className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>

        {/* Help Button */}
        <button className="help-button" aria-label="Trợ giúp">
          <QuestionMarkCircleIcon className="size-6" />
        </button>
      </div>

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {editingCourse ? "Chỉnh sửa môn học" : "Thêm môn học mới"}
              </h3>
              <button className="modal-close" onClick={closeModal}>
                <XMarkIcon className="size-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Mã môn học <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="code"
                      className={`form-input ${
                        formErrors.code ? "form-input--error" : ""
                      }`}
                      placeholder="VD: COMP1234"
                      value={formData.code}
                      onChange={handleInputChange}
                    />
                    {formErrors.code && (
                      <span className="form-error">{formErrors.code}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Loại môn <span className="required">*</span>
                    </label>
                    <select
                      name="type"
                      className="form-select"
                      value={formData.type}
                      onChange={handleInputChange}
                    >
                      <option value="required">Bắt buộc</option>
                      <option value="general">Đại cương</option>
                      <option value="elective">Tự chọn</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Tên môn học <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    className={`form-input ${
                      formErrors.title ? "form-input--error" : ""
                    }`}
                    placeholder="VD: Lập trình cơ bản"
                    value={formData.title}
                    onChange={handleInputChange}
                  />
                  {formErrors.title && (
                    <span className="form-error">{formErrors.title}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Nội dung <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="content"
                    className={`form-input ${
                      formErrors.content ? "form-input--error" : ""
                    }`}
                    placeholder="VD: PROGRAMMING BASICS 101"
                    value={formData.content}
                    onChange={handleInputChange}
                  />
                  {formErrors.content && (
                    <span className="form-error">{formErrors.content}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Số tín chỉ <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    name="credit"
                    className={`form-input ${
                      formErrors.credit ? "form-input--error" : ""
                    }`}
                    placeholder="VD: 3"
                    min="1"
                    max="10"
                    value={formData.credit}
                    onChange={handleInputChange}
                  />
                  {formErrors.credit && (
                    <span className="form-error">{formErrors.credit}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Môn tiên quyết (tùy chọn)
                  </label>
                  <select
                    name="parentCourseId"
                    className="form-select"
                    value={formData.parentCourseId}
                    onChange={handleInputChange}
                  >
                    <option value="">Không có</option>
                    {courses
                      .filter((c) => c.id !== editingCourse?.id)
                      .map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.code} - {course.title}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={closeModal}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="btn-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Đang xử lý..."
                    : editingCourse
                    ? "Cập nhật"
                    : "Thêm môn học"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && deletingCourse && (
        <div className="modal-overlay delete-modal" onClick={closeDeleteModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-body">
              <div className="delete-icon">
                <ExclamationTriangleIcon className="size-8" />
              </div>
              <h3 className="delete-title">Xác nhận xóa môn học?</h3>
              <p className="delete-message">
                Bạn có chắc chắn muốn xóa môn học{" "}
                <span className="delete-course-name">
                  {deletingCourse.code} - {deletingCourse.title}
                </span>
                ? Hành động này không thể hoàn tác.
              </p>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn-cancel"
                onClick={closeDeleteModal}
              >
                Hủy
              </button>
              <button
                type="button"
                className="btn-delete"
                onClick={handleDelete}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Đang xóa..." : "Xóa môn học"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default AcademicDashboardPage;
