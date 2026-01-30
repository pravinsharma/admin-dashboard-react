import { 
  ArrowUpRight, 
  MoreHorizontal, 
  Filter
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';

const revenueData = [
  { name: 'Apr 7', value: 30000 },
  { name: 'Apr 8', value: 25000 },
  { name: 'Apr 9', value: 45000 },
  { name: 'Apr 10', value: 62800 },
  { name: 'Apr 11', value: 40000 },
  { name: 'Apr 12', value: 35000 },
  { name: 'Apr 13', value: 55000 },
  { name: 'Apr 14', value: 48000 },
];

const productSoldData = [
  { name: 'Stools', value: 800, color: '#f59e0b' },
  { name: 'Sofas', value: 600, color: '#ec4899' },
  { name: 'Chairs', value: 400, color: '#8b5cf6' },
  { name: 'Tables', value: 238, color: '#3b82f6' },
];

const topProducts = [
  { name: 'Emerald Velvet', price: '$355.90', sold: '917 sold', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=100' },
  { name: 'Velvet Coral', price: '$279.00', sold: '804 sold', img: 'https://images.unsplash.com/photo-1583847268964-b28dc2f51ac9?auto=format&fit=crop&q=80&w=100' },
  { name: 'Rotterdam', price: '$329.95', sold: '738 sold', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=100' },
  { name: 'Happy Yellow', price: '$315.50', sold: '684 sold', img: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&q=80&w=100' },
];

const recentOrders = [
  { id: 1, product: 'Barhat blue', date: 'May 5', status: 'Received', price: '$359.90', customer: 'M-Starlight', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=50' },
  { id: 2, product: 'Soft Ginger', date: 'May 4', status: 'Received', price: '$420.78', customer: 'Serene W', img: 'https://images.unsplash.com/photo-1583847268964-b28dc2f51ac9?auto=format&fit=crop&q=80&w=50' },
];

const trafficData = [
  { age: '45+', female: -40, male: 40 },
  { age: '40+', female: -60, male: 65 },
  { age: '35+', female: -75, male: 80 },
  { age: '30+', female: -85, male: 90 },
  { age: '25+', female: -70, male: 75 },
  { age: '20+', female: -45, male: 50 },
  { age: '15+', female: -30, male: 35 },
  { age: '10+', female: -15, male: 20 },
];

export const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Total Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm font-medium text-surface-500 mb-1">Total revenue</p>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-bold text-surface-900">$17,086.92</h2>
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                  <ArrowUpRight size={14} /> 8.34%
                </span>
              </div>
              <p className="text-[11px] text-surface-400 mt-1">Gained $9,721.54 this month</p>
            </div>
            <select className="bg-surface-50 border-none text-xs font-semibold rounded-lg px-3 py-2 outline-none">
              <option>Monthly</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 11 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickFormatter={(value) => `${value/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  cursor={{ stroke: '#3b82f6', strokeWidth: 2, strokeDasharray: '5 5' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-surface-900">Top products</h3>
            <button className="text-surface-400 hover:text-surface-900 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="space-y-5 flex-1">
            {topProducts.map((product) => (
              <div key={product.name} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface-50">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-surface-900">{product.name}</h4>
                  <p className="text-[11px] text-surface-400">{product.sold}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-surface-900">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Product Sold Doughnut */}
        <div className="lg:col-span-1 bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm relative">
           <h3 className="font-bold text-surface-900 mb-6">Product sold</h3>
           <div className="h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={productSoldData}
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {productSoldData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-surface-900">2 038</span>
                <span className="text-[10px] text-surface-400 font-medium">April</span>
              </div>
           </div>
           <div className="grid grid-cols-2 gap-3 mt-4">
              {productSoldData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-[11px] font-medium text-surface-500">{item.name}</span>
                </div>
              ))}
           </div>
        </div>

        {/* Total Income */}
        <div className="lg:col-span-1 bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
           <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-surface-900">Total income</h3>
              <div className="p-1.5 bg-emerald-50 text-emerald-500 rounded-lg">
                <ArrowUpRight size={18} />
              </div>
           </div>
           <h2 className="text-3xl font-bold text-surface-900 mb-6">$215,835.89</h2>
           <div className="w-full bg-surface-50 h-2 rounded-full overflow-hidden mb-2">
              <div className="bg-emerald-400 h-full rounded-full" style={{ width: '65%' }}></div>
           </div>
           <p className="text-[11px] text-surface-400">24% increase compared to last week</p>
        </div>

        {/* Traffic Pyramid Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-surface-900">Traffic</h3>
            <select className="bg-surface-50 border-none text-[10px] font-bold rounded-lg px-2 py-1 outline-none">
              <option>All time</option>
            </select>
          </div>
          <div className="flex justify-between text-[10px] font-bold mb-4 px-2">
            <span className="text-rose-400 uppercase">Female</span>
            <span className="text-primary-400 uppercase">Male</span>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={trafficData}
                margin={{ top: 0, right: 0, left: -40, bottom: 0 }}
                barGap={-20}
              >
                <XAxis type="number" hide />
                <YAxis dataKey="age" type="category" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Bar dataKey="female" fill="#fb7185" barSize={4} radius={[0, 4, 4, 0]} />
                <Bar dataKey="male" fill="#3b82f6" barSize={4} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-surface-900">Recent order</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-50 text-surface-600 rounded-xl text-xs font-bold hover:bg-surface-100 transition-colors">
            <Filter size={14} /> Filter
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-[11px] font-semibold text-surface-400 uppercase tracking-wider">
                <th className="pb-4">#</th>
                <th className="pb-4">Product</th>
                <th className="pb-4">Date</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Price</th>
                <th className="pb-4">Customer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="group hover:bg-surface-50/50 transition-colors">
                  <td className="py-4 text-sm font-medium text-surface-400">{order.id}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-surface-50">
                        <img src={order.img} alt={order.product} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-sm font-bold text-surface-900">{order.product}</span>
                    </div>
                  </td>
                  <td className="py-4 text-sm font-medium text-surface-500">{order.date}</td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-500">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 text-sm font-bold text-surface-900">{order.price}</td>
                  <td className="py-4 text-sm font-medium text-surface-900">{order.customer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
