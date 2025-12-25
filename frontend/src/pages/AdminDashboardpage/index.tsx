import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../../stores/useAuthStore";
import {
  transactionService,
  type TransactionInfo
} from "../../services/transaction.service";
import {
  semesterService,
  type SemesterInfo
} from "../../services/semester.service";
import { userService, type UserItem } from "../../services/user.service";
import {
  CreditCardIcon,
  ArrowRightOnRectangleIcon,
  QuestionMarkCircleIcon,
  CheckCircleIcon
} from "../../components/ui/Icons";
import "./AdminDashboardPage.css";

// Icons for this page
function BanknotesIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 7.5a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" />
      <path
        fillRule="evenodd"
        d="M1.5 4.875C1.5 3.839 2.34 3 3.375 3h17.25c1.035 0 1.875.84 1.875 1.875v9.75c0 1.036-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 011.5 14.625v-9.75zM8.25 9.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM18.75 9a.75.75 0 00-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 00.75-.75V9.75a.75.75 0 00-.75-.75h-.008zM4.5 9.75A.75.75 0 015.25 9h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V9.75z"
        clipRule="evenodd"
      />
      <path d="M2.25 18a.75.75 0 000 1.5c5.4 0 10.63.722 15.6 2.075 1.19.324 2.4-.558 2.4-1.82V18.75a.75.75 0 00-.75-.75H2.25z" />
    </svg>
  );
}

function UsersIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643 4.875 4.875 0 00-6.957-4.611 8.586 8.586 0 011.71 5.157v.003z" />
    </svg>
  );
}

function CalendarIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.75 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM10.5 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM12.75 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM14.25 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 13.5a.75.75 0 100-1.5.75.75 0 000 1.5z" />
      <path
        fillRule="evenodd"
        d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ClockIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ShieldCheckIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// Format number with thousand separators (Vietnamese format)
function formatCurrency(value: number): string {
  return value.toLocaleString("vi-VN");
}

// Format date
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

// Transaction with user info
interface TransactionWithUser extends TransactionInfo {
  user?: UserItem;
}

// Grouped transactions by semester
interface SemesterTransactions {
  semester: SemesterInfo;
  transactions: TransactionWithUser[];
  totalAmount: number;
  paidCount: number;
  overdueCount: number;
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  // State
  const [transactions, setTransactions] = useState<TransactionInfo[]>([]);
  const [semesters, setSemesters] = useState<SemesterInfo[]>([]);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSemesterId, setSelectedSemesterId] = useState<number | "all">(
    "all"
  );

  // Fetch all data
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [transactionsRes, semestersRes, usersRes] = await Promise.all([
        transactionService.getTransactions(),
        semesterService.getListSemesters(),
        userService.getListUsers({ role: "student" })
      ]);

      setTransactions(transactionsRes.data);
      setSemesters(semestersRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Create user map for quick lookup
  const userMap = useMemo(() => {
    const map = new Map<number, UserItem>();
    users.forEach((u) => map.set(u.id, u));
    return map;
  }, [users]);

  // Group transactions by semester
  const groupedTransactions = useMemo((): SemesterTransactions[] => {
    // Create semester map
    const semesterMap = new Map<number, SemesterInfo>();
    semesters.forEach((s) => semesterMap.set(s.id, s));

    // Group transactions
    const grouped = new Map<number, TransactionWithUser[]>();

    transactions.forEach((t) => {
      const current = grouped.get(t.semesterId) || [];
      const transactionWithUser: TransactionWithUser = {
        ...t,
        user: userMap.get(t.userId)
      };
      current.push(transactionWithUser);
      grouped.set(t.semesterId, current);
    });

    // Convert to array and calculate stats
    const result: SemesterTransactions[] = [];

    grouped.forEach((txs, semesterId) => {
      const semester = semesterMap.get(semesterId);
      if (semester) {
        result.push({
          semester,
          transactions: txs.sort((a, b) => {
            // Sort by payment date descending
            return (
              new Date(b.paymentDate).getTime() -
              new Date(a.paymentDate).getTime()
            );
          }),
          totalAmount: txs.reduce((sum, t) => sum + t.value, 0),
          paidCount: txs.filter((t) => t.status === "paid").length,
          overdueCount: txs.filter((t) => t.status === "overdue").length
        });
      }
    });

    // Sort by semester year descending
    result.sort((a, b) => {
      if (b.semester.toYear !== a.semester.toYear) {
        return b.semester.toYear - a.semester.toYear;
      }
      return b.semester.fromYear - a.semester.fromYear;
    });

    return result;
  }, [transactions, semesters, userMap]);

  // Filter by selected semester
  const filteredGroups = useMemo(() => {
    if (selectedSemesterId === "all") {
      return groupedTransactions;
    }
    return groupedTransactions.filter(
      (g) => g.semester.id === selectedSemesterId
    );
  }, [groupedTransactions, selectedSemesterId]);

  // Overall stats
  const stats = useMemo(() => {
    return {
      totalTransactions: transactions.length,
      totalAmount: transactions.reduce((sum, t) => sum + t.value, 0),
      paidCount: transactions.filter((t) => t.status === "paid").length,
      overdueCount: transactions.filter((t) => t.status === "overdue").length
    };
  }, [transactions]);

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="admin-dashboard">
      {/* Background decorative elements */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      <div className="admin-container">
        {/* Header */}
        <header className="admin-header">
          <div className="header-brand">
            <div className="brand-logo">
              <ShieldCheckIcon className="size-6" />
            </div>
            <div className="brand-text">
              <h1 className="brand-name">Quản trị viên</h1>
              <span className="brand-subtitle">Quản lý thanh toán</span>
            </div>
          </div>

          <div className="header-actions">
            <div className="user-badge">
              <div className="user-avatar">
                <ShieldCheckIcon className="size-5" />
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
        <main className="admin-main">
          {/* Page Header */}
          <div className="page-header">
            <div className="page-title-section">
              <h2 className="page-title">Danh sách thanh toán</h2>
              <p className="page-subtitle">
                Theo dõi tình trạng thanh toán học phí của sinh viên theo từng
                học kỳ
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Đang tải dữ liệu thanh toán...</p>
            </div>
          ) : (
            <>
              {/* Stats Grid */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon stat-icon--total">
                    <UsersIcon className="size-6" />
                  </div>
                  <div className="stat-content">
                    <span className="stat-value">
                      {stats.totalTransactions}
                    </span>
                    <span className="stat-label">Tổng giao dịch</span>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon stat-icon--amount">
                    <BanknotesIcon className="size-6" />
                  </div>
                  <div className="stat-content">
                    <span className="stat-value">
                      {formatCurrency(stats.totalAmount)}
                    </span>
                    <span className="stat-label">Tổng thu (VNĐ)</span>
                  </div>
                </div>
              </div>

              {/* Semester Filter */}
              <div className="filter-bar">
                <select
                  className="filter-select"
                  value={selectedSemesterId}
                  onChange={(e) =>
                    setSelectedSemesterId(
                      e.target.value === "all"
                        ? "all"
                        : parseInt(e.target.value)
                    )
                  }
                >
                  <option value="all">Tất cả học kỳ</option>
                  {semesters.map((semester) => (
                    <option key={semester.id} value={semester.id}>
                      {semester.name} ({semester.fromYear}-{semester.toYear})
                    </option>
                  ))}
                </select>
              </div>

              {/* Semester Sections */}
              {filteredGroups.length === 0 ? (
                <div className="semester-section">
                  <div className="empty-state">
                    <CreditCardIcon className="size-16 empty-icon" />
                    <h4 className="empty-title">Chưa có giao dịch nào</h4>
                    <p className="empty-description">
                      Chưa có sinh viên nào thanh toán học phí trong học kỳ được
                      chọn
                    </p>
                  </div>
                </div>
              ) : (
                <div className="semester-sections">
                  {filteredGroups.map((group) => (
                    <div key={group.semester.id} className="semester-section">
                      {/* Semester Header */}
                      <div className="semester-header">
                        <div className="semester-info">
                          <div className="semester-icon">
                            <CalendarIcon className="size-5" />
                          </div>
                          <div className="semester-details">
                            <h3 className="semester-name">
                              {group.semester.name}
                            </h3>
                            <span className="semester-year">
                              Năm học {group.semester.fromYear}-
                              {group.semester.toYear}
                            </span>
                          </div>
                        </div>
                        <div className="semester-stats">
                          <div className="semester-stat">
                            <span className="semester-stat-value">
                              {group.transactions.length}
                            </span>
                            <span className="semester-stat-label">
                              Giao dịch
                            </span>
                          </div>
                          <div className="semester-stat">
                            <span className="semester-stat-value">
                              {formatCurrency(group.totalAmount)}
                            </span>
                            <span className="semester-stat-label">
                              Tổng thu (VNĐ)
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Payment Table */}
                      <table className="payment-table">
                        <thead>
                          <tr>
                            <th>Mã SV</th>
                            <th>Sinh viên</th>
                            <th>Số tiền</th>
                            <th>Ngày thanh toán</th>
                            <th>Trạng thái</th>
                          </tr>
                        </thead>
                        <tbody>
                          {group.transactions.map((transaction) => (
                            <tr key={transaction.id}>
                              <td>
                                <span className="student-id">
                                  {transaction.user?.username ||
                                    `SV${transaction.userId}`}
                                </span>
                              </td>
                              <td>
                                <div className="student-info">
                                  <span className="student-name">
                                    {transaction.user?.username ||
                                      `Sinh viên ${transaction.userId}`}
                                  </span>
                                  <span className="student-email">
                                    {transaction.user?.email || "—"}
                                  </span>
                                </div>
                              </td>
                              <td>
                                <span className="payment-amount">
                                  {formatCurrency(transaction.value)} VNĐ
                                </span>
                              </td>
                              <td>
                                <span className="payment-date">
                                  {formatDate(transaction.paymentDate)}
                                </span>
                              </td>
                              <td>
                                <span
                                  className={`status-badge status-badge--${transaction.status}`}
                                >
                                  <span
                                    className={`status-dot status-dot--${transaction.status}`}
                                  />
                                  {transaction.status === "paid"
                                    ? "Đã thanh toán"
                                    : "Quá hạn"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {/* Semester Summary */}
                      <div className="semester-summary">
                        <div className="summary-item"></div>
                        <div className="summary-item"></div>
                        <div className="summary-item">
                          <span className="summary-label">Tổng thu:</span>
                          <span className="summary-value summary-value--highlight">
                            {formatCurrency(group.totalAmount)} VNĐ
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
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
