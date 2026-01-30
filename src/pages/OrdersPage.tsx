import { Search, Filter, MoreHorizontal, Briefcase, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { cn } from '../utils/cn';

const candidates = [
  { id: 'C001', name: 'Sarah Connor', role: 'Product Designer', stage: 'Interview', date: 'Sep 12, 2024', status: 'In Progress', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100' },
  { id: 'C002', name: 'John Smith', role: 'Frontend Dev', stage: 'Technical Test', date: 'Sep 11, 2024', status: 'In Progress', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100' },
  { id: 'C003', name: 'Emily Blunt', role: 'Marketing Lead', stage: 'Offer Sent', date: 'Sep 10, 2024', status: 'Hired', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100' },
  { id: 'C004', name: 'Michael Ross', role: 'UX Researcher', stage: 'Screening', date: 'Sep 09, 2024', status: 'Rejected', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100' },
  { id: 'C005', name: 'Jessica Day', role: 'Project Manager', stage: 'Interview', date: 'Sep 08, 2024', status: 'In Progress', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100' },
];

export const OrdersPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-surface-900 tracking-tight">Hiring</h1>
          <p className="text-surface-500 text-sm font-medium">Track candidates and recruitment progress.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-brand-yellow text-surface-900 rounded-2xl text-sm font-bold shadow-lg shadow-brand-yellow/20 hover:bg-[#eab308] transition-all w-fit">
          <Briefcase size={18} /> Post Job
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
           { label: 'Active Jobs', value: '12', icon: Briefcase, color: 'bg-surface-900 text-white' },
           { label: 'Total Candidates', value: '485', icon: CheckCircle2, color: 'bg-brand-yellow text-surface-900' },
           { label: 'Avg. Time to Hire', value: '18 Days', icon: Clock, color: 'bg-white text-surface-900 border border-surface-200' },
        ].map((stat) => (
           <div key={stat.label} className={cn("p-6 rounded-[2.5rem] flex flex-col justify-between h-40 shadow-sm relative overflow-hidden group", stat.color)}>
              <div className="flex justify-between items-start z-10">
                 <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                    <stat.icon size={20} />
                 </div>
                 <button className="p-2 hover:bg-black/10 rounded-full transition-colors">
                    <MoreHorizontal size={18} />
                 </button>
              </div>
              <div className="z-10">
                 <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                 <p className="text-xs font-bold opacity-60 uppercase tracking-wider">{stat.label}</p>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-black/5 group-hover:scale-150 transition-transform duration-500"></div>
           </div>
        ))}
      </div>

      <div className="bg-white/50 backdrop-blur-sm rounded-[3rem] border border-white/40 shadow-sm overflow-hidden p-2">
        <div className="p-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
            <input 
              type="text" 
              placeholder="Search candidates..." 
              className="w-full pl-12 pr-4 py-3 bg-surface-100/50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-brand-yellow/20 outline-none font-medium"
            />
          </div>
          <div className="flex items-center gap-3">
             <div className="flex p-1 bg-surface-100/50 rounded-xl">
                <button className="px-4 py-2 bg-white shadow-sm rounded-lg text-xs font-bold text-surface-900">List</button>
                <button className="px-4 py-2 text-xs font-bold text-surface-500 hover:text-surface-900">Board</button>
             </div>
             <button className="flex items-center gap-2 px-5 py-3 bg-white text-surface-600 rounded-2xl text-sm font-bold border border-surface-100 hover:bg-surface-50 transition-all">
               <Filter size={16} /> Filter
             </button>
          </div>
        </div>

        <div className="overflow-x-auto px-6 pb-6">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold text-surface-400 uppercase tracking-widest border-b border-surface-100/50">
                <th className="px-6 py-4">Candidate</th>
                <th className="px-6 py-4">Role Applied</th>
                <th className="px-6 py-4">Stage</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100/30">
              {candidates.map((job) => (
                <tr key={job.id} className="group hover:bg-white/40 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-surface-100 border border-white">
                        <img src={job.avatar} alt={job.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-sm font-bold text-surface-900">{job.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-semibold text-surface-600">{job.role}</td>
                  <td className="px-6 py-5">
                     <span className="px-3 py-1 bg-surface-100 text-surface-600 rounded-lg text-xs font-bold border border-surface-200">
                        {job.stage}
                     </span>
                  </td>
                  <td className="px-6 py-5 text-sm font-medium text-surface-400">{job.date}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                       {job.status === 'Hired' && <CheckCircle2 size={16} className="text-emerald-500" />}
                       {job.status === 'Rejected' && <XCircle size={16} className="text-rose-500" />}
                       {job.status === 'In Progress' && <Clock size={16} className="text-brand-yellow" />}
                       <span className={cn(
                          "text-xs font-bold",
                          job.status === 'Hired' ? "text-emerald-600" : 
                          job.status === 'Rejected' ? "text-rose-600" : "text-surface-600"
                       )}>{job.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-surface-400 hover:text-surface-900 transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
