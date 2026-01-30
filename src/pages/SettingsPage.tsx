import { Bell, Shield, Smartphone, Mail, ChevronRight } from 'lucide-react';

export const SettingsPage = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-surface-900">Settings</h1>
        <p className="text-surface-500 text-sm">Configure your profile and application preferences.</p>
      </div>

      <div className="bg-white rounded-[2rem] border border-surface-100 shadow-sm divide-y divide-surface-50 overflow-hidden">
        {/* Profile Section */}
        <div className="p-8">
           <div className="flex items-center gap-6 mb-8">
              <div className="relative">
                 <img 
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop" 
                    alt="Michelle" 
                    className="w-24 h-24 rounded-3xl object-cover ring-4 ring-primary-50"
                 />
                 <button className="absolute -bottom-2 -right-2 p-2 bg-white border border-surface-100 rounded-xl shadow-sm hover:bg-surface-50 transition-colors">
                    <Smartphone size={16} />
                 </button>
              </div>
              <div className="flex-1">
                 <h3 className="text-xl font-bold text-surface-900">Michelle Arnold</h3>
                 <p className="text-sm text-surface-400">Sales Manager • London, UK</p>
                 <div className="mt-4 flex gap-2">
                    <button className="px-4 py-2 bg-primary-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-primary-500/20">Change Photo</button>
                    <button className="px-4 py-2 bg-surface-50 text-surface-600 rounded-xl text-xs font-bold hover:bg-surface-100 transition-all">Remove</button>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                 <label className="text-[11px] font-bold text-surface-400 uppercase tracking-wider ml-1">Full Name</label>
                 <input type="text" defaultValue="Michelle Arnold" className="w-full px-4 py-3 bg-surface-50 border-transparent border focus:border-primary-500/30 focus:bg-white rounded-xl text-sm outline-none transition-all" />
              </div>
              <div className="space-y-2">
                 <label className="text-[11px] font-bold text-surface-400 uppercase tracking-wider ml-1">Email Address</label>
                 <input type="email" defaultValue="m.arnold@marketeo.com" className="w-full px-4 py-3 bg-surface-50 border-transparent border focus:border-primary-500/30 focus:bg-white rounded-xl text-sm outline-none transition-all" />
              </div>
           </div>
        </div>

        {/* Settings List */}
        <div className="px-8 py-4">
           {[
              { label: 'Notifications', desc: 'Manage your alert preferences', icon: Bell, color: 'text-rose-500' },
              { label: 'Security', desc: 'Update passwords and 2FA', icon: Shield, color: 'text-primary-500' },
              { label: 'Billing', desc: 'Review your subscription plan', icon: Mail, color: 'text-amber-500' },
              { label: 'Integrations', desc: 'Connect with third-party apps', icon: Smartphone, color: 'text-emerald-500' },
           ].map((item) => (
              <button key={item.label} className="w-full flex items-center justify-between py-4 group hover:px-2 transition-all">
                 <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl bg-surface-50 ${item.color}`}>
                       <item.icon size={20} />
                    </div>
                    <div className="text-left">
                       <h4 className="text-sm font-bold text-surface-900">{item.label}</h4>
                       <p className="text-xs text-surface-400 font-medium">{item.desc}</p>
                    </div>
                 </div>
                 <ChevronRight size={18} className="text-surface-300 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
              </button>
           ))}
        </div>
      </div>
      
      <div className="flex justify-end gap-3 pt-4">
         <button className="px-6 py-2.5 text-surface-500 font-bold text-sm">Cancel</button>
         <button className="px-8 py-2.5 bg-primary-500 text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary-500/30 hover:bg-primary-600 transition-all">Save Changes</button>
      </div>
    </div>
  );
};
