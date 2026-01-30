import { Search, Filter, MoreHorizontal, UserPlus } from 'lucide-react';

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
          <h1 className="text-2xl font-bold text-surface-900">Customers</h1>
          <p className="text-surface-500 text-sm">Manage your customer relationships and view order history.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary-500/30 hover:bg-primary-600 transition-all w-fit">
          <UserPlus size={18} /> Add Customer
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-surface-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-surface-100 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
            <input 
              type="text" 
              placeholder="Search customers..." 
              className="w-full pl-10 pr-4 py-2.5 bg-surface-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-surface-50 text-surface-600 rounded-xl text-sm font-bold hover:bg-surface-100 transition-all">
              <Filter size={16} /> Filter
            </button>
            <button className="p-2.5 text-surface-400 hover:text-surface-900 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[11px] font-semibold text-surface-400 uppercase tracking-wider border-b border-surface-50">
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Total Orders</th>
                <th className="px-6 py-4">Total Spent</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-50">
              {customers.map((customer) => (
                <tr key={customer.id} className="group hover:bg-surface-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-surface-100">
                        <img src={customer.avatar} alt={customer.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-surface-900">{customer.name}</p>
                        <p className="text-xs text-surface-400">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      customer.status === 'VIP' ? 'bg-amber-50 text-amber-600' :
                      customer.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                      'bg-surface-100 text-surface-500'
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-surface-600">{customer.orders}</td>
                  <td className="px-6 py-4 text-sm font-bold text-surface-900">{customer.spent}</td>
                  <td className="px-6 py-4">
                    <button className="text-surface-400 hover:text-primary-500 transition-colors">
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
