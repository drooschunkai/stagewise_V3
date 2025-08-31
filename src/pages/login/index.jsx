import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import LoginFooter from './components/LoginFooter';
import DemoCredentials from './components/DemoCredentials';
import SignUpForm from './components/SignUpForm';

const LoginPage = () => {
  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    if (userRole) {
      switch (userRole) {
        case 'student': navigate('/student-dashboard');
          break;
        case 'teacher': navigate('/quiz-creation');
          break;
        case 'admin': navigate('/admin-dashboard');
          break;
        default:
          localStorage.removeItem('userRole');
          localStorage.removeItem('userEmail');
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(37, 99, 235, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(124, 58, 237, 0.1) 0%, transparent 50%)`
        }}
      ></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="flex items-center justify-center flex-1 px-4 py-8">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="p-8 border bg-card border-border rounded-xl shadow-educational-xl">
          <LoginHeader />
          <LoginForm />
          <SignUpForm />
          <DemoCredentials />
        </div>

        <LoginFooter />
      </div>
        </div>
      </div>

      {/* Mobile Optimization */}
      <style>{`
        @media (max-width: 640px) {
          .bg-card {
            margin: 1rem;
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;