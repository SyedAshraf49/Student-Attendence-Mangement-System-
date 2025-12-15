import React from 'react';
import { MOCK_STUDENTS, MOCK_LEAVE_REQUESTS, MOCK_ANNOUNCEMENTS } from '../../data/mockData';
import { LeaveStatus } from '../../types';
import { useI18n } from '../../context/I18nContext';
import { useAuth } from '../../context/AuthContext';

const DashboardCard: React.FC<{ title: string; value: string | number; description: string; }> = ({ title, value, description }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</h3>
        <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{description}</p>
    </div>
);

const AnnouncementCard: React.FC = () => {
    const { t } = useI18n();
    return (
        <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('common.announcements')}</h3>
            <ul className="space-y-4">
                {MOCK_ANNOUNCEMENTS.map(announcement => (
                    <li key={announcement.id} className="border-l-4 border-indigo-500 pl-4">
                        <h4 className="font-bold text-gray-800 dark:text-gray-200">{announcement.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{announcement.content}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{announcement.date} - {t('common.byAuthor', announcement.author)}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const TeacherDashboard: React.FC = () => {
    const { t } = useI18n();
    const { user } = useAuth();
    // Assuming teacher1 teaches CS101 and CS102
    const myClasses = ['CS101', 'CS102'];
    const myStudents = MOCK_STUDENTS.filter(s => myClasses.includes(s.class));
    const pendingLeaves = MOCK_LEAVE_REQUESTS.filter(l => myStudents.some(s => s.id === l.studentId) && l.status === LeaveStatus.PENDING).length;
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{t('dashboard.teacher.pageTitle')}</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6 mt-1">{t('common.welcomeMessage', user?.name)}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <DashboardCard title={t('dashboard.teacher.myClasses')} value={myClasses.length} description={myClasses.join(', ')} />
                <DashboardCard title={t('dashboard.teacher.myStudents')} value={myStudents.length} description={t('dashboard.teacher.myStudentsDesc')} />
                <DashboardCard title={t('dashboard.teacher.pendingLeaves')} value={pendingLeaves} description={t('dashboard.teacher.pendingLeavesDesc')} />
            </div>
            <AnnouncementCard />
             <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('dashboard.teacher.upcomingEvents')}</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300">
                    <li>{t('dashboard.teacher.events.event1')}</li>
                    <li>{t('dashboard.teacher.events.event2')}</li>
                    <li>{t('dashboard.teacher.events.event3')}</li>
                </ul>
            </div>
        </div>
    );
};

export default TeacherDashboard;