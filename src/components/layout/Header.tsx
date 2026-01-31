import { useTheme } from '../../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

export const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-20 px-8 flex items-center justify-between">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-truffl-text-dim hover:text-white transition-colors cursor-pointer">Overview</span>
        <span className="text-truffl-text-dim">/</span>
        <span className="text-truffl-text-dim hover:text-white transition-colors cursor-pointer">Building Overview</span>
        <span className="text-truffl-text-dim">/</span>
        <span className="text-truffl-text font-medium">Floor Overview</span>
      </div>

      <div className="flex items-center gap-6">
        {/* Theme Toggle */}
        <div className="flex items-center gap-3">
           <span className="text-xs font-medium text-truffl-text-dim">Light</span>
           <button 
             onClick={toggleTheme}
             className="w-12 h-6 rounded-full bg-truffl-card border border-white/10 relative flex items-center p-1 transition-colors"
           >
              <div className={`w-4 h-4 rounded-full bg-truffl-green shadow-sm transform transition-transform duration-300 ${theme === 'dark' ? 'translate-x-[22px]' : 'translate-x-0'}`}>
                 {theme === 'dark' ? <Moon size={10} className="text-truffl-bg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" /> : <Sun size={10} className="text-truffl-bg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
              </div>
           </button>
           <span className="text-xs font-medium text-white">Dark</span>
        </div>

        {/* User Pill */}
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
           <div className="bg-truffl-card border border-white/10 rounded-full px-4 py-1.5 flex items-center gap-3">
              <span className="text-sm font-medium text-truffl-text">Hello, Clara 🙏</span>
           </div>
           <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-black text-lg">
              C
           </div>
        </div>
      </div>
    </header>
  );
};
