import { Search, Filter, MoreHorizontal, Monitor, Smartphone, Laptop, Plus, Wifi } from 'lucide-react';
import { cn } from '../utils/cn';

const devices = [
  { id: 'D001', name: 'MacBook Pro M3', type: 'Laptop', assignee: 'Sarah Connor', status: 'Active', icon: Laptop, battery: '100%' },
  { id: 'D002', name: 'Dell XPS 15', type: 'Laptop', assignee: 'John Smith', status: 'Active', icon: Laptop, battery: '85%' },
  { id: 'D003', name: 'iPhone 15 Pro', type: 'Mobile', assignee: 'Emily Blunt', status: 'Inactive', icon: Smartphone, battery: '0%' },
  { id: 'D004', name: 'iPad Air', type: 'Tablet', assignee: 'Available', status: 'Stock', icon: Smartphone, battery: '100%' },
  { id: 'D005', name: 'LG UltraFine 5K', type: 'Monitor', assignee: 'Michael Ross', status: 'Active', icon: Monitor, battery: '-' },
  { id: 'D006', name: 'Mac Studio', type: 'Desktop', assignee: 'Jessica Day', status: 'Maintenance', icon: Monitor, battery: '-' },
];

export const DocumentsPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-surface-900 tracking-tight">Devices</h1>
          <p className="text-surface-500 text-sm font-medium">Manage company assets and assignments.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white text-surface-900 rounded-2xl text-sm font-bold shadow-sm border border-surface-200 hover:bg-surface-50 transition-all w-fit">
          <Plus size={18} /> Add Device
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
         {/* Filter Sidebar */}
         <div className="w-full md:w-64 space-y-4">
            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-[2.5rem] border border-white/40 shadow-sm">
               <h3 className="font-bold text-surface-900 mb-4">Categories</h3>
               <div className="space-y-2">
                  {['All Devices', 'Laptops', 'Mobiles', 'Monitors', 'Peripherals'].map((cat, i) => (
                     <button key={cat} className={cn(
                        "w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all",
                        i === 0 ? "bg-surface-900 text-white shadow-lg shadow-black/10" : "text-surface-500 hover:text-surface-900 hover:bg-white/50"
                     )}>
                        {cat}
                     </button>
                  ))}
               </div>
            </div>

            <div className="bg-brand-yellow p-6 rounded-[2.5rem] shadow-sm relative overflow-hidden">
               <div className="relative z-10">
                  <h3 className="font-bold text-surface-900 text-lg mb-1">Need Help?</h3>
                  <p className="text-xs text-surface-900/70 font-medium mb-4">Contact IT support for repairs.</p>
                  <button className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl text-xs font-bold text-surface-900 border border-white/20 hover:bg-white/30 transition-all">
                     Open Ticket
                  </button>
               </div>
               <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/20"></div>
            </div>
         </div>

         {/* Grid Content */}
         <div className="flex-1">
            <div className="bg-white/50 backdrop-blur-sm p-2 rounded-[2rem] border border-white/40 mb-6 flex items-center justify-between">
               <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
                  <input 
                     type="text" 
                     placeholder="Search serial number or model..." 
                     className="w-full pl-12 pr-4 py-3 bg-transparent border-none text-sm outline-none font-medium placeholder:text-surface-400"
                  />
               </div>
               <button className="p-3 bg-white rounded-xl shadow-sm border border-surface-100 mr-2 hover:bg-surface-50">
                  <Filter size={18} className="text-surface-600" />
               </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
               {devices.map((device) => (
                  <div key={device.id} className="bg-white p-5 rounded-[2.5rem] border border-surface-100/50 shadow-sm hover:translate-y-[-4px] hover:shadow-md transition-all group">
                     <div className="flex justify-between items-start mb-6">
                        <div className="p-3 bg-surface-50 rounded-2xl group-hover:bg-brand-yellow transition-colors">
                           <device.icon size={24} className="text-surface-900" />
                        </div>
                        <div className={cn(
                           "px-2.5 py-1 rounded-full text-[10px] font-bold border",
                           device.status === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                           device.status === 'Maintenance' ? "bg-rose-50 text-rose-600 border-rose-100" :
                           "bg-amber-50 text-amber-600 border-amber-100"
                        )}>
                           {device.status}
                        </div>
                     </div>
                     
                     <div className="mb-6">
                        <h4 className="text-base font-bold text-surface-900 mb-1">{device.name}</h4>
                        <p className="text-xs text-surface-500 font-medium">ID: {device.id}</p>
                     </div>

                     <div className="flex items-center justify-between pt-4 border-t border-surface-50">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-surface-200 flex items-center justify-center text-[10px] font-bold text-surface-500">
                              {device.assignee.charAt(0)}
                           </div>
                           <span className="text-xs font-bold text-surface-600">{device.assignee}</span>
                        </div>
                        {device.battery !== '-' && (
                           <div className="flex items-center gap-1.5 text-[10px] font-bold text-surface-400">
                              <Wifi size={12} />
                              <span>Online</span>
                           </div>
                        )}
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};
