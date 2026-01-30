import { Search, Plus, ExternalLink, Zap, Layout, MessageSquare, Cloud, Shield } from 'lucide-react';
import { cn } from '../utils/cn';

const apps = [
  { name: 'Slack', category: 'Communication', status: 'Connected', icon: MessageSquare, color: 'text-purple-500 bg-purple-50', desc: 'Team communication and alerts.' },
  { name: 'Figma', category: 'Design', status: 'Connected', icon: Layout, color: 'text-rose-500 bg-rose-50', desc: 'Collaborative interface design tool.' },
  { name: 'Google Drive', category: 'Storage', status: 'Syncing', icon: Cloud, color: 'text-blue-500 bg-blue-50', desc: 'Cloud storage and file sharing.' },
  { name: 'Linear', category: 'Project Mgmt', status: 'Connect', icon: Zap, color: 'text-indigo-500 bg-indigo-50', desc: 'Issue tracking and sprint planning.' },
  { name: 'Notion', category: 'Productivity', status: 'Connected', icon: Layout, color: 'text-surface-900 bg-surface-100', desc: 'All-in-one workspace.' },
  { name: '1Password', category: 'Security', status: 'Connect', icon: Shield, color: 'text-sky-500 bg-sky-50', desc: 'Password manager for teams.' },
];

export const AnalyticsPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-surface-900 tracking-tight">Apps</h1>
          <p className="text-surface-500 text-sm font-medium">Manage integrations and connected tools.</p>
        </div>
        <div className="flex items-center gap-2">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" size={16} />
              <input type="text" placeholder="Find an app..." className="pl-10 pr-4 py-3 bg-white rounded-2xl text-sm font-medium border border-surface-200 outline-none focus:border-brand-yellow" />
           </div>
           <button className="flex items-center gap-2 px-5 py-3 bg-surface-900 text-white rounded-2xl text-sm font-bold shadow-xl shadow-black/10 hover:bg-black transition-all">
             <Plus size={18} /> New App
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app) => (
          <div key={app.name} className="bg-white p-6 rounded-[2.5rem] border border-surface-100/60 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink size={18} className="text-surface-400 hover:text-surface-900 cursor-pointer" />
             </div>
             
             <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", app.color)}>
                <app.icon size={26} />
             </div>

             <h3 className="text-lg font-bold text-surface-900 mb-1">{app.name}</h3>
             <p className="text-xs text-surface-500 font-medium mb-4 line-clamp-2">{app.desc}</p>

             <div className="flex items-center justify-between pt-6 mt-2 border-t border-surface-50">
                <span className="text-[10px] font-bold text-surface-400 uppercase tracking-wider">{app.category}</span>
                <button className={cn(
                   "px-4 py-2 rounded-xl text-xs font-bold transition-all",
                   app.status === 'Connected' ? "bg-emerald-50 text-emerald-600" :
                   app.status === 'Syncing' ? "bg-sky-50 text-sky-600 animate-pulse" :
                   "bg-surface-900 text-white"
                )}>
                   {app.status}
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
