import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { Home, Users, Bell, User } from 'lucide-react';
import { cn } from '../lib/utils';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function MainLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    setIsAuthenticated(localStorage.getItem('isLoggedIn') === 'true');
  }, []);

  const tabs = [
    { to: '/home', icon: Home, label: t('tabHome') },
    { to: '/reminders', icon: Bell, label: t('tabReminders') },
    { to: '/profile', icon: User, label: t('tabProfile') },
  ];

  if (isAuthenticated === false) {
    return <Navigate to="/login" replace />;
  }

  if (isAuthenticated === null) return null; // wait until checked

  return (
    <div className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900 h-full overflow-hidden transition-colors duration-200">
      {/* Main Content Area - Bounded height so child views have scrollable main zones */}
      <div className="flex-1 min-h-0 relative">
        <Outlet />
      </div>

      {/* Bottom Navigation */}
      <div className="h-[68px] flex-shrink-0 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-900 flex justify-around items-center px-2 pb-safe transition-colors duration-200">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 text-xs transition-colors",
                isActive ? "text-blue-600 dark:text-blue-500 font-medium" : "text-gray-400 dark:text-gray-500"
              )
            }
          >
            {({ isActive }) => (
              <>
                <tab.icon
                  size={24}
                  className={isActive ? 'fill-current' : ''}
                  strokeWidth={isActive ? 2 : 1.5}
                />
                <span>{tab.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
