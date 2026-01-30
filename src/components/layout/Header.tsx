import { NavLink } from 'react-router-dom';
import { Settings, Bell, User } from 'lucide-react';
import { cn } from '../../utils/cn';

const navItems = [
  { name: 'Dashboard', href: '/' },
  { name: 'People', href: '/customers' },
  { name: 'Hiring', href: '/orders' },
  { name: 'Devices', href: '/documents' },
  { name: 'Apps', href: '/analytics' },
  { name: 'Salary', href: '/store' },
  { name: 'Calendar', href: '/discounts' },
  { name: 'Reviews', href: '/shipments' },
];

export const Header = () => {
  return (
    <header className="h-24 px-10 flex items-center justify-between border-b border-surface-100/50 dark:border-white/5 transition-colors duration-300">
      <div className="flex items-center gap-12">
        <div className="text-2xl font-bold text-surface-900 dark:text-white tracking-tight">
          Crextio
        </div>
        
        <nav className="hidden xl:flex items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => cn(
                "px-5 py-2.5 text-sm font-medium transition-all rounded-full",
                isActive 
                  ? "bg-surface-900 dark:bg-white text-white dark:text-surface-900" 
                  : "text-surface-500 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white hover:bg-surface-100 dark:hover:bg-surface-800"
              )}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <NavLink 
          to="/settings" 
          className={({ isActive }) => cn(
            "flex items-center gap-2 px-4 py-2 border border-surface-200 dark:border-surface-700 rounded-2xl text-sm font-medium transition-all hover:bg-surface-100 dark:hover:bg-surface-800",
            isActive 
              ? "bg-surface-100 dark:bg-surface-800 border-surface-300 dark:border-surface-600" 
              : "text-surface-600 dark:text-surface-300"
          )}
        >
          <Settings size={18} className="text-surface-500 dark:text-surface-400" />
          <span className="text-surface-900 dark:text-white">Setting</span>
        </NavLink>
        
        <button className="p-2.5 rounded-full border border-surface-200 dark:border-surface-700 hover:bg-surface-100 dark:hover:bg-surface-800 transition-all">
          <Bell size={20} className="text-surface-500 dark:text-surface-400" />
        </button>
        
        <button className="w-11 h-11 rounded-full border border-surface-200 dark:border-surface-700 p-0.5 overflow-hidden ring-2 ring-white dark:ring-surface-800 shadow-sm">
          <div className="w-full h-full rounded-full bg-surface-100 dark:bg-surface-800 flex items-center justify-center">
            <User size={20} className="text-surface-400 dark:text-surface-300" />
          </div>
        </button>
      </div>
    </header>
  );
};
