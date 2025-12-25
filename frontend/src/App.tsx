import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import CoursesPage from "./pages/CoursesPage";
import TuitionPage from "./pages/TuitionPage";
import { useAuthStore } from "./stores/useAuthStore";
import { useSemesterStore } from "./stores/useSemesterStore";
import { useSettingStore } from "./stores/useSettingStore";
import { useTransactionStore } from "./stores/useTransactionStore";
import AcademicDashboardPage from "./pages/AcedamicDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardpage";

// Protected route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore((state) => state);
  const fetchAndDetectCurrentSemester = useSemesterStore(
    (state) => state.fetchAndDetectCurrentSemester
  );
  const currentSemester = useSemesterStore((state) => state.currentSemester);
  const fetchSettings = useSettingStore((state) => state.fetchSettings);
  const fetchTransactionsBySemester = useTransactionStore(
    (state) => state.fetchTransactionsBySemester
  );

  // Fetch and detect current semester when user is authenticated
  // Also load all settings
  useEffect(() => {
    if (isAuthenticated) {
      fetchAndDetectCurrentSemester();
      fetchSettings();
    }
  }, [isAuthenticated, fetchAndDetectCurrentSemester, fetchSettings]);

  // Fetch transactions after current semester is detected
  useEffect(() => {
    if (isAuthenticated && currentSemester?.id) {
      fetchTransactionsBySemester(currentSemester.id);
    }
  }, [isAuthenticated, currentSemester?.id, fetchTransactionsBySemester]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Public route wrapper (redirects to dashboard if already logged in)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

function App() {
  const { user } = useAuthStore((state) => state);
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            {user?.role === "academic" ? (
              <AcademicDashboardPage />
            ) : user?.role === "admin" ? (
              <AdminDashboardPage />
            ) : (
              <DashboardPage />
            )}
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses"
        element={
          <ProtectedRoute>
            <CoursesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tuition"
        element={
          <ProtectedRoute>
            <TuitionPage />
          </ProtectedRoute>
        }
      />
      {/* Redirect root to dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      {/* Catch all - redirect to dashboard */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
