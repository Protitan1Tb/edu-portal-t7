import {
  HomeIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  BookOpenIcon,
  CreditCardIcon,
  ChartBarIcon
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
}

const TABS: Tab[] = [
  { id: "home", label: "Trang chủ", icon: HomeIcon },
  { id: "register", label: "Đăng ký", icon: DocumentTextIcon },
  { id: "search", label: "Tra cứu", icon: MagnifyingGlassIcon },
  { id: "courses", label: "Môn học", icon: BookOpenIcon },
  { id: "tuition", label: "Học phí", icon: CreditCardIcon },
  { id: "reports", label: "Báo cáo", icon: ChartBarIcon }
];

interface NavTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function NavTabs({ activeTab, onTabChange }: NavTabsProps) {
  return (
    <nav className="nav-tabs">
      <div className="nav-tabs-container">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`nav-tab ${isActive ? "nav-tab--active" : ""}`}
            >
              <Icon className="size-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

