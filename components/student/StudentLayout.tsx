
import React, { useState } from 'react';
import StudentSidebar from './StudentSidebar';
import Header from '../layout/Header';
import StudentDashboard from '../../pages/dashboard/StudentDashboard';
import ReportsPage from '../../pages/ReportsPage';
import LeavePage from '../../pages/LeavePage';
import TimetablePage from '../../pages/TimetablePage';
import QRCodeScannerPage from '../../pages/QRCodeScannerPage';
import FeedbackModal from '../FeedbackModal';

const StudentLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <StudentDashboard setCurrentPage={setCurrentPage} />;
      case 'Reports':
        return <ReportsPage />;
      case 'Leave':
        return <LeavePage />;
      case 'Timetable':
        return <TimetablePage />;
      case 'QRCodeScanner':
        return <QRCodeScannerPage onScanSuccess={() => setCurrentPage('Dashboard')} />;
      default:
        return <StudentDashboard setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-800">
      <StudentSidebar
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

export default StudentLayout;