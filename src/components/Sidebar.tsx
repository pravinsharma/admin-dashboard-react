import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';
import { useAuthStore } from '../store/useAuthStore';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Calendar as CalendarIcon
} from 'lucide-react';
import { useState } from 'react';

import { useTranslation } from 'react-i18next';

export function Sidebar() {
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: t('common.dashboard'), href: '/' },
    { icon: Users, label: t('common.users'), href: '/users' },
    { icon: Package, label: t('common.products'), href: '/products' },
    { icon: ShoppingCart, label: t('common.orders'), href: '/orders' },
    { icon: CalendarIcon, label: t('common.calendar'), href: '/calendar' },
    { icon: Settings, label: t('common.settings'), href: '/settings' },
  ];

  return (
    <aside 
      className={cn(
        "flex flex-col border-r bg-card transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-14 items-center border-b px-4 justify-between">
        {!isCollapsed && <span className="text-xl font-bold text-primary">AdminPanel</span>}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="rounded-md p-1 hover:bg-accent hover:text-accent-foreground"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              location.pathname === item.href
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <item.icon size={20} />
            {!isCollapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="border-t p-2">
        <button 
          onClick={() => useAuthStore.getState().logout()}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut size={20} />
          {!isCollapsed && <span>{t('common.logout')}</span>}
        </button>
      </div>
    </aside>
  );
}
