import { Search, Bell, User } from 'lucide-react';

export const Header = () => {
  return (
    <header className="sticky top-0 h-16 bg-white/80 backdrop-blur-md border-b border-surface-200 px-8 flex items-center justify-between z-20">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 group-focus-within:text-primary-500 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search dashboard..."
            className="w-full pl-10 pr-4 py-2 bg-surface-50 border-transparent border focus:border-primary-500/30 focus:bg-white rounded-xl text-sm transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-surface-500 hover:text-surface-900 hover:bg-surface-50 rounded-xl transition-all">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="h-8 w-[1px] bg-surface-200 mx-2"></div>
        <button className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-surface-50 transition-all">
          <div className="w-8 h-8 rounded-full bg-surface-200 flex items-center justify-center text-surface-600">
            <User size={18} />
          </div>
        </button>
      </div>
    </header>
  );
};
