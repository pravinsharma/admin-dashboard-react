import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#AAB7B0] font-sans"> {/* Greenish background match */}
      <Sidebar />
      <div className="flex-1 p-6 h-screen overflow-hidden">
        <main className="h-full w-full bg-[#FAFAF9] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col relative">
           <Outlet />
        </main>
      </div>
    </div>
  );
};
