import { Link, useLocation } from "react-router";
import {
  HomeIcon,
  DocumentTextIcon,
  BookOpenIcon,
  CreditCardIcon
} from "../ui/Icons";

export type TabId =
  | "home"
  | "register"
  | "search"
  | "courses"
  | "tuition"
  | "reports";

interface Tab {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
}

const TABS: Tab[] = [
  // { id: "home", label: "Trang chủ", icon: HomeIcon, path: "/dashboard" },
  {
    id: "register",
    label: "Đăng ký",
    icon: DocumentTextIcon,
    path: "/dashboard"
  },
  { id: "courses", label: "Môn học", icon: BookOpenIcon, path: "/courses" },
  { id: "tuition", label: "Học phí", icon: CreditCardIcon, path: "/tuition" }
];

// Map paths to tab IDs
const PATH_TO_TAB: Record<string, TabId> = {
  "/dashboard": "register",
  "/courses": "courses",
  "/tuition": "tuition"
};

interface NavTabsProps {
  activeTab?: TabId;
  onTabChange?: (tab: TabId) => void;
}

export function NavTabs({ activeTab, onTabChange }: NavTabsProps) {
  const location = useLocation();

  // Determine active tab from URL if not provided
  const currentTab = activeTab || PATH_TO_TAB[location.pathname] || "register";

  return (
    <nav className="nav-tabs">
      <div className="nav-tabs-container">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <Link
              key={tab.id}
              to={tab.path}
              onClick={() => onTabChange?.(tab.id)}
              className={`nav-tab ${isActive ? "nav-tab--active" : ""}`}
            >
              <Icon className="size-5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
