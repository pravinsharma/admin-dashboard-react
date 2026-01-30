import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export const DashboardLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#e8e7e1] dark:bg-surface-900 transition-colors duration-300">
      <div className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8">
        <div className="flex-1 bg-surface-50 dark:bg-surface-900/50 rounded-[3rem] shadow-2xl shadow-black/5 flex flex-col overflow-hidden border border-white/40 dark:border-white/5 transition-colors duration-300">
          <Header />
          <main className="flex-1 overflow-y-auto p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
