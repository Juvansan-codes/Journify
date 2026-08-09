import { lazy, Suspense, useRef } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Overview } from './pages/dashboard/Overview';
import { MyProjects } from './pages/dashboard/MyProjects';
import { Settings } from './pages/dashboard/Settings';
import { useLenis } from './hooks/useLenis';
import { ThemeProvider } from './context/ThemeContext';
import { SkipLink } from './components/a11y/SkipLink';
import { MotionProvider } from './components/motion/MotionProvider';
import { ErrorBoundary } from './components/feedback/ErrorBoundary';
import { RouteFallback } from './components/feedback/RouteFallback';
import { AuthProvider } from './context/AuthProvider';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { useLenis } from './hooks/useLenis';
import { useRouteFocus } from './hooks/useRouteFocus';

const Login = lazy(() => import('./pages/Login').then((m) => ({ default: m.Login })));
const Register = lazy(() => import('./pages/Register').then((m) => ({ default: m.Register })));
const Verify2FA = lazy(() => import('./pages/Verify2FA').then((m) => ({ default: m.Verify2FA })));
const Account = lazy(() => import('./pages/Account').then((m) => ({ default: m.Account })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function MainLayout() {
  const mainRef = useRef<HTMLElement | null>(null);
  useRouteFocus(mainRef);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300 bg-cream">
      <SkipLink />
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-grow">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function AppContent() {
  useLenis();

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-2fa" element={<Verify2FA />} />
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
      
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="projects" element={<MyProjects />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <MotionProvider>
          <BrowserRouter>
            <AuthProvider>
              <AppContent />
            </AuthProvider>
          </BrowserRouter>
        </MotionProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
