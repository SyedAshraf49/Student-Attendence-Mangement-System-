import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/I18nContext';
import { MOCK_USERS } from '../data/mockData';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password');
  const { login } = useAuth();
  const { t } = useI18n();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email, password);
    }
  };

  const copyCredential = (email: string) => {
    setEmail(email);
    setPassword('password');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
          {t('login.title')}
        </h2>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {t('login.emailLabel')}
            </label>
            <div className="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                placeholder={t('login.emailPlaceholder')}
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {t('login.passwordLabel') || "Password"}
            </label>
            <div className="mt-1">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {t('login.signInButton')}
            </button>
          </div>
        </form>
      </div>

      <div className="w-full max-w-4xl mt-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 text-center">Demo Credentials (Click to fill)</h3>
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-4">All passwords are: <strong>password</strong></p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* Admin */}
                  <div className="border dark:border-gray-700 rounded p-3">
                      <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">Admin</h4>
                      <div 
                        onClick={() => copyCredential('admin@school.com')}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer rounded text-sm text-gray-700 dark:text-gray-300"
                      >
                          admin@school.com
                      </div>
                  </div>

                  {/* Teachers */}
                   <div className="border dark:border-gray-700 rounded p-3">
                      <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">Teachers</h4>
                      {MOCK_USERS.filter(u => u.role === 'teacher').map(u => (
                          <div key={u.id} onClick={() => copyCredential(u.email)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer rounded text-sm text-gray-700 dark:text-gray-300 mb-1">
                              {u.name}
                          </div>
                      ))}
                  </div>

                  {/* Students */}
                   <div className="border dark:border-gray-700 rounded p-3">
                      <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">Students</h4>
                      <div className="h-48 overflow-y-auto pr-1">
                        {MOCK_USERS.filter(u => u.role === 'student').map(u => (
                            <div key={u.id} onClick={() => copyCredential(u.email)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer rounded text-sm text-gray-700 dark:text-gray-300 mb-1">
                                {u.name}
                            </div>
                        ))}
                      </div>
                  </div>

                   {/* Parents */}
                   <div className="border dark:border-gray-700 rounded p-3">
                      <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">Parents</h4>
                      <div className="h-48 overflow-y-auto pr-1">
                        {MOCK_USERS.filter(u => u.role === 'parent').map(u => (
                            <div key={u.id} onClick={() => copyCredential(u.email)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer rounded text-sm text-gray-700 dark:text-gray-300 mb-1">
                                {u.name}
                            </div>
                        ))}
                      </div>
                  </div>

              </div>
          </div>
      </div>
    </div>
  );
};

export default LoginPage;