import { Search, Filter, Download, ArrowUpRight } from 'lucide-react';

const orders = [
  { id: '#ORD-7234', date: 'May 12, 2024', customer: 'Alex Thompson', total: '$355.90', status: 'Delivered' },
  { id: '#ORD-7235', date: 'May 11, 2024', customer: 'Sarah Jenkins', total: '$120.00', status: 'Processing' },
  { id: '#ORD-7236', date: 'May 10, 2024', customer: 'Michael Chen', total: '$850.50', status: 'Shipped' },
  { id: '#ORD-7237', date: 'May 10, 2024', customer: 'Emily Davis', total: '$45.00', status: 'Cancelled' },
  { id: '#ORD-7238', date: 'May 09, 2024', customer: 'David Wilson', total: '$210.00', status: 'Delivered' },
  { id: '#ORD-7239', date: 'May 09, 2024', customer: 'James Miller', total: '$590.00', status: 'Delivered' },
];

export const OrdersPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Orders</h1>
          <p className="text-surface-500 text-sm">Monitor sales performance and track order status.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-surface-100 text-surface-600 rounded-2xl text-sm font-bold shadow-sm hover:bg-surface-50 transition-all">
            <Download size={18} /> Export
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary-500/30 hover:bg-primary-600 transition-all">
            Create Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Orders', value: '1,234', change: '+12%', icon: '📦' },
          { label: 'Orders Shipped', value: '850', change: '+8%', icon: '🚀' },
          { label: 'Pending Orders', value: '12', change: '-5%', icon: '🕒' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-2xl">{stat.icon}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-sm font-medium text-surface-500">{stat.label}</p>
            <h3 className="text-2xl font-bold text-surface-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] border border-surface-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-surface-100 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
            <input 
              type="text" 
              placeholder="Search orders..." 
              className="w-full pl-10 pr-4 py-2.5 bg-surface-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-surface-50 text-surface-600 rounded-xl text-sm font-bold hover:bg-surface-100 transition-all">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[11px] font-semibold text-surface-400 uppercase tracking-wider border-b border-surface-50">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-50">
              {orders.map((order) => (
                <tr key={order.id} className="group hover:bg-surface-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-surface-900">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-surface-500">{order.date}</td>
                  <td className="px-6 py-4 text-sm font-medium text-surface-900">{order.customer}</td>
                  <td className="px-6 py-4 text-sm font-bold text-surface-900">{order.total}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold ${
                      order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' :
                      order.status === 'Processing' ? 'bg-amber-50 text-amber-600' :
                      order.status === 'Shipped' ? 'bg-blue-50 text-blue-600' :
                      'bg-rose-50 text-rose-600'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-primary-500 hover:text-primary-600 font-bold text-xs flex items-center gap-1 transition-colors">
                      View <ArrowUpRight size={14} />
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
