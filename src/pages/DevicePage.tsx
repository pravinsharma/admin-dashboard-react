import { TrufflPageLayout } from '../components/layout/TrufflPageLayout';

export const DevicePage = () => {
  return (
    <TrufflPageLayout title="Device Management" description="Monitor and configure your air quality sensors.">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
             <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/5 hover:border-truffl-green/50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                   <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-truffl-green group-hover:text-truffl-bg transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
                   </div>
                   <div className="w-2 h-2 rounded-full bg-truffl-green"></div>
                </div>
                <h4 className="text-white font-medium mb-1">Sensor-00{i}</h4>
                <p className="text-xs text-truffl-text-dim">Room {i} • Floor 1</p>
                
                <div className="mt-6 flex items-center gap-4 text-xs font-medium">
                   <div className="text-truffl-green">Online</div>
                   <div className="text-truffl-text-dim">v2.1.0</div>
                </div>
             </div>
          ))}
       </div>
    </TrufflPageLayout>
  );
};
