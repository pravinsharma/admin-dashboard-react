import { Store as StoreIcon, Tag, Truck, ArrowUpRight, Plus, MapPin, Package } from 'lucide-react';

export const StorePage = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-surface-900">My Store</h1>
      <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary-500/30">
        Edit Preview
      </button>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm relative overflow-hidden group">
        <div className="flex items-center gap-4 mb-6">
           <div className="w-12 h-12 bg-primary-50 text-primary-500 rounded-2xl flex items-center justify-center">
              <StoreIcon size={24} />
           </div>
           <div>
              <h3 className="font-bold text-surface-900">Online Store</h3>
              <p className="text-xs text-surface-400 text-sm">marketeo.shop/flowers-boutique</p>
           </div>
        </div>
        <div className="aspect-video bg-surface-50 rounded-2xl overflow-hidden border border-surface-100 relative group-hover:shadow-inner transition-all">
           <div className="absolute inset-0 flex items-center justify-center text-surface-300 font-bold">Storefront Preview</div>
        </div>
        <button className="mt-4 w-full py-3 bg-surface-50 text-surface-600 rounded-xl text-xs font-bold hover:bg-surface-100 transition-all">
           Customize Theme
        </button>
      </div>

      <div className="space-y-6">
         <div className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
            <h4 className="font-bold text-surface-900 text-sm mb-4">Location Settings</h4>
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                  <MapPin className="text-primary-500" size={18} />
                  <div>
                     <p className="text-sm font-bold text-surface-900">Amsterdam HQ</p>
                     <p className="text-xs text-surface-400">Prinsengracht 263, Netherlands</p>
                  </div>
               </div>
            </div>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
            <h4 className="font-bold text-surface-900 text-sm mb-4">Performance</h4>
            <p className="text-xs text-surface-400 mb-2">Visits today: <span className="text-surface-900 font-bold">1,420</span></p>
            <div className="h-1 bg-surface-50 rounded-full overflow-hidden">
               <div className="bg-primary-500 h-full w-[65%]"></div>
            </div>
         </div>
      </div>
    </div>
  </div>
);

export const DiscountsPage = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-surface-900">Discounts</h1>
      <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary-500/30">
        <Plus size={18} /> New Voucher
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
       {[
          { code: 'SUMMER20', type: 'Percentage', value: '20% Off', status: 'Active', usage: '450 used' },
          { code: 'WELCOME50', type: 'Fixed amount', value: '$50.00 Off', status: 'Active', usage: '1.2k used' },
          { code: 'FREESHIP', type: 'Shipping', value: 'Free Delivery', status: 'Expired', usage: '200 used' },
       ].map((item) => (
          <div key={item.code} className="bg-white p-6 rounded-[2.5rem] border border-surface-100 shadow-sm relative group">
             <div className="flex justify-between items-start mb-4">
                <Tag className="text-primary-500" size={24} />
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${item.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-surface-100 text-surface-400'}`}>
                   {item.status}
                </span>
             </div>
             <h3 className="text-2xl font-bold text-surface-900 mb-1">{item.code}</h3>
             <p className="text-sm font-medium text-surface-500 mb-4">{item.value}</p>
             <div className="flex items-center justify-between pt-4 border-t border-surface-50">
                <span className="text-xs text-surface-400 font-bold uppercase tracking-wider">{item.usage}</span>
                <button className="text-surface-400 hover:text-primary-500 transition-colors"><ArrowUpRight size={18} /></button>
             </div>
          </div>
       ))}
    </div>
  </div>
);

export const ShipmentsPage = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between font-bold">
      <h1 className="text-2xl font-bold text-surface-900">Shipments</h1>
      <p className="text-primary-500 text-sm">Trace live shipments</p>
    </div>

    <div className="bg-white rounded-[2rem] border border-surface-100 shadow-sm overflow-hidden">
       <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-b border-surface-100">
          {[
             { label: 'Pending', count: 12, color: 'bg-amber-500' },
             { label: 'Out for Delivery', count: 4, color: 'bg-primary-500' },
             { label: 'Arrived', count: 25, color: 'bg-emerald-500' },
             { label: 'Returned', count: 1, color: 'bg-rose-500' },
          ].map((item) => (
             <div key={item.label} className="flex items-center gap-3">
                <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
                <span className="text-sm font-bold text-surface-900">{item.count}</span>
                <span className="text-xs text-surface-400 font-medium">{item.label}</span>
             </div>
          ))}
       </div>
       
       <div className="p-6 space-y-4">
          {[
             { id: 'SHP-9021', status: 'On the way', carrier: 'FedEx', dest: 'London, UK' },
             { id: 'SHP-9022', status: 'Delivered', carrier: 'DHL', dest: 'New York, US' },
          ].map((shp) => (
             <div key={shp.id} className="flex items-center justify-between p-4 bg-surface-50 rounded-2xl border border-surface-100/50 group hover:border-primary-200 transition-colors">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-surface-400">
                      <Truck size={20} />
                   </div>
                   <div>
                      <p className="text-sm font-bold text-surface-900">{shp.id}</p>
                      <p className="text-xs text-surface-400">{shp.carrier} • {shp.dest}</p>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-lg">{shp.status}</span>
                   <button className="text-surface-400 hover:text-primary-500 transition-colors"><Package size={18} /></button>
                </div>
             </div>
          ))}
       </div>
    </div>
  </div>
);
