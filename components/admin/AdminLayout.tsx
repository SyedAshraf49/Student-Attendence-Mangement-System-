
import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import Header from '../layout/Header';
import AdminDashboard from '../../pages/dashboard/AdminDashboard';
import StudentsPage from '../../pages/StudentsPage';
import ReportsPage from '../../pages/ReportsPage';
import LeavePage from '../../pages/LeavePage';
import FeedbackModal from '../FeedbackModal';

const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <AdminDashboard />;
      case 'Students':
        return <StudentsPage />;
      case 'Reports':
        return <ReportsPage />;
      case 'Leave':
        return <LeavePage />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-800">
      <AdminSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        openFeedbackModal={() => setIsFeedbackModalOpen(true)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-800 p-4 sm:p-6">
          {renderPage()}
        </main>
      </div>
      <FeedbackModal isOpen={isFeedbackModalOpen} onClose={() => setIsFeedbackModalOpen(false)} />
    </div>
  );
};

export default AdminLayout;