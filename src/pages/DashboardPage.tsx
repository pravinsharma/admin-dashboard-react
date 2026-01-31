import React from 'react';
import { 
  Zap, 
  Info,
  MoreVertical,
  ChevronDown
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '../utils/cn';

// Data
const chartData = [
  { time: '1', indoor: 30, outdoor: 45 },
  { time: '2', indoor: 45, outdoor: 55 },
  { time: '3', indoor: 45, outdoor: 80 },
  { time: '4', indoor: 35, outdoor: 70 },
  { time: '5', indoor: 35, outdoor: 60 },
  { time: '6', indoor: 50, outdoor: 90 },
  { time: '7', indoor: 65, outdoor: 100 },
  { time: '8', indoor: 65, outdoor: 95 },
  { time: '9', indoor: 55, outdoor: 80 },
  { time: '10', indoor: 40, outdoor: 70 },
  { time: '11', indoor: 35, outdoor: 60 },
  { time: '12', indoor: 30, outdoor: 50 },
  { time: '13', indoor: 30, outdoor: 45 },
  { time: '14', indoor: 35, outdoor: 55 },
  { time: '15', indoor: 45, outdoor: 70 },
  { time: '16', indoor: 60, outdoor: 85 },
  { time: '17', indoor: 50, outdoor: 75 },
  { time: '18', indoor: 35, outdoor: 60 },
  { time: '19', indoor: 25, outdoor: 40 },
  { time: '20', indoor: 30, outdoor: 50 },
  { time: '21', indoor: 40, outdoor: 65 },
  { time: '22', indoor: 45, outdoor: 70 },
  { time: '23', indoor: 50, outdoor: 75 },
  { time: '24', indoor: 45, outdoor: 70 },
  { time: '25', indoor: 65, outdoor: 85 },
  { time: '26', indoor: 65, outdoor: 80 },
  { time: '27', indoor: 60, outdoor: 75 },
];

const rooms = [
  { id: 1, name: 'Room 1', devices: 16, pm: 149, pmStatus: 'Unhealthy', co2: 79, co2Status: 'Average', pmColor: 'text-rose-500', co2Color: 'text-yellow-500' },
  { id: 2, name: 'Room 2', devices: 16, pm: 149, pmStatus: 'Moderate', co2: 79, co2Status: 'High', pmColor: 'text-yellow-500', co2Color: 'text-rose-500' },
  { id: 3, name: 'Room 3', devices: 16, pm: 149, pmStatus: 'Good', co2: 79, co2Status: 'High', pmColor: 'text-truffl-accent', co2Color: 'text-rose-500' },
  { id: 4, name: 'Room 4', devices: 16, pm: 149, pmStatus: 'USG*', co2: 79, co2Status: 'Normal', pmColor: 'text-orange-500', co2Color: 'text-truffl-accent' },
  { id: 5, name: 'Room 5', devices: 16, pm: 149, pmStatus: 'Hazardous', co2: 79, co2Status: 'Normal', pmColor: 'text-rose-600', co2Color: 'text-truffl-accent' },
  { id: 6, name: 'Room 6', devices: 16, pm: 149, pmStatus: 'Very Unhealthy', co2: 79, co2Status: 'Average', pmColor: 'text-purple-500', co2Color: 'text-yellow-500' },
];

// Components
const CircularProgress = ({ value, color, size = 40, strokeWidth = 3 }: any) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference; // Just simplified percentage

  // Map color prop to specific hex or class is harder inline, assuming color is a hex or tailwind class text-color used in parent
  // We'll use currentColor
  
  return (
    <div className={cn("relative flex items-center justify-center", color)} style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90">
        <circle 
          cx={size/2} cy={size/2} r={radius} 
          stroke="currentColor" strokeWidth={strokeWidth} fill="transparent" 
          className="opacity-20"
        />
        <circle 
          cx={size/2} cy={size/2} r={radius} 
          stroke="currentColor" strokeWidth={strokeWidth} fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-white">{value}</span>
    </div>
  );
};

export const DashboardPage = () => {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h1 className="text-2xl font-normal text-white mb-6">Floor Overview</h1>

      {/* Top Stats */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Current PM2.5 */}
        <div className="col-span-12 md:col-span-3 bg-truffl-card rounded-[2rem] overflow-hidden flex flex-col">
          <div className="p-5 flex-1">
             <div className="flex items-center gap-3 mb-1">
                <div className="p-1.5 rounded-lg border border-white/20">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-truffl-green">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                   </svg>
                </div>
                <div className="flex flex-col">
                   <span className="text-xs font-medium text-truffl-text-dim">Current</span>
                   <span className="text-xs font-medium text-truffl-text-dim">PM2.5 Level</span>
                </div>
             </div>
          </div>
          <div className="bg-truffl-accent p-5 flex items-center justify-between">
             <div className="flex items-baseline gap-2 text-truffl-bg">
                <span className="text-5xl font-bold">12</span>
                <div className="flex flex-col leading-none">
                   <span className="text-sm font-bold">Indoor</span>
                   <span className="text-[10px] opacity-70">μg/m³</span>
                </div>
             </div>
          </div>
        </div>

        {/* Today's Average */}
        <div className="col-span-12 md:col-span-4 bg-truffl-card rounded-[2rem] overflow-hidden flex flex-col">
          <div className="p-5 flex-1">
             <div className="flex items-center gap-3 mb-1">
                <div className="p-1.5 rounded-lg border border-white/20">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-truffl-green">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                   </svg>
                </div>
                <div className="flex flex-col">
                   <span className="text-xs font-medium text-truffl-text-dim">Today's Average</span>
                   <span className="text-xs font-medium text-truffl-text-dim">PM2.5 Levels</span>
                </div>
                <div className="ml-auto text-[10px] text-truffl-text-dim text-right">
                  UP TO<br/>11:00 AM
                </div>
             </div>
          </div>
          <div className="flex">
             <div className="bg-truffl-accent p-5 flex-1 flex items-center justify-center">
                <div className="flex items-baseline gap-2 text-truffl-bg">
                   <span className="text-5xl font-bold">12</span>
                   <div className="flex flex-col leading-none">
                      <span className="text-sm font-bold">Indoor</span>
                      <span className="text-[10px] opacity-70">μg/m³</span>
                   </div>
                </div>
             </div>
             <div className="bg-purple-900/50 p-5 flex-1 flex items-center justify-center border-l border-white/5">
                <div className="flex items-baseline gap-2 text-white">
                   <span className="text-4xl font-bold">244</span>
                   <div className="flex flex-col leading-none">
                      <span className="text-xs font-bold text-truffl-text-dim">Outdoor</span>
                      <span className="text-[10px] text-truffl-text-dim opacity-70">μg/m³</span>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Power Consumption */}
        <div className="col-span-12 md:col-span-5 bg-truffl-card rounded-[2rem] p-6 flex flex-col justify-between">
           <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-truffl-accent text-truffl-bg flex items-center justify-center">
                    <Zap size={20} fill="currentColor" />
                 </div>
                 <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                       <span className="text-sm font-medium text-white">Power</span>
                       <Info size={14} className="text-truffl-text-dim" />
                    </div>
                    <span className="text-sm font-medium text-truffl-text-dim">Consumption</span>
                 </div>
              </div>
           </div>
           
           <div className="flex items-end justify-between mt-4">
              <div className="flex items-baseline gap-2 text-truffl-green">
                 <span className="text-5xl font-medium">151.27</span>
                 <span className="text-lg font-medium text-truffl-text-dim">kWh</span>
              </div>
              <button className="px-4 py-2 border border-white/20 rounded-full text-xs font-medium text-white hover:bg-white/5 transition-colors">
                 Details
              </button>
           </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-[#4d6b5e] rounded-[2rem] p-6 h-[320px] relative overflow-hidden">
         {/* Background pattern mask or gradient could go here */}
         
         <div className="flex justify-between items-start mb-4 relative z-10">
            <h3 className="text-lg font-medium text-truffl-bg">Outdoor vs Indoor PM 2.5</h3>
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-truffl-bg"></div>
                  <span className="text-xs font-bold text-truffl-bg/70">Indoor PM 2.5</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-truffl-bg/30"></div>
                  <span className="text-xs font-bold text-truffl-bg/70">Outdoor PM 2.5</span>
               </div>
               
               <button className="flex items-center gap-2 px-3 py-1.5 bg-black rounded-full text-white text-xs font-medium border border-white/10">
                  <span>Monthly</span>
                  <ChevronDown size={14} />
               </button>
            </div>
         </div>

         <div className="h-[240px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                     <linearGradient id="colorIndoor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1e1e1e" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#1e1e1e" stopOpacity={0}/>
                     </linearGradient>
                     <linearGradient id="colorOutdoor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
                     </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.1)" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#000' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#000' }} />
                  <Tooltip 
                     contentStyle={{ backgroundColor: '#000', borderRadius: '8px', border: 'none', color: '#fff' }}
                     itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="outdoor" stroke="rgba(0,0,0,0.5)" strokeWidth={2} fill="transparent" />
                  <Area type="monotone" dataKey="indoor" stroke="#000" strokeWidth={2} fill="transparent" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
         {rooms.map((room) => (
            <div key={room.id} className="bg-truffl-card rounded-[2rem] p-6 flex items-center justify-between group hover:bg-white/5 transition-colors cursor-pointer">
               <div>
                  <h4 className="text-lg font-medium text-white mb-1">{room.name}</h4>
                  <p className="text-xs text-truffl-text-dim mb-4">{room.devices} devices</p>
               </div>

               <div className="flex items-center gap-6">
                  {/* Indoor PM 2.5 */}
                  <div className="flex items-center gap-3">
                     <CircularProgress value={75} color={room.pmColor} size={48} />
                     <div>
                        <p className="text-[10px] text-truffl-text-dim">Indoor PM 2.5</p>
                        <p className={cn("text-xs font-bold", room.pmColor.replace('text-', 'text-'))}>{room.pmStatus}</p>
                     </div>
                  </div>

                   {/* CO2 */}
                   <div className="flex items-center gap-3">
                     <CircularProgress value={40} color={room.co2Color} size={48} />
                     <div>
                        <p className="text-[10px] text-truffl-text-dim">CO2</p>
                        <p className={cn("text-xs font-bold", room.co2Color.replace('text-', 'text-'))}>{room.co2Status}</p>
                     </div>
                  </div>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};
