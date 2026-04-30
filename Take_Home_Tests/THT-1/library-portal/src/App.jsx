import { BrowserRouter, Navigate, Route, Routes, Outlet } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import ProtectedRoute from "./shared/components/ProtectedRoute";
import Navbar from "./shared/components/Navbar";
import LoginPage from "./features/auth/pages/LoginPage";
import RegisterPage from "./features/auth/pages/RegisterPage";
import BooksPage from "./features/books/pages/BooksPage";
import UsersPage from "./features/users/pages/UsersPage";
import TransactionsPage from "./features/transactions/pages/TransactionsPage";
import ReportsPage from "./features/reports/pages/ReportsPage";

function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-wrap">
        <Outlet />
      </main>
    </div>
  );
}

function HomeRedirect() {
  const { auth } = useAuth();
  return <Navigate to={auth?.role === "student" ? "/users" : "/books"} replace />;
}

function PublicRedirect({ children }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRedirect>
              <LoginPage />
            </PublicRedirect>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRedirect>
              <RegisterPage />
            </PublicRedirect>
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
