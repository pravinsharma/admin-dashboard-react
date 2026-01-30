import { Search, Bell, Mail } from 'lucide-react';

export const Header = () => {
  return (
    <header className="h-20 bg-white/50 backdrop-blur-sm border-b border-surface-100 px-8 flex items-center justify-between z-20">
      <div className="flex-1 max-w-2xl">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-6 pr-14 py-3 bg-white border border-surface-100 rounded-2xl text-sm focus:outline-none focus:border-primary-500/50 shadow-sm"
          />
          <button className="absolute right-1.5 p-2 bg-primary-500 text-white rounded-xl shadow-lg shadow-primary-500/30 hover:bg-primary-600 transition-all">
            <Search size={20} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button className="p-3 text-surface-500 hover:text-surface-900 hover:bg-surface-50 rounded-2xl transition-all relative">
            <Mail size={22} />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="p-3 text-surface-500 hover:text-surface-900 hover:bg-surface-50 rounded-2xl transition-all relative">
            <Bell size={22} />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
        
        <div className="flex items-center gap-3 pl-6 border-l border-surface-100">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-surface-900">Michelle Arnold</p>
            <p className="text-[11px] font-medium text-surface-400">Sales manager</p>
          </div>
          <div className="w-11 h-11 rounded-2xl overflow-hidden ring-2 ring-surface-50">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop" 
              alt="Michelle Arnold"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
