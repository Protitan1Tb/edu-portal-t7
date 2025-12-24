import { useNavigate } from "react-router";
import { useAuthStore } from "../../stores/useAuthStore";
import { GraduationCapIcon, ArrowRightOnRectangleIcon } from "../ui/Icons";
import { ThemeToggle } from "../ui/ThemeToggle";

export function DashboardHeader() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="dashboard-header">
      <div className="header-brand">
        <div className="brand-logo">
          <GraduationCapIcon className="size-6" />
        </div>
        <div className="brand-text">
          <h1 className="brand-name">Smart University</h1>
          <span className="brand-subtitle">Trường Đại học XYZ</span>
        </div>
      </div>

      <div className="header-actions">
        <ThemeToggle />

        <div className="user-badge">
          <div className="user-avatar">
            <GraduationCapIcon className="size-5" />
          </div>
          <div className="user-details">
            <span className="user-status">Đang đăng nhập</span>
            <span className="user-name">{user?.username || "Nguyễn Văn A"}</span>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <ArrowRightOnRectangleIcon className="size-5" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </header>
  );
}

