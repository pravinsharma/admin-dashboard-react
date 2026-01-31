import { TrufflPageLayout } from '../components/layout/TrufflPageLayout';

export const RoomPage = () => {
  return (
    <TrufflPageLayout title="Room Management" description="Configure rooms and assign sensors to locations.">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {['Living Room', 'Kitchen', 'Master Bedroom', 'Office', 'Guest Room', 'Corridor'].map((room) => (
             <div key={room} className="bg-white/5 border border-white/5 rounded-2xl p-6 flex flex-col justify-end h-40 relative overflow-hidden group">
                {/* Simulated Background Image */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="relative z-10">
                   <h3 className="text-xl font-medium text-white mb-2">{room}</h3>
                   <div className="flex items-center gap-2 text-xs text-truffl-text-dim">
                      <span>3 Devices</span>
                      <span>•</span>
                      <span>140 sq ft</span>
                   </div>
                </div>
             </div>
          ))}
       </div>
    </TrufflPageLayout>
  );
};
