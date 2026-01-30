import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { name: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: DollarSign, trend: 'up' },
  { name: 'Active Users', value: '+2,350', change: '+18.2%', icon: Users, trend: 'up' },
  { name: 'Sales', value: '+12,234', change: '+19%', icon: Activity, trend: 'up' },
  { name: 'Conversion Rate', value: '4.8%', change: '-2.4%', icon: TrendingUp, trend: 'down' },
];

export const DashboardPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900">Dashboard Overview</h1>
        <p className="text-surface-500">Welcome back, John! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 bg-white rounded-2xl border border-surface-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                <stat.icon size={20} />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-sm font-medium text-surface-500">{stat.name}</h3>
            <p className="text-2xl font-bold text-surface-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 bg-white rounded-2xl border border-surface-200 shadow-sm h-96 flex flex-col items-center justify-center text-surface-400">
          <div className="w-16 h-16 bg-surface-50 rounded-full flex items-center justify-center mb-4">
            <Activity size={32} />
          </div>
          <p>Main Chart Placeholder</p>
          <span className="text-xs">Analytics data visualization will be here</span>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-surface-200 shadow-sm h-96 flex flex-col">
          <h3 className="text-sm font-medium text-surface-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-surface-100 shrink-0"></div>
                <div className="space-y-1">
                  <p className="text-xs text-surface-900">User <span className="font-medium">#00{i}</span> signed up</p>
                  <p className="text-[10px] text-surface-400">2 minutes ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
