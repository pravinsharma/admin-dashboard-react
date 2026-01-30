import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Calendar, Download, TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';

const data = [
  { name: 'Jan', revenue: 4000, users: 2400 },
  { name: 'Feb', revenue: 3000, users: 1398 },
  { name: 'Mar', revenue: 2000, users: 9800 },
  { name: 'Apr', revenue: 2780, users: 3908 },
  { name: 'May', revenue: 1890, users: 4800 },
  { name: 'Jun', revenue: 2390, users: 3800 },
  { name: 'Jul', revenue: 3490, users: 4300 },
];

const sourceData = [
  { name: 'Search', value: 400 },
  { name: 'Direct', value: 300 },
  { name: 'Referral', value: 300 },
  { name: 'Social', value: 200 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Analytics</h1>
          <p className="text-surface-500 text-sm">Deep dive into your traffic and sales metrics.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-surface-100 text-surface-600 rounded-xl text-xs font-bold shadow-sm hover:bg-surface-50 transition-all">
            <Calendar size={14} /> This Year
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-primary-500/30 hover:bg-primary-600 transition-all">
            <Download size={14} /> Download Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Avg. Revenue', value: '$84.2k', change: '+5.4', icon: DollarSign, color: 'text-blue-500 bg-blue-50' },
          { label: 'Conversion', value: '12.3%', change: '+1.2', icon: TrendingUp, color: 'text-emerald-500 bg-emerald-50' },
          { label: 'New Users', value: '+2.4k', change: '+18.7', icon: Users, color: 'text-amber-500 bg-amber-50' },
          { label: 'Checkouts', value: '450', change: '-2.4', icon: ShoppingCart, color: 'text-rose-500 bg-rose-50' },
        ].map((item) => (
          <div key={item.label} className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
            <div className={`p-3 w-fit rounded-2xl mb-4 ${item.color}`}>
              <item.icon size={20} />
            </div>
            <p className="text-sm font-medium text-surface-500">{item.label}</p>
            <div className="flex items-center gap-3 mt-1">
               <h3 className="text-2xl font-bold text-surface-900">{item.value}</h3>
               <span className={`text-[10px] font-bold ${item.change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {item.change}%
               </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
          <h3 className="font-bold text-surface-900 mb-6">Performance Trend</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
          <h3 className="font-bold text-surface-900 mb-6">Traffic Sources</h3>
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-xl font-bold text-surface-900">1,200</span>
               <span className="text-[10px] text-surface-400 font-bold uppercase tracking-wider">Visits</span>
            </div>
          </div>
          <div className="space-y-3 mt-4">
             {sourceData.map((item, index) => (
                <div key={item.name} className="flex justify-between items-center text-xs font-bold">
                   <div className="flex items-center gap-2 text-surface-500">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index] }}></span>
                      {item.name}
                   </div>
                   <span className="text-surface-900">{((item.value/1200)*100).toFixed(0)}%</span>
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};
