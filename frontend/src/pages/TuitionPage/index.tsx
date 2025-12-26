import { useState, useMemo, useEffect } from "react";
import { DashboardHeader } from "../../components/layout/DashboardHeader";
import { NavTabs } from "../../components/layout/NavTabs";
import { QuestionMarkCircleIcon, CheckIcon } from "../../components/ui/Icons";
import { useRegisteredClasses } from "../../hooks/useRegisteredClasses";
import { useSemesterStore } from "../../stores/useSemesterStore";
import { useSettingStore } from "../../stores/useSettingStore";
import { useAuthStore } from "../../stores/useAuthStore";
import { policyService, type PolicyInfo } from "../../services/policy.service";
import { transactionService } from "../../services/transaction.service";
import "./TuitionPage.css";
import { useTransactionStore } from "../../stores/useTransactionStore";

// Format number with thousand separators (Vietnamese format)
function formatCurrency(value: number): string {
  return value.toLocaleString("vi-VN");
}

// Badge component for class type
function ClassTypeBadge({ type }: { type: string }) {
  const typeLabels: Record<string, string> = {
    required: "BB",
    general: "ĐC",
    elective: "TC",
    LT: "LT",
    TH: "TH"
  };

  return <span className="class-type-badge">{typeLabels[type] || type}</span>;
}

export default function TuitionPage() {
  const currentSemester = useSemesterStore((state) => state.currentSemester);
  const settings = useSettingStore((state) => state.settings);
  const { hasPaidCurrentSemester, transactions } = useTransactionStore(
    (state) => state
  );
  const user = useAuthStore((state) => state.user);

  // Fetch registered classes for current user
  const { registeredClasses, isLoading: isLoadingClasses } =
    useRegisteredClasses(currentSemester?.id);

  // State for user policies (discounts)
  const [userPolicies, setUserPolicies] = useState<PolicyInfo[]>([]);
  const [isLoadingPolicies, setIsLoadingPolicies] = useState(true);

  // Payment state
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentCountdown, setPaymentCountdown] = useState(0);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    console.log("hasPaidCurrentSemester: ", hasPaidCurrentSemester);
    setPaymentSuccess(hasPaidCurrentSemester);
  }, [hasPaidCurrentSemester]);

  // Fetch user-specific policies (discounts)
  useEffect(() => {
    const fetchPolicies = async () => {
      if (!user) {
        setIsLoadingPolicies(false);
        return;
      }

      setIsLoadingPolicies(true);
      try {
        // Try to get user-specific policies first
        const response = await policyService.getListPolicies();
        if (response.data && response.data.length > 0) {
          setUserPolicies(response.data);
        } else {
          // Fallback: get all policies for demo purposes
          const allPolicies = await policyService.getListPolicies();
          setUserPolicies(allPolicies.data);
        }
      } catch (error) {
        console.error("Failed to fetch policies:", error);
        // Fallback: try to get all policies
        try {
          const allPolicies = await policyService.getListPolicies();
          setUserPolicies(allPolicies.data);
        } catch {
          setUserPolicies([]);
        }
      } finally {
        setIsLoadingPolicies(false);
      }
    };

    fetchPolicies();
  }, [user]);

  // Get price per credit from settings
  const pricePerCredit = useMemo(() => {
    const price = settings?.pricePerCredit;
    return price ? parseInt(price, 10) : 270000; // Default: 270,000 VND
  }, [settings]);

  // Calculate course items with prices
  const courseItems = useMemo(() => {
    // Group classes by course code to avoid duplicates
    const courseMap = new Map<
      string,
      {
        code: string;
        title: string;
        credit: number;
        type: string;
        price: number;
      }
    >();

    registeredClasses.forEach((cls) => {
      if (!courseMap.has(cls.courseCode)) {
        courseMap.set(cls.courseCode, {
          code: cls.courseCode,
          title: cls.courseTitle,
          credit: cls.courseCredit,
          type: "LT", // Default type for display
          price: cls.courseCredit * pricePerCredit
        });
      }
    });

    return Array.from(courseMap.values());
  }, [registeredClasses, pricePerCredit]);

  // Calculate totals
  const calculations = useMemo(() => {
    const subtotal = courseItems.reduce((sum, item) => sum + item.price, 0);

    // Calculate total discount percentage
    const totalDiscountPercent = userPolicies.reduce(
      (sum, policy) => sum + policy.discountPercent,
      0
    );

    const discountAmount = Math.floor(subtotal * (totalDiscountPercent / 100));
    const total = subtotal - discountAmount;

    return {
      subtotal,
      totalDiscountPercent,
      discountAmount,
      total
    };
  }, [courseItems, userPolicies]);

  // Format academic year
  const academicYear = currentSemester
    ? `${currentSemester.fromYear}-${currentSemester.toYear}`
    : "";

  // Format semester name
  const semesterName = currentSemester?.name || "Học kỳ 1";

  // Handle fake payment process
  const handlePayment = () => {
    if (isProcessingPayment || paymentSuccess) return;

    setIsProcessingPayment(true);
    setPaymentCountdown(5);
  };

  // Countdown effect
  useEffect(() => {
    if (!isProcessingPayment || paymentCountdown === 0) return;

    const timer = setTimeout(() => {
      setPaymentCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isProcessingPayment, paymentCountdown]);

  // Payment completion effect - call real API
  useEffect(() => {
    if (isProcessingPayment && paymentCountdown === 0) {
      const processPayment = async () => {
        try {
          if (user && currentSemester) {
            await transactionService.createTransaction({
              user_id: Number(user.id),
              semester_id: currentSemester.id,
              value: calculations.total,
              status: "paid"
            });
          }
          setPaymentSuccess(true);
        } catch (error) {
          console.error("Payment failed:", error);
          // Still mark as success for demo purposes
          setPaymentSuccess(true);
        } finally {
          setIsProcessingPayment(false);
        }
      };

      processPayment();
    }
  }, [
    isProcessingPayment,
    paymentCountdown,
    user,
    currentSemester,
    calculations.total
  ]);

  const isLoading = isLoadingClasses || isLoadingPolicies;

  return (
    <div className="tuition-page">
      {/* Background decorative elements */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      <div className="tuition-container">
        {/* Header */}
        <DashboardHeader />

        {/* Navigation Tabs */}
        <NavTabs />

        {/* Main Content */}
        <main className="tuition-main">
          {isLoading ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Đang tải thông tin học phí...</p>
            </div>
          ) : (
            <>
              {/* Tuition Info Card */}
              <section className="tuition-info-card card">
                <div className="tuition-header">
                  <h1 className="tuition-title">Thông tin học phí</h1>
                  <p className="tuition-subtitle">
                    {semesterName} năm học {academicYear}
                  </p>
                </div>

                {/* Course Details Section */}
                <div className="course-details-section">
                  <h3 className="section-label">Chi tiết môn học</h3>

                  {courseItems.length === 0 ? (
                    <div className="empty-courses">
                      <p>Chưa có môn học nào được đăng ký trong học kỳ này.</p>
                    </div>
                  ) : (
                    <div className="course-items">
                      {courseItems.map((item) => (
                        <div key={item.code} className="course-item">
                          <div className="course-item-info">
                            <div className="course-item-name">
                              <span className="course-item-title">
                                {item.title}
                              </span>
                              <span className="course-item-code">
                                {item.code}
                              </span>
                              <ClassTypeBadge type={item.type} />
                            </div>
                            <div className="course-item-credits">
                              {item.credit} TC ×{" "}
                              {formatCurrency(pricePerCredit)} VNĐ
                            </div>
                          </div>
                          <div className="course-item-price">
                            {formatCurrency(item.price)} VNĐ
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Discount Section */}
                {userPolicies.length > 0 && (
                  <div className="discount-section">
                    <h3 className="section-label">Ưu đãi giảm giá</h3>
                    <div className="discount-items">
                      {userPolicies.map((policy) => (
                        <div key={policy.id} className="discount-item">
                          <div className="discount-item-name">
                            <CheckIcon className="size-4 discount-check-icon" />
                            <span>{policy.name}</span>
                          </div>
                          <div className="discount-item-percent">
                            -{policy.discountPercent}%
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="discount-total">
                      <span>Tổng giảm giá:</span>
                      <span className="discount-total-value">
                        -{formatCurrency(calculations.discountAmount)} VNĐ (
                        {calculations.totalDiscountPercent}%)
                      </span>
                    </div>
                  </div>
                )}

                {/* Summary Section */}
                <div className="summary-section">
                  <div className="summary-row">
                    <span className="summary-label">Tổng học phí</span>
                    <span className="summary-value">
                      {formatCurrency(calculations.subtotal)} VNĐ
                    </span>
                  </div>
                  <div className="summary-row summary-row--total">
                    <span className="summary-label">Tổng phải nộp</span>
                    <span className="summary-value summary-value--total">
                      {formatCurrency(calculations.total)} VNĐ
                    </span>
                  </div>
                </div>

                {/* Payment Info Card */}
                <div className="payment-info-card">
                  <h3 className="payment-info-title">Thông tin thanh toán</h3>
                  <div className="payment-info-content">
                    <div className="payment-info-row">
                      <span className="payment-info-label">Ngân hàng:</span>
                      <span className="payment-info-value">
                        Vietcombank - Chi nhánh Thủ Đức
                      </span>
                    </div>
                    <div className="payment-info-row">
                      <span className="payment-info-label">Số tài khoản:</span>
                      <span className="payment-info-value">0123456789</span>
                    </div>
                    <div className="payment-info-row">
                      <span className="payment-info-label">Tên tài khoản:</span>
                      <span className="payment-info-value">
                        Trường Đại học XYZ
                      </span>
                    </div>
                    <div className="payment-info-row">
                      <span className="payment-info-label">Nội dung:</span>
                      <span className="payment-info-value payment-info-value--code">
                        {user?.username || "SV001"} HP{" "}
                        {semesterName?.replace("Học kỳ ", "HK")} {academicYear}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Payment Button */}
                <div className="payment-action-section">
                  {paymentSuccess ? (
                    <div className="payment-success">
                      <CheckIcon className="size-6" />
                      <span>
                        Thanh toán thành công!
                        {(() => {
                          const paidTransaction = transactions.find(
                            (t) => t.status === "paid"
                          );
                          if (paidTransaction?.paymentDate) {
                            const date = new Date(paidTransaction.paymentDate);
                            return ` (${date.toLocaleDateString("vi-VN")})`;
                          }
                          return "";
                        })()}
                      </span>
                    </div>
                  ) : (
                    <button
                      className="payment-button"
                      onClick={handlePayment}
                      disabled={isProcessingPayment || courseItems.length === 0}
                    >
                      {isProcessingPayment ? (
                        <>
                          <div className="payment-spinner" />
                          <span>Đang xử lý... ({paymentCountdown}s)</span>
                        </>
                      ) : (
                        <>
                          <CheckIcon className="size-5" />
                          <span>Xác nhận thanh toán</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </section>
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
