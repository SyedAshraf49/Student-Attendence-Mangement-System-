import React, { useState } from 'react';
import ParentSidebar from './ParentSidebar';
import Header from '../layout/Header';
import ParentDashboard from '../../pages/dashboard/ParentDashboard';
import ReportsPage from '../../pages/ReportsPage';
import LeavePage from '../../pages/LeavePage';
import FeedbackModal from '../FeedbackModal';

const ParentLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <ParentDashboard />;
      case 'Attendance Report':
        return <ReportsPage />;
      case 'Leave Requests':
        return <LeavePage />;
      default:
        return <ParentDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-800">
      <ParentSidebar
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

export default ParentLayout;