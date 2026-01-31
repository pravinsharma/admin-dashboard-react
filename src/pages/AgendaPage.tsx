import { 
   Star, 
   ChevronDown, 
   ChevronLeft, 
   ChevronRight,
 } from 'lucide-react';
import { cn } from '../utils/cn';

const instructor = {
  name: 'Marshal Blakeley', 
  img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  location: 'Dukes Meadows Academy',
  stats: [
    { text: '12 years of teaching experience' },
    { text: 'Teacher for kids' },
    { text: '23 bookings in the last 48 hours' }
  ]
};

const hours = Array.from({ length: 14 }, (_, i) => i + 7); // 7:00 to 20:00
const days = [
  { date: 12, day: 'Wed', full: 'Wednesday', current: true },
  { date: 13, day: 'Thu', full: 'Thursday' },
  { date: 14, day: 'Fri', full: 'Friday' },
  { date: 15, day: 'Sat', full: 'Saturday' },
  { date: 16, day: 'Sun', full: 'Sunday' },
  { date: 17, day: 'Mon', full: 'Monday' },
  { date: 18, day: 'Tue', full: 'Tuesday' },
];

const sessions = [
  { dayIndex: 0, startHour: 7.5, duration: 1, title: 'Course intro', type: 'group', filled: '1/10' }, // Example placeholder
  { dayIndex: 1, startHour: 7.5, duration: 1.5, title: '1/10 Group session', subtitle: 'Orange Golf Club', type: 'session', filled: '1/8', color: 'bg-[#6D8A80]' },
  { dayIndex: 3, startHour: 7.5, duration: 1.5, title: '2/10 Group session', subtitle: 'Orange Golf Club', type: 'session', filled: '0/8', color: 'bg-[#6D8A80]' },
  { dayIndex: 5, startHour: 7.5, duration: 1.5, title: '3/10 Group session', subtitle: 'Orange Golf Club', type: 'session', filled: '0/8', color: 'bg-[#6D8A80]' },
  
  { dayIndex: 3, startHour: 9.5, duration: 1.5, title: 'Low handicapers group', subtitle: 'Orange Golf Club', type: 'session', filled: '1/10', color: 'bg-[#6D8A80]' },
  
  { dayIndex: 0, startHour: 12.5, duration: 2, title: '60 min with sim', subtitle: 'Orange Golf Club', type: 'dark', icon: true },
  { dayIndex: 1, startHour: 13.5, duration: 1, title: '30 min with sim', type: 'dark', icon: true },
];

export const AgendaPage = () => {
  return (
    <div className="flex h-full">
      {/* Left Sidebar Widgets */}
      <div className="w-[320px] bg-[#F1F3F2] border-r border-gray-200 p-4 space-y-4 overflow-y-auto">
        
        {/* Instructor Card */}
        <div className="bg-[#EFEEE9] rounded-2xl p-4 shadow-sm border border-black/5">
           <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                 <img src={instructor.img} alt={instructor.name} className="w-10 h-10 rounded-full object-cover" />
                 <span className="font-bold text-pro-text text-sm">{instructor.name}</span>
              </div>
              <ChevronDown size={16} className="text-gray-400" />
           </div>
           
           <div className="flex items-center justify-between bg-white/50 p-2 rounded-xl mb-4">
              <span className="text-xs font-medium text-gray-600">{instructor.location}</span>
              <ChevronDown size={14} className="text-gray-400" />
           </div>

           <div className="space-y-2 mb-4">
              {instructor.stats.map((stat, i) => (
                 <div key={i} className="flex items-center gap-2 text-xs text-gray-500">
                    <Star size={10} fill="currentColor" className="text-gray-400" />
                    <span>{stat.text}</span>
                 </div>
              ))}
           </div>
           
           <button className="text-xs font-bold text-gray-600 bg-black/5 px-4 py-2 rounded-lg hover:bg-black/10 transition-colors w-fit">
              Show more
           </button>
        </div>

        {/* Packages Promo */}
        <div className="bg-[#EFEEE9] rounded-2xl p-4 shadow-sm border border-black/5 space-y-3">
           <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-gray-400 tracking-widest text-[10px]">PACKAGES</span>
              <span className="font-bold text-gray-500 flex items-center gap-1 cursor-pointer">View all <ChevronRight size={12}/></span>
           </div>
           <p className="text-xs font-medium text-gray-600">Get extra profit by using pro packages.</p>
           <div className="space-y-1">
              <div className="flex items-center gap-2 text-[10px] text-gray-500">
                 <Star size={8} fill="currentColor" className="text-gray-400" />
                 <span>No need to pay cash every time.</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-gray-500">
                 <Star size={8} fill="currentColor" className="text-gray-400" />
                 <span>8 package types (money, time, etc)</span>
              </div>
           </div>
           
           <button className="w-full py-2.5 bg-pro-orange text-white text-xs font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/20">
              Buy packages
           </button>
        </div>

        {/* Mini Calendar Widget */}
        <div className="bg-[#EFEEE9] rounded-2xl p-4 shadow-sm border border-black/5">
            <div className="flex items-center justify-between mb-4">
               <button><ChevronLeft size={16} className="text-gray-400" /></button>
               <span className="text-sm font-bold text-pro-text">November 2024</span>
               <button><ChevronRight size={16} className="text-gray-400" /></button>
            </div>
            
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
               {['Mo','Tu','We','Th','Fr','Sa','Su'].map(d => (
                  <div key={d} className="text-[10px] font-medium text-gray-400">{d}</div>
               ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
               {/* Simplified Calendar Grid */}
               {Array.from({length: 31}, (_, i) => i + 1).map(d => (
                  <div 
                    key={d} 
                    className={cn(
                       "text-xs p-1 rounded-full cursor-pointer hover:bg-black/5",
                       d === 12 ? "bg-pro-green-dark text-white font-bold" : 
                       (d >= 19 && d <= 21) ? "bg-black/10 text-gray-600" :
                       "text-gray-500"
                    )}
                  >
                     {d}
                  </div>
               ))}
            </div>
        </div>
        
        {/* Group Sessions List */}
        <div className="bg-[#EFEEE9] rounded-2xl p-4 shadow-sm border border-black/5">
           <div className="flex justify-between items-center text-xs mb-3">
              <span className="font-bold text-gray-400 tracking-widest text-[10px]">GROUP SESSIONS</span>
              <span className="font-bold text-gray-500 flex items-center gap-1 cursor-pointer">View all <ChevronRight size={12}/></span>
           </div>
           
           <div className="space-y-3">
              <div className="bg-white p-3 rounded-xl border border-black/5 relative overflow-hidden">
                 <div className="flex justify-between items-start">
                    <div>
                       <h4 className="text-xs font-bold text-pro-text">1/10 Group session</h4>
                       <p className="text-[10px] text-gray-400 mt-0.5">Thu • 13 Nov • 8:00AM</p>
                    </div>
                    <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[#6D8A80] flex items-center justify-center text-[8px] text-white font-bold">1</div>
                 </div>
              </div>
              
              <div className="bg-[#F1F3F2] p-3 rounded-xl border border-black/5">
                 <h4 className="text-xs font-bold text-gray-500">Low handicapers group</h4>
                 <p className="text-[10px] text-gray-400 mt-0.5">Sat • 15 Nov • 10:00AM</p>
              </div>

               <div className="bg-white p-3 rounded-xl border border-black/5 relative overflow-hidden">
                 <div className="flex justify-between items-start">
                    <div>
                       <h4 className="text-xs font-bold text-pro-text">2/10 Group session</h4>
                       <p className="text-[10px] text-gray-400 mt-0.5">Mon • 17 Nov • 8:00AM</p>
                    </div>
                    <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[#6D8A80] flex items-center justify-center text-[8px] text-white font-bold">1</div>
                 </div>
              </div>
           </div>
        </div>

      </div>

      {/* Main Weekly Scheduler */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#F8F9FA]">
         {/* Scheduler Header */}
         <div className="h-20 border-b border-gray-200 px-8 flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-20">
            <div className="flex items-center gap-4">
               <h1 className="text-2xl font-bold text-pro-green-dark">November 12–18, 2024</h1>
               <div className="flex bg-gray-100 rounded-lg p-0.5 text-xs font-medium">
                  <button className="px-3 py-1 bg-white shadow-sm rounded-md text-pro-text">Today</button>
                  <button className="px-2 py-1 hover:bg-white/50 rounded-md text-gray-500"><ChevronLeft size={14}/></button>
                  <button className="px-2 py-1 hover:bg-white/50 rounded-md text-gray-500"><ChevronRight size={14}/></button>
               </div>
            </div>
            
            <button className="px-6 py-2.5 bg-pro-orange text-white text-sm font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20">
               Book lesson
            </button>
         </div>

         {/* Calendar Grid */}
         <div className="flex-1 overflow-auto bg-[#FAFAF9]" style={{ scrollbarWidth: 'thin' }}>
            <div className="min-w-[800px]">
               {/* Header Row */}
               <div className="flex border-b border-gray-200 sticky top-0 bg-[#FAFAF9] z-10 pt-4 pb-2">
                  <div className="w-16 flex-shrink-0"></div> {/* Time column spacer */}
                  {days.map((day) => (
                     <div key={day.date} className="flex-1 text-center">
                        {day.current ? (
                           <div className="inline-flex items-center gap-1.5 bg-pro-green-dark text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                              <span className="text-sm">{day.date}</span>
                              <span className="uppercase text-[10px] opacity-80">{day.day}</span>
                           </div>
                        ) : (
                           <div className="flex flex-col items-center text-pro-text">
                              <span className="text-sm font-bold">{day.date}</span>
                              <span className="text-[10px] font-bold text-gray-400 uppercase">{day.day}</span>
                           </div>
                        )}
                     </div>
                  ))}
               </div>

               {/* Time Grid */}
               <div className="relative">
                  {/* Grid Lines */}
                  {hours.map((h) => (
                     <div key={h} className="flex h-20 border-b border-gray-100">
                        <div className="w-16 flex-shrink-0 flex flex-col justify-between py-2 items-center border-r border-gray-100 text-[10px] font-medium text-gray-400 select-none bg-white/30">
                           <span>{h}:00<span className="text-[8px] uppercase ml-0.5">AM</span></span>
                           <span className="opacity-50">{h}:30<span className="text-[8px] uppercase ml-0.5">AM</span></span>
                        </div>
                        {/* Vertical Lines */}
                        {days.map((d, i) => (
                           <div key={d.date} className={cn(
                              "flex-1 border-r border-gray-100 relative group transition-colors hover:bg-black/[0.01]",
                              i === 2 && "bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.03)_10px,rgba(0,0,0,0.03)_20px)]" // Friday hatching
                           )}>
                              {/* Hover slot indicators could go here */}
                           </div>
                        ))}
                     </div>
                  ))}

                  {/* Events Overlay */}
                  <div className="absolute inset-0 left-16 pointer-events-none">
                     <div className="relative w-full h-full flex">
                        {days.map((d, dayIndex) => (
                           <div key={d.date} className="flex-1 relative h-full border-r border-transparent">
                              {sessions.filter(s => s.dayIndex === dayIndex).map((session, i) => (
                                 <div 
                                    key={i}
                                    className={cn(
                                       "absolute left-1 right-1 rounded-md p-2 pointer-events-auto cursor-pointer shadow-sm hover:scale-[1.02] transition-transform z-10",
                                       session.type === 'dark' ? "bg-pro-green-dark text-white" : "text-white"
                                    )}
                                    style={{ 
                                       top: `${(session.startHour - 7) * 80}px`, 
                                       height: `${session.duration * 80}px`,
                                       backgroundColor: session.type === 'dark' ? undefined : (session.color || '#F26522')
                                    }}
                                 >
                                    <div className="flex justify-between items-start">
                                       <span className="text-[10px] font-bold leading-tight line-clamp-2">{session.title}</span>
                                       {session.type !== 'dark' && (
                                          <div className="bg-black/20 backdrop-blur-[1px] px-1 rounded-[2px] text-[8px] font-bold">
                                             {session.filled}
                                          </div>
                                       )}
                                       {session.icon && <div className="text-[8px] bg-white/20 rounded-full w-3 h-3 flex items-center justify-center">⚡</div>}
                                    </div>
                                    <div className="text-[9px] opacity-80 mt-1 truncate">{session.subtitle}</div>
                                 </div>
                              ))}
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
