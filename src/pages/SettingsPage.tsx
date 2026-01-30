import { Bell, Shield, Moon, Globe, LogOut, Sun } from 'lucide-react';
import { cn } from '../utils/cn';
import { useTheme } from '../context/ThemeContext';

export const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-surface-900 dark:text-white tracking-tight">Settings</h1>
        <p className="text-surface-500 dark:text-surface-400 text-sm font-medium">Configure your workspace and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         {/* Profile Card */}
         <div className="md:col-span-1">
            <div className="bg-white dark:bg-surface-800 p-6 rounded-[2.5rem] border border-surface-100 dark:border-surface-700 shadow-sm text-center">
               <div className="w-24 h-24 mx-auto rounded-3xl overflow-hidden mb-4 ring-4 ring-surface-50 dark:ring-surface-700">
                  <img 
                     src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&auto=format&fit=crop" 
                     alt="Profile" 
                     className="w-full h-full object-cover"
                  />
               </div>
               <h3 className="text-xl font-bold text-surface-900 dark:text-white">Lora Piterson</h3>
               <p className="text-sm font-medium text-surface-500 dark:text-surface-400 mb-6">lora@crextio.com</p>
               
               <button className="w-full py-3 bg-brand-yellow text-surface-900 rounded-2xl text-sm font-bold shadow-lg shadow-brand-yellow/20 hover:scale-[1.02] transition-transform">
                  Edit Profile
               </button>
            </div>
         </div>

         {/* General Settings */}
         <div className="md:col-span-2 space-y-6">
            <div className="bg-white dark:bg-surface-800 p-8 rounded-[2.5rem] border border-surface-100 dark:border-surface-700 shadow-sm space-y-2">
               {/* Notifications */}
               <div className="flex items-center justify-between p-4 hover:bg-surface-50 dark:hover:bg-surface-700/50 rounded-2xl transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                     <div className="p-3 bg-surface-100 dark:bg-surface-700 rounded-xl text-surface-900 dark:text-white group-hover:bg-white dark:group-hover:bg-surface-600 group-hover:shadow-sm transition-all">
                        <Bell size={20} />
                     </div>
                     <div>
                        <h4 className="font-bold text-surface-900 dark:text-white text-sm">Notifications</h4>
                        <p className="text-xs font-medium text-surface-500 dark:text-surface-400">Manage alerts on dashboard</p>
                     </div>
                  </div>
                  <div className="w-12 h-7 bg-surface-200 dark:bg-surface-600 rounded-full p-1 cursor-pointer transition-colors hover:bg-surface-300 dark:hover:bg-surface-500">
                     <div className="w-5 h-5 bg-white rounded-full shadow-sm"></div>
                  </div>
               </div>

               {/* Dark Mode */}
               <div 
                  className="flex items-center justify-between p-4 hover:bg-surface-50 dark:hover:bg-surface-700/50 rounded-2xl transition-colors group cursor-pointer"
                  onClick={toggleTheme}
               >
                  <div className="flex items-center gap-4">
                     <div className="p-3 bg-surface-100 dark:bg-surface-700 rounded-xl text-surface-900 dark:text-white group-hover:bg-white dark:group-hover:bg-surface-600 group-hover:shadow-sm transition-all">
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                     </div>
                     <div>
                        <h4 className="font-bold text-surface-900 dark:text-white text-sm">Dark Mode</h4>
                        <p className="text-xs font-medium text-surface-500 dark:text-surface-400">Switch interface theme</p>
                     </div>
                  </div>
                  <div className={cn(
                     "w-12 h-7 rounded-full p-1 cursor-pointer transition-colors",
                     theme === 'dark' ? "bg-brand-yellow" : "bg-surface-200"
                  )}>
                     <div className={cn(
                        "w-5 h-5 bg-white rounded-full shadow-sm transition-transform",
                        theme === 'dark' ? "translate-x-5" : "translate-x-0"
                     )}></div>
                  </div>
               </div>

               {/* Other Items */}
               {[
                  { icon: Globe, title: 'Language', desc: 'English (US)' },
                  { icon: Shield, title: 'Privacy & Security', desc: '2FA and password' },
               ].map((item) => (
                  <div key={item.title} className="flex items-center justify-between p-4 hover:bg-surface-50 dark:hover:bg-surface-700/50 rounded-2xl transition-colors group cursor-pointer">
                     <div className="flex items-center gap-4">
                        <div className="p-3 bg-surface-100 dark:bg-surface-700 rounded-xl text-surface-900 dark:text-white group-hover:bg-white dark:group-hover:bg-surface-600 group-hover:shadow-sm transition-all">
                           <item.icon size={20} />
                        </div>
                        <div>
                           <h4 className="font-bold text-surface-900 dark:text-white text-sm">{item.title}</h4>
                           <p className="text-xs font-medium text-surface-500 dark:text-surface-400">{item.desc}</p>
                        </div>
                     </div>
                  </div>
               ))}
            </div>

            <button className="w-full py-4 bg-surface-900 dark:bg-black text-white rounded-[2rem] text-sm font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
               <LogOut size={18} /> Log Out
            </button>
         </div>
      </div>
    </div>
  );
};
