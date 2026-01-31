import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  Package, 
  ChevronDown
} from 'lucide-react';
import { cn } from '../../utils/cn';

const menuItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Agenda', href: '/', icon: CalendarDays, active: true },
  { name: 'Group', href: '/group', icon: Users },
  { name: 'Packages', href: '/packages', icon: Package },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-[#F3F4F6] sticky top-0 flex flex-col py-6 pl-4 pr-2 font-sans">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-10 px-4">
        <div className="grid grid-cols-2 gap-0.5">
           <div className="w-1.5 h-1.5 rounded-full bg-pro-orange"></div>
           <div className="w-1.5 h-1.5 rounded-full bg-pro-orange"></div>
           <div className="w-1.5 h-1.5 rounded-full bg-pro-orange"></div>
           <div className="w-1.5 h-1.5 rounded-full bg-pro-orange"></div>
        </div>
        <span className="text-xl font-bold text-pro-green-dark tracking-tight">ProAgenda</span>
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={(navData) => cn(
              "flex items-center justify-between px-4 py-3 rounded-l-xl transition-all relative text-sm font-medium",
              navData.isActive || item.active
                ? "text-pro-orange bg-white shadow-sm" 
                : "text-pro-textLight hover:text-pro-green hover:bg-white/50"
            )}
          >
            {(navData) => (
              <>
                <div className="flex items-center gap-3">
                   <item.icon size={20} />
                   <span>{item.name}</span>
                </div>
                {(navData.isActive || item.active) && <div className="absolute right-0 top-0 bottom-0 w-1 bg-pro-orange rounded-l-full"></div>}
                {item.active && <ChevronDown size={14} className="opacity-50" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Profile at Bottom (Simplified for this view) */}
      <div className="mt-auto px-4 flex items-center gap-3">
         <div className="w-8 h-8 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url(https://i.pravatar.cc/100?img=12)' }}></div>
         <span className="text-sm font-bold text-pro-green-dark">Profile</span>
      </div>
    </aside>
  );
};
