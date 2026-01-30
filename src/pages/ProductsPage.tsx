import { Plus, Search, Filter, Box, Tag, Layers, ArrowUpRight } from 'lucide-react';

const products = [
  { id: 'P01', name: 'Emerald Velvet Sofa', category: 'Furniture', price: '$850.00', stock: 12, status: 'In Stock', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200' },
  { id: 'P02', name: 'Ceramic Table Lamp', category: 'Lighting', price: '$120.00', stock: 45, status: 'In Stock', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=200' },
  { id: 'P03', name: 'Minimalist Clock', category: 'Decor', price: '$45.00', stock: 0, status: 'Out of Stock', img: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&q=80&w=200' },
  { id: 'P04', name: 'Woven Lounge Chair', category: 'Furniture', price: '$420.00', stock: 8, status: 'Low Stock', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=200' },
  { id: 'P05', name: 'Wool Area Rug', category: 'Decor', price: '$590.00', stock: 20, status: 'In Stock', img: 'https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&q=80&w=200' },
];

export const ProductsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Products</h1>
          <p className="text-surface-500 text-sm">Manage your product inventory and pricing.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary-500/30 hover:bg-primary-600 transition-all w-fit">
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Products', value: '156', icon: Box, color: 'text-blue-500 bg-blue-50' },
          { label: 'Categories', value: '12', icon: Layers, color: 'text-amber-500 bg-amber-50' },
          { label: 'Total Value', value: '$84,200', icon: Tag, color: 'text-emerald-500 bg-emerald-50' },
        ].map((item) => (
          <div key={item.label} className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-2xl ${item.color}`}>
              <item.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-surface-400 uppercase tracking-wider">{item.label}</p>
              <h3 className="text-xl font-bold text-surface-900">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] border border-surface-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-surface-100 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products by name or SKU..." 
              className="w-full pl-10 pr-4 py-2 bg-surface-50 border-none rounded-xl text-sm outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-50 text-surface-600 rounded-xl text-sm font-bold hover:bg-surface-100 transition-all">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[11px] font-semibold text-surface-400 uppercase tracking-wider border-b border-surface-50">
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-50">
              {products.map((product) => (
                <tr key={product.id} className="group hover:bg-surface-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-50">
                        <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-surface-900">{product.name}</p>
                        <p className="text-[10px] text-surface-400">ID: {product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-500 font-medium">{product.category}</td>
                  <td className="px-6 py-4 text-sm font-bold text-surface-900">{product.price}</td>
                  <td className="px-6 py-4 text-sm text-surface-500">{product.stock} units</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      product.status === 'In Stock' ? 'bg-emerald-50 text-emerald-600' :
                      product.status === 'Low Stock' ? 'bg-amber-50 text-amber-600' :
                      'bg-rose-50 text-rose-600'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-surface-400 hover:text-primary-500 transition-colors">
                       <ArrowUpRight size={18} />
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
