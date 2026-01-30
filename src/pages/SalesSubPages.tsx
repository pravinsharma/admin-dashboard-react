import { 
  DollarSign, 
  Download, 
  Calendar as CalendarIcon, 
  Clock, 
  Star, 
  MoreHorizontal, 
  ChevronLeft, 
  ChevronRight,
  ThumbsUp
} from 'lucide-react';
import { cn } from '../utils/cn';

// StorePage -> Salary Page
export const StorePage = () => {
  const payroll = [
    { id: 'P001', employee: 'Sarah Connor', role: 'Product Designer', amount: '$4,200', status: 'Paid', date: 'Oct 01' },
    { id: 'P002', employee: 'John Smith', role: 'Frontend Dev', amount: '$3,800', status: 'Processing', date: 'Oct 01' },
    { id: 'P003', employee: 'Emily Blunt', role: 'Marketing Lead', amount: '$4,500', status: 'Paid', date: 'Oct 01' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-4xl font-bold text-surface-900 tracking-tight">Salary</h1>
           <p className="text-surface-500 text-sm font-medium">Payroll history and upcoming payments.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-brand-yellow text-surface-900 rounded-2xl text-sm font-bold shadow-lg shadow-brand-yellow/20 hover:bg-[#eab308] transition-all">
          <DollarSign size={18} /> Run Payroll
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-surface-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden">
            <h3 className="font-bold text-lg mb-8 relative z-10">Total Payroll Cost</h3>
            <div className="text-5xl font-bold mb-2 relative z-10">$142,500</div>
            <p className="opacity-60 text-sm font-medium relative z-10">October 2024</p>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-12 -translate-y-12"></div>
         </div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-surface-100 shadow-sm flex flex-col justify-between">
            <div>
               <h3 className="font-bold text-surface-900 text-lg mb-1">Next Payment</h3>
               <p className="text-surface-400 text-sm font-medium">Scheduled for November 1st</p>
            </div>
            <div className="w-full bg-surface-50 h-3 rounded-full overflow-hidden">
               <div className="bg-brand-yellow h-full w-[70%] rounded-full"></div>
            </div>
         </div>
      </div>

      <div className="bg-white p-2 rounded-[2.5rem] border border-surface-100 shadow-sm">
         <table className="w-full text-left">
            <thead>
               <tr className="text-[10px] font-bold text-surface-400 uppercase tracking-widest border-b border-surface-50">
                  <th className="px-8 py-5">Employee</th>
                  <th className="px-8 py-5">Role</th>
                  <th className="px-8 py-5">Amount</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Invoice</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-surface-50">
               {payroll.map((p) => (
                  <tr key={p.id} className="group hover:bg-surface-50/50 transition-colors">
                     <td className="px-8 py-5 font-bold text-surface-900">{p.employee}</td>
                     <td className="px-8 py-5 text-sm font-medium text-surface-500">{p.role}</td>
                     <td className="px-8 py-5 font-bold text-surface-900">{p.amount}</td>
                     <td className="px-8 py-5">
                        <span className={cn(
                           "px-3 py-1 rounded-full text-[10px] font-bold",
                           p.status === 'Paid' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                        )}>{p.status}</span>
                     </td>
                     <td className="px-8 py-5 text-right">
                        <button className="p-2 hover:bg-surface-100 rounded-lg text-surface-400 hover:text-surface-900 transition-colors">
                           <Download size={18} />
                        </button>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
};

// DiscountsPage -> Calendar Page
export const DiscountsPage = () => {
  const events = [
     { day: 'Mon', date: '21', title: 'Design Sprint', time: '10:00 - 16:00', type: 'Work' },
     { day: 'Tue', date: '22', title: 'Client Meeting', time: '14:00 - 15:00', type: 'External' },
     { day: 'Wed', date: '23', title: 'Team Lunch', time: '12:30 - 14:00', type: 'Social' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-4xl font-bold text-surface-900 tracking-tight">Calendar</h1>
           <p className="text-surface-500 text-sm font-medium">Team schedule and events.</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-surface-200">
           <button className="p-2 hover:bg-surface-50 rounded-xl"><ChevronLeft size={18} /></button>
           <span className="text-sm font-bold px-2">October 2024</span>
           <button className="p-2 hover:bg-surface-50 rounded-xl"><ChevronRight size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-4">
            {events.map((evt) => (
               <div key={evt.date} className="bg-white p-6 rounded-[2.5rem] border border-surface-100 shadow-sm flex items-center gap-6 group hover:border-brand-yellow/50 transition-colors">
                  <div className="flex flex-col items-center justify-center min-w-[4rem] px-4 py-3 bg-surface-50 rounded-2xl group-hover:bg-brand-yellow group-hover:text-surface-900 transition-colors">
                     <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">{evt.day}</span>
                     <span className="text-2xl font-bold">{evt.date}</span>
                  </div>
                  <div className="flex-1">
                     <h3 className="text-lg font-bold text-surface-900">{evt.title}</h3>
                     <div className="flex items-center gap-4 mt-1">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-surface-500">
                           <Clock size={14} /> {evt.time}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-surface-100 text-[10px] font-bold uppercase text-surface-500">{evt.type}</span>
                     </div>
                  </div>
                  <button className="p-2 rounded-full border border-surface-100 hover:bg-surface-50">
                     <MoreHorizontal size={18} />
                  </button>
               </div>
            ))}
         </div>
         
         <div className="bg-[#fcc244] p-8 rounded-[2.5rem] text-surface-900 flex flex-col justify-between min-h-[300px]">
            <div>
               <h3 className="font-bold text-2xl mb-2">Upcoming Holiday</h3>
               <p className="opacity-80 font-medium">Thanksgiving Day</p>
               <p className="text-4xl font-bold mt-4">Nov 28</p>
            </div>
            <div className="flex -space-x-3">
               {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#fcc244] bg-white flex items-center justify-center font-bold text-xs shadow-sm">
                     +{i}
                  </div>
               ))}
               <div className="w-10 h-10 rounded-full border-2 border-[#fcc244] bg-surface-900 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                  All
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

// ShipmentsPage -> Reviews Page
export const ShipmentsPage = () => {
  const reviews = [
    { id: 1, author: 'Mike Ross', role: 'Developer', rating: 5, text: 'Great onboarding process! Everything was very clear.', date: '2 days ago' },
    { id: 2, author: 'Rachel Zane', role: 'Paralegal', rating: 4, text: 'Love the new office vibe, but need better coffee.', date: '1 week ago' },
    { id: 3, author: 'Harvey Specter', role: 'Partner', rating: 5, text: 'Exceptional performance this quarter.', date: '2 weeks ago' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-4xl font-bold text-surface-900 tracking-tight">Reviews</h1>
           <p className="text-surface-500 text-sm font-medium">Employee feedback and performance reviews.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {reviews.map((rev) => (
            <div key={rev.id} className="bg-white p-8 rounded-[2.5rem] border border-surface-100 shadow-sm hover:shadow-lg transition-all flex flex-col">
               <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-1">
                     {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className={cn("fill-current", i < rev.rating ? "text-brand-yellow" : "text-surface-200")} />
                     ))}
                  </div>
                  <span className="text-[10px] font-bold text-surface-400">{rev.date}</span>
               </div>
               
               <p className="text-surface-600 font-medium leading-relaxed mb-6 flex-1">"{rev.text}"</p>
               
               <div className="flex items-center gap-3 pt-6 border-t border-surface-50">
                  <div className="w-10 h-10 rounded-full bg-surface-900 text-white flex items-center justify-center font-bold text-sm">
                     {rev.author.charAt(0)}
                  </div>
                  <div>
                     <h4 className="text-sm font-bold text-surface-900">{rev.author}</h4>
                     <p className="text-xs text-surface-400 font-medium">{rev.role}</p>
                  </div>
                  <button className="ml-auto p-2 text-surface-300 hover:text-emerald-500 transition-colors">
                     <ThumbsUp size={18} />
                  </button>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};
