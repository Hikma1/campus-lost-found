import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Layout from './components/layout/Layout.jsx';
import LandingLayout from './components/layout/LandingLayout.jsx';

// Public pages
import LandingPage      from './pages/LandingPage.jsx';
import LoginPage        from './pages/LoginPage.jsx';
import RegisterPage     from './pages/RegisterPage.jsx';
import RegisterGuestPage from './pages/RegisterGuestPage.jsx';
import VerifyEmailPage  from './pages/VerifyEmailPage.jsx';
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx';
import ResetPasswordPage  from './pages/ResetPasswordPage.jsx';
import NotFoundPage     from './pages/NotFoundPage.jsx';

// Protected pages
import BrowsePage       from './pages/BrowsePage.jsx';
import ItemDetailPage   from './pages/ItemDetailPage.jsx';
import ReportPage       from './pages/ReportPage.jsx';
import DashboardPage    from './pages/DashboardPage.jsx';
import ProfilePage      from './pages/ProfilePage.jsx';

export default function App() {
  const location = useLocation();

  return (
    <AuthProvider>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {/* Auth pages — full-screen, no nav */}
          <Route path="/login"           element={<LoginPage />} />
          <Route path="/register"        element={<RegisterPage />} />
          <Route path="/register/guest"  element={<RegisterGuestPage />} />
          <Route path="/verify-email"    element={<VerifyEmailPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password"  element={<ResetPasswordPage />} />

          {/* Landing page — its own minimal layout */}
          <Route element={<LandingLayout />}>
            <Route path="/" element={<LandingPage />} />
          </Route>

          {/* Authenticated app — full nav + footer */}
          <Route element={<Layout />}>
            <Route element={<ProtectedRoute />}>
              <Route path="/browse"      element={<BrowsePage />} />
              <Route path="/items/:id"   element={<ItemDetailPage />} />
              <Route path="/report"      element={<ReportPage />} />
              <Route path="/dashboard"   element={<DashboardPage />} />
              <Route path="/profile"     element={<ProfilePage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </AuthProvider>
  );
}
