import React from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  Play, 
  Pause, 
  Circle, 
  CheckCircle2, 
  ArrowUpRight,
  Monitor,
  MoreVertical,
  Timer,
  Users,
  Package
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { cn } from '../utils/cn';

const progressData = [
  { day: 'S', value: 10, active: false },
  { day: 'M', value: 25, active: false },
  { day: 'T', value: 20, active: false },
  { day: 'W', value: 15, active: false },
  { day: 'T', value: 35, active: false },
  { day: 'F', value: 30, active: true },
  { day: 'S', value: 10, active: false },
];

const schedule = [
  { time: '8:00 am', event: null },
  { time: '9:00 am', event: { title: 'Weekly Team Sync', desc: 'Discuss progress on projects', avatars: ['A', 'B', 'C'] } },
  { time: '10:00 am', event: null },
  { time: '11:00 am', event: { title: 'Onboarding Session', desc: 'Introduction for new hires', avatars: ['D', 'E'] } },
];

const onboardingTasks = [
  { id: 1, title: 'Interview', time: 'Sep 13, 08:30', status: 'completed' },
  { id: 2, title: 'Team Meeting', time: 'Sep 13, 10:30', status: 'completed' },
  { id: 3, title: 'Project Update', time: 'Sep 13, 13:00', status: 'pending' },
  { id: 4, title: 'Discuss Q3 Goals', time: 'Sep 13, 14:45', status: 'pending' },
  { id: 5, title: 'HR Policy Review', time: 'Sep 13, 16:30', status: 'pending' },
];

const StatBar = ({ label, value, color }: { label: string, value: string, color: string }) => (
  <div className="flex-1 space-y-2">
    <div className="flex justify-between text-xs font-medium text-surface-500">
      <span>{label}</span>
      <span>{value}</span>
    </div>
    <div className="h-6 w-full bg-surface-100 rounded-full overflow-hidden p-1">
      <div 
        className={cn("h-full rounded-full transition-all duration-1000", color)} 
        style={{ width: value }}
      ></div>
    </div>
  </div>
);

const AccordionItem = ({ title, content, icon: Icon, isOpen, onClick }: any) => (
  <div className="border-b border-surface-100/50 last:border-none">
    <button 
      onClick={onClick}
      className="w-full py-4 flex items-center justify-between text-sm font-semibold text-surface-900 hover:text-primary-600 transition-colors"
    >
      <div className="flex items-center gap-3">
        {Icon && <Icon size={18} className="text-surface-400" />}
        <span>{title}</span>
      </div>
      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden pb-4"
        >
          {content}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const DashboardPage = () => {
  const [openAccordion, setOpenAccordion] = React.useState<string | null>('devices');
  const [isTimerRunning, setIsTimerRunning] = React.useState(false);

  return (
    <div className="space-y-12">
      {/* Header Stats */}
      <div className="flex flex-col gap-10">
        <h1 className="text-5xl font-bold text-surface-900 dark:text-surface-50 tracking-tight">Welcome in, Paul</h1>
        
        <div className="flex flex-wrap items-end gap-12">
          <div className="flex-1 min-w-[300px] flex gap-4">
            <StatBar label="Interviews" value="15%" color="bg-surface-900 dark:bg-surface-50 opacity-90" />
            <StatBar label="Hired" value="15%" color="bg-[#fcc244]" />
            <div className="flex-1 space-y-2">
              <div className="flex justify-between text-xs font-medium text-surface-500">
                <span>Project time</span>
                <span>60%</span>
              </div>
              <div className="h-6 w-full bg-surface-100 rounded-full border border-surface-200 overflow-hidden relative">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_8px,rgba(255,255,255,1)_8px,rgba(255,255,255,1)_16px)] opacity-40"></div>
                <div className="h-full bg-white relative z-10" style={{ width: '60%' }}></div>
              </div>
            </div>
            <StatBar label="Output" value="10%" color="bg-[#ebebeb] border border-surface-200" />
          </div>

          <div className="flex items-center gap-12 pb-1">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-surface-100 flex items-center justify-center text-surface-400 border border-surface-200">
                <Users size={24} />
              </div>
              <div>
                <span className="text-4xl font-bold text-surface-900">78</span>
                <p className="text-xs font-medium text-surface-400">Employe</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-surface-100 flex items-center justify-center text-surface-400 border border-surface-200">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <span className="text-4xl font-bold text-surface-900">56</span>
                <p className="text-xs font-medium text-surface-400">Hirings</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#ebebeb] flex items-center justify-center text-surface-400 border border-surface-200">
                <Package size={24} />
              </div>
              <div>
                <span className="text-4xl font-bold text-surface-900">203</span>
                <p className="text-xs font-medium text-surface-400">Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Side: Accordion & Schedule */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
          <div className="grid grid-cols-12 gap-8">
            {/* Sidebar-ish Accordion Section */}
            <div className="col-span-12 md:col-span-4 space-y-4">
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden relative shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&h=800&auto=format&fit=crop" 
                  alt="Clara Dalton"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
                   <h3 className="text-xl font-bold text-white">Clara Dalton</h3>
                   <p className="text-xs text-white/70 font-medium">UX/UI Architect</p>
                   <div className="mt-4 flex items-center justify-between">
                      <div className="px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/20">
                         $2,200
                      </div>
                   </div>
                </div>
              </div>

              <div className="bg-white/50 backdrop-blur-sm rounded-[2rem] p-6 border border-white/20">
                <AccordionItem 
                  title="Pension contributions" 
                  isOpen={openAccordion === 'pension'} 
                  onClick={() => setOpenAccordion('pension')}
                />
                <AccordionItem 
                  title="Devices" 
                  isOpen={openAccordion === 'devices'} 
                  onClick={() => setOpenAccordion('devices')}
                  content={
                    <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-surface-100 shadow-sm relative">
                       <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                          <Monitor size={20} className="text-white" />
                       </div>
                       <div className="flex-1">
                          <p className="text-xs font-bold text-surface-900">MacBook Air</p>
                          <p className="text-[10px] text-surface-400">Version M2</p>
                       </div>
                       <MoreVertical size={16} className="text-surface-400" />
                    </div>
                  }
                />
                <AccordionItem 
                  title="Compensation Summary" 
                  isOpen={openAccordion === 'compensation'} 
                  onClick={() => setOpenAccordion('compensation')}
                />
                <AccordionItem 
                  title="Employee Benefits" 
                  isOpen={openAccordion === 'benefits'} 
                  onClick={() => setOpenAccordion('benefits')}
                />
              </div>
            </div>

            {/* Middle Section: Progress, Activity, Schedule */}
            <div className="col-span-12 md:col-span-8 space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[3rem] border border-surface-100 shadow-sm relative overflow-hidden group">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="text-lg font-bold text-surface-900">Progress</h4>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-3xl font-bold text-surface-900">6.1 h</span>
                        <span className="text-xs font-medium text-surface-500">Work Time this week</span>
                      </div>
                    </div>
                    <button className="p-2 rounded-full border border-surface-100 hover:bg-surface-50 transition-all">
                      <ArrowUpRight size={18} className="text-surface-900" />
                    </button>
                  </div>
                  
                  <div className="h-32 w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={progressData}>
                        <Bar 
                          dataKey="value" 
                          radius={[10, 10, 10, 10]}
                          barSize={12}
                        >
                          {progressData.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={entry.active ? '#fcc244' : '#1d1d1d'} 
                            />
                          ))}
                        </Bar>
                        <XAxis 
                          dataKey="day" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#a3a3a3', fontSize: 10, fontWeight: 600 }} 
                          dy={10}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Floating badge like in image */}
                  <div className="absolute top-[40%] right-8 px-3 py-1.5 bg-[#fcc244] rounded-full text-[10px] font-bold shadow-lg shadow-yellow-500/20 translate-y-[-50%]">
                    5h 23m
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[3rem] border border-surface-100 shadow-sm relative text-center">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-lg font-bold text-surface-900">Time tracker</h4>
                    <button className="p-2 rounded-full border border-surface-100 hover:bg-surface-50 transition-all">
                      <ArrowUpRight size={18} className="text-surface-900" />
                    </button>
                  </div>
                  
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="64" cy="64" r="58" stroke="#f4f4f4" strokeWidth="8" fill="transparent" />
                      <circle 
                        cx="64" cy="64" r="58" stroke="#fcc244" strokeWidth="8" fill="transparent" 
                        strokeDasharray="364.4" 
                        strokeDashoffset="100" 
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-surface-900">02:35</span>
                      <span className="text-[10px] font-medium text-surface-400 uppercase tracking-widest mt-1">Work Time</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    <button 
                      onClick={() => setIsTimerRunning(!isTimerRunning)}
                      className="w-10 h-10 rounded-full border border-surface-200 flex items-center justify-center text-surface-900 hover:bg-surface-100 transition-all"
                    >
                      {isTimerRunning ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
                    </button>
                    <button className="w-10 h-10 rounded-full bg-surface-900 flex items-center justify-center text-white shadow-lg shadow-black/20">
                      <Timer size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Schedule View */}
              <div className="bg-white p-8 rounded-[3rem] border border-surface-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div className="text-xs font-bold text-surface-400">August</div>
                  <div className="text-lg font-bold text-surface-900">September 2024</div>
                  <div className="text-xs font-bold text-surface-400">October</div>
                </div>

                <div className="flex justify-between mb-10 px-4">
                  {[
                    { day: 'Mon', num: '22' },
                    { day: 'Tue', num: '23' },
                    { day: 'Wed', num: '24' },
                    { day: 'Thu', num: '25' },
                    { day: 'Fri', num: '26' },
                    { day: 'Sat', num: '27' },
                  ].map((d) => (
                    <div key={d.num} className="flex flex-col items-center gap-1 group cursor-pointer">
                      <span className="text-[10px] font-bold text-surface-400 uppercase tracking-tighter transition-colors group-hover:text-primary-500">{d.day}</span>
                      <span className="text-base font-bold text-surface-500 group-hover:text-surface-900">{d.num}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-6 relative ml-16">
                  <div className="absolute left-[-16px] top-0 bottom-0 w-[1px] bg-surface-100"></div>
                  {schedule.map((slot) => (
                    <div key={slot.time} className="relative flex items-center gap-8">
                      <div className="absolute left-[-64px] text-[10px] font-bold text-surface-400 uppercase w-12 text-right">
                        {slot.time}
                      </div>
                      <div className="w-full">
                        {slot.event ? (
                          <div className={cn(
                            "p-5 rounded-2xl flex items-center justify-between shadow-sm border border-white/50",
                            slot.event.title === 'Weekly Team Sync' ? "bg-surface-900 text-white" : "bg-white text-surface-900"
                          )}>
                            <div>
                               <h5 className="text-sm font-bold">{slot.event.title}</h5>
                               <p className={cn("text-[10px] mt-1", slot.event.title === 'Weekly Team Sync' ? "text-white/60" : "text-surface-400")}>{slot.event.desc}</p>
                            </div>
                            <div className="flex -space-x-2">
                               {slot.event.avatars.map((a) => (
                                 <div key={a} className="w-7 h-7 rounded-full border-2 border-surface-900 bg-surface-100 flex items-center justify-center text-[10px] font-bold text-surface-400 overflow-hidden">
                                     <img src={`https://i.pravatar.cc/100?img=${Math.floor(Math.random() * 50)}`} alt="" />
                                 </div>
                               ))}
                            </div>
                          </div>
                        ) : (
                          <div className="h-px w-full bg-surface-100/50"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Onboarding & Tasks */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
           <div className="bg-white p-8 rounded-[3.5rem] border border-surface-100 shadow-sm">
              <div className="flex justify-between items-start mb-10">
                 <h4 className="text-xl font-bold text-surface-900">Onboarding</h4>
                 <span className="text-3xl font-bold text-surface-900">18%</span>
              </div>
              
              <div className="mb-6 space-y-2">
                 <div className="flex justify-between text-[10px] font-bold text-surface-400 uppercase tracking-widest px-1">
                    <span>30%</span>
                    <span>25%</span>
                    <span>0%</span>
                 </div>
                 <div className="h-10 w-full flex gap-1 rounded-2xl overflow-hidden p-1.5 bg-surface-50">
                    <div className="flex-[0.35] bg-[#fcc244] rounded-lg relative overflow-hidden flex items-center px-4">
                       <span className="text-[10px] font-bold text-surface-900 relative z-10">Task</span>
                       <div className="absolute inset-y-0 right-0 w-8 bg-white/20 skew-x-[20deg] translate-x-4"></div>
                    </div>
                    <div className="flex-[0.45] bg-surface-900 rounded-lg"></div>
                    <div className="flex-[0.20] bg-surface-300 rounded-lg"></div>
                 </div>
              </div>

              <div className="bg-surface-900 rounded-[2.5rem] mt-8 p-8 text-white">
                 <div className="flex items-center justify-between mb-8">
                    <h4 className="text-lg font-bold">Onboarding Task</h4>
                    <span className="text-3xl font-bold opacity-80">2/8</span>
                 </div>
                 
                 <div className="space-y-6">
                    {onboardingTasks.map((task) => (
                      <div key={task.id} className="flex items-center gap-4 group cursor-pointer">
                         <div className={cn(
                           "w-10 h-10 rounded-2xl flex items-center justify-center transition-all",
                           task.status === 'completed' ? "bg-white/10 text-white/40" : "bg-white text-surface-900"
                         )}>
                            <Circle size={14} className={cn(task.status === 'completed' && "fill-white/10")} />
                         </div>
                         <div className="flex-1">
                            <h5 className={cn("text-xs font-bold", task.status === 'completed' && "opacity-40")}>{task.title}</h5>
                            <p className="text-[10px] opacity-40 mt-0.5">{task.time}</p>
                         </div>
                         {task.status === 'completed' && (
                           <div className="w-5 h-5 rounded-full bg-[#fcc244] flex items-center justify-center text-surface-900">
                              <CheckCircle2 size={12} strokeWidth={3} />
                           </div>
                         )}
                         {task.status === 'pending' && (
                            <div className="w-5 h-5 rounded-full border border-white/20"></div>
                         )}
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
