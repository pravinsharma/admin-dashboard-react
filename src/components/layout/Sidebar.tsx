import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  Building2, 
  Users, 
  Store, 
  Smartphone, 
  Sofa, 
  ArrowRight 
} from 'lucide-react';
import { cn } from '../../utils/cn';

const accountItems = [
  { name: 'Account', href: '/account', icon: User },
  { name: 'Organization', href: '/organization', icon: Building2 },
  { name: 'User', href: '/user', icon: Users },
];

const orgItems = [
  { name: 'Store', href: '/store', icon: Store },
  { name: 'Device', href: '/device', icon: Smartphone },
];

const storeItems = [
  { name: 'Room', href: '/room', icon: Sofa },
  { name: 'Device', href: '/store-device', icon: Smartphone },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-truffl-bg sticky top-0 flex flex-col border-r border-white/5 overflow-y-auto">
      {/* Logo */}
      <div className="h-20 flex items-center px-8">
        <div className="flex items-center gap-2 text-truffl-green">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="M8 12h8" />
            <path d="M12 8v8" />
          </svg>
          <span className="text-xl font-bold tracking-wide">truffl</span>
        </div>
      </div>

      <div className="flex-1 px-4 py-6 space-y-8">
        {/* Dashboard Button */}
        <NavLink 
          to="/" 
          className={({ isActive }) => cn(
            "flex items-center gap-3 px-4 py-3 rounded-full transition-all text-sm font-semibold",
            isActive 
              ? "bg-truffl-green text-truffl-bg shadow-lg shadow-truffl-green/20" 
              : "text-truffl-text-dim hover:text-white hover:bg-white/5"
          )}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        {/* Account Management */}
        <div>
          <p className="px-4 mb-3 text-[10px] font-bold text-truffl-text-dim/50 uppercase tracking-widest">Account Management</p>
          <nav className="space-y-1">
            {accountItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all text-sm font-medium",
                  isActive 
                    ? "text-white bg-white/10" 
                    : "text-truffl-text-dim hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Organization Utilities */}
        <div>
          <p className="px-4 mb-3 text-[10px] font-bold text-truffl-text-dim/50 uppercase tracking-widest">Organization Utilities</p>
          <nav className="space-y-1">
            {orgItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all text-sm font-medium",
                  isActive 
                    ? "text-white bg-white/10" 
                    : "text-truffl-text-dim hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Store Utilities */}
        <div>
          <p className="px-4 mb-3 text-[10px] font-bold text-truffl-text-dim/50 uppercase tracking-widest">Store Utilities</p>
          <nav className="space-y-1">
            {storeItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all text-sm font-medium",
                  isActive 
                    ? "text-white bg-white/10" 
                    : "text-truffl-text-dim hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom Card */}
      <div className="p-4 mt-auto">
        <div className="relative rounded-2xl overflow-hidden h-32 group cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1545259741-2ea19945a63c?q=80&w=400&auto=format&fit=crop" 
            alt="Living Room" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-black/20 p-4 flex flex-col justify-end">
             <div className="flex items-center justify-between">
                <div>
                   <div className="w-8 h-8 rounded-full bg-truffl-green/20 backdrop-blur-md flex items-center justify-center text-truffl-green mb-2 border border-truffl-green/30">
                      <span className="text-xs font-bold">79</span>
                   </div>
                   <p className="text-white text-xs font-medium">CO2 Normal</p>
                </div>
             </div>
             <div className="mt-2 flex items-center justify-between">
                <span className="text-white font-bold text-sm">All Apartments</span>
             </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
