import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminDashboard from './pages/admin-dashboard';
import LoginPage from './pages/login';
import ClassManagement from './pages/class-management';
import QuizCreation from './pages/quiz-creation';
import QuizTakingInterface from './pages/quiz-taking-interface';
import StudentDashboard from './pages/student-dashboard';
import { useAuth } from './contexts/AuthContext';

// Private Route Component for role-based redirection
const PrivateRoute = ({ children }) => {
  const { user, userProfile, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  // If not logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  // If logged in but no profile, show loading
  if (!userProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  return children;
};

// Home redirect based on user role
const HomeRedirect = () => {
  const { userProfile, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  // Redirect based on user role
  switch (userProfile?.role) {
    case 'student':
      return <Navigate to="/student-dashboard" replace />;
    case 'teacher':
      return <Navigate to="/quiz-creation" replace />;
    case 'admin':
      return <Navigate to="/admin-dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Home route - redirects based on role */}
        <Route path="/" element={<HomeRedirect />} />
        
        {/* Protected Routes - Rocket Platform Development Mode (directly accessible) */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/class-management" element={<ClassManagement />} />
        <Route path="/quiz-creation" element={<QuizCreation />} />
        <Route path="/quiz-taking-interface" element={<QuizTakingInterface />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        
        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;