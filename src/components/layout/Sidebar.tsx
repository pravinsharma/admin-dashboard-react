import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Users, 
  ShoppingBag, 
  Paperclip, 
  BarChart3, 
  Package,
  Store,
  Tag,
  Truck,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

const menuItems = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Orders', href: '/orders', icon: ShoppingBag, badge: 12 },
  { name: 'Documents', href: '/documents', icon: Paperclip },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Products', href: '/products', icon: Package },
];

const salesItems = [
  { name: 'My store', href: '/store', icon: Store },
  { name: 'Discounts', href: '/discounts', icon: Tag },
  { name: 'Shipments', href: '/shipments', icon: Truck },
];

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const NavItem = ({ item }: { item: typeof menuItems[0] }) => (
    <NavLink
      to={item.href}
      className={({ isActive }) => cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
        isActive 
          ? "bg-primary-500 text-white shadow-lg shadow-primary-500/20" 
          : "text-surface-500 hover:bg-surface-50 hover:text-surface-900"
      )}
    >
      <item.icon size={20} className="shrink-0" />
      {!isCollapsed && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-sm font-medium whitespace-nowrap"
        >
          {item.name}
        </motion.span>
      )}
      {item.badge && !isCollapsed && (
        <span className="ml-auto bg-primary-500 text-white text-[10px] px-1.5 py-0.5 rounded-full border-2 border-white">
          {item.badge}
        </span>
      )}
    </NavLink>
  );

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? '80px' : '260px' }}
      className={cn(
        "relative flex flex-col h-screen bg-white border-r border-surface-100 transition-all duration-300 ease-in-out z-30",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex items-center gap-3 h-20 px-6">
        <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
          <ShieldCheck size={24} />
        </div>
        {!isCollapsed && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold text-surface-900"
          >
            Marketeo
          </motion.span>
        )}
      </div>

      <div className="flex-1 px-4 py-4 space-y-8 overflow-y-auto custom-scrollbar">
        <div>
          {!isCollapsed && <p className="px-3 mb-4 text-[11px] font-semibold text-surface-400 uppercase tracking-wider">Menu</p>}
          <nav className="space-y-1">
            {menuItems.map((item) => <NavItem key={item.name} item={item} />)}
          </nav>
        </div>

        <div>
          {!isCollapsed && <p className="px-3 mb-4 text-[11px] font-semibold text-surface-400 uppercase tracking-wider">Sales</p>}
          <nav className="space-y-1">
            {salesItems.map((item) => <NavItem key={item.name} item={item} />)}
          </nav>
        </div>
      </div>

      <div className="p-4 space-y-1 border-t border-surface-100">
        <NavLink to="/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-surface-500 hover:bg-surface-50 hover:text-surface-900 transition-all">
          <Settings size={20} />
          {!isCollapsed && <span className="text-sm font-medium">Settings</span>}
        </NavLink>
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-rose-500 hover:bg-rose-50 transition-all w-full">
          <LogOut size={20} />
          {!isCollapsed && <span className="text-sm font-medium">Log out</span>}
        </button>
      </div>

      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-7 -right-3 w-6 h-6 rounded-full bg-white border border-surface-200 flex items-center justify-center text-surface-400 hover:text-primary-500 transition-colors z-40 hidden md:flex"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </motion.aside>
  );
};
