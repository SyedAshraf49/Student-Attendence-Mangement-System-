import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MenuIcon, LogoutIcon, BellIcon, SunIcon, MoonIcon, GlobeIcon } from '../icons';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

const NotificationBell: React.FC = () => {
    const { user } = useAuth();
    const { t } = useI18n();
    const [isOpen, setIsOpen] = useState(false);
    
    // In a real app, user notifications would be fetched and managed more robustly
    const userNotifications = MOCK_NOTIFICATIONS.filter(n => n.userId === user?.id || (user?.role === 'teacher' && n.userId === 'teacher1'));
    const unreadCount = userNotifications.filter(n => !n.read).length;

    return (
        <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="relative flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none">
                <BellIcon className="h-6 w-6" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-white text-xs items-center justify-center">{unreadCount}</span>
                    </span>
                )}
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden z-10">
                    <div className="py-2 px-4 text-sm font-semibold text-gray-700 dark:text-gray-200 border-b dark:border-gray-700">{t('header.notifications')}</div>
                    <div className="divide-y divide-gray-100 dark:divide-gray-700 max-h-96 overflow-y-auto">
                        {userNotifications.length > 0 ? userNotifications.map(notif => (
                            <div key={notif.id} className={`p-3 hover:bg-gray-50 dark:hover:bg-gray-700 ${!notif.read ? 'bg-indigo-50 dark:bg-gray-900/50' : ''}`}>
                                <p className="text-sm text-gray-600 dark:text-gray-300">{notif.message}</p>
                                <p className="text-xs text-gray-400 mt-1">{new Date(notif.date).toLocaleString()}</p>
                            </div>
                        )) : (
                            <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">{t('header.noNotifications')}</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

const LanguageSelector: React.FC = () => {
    const { language, setLanguage } = useI18n();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none">
                <GlobeIcon className="h-6 w-6" />
                <span className="ml-1 uppercase text-sm font-medium hidden sm:inline">{language}</span>
            </button>
             {isOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden z-10">
                    <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                        <li>
                            <a href="#" onClick={(e) => { e.preventDefault(); setLanguage('en'); setIsOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">English</a>
                        </li>
                        <li>
                            <a href="#" onClick={(e) => { e.preventDefault(); setLanguage('ta'); setIsOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">தமிழ் (Tamil)</a>
                        </li>
                        <li>
                            <a href="#" onClick={(e) => { e.preventDefault(); setLanguage('te'); setIsOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">తెలుగు (Telugu)</a>
                        </li>
                        <li>
                            <a href="#" onClick={(e) => { e.preventDefault(); setLanguage('ml'); setIsOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">മലയാളം (Malayalam)</a>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b dark:border-gray-700 shadow-sm">
      <div className="flex items-center">
        <button
          onClick={() => setSidebarOpen(true)}
          className="text-gray-500 dark:text-gray-300 focus:outline-none lg:hidden"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-4">
        <LanguageSelector />
        <button onClick={toggleTheme} className="flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none">
          {theme === 'light' ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
        </button>
        <NotificationBell />
        <div className="relative hidden sm:block">
            <div className="text-right">
                <p className="font-semibold text-gray-800 dark:text-gray-200">{user?.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{t(`login.roles.${user?.role}`)}</p>
            </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none"
          title={t('common.logout')}
        >
            <LogoutIcon className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;