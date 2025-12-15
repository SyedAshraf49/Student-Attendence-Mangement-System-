import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import AdminLayout from './components/admin/AdminLayout';
import TeacherLayout from './components/teacher/TeacherLayout';
import StudentLayout from './components/student/StudentLayout';
import ParentLayout from './components/parent/ParentLayout';
import { UserRole } from './types';
import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider, useI18n } from './context/I18nContext';
import Toast from './components/Toast';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const { t } = useI18n();
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    if (user) {
      setShowWelcome(true);
    }
  }, [user]);

  if (!user) {
    return <LoginPage />;
  }

  const renderLayout = () => {
    switch (user.role) {
      case UserRole.ADMIN:
        return <AdminLayout />;
      case UserRole.TEACHER:
        return <TeacherLayout />;
      case UserRole.STUDENT:
        return <StudentLayout />;
      case UserRole.PARENT:
        return <ParentLayout />;
      default:
        // Fallback to login page if role is unrecognized
        return <LoginPage />;
    }
  };

  return (
    <>
      <Toast 
        message={t('common.welcomeMessage', user.name)} 
        isVisible={showWelcome} 
        onClose={() => setShowWelcome(false)} 
      />
      {renderLayout()}
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <I18nProvider>
          <div className="bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 transition-colors duration-300">
            <AppContent />
          </div>
        </I18nProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;