import { Search, Filter, MoreHorizontal, UserPlus } from 'lucide-react';
import { cn } from '../utils/cn';

const customers = [
  { id: 'C001', name: 'Alex Thompson', email: 'alex.t@example.com', orders: 12, spent: '$1,240.00', status: 'Active', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100' },
  { id: 'C002', name: 'Sarah Jenkins', email: 'sarah.j@example.com', orders: 8, spent: '$850.50', status: 'Active', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100' },
  { id: 'C003', name: 'Michael Chen', email: 'm.chen@example.com', orders: 25, spent: '$4,320.00', status: 'VIP', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100' },
  { id: 'C004', name: 'Emily Davis', email: 'emily.d@example.com', orders: 4, spent: '$320.00', status: 'Inactive', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100' },
  { id: 'C005', name: 'David Wilson', email: 'david.w@example.com', orders: 15, spent: '$2,100.00', status: 'Active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100' },
];

export const CustomersPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-surface-900 tracking-tight">People</h1>
          <p className="text-surface-500 text-sm font-medium">Manage your team and view department history.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-surface-900 text-white rounded-2xl text-sm font-bold shadow-xl shadow-black/10 hover:bg-black transition-all w-fit">
          <UserPlus size={18} /> Add Person
        </button>
      </div>

      <div className="bg-white/50 backdrop-blur-sm rounded-[3rem] border border-white/40 shadow-sm overflow-hidden p-2">
        <div className="p-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
            <input 
              type="text" 
              placeholder="Search people..." 
              className="w-full pl-12 pr-4 py-3 bg-surface-100/50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-brand-yellow/20 outline-none font-medium"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-5 py-3 bg-white text-surface-600 rounded-2xl text-sm font-bold border border-surface-100 hover:bg-surface-50 transition-all">
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto px-6 pb-6">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold text-surface-400 uppercase tracking-widest border-b border-surface-100/50">
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Projects</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100/30">
              {customers.map((customer) => (
                <tr key={customer.id} className="group hover:bg-white/40 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl overflow-hidden bg-surface-100 border border-white">
                        <img src={customer.avatar} alt={customer.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-surface-900">{customer.name}</p>
                        <p className="text-xs text-surface-400 font-medium">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={cn(
                      "inline-flex px-3 py-1 rounded-full text-[10px] font-bold",
                      customer.status === 'VIP' ? 'bg-[#fcc244] text-surface-900 shadow-sm' :
                      customer.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                      'bg-surface-100 text-surface-500'
                    )}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm font-semibold text-surface-600">Product Design</td>
                  <td className="px-6 py-5 text-sm font-bold text-surface-900">{customer.orders} Projects</td>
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
