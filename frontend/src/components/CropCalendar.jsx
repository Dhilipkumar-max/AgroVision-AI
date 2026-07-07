import { Calendar, ChevronLeft, ChevronRight, Sprout, Tractor, Scissors, Droplets } from 'lucide-react';

const events = [
  { date: 'Oct 12', title: 'Prepare Soil Field A', type: 'prep', icon: Tractor, status: 'completed' },
  { date: 'Oct 15', title: 'Sow Tomato Seeds', type: 'plant', icon: Sprout, status: 'completed' },
  { date: 'Nov 02', title: 'Apply NPK Fertilizer', type: 'care', icon: Droplets, status: 'upcoming' },
  { date: 'Dec 20', title: 'First Harvest', type: 'harvest', icon: Scissors, status: 'upcoming' },
];

export default function CropCalendar() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Crop Calendar</h2>
          <p className="text-gray-500 mt-2 text-lg">Lifecycle planning and task scheduling.</p>
        </div>
        <button className="bg-brand text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-float hover:scale-105 transition-transform">
          + Add Event
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar View Placeholder */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-soft border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-gray-900">October 2026</h3>
            <div className="flex gap-2">
              <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"><ChevronLeft className="w-5 h-5 text-gray-600" /></button>
              <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"><ChevronRight className="w-5 h-5 text-gray-600" /></button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-4 mb-4 text-center">
             {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
               <div key={d} className="text-xs font-bold text-gray-400 uppercase tracking-wider">{d}</div>
             ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2 md:gap-4">
             {/* Mock Days */}
             {Array.from({length: 31}).map((_, i) => (
               <div key={i} className={`aspect-square rounded-2xl flex flex-col p-2 border border-gray-50 hover:border-brand/30 transition-colors cursor-pointer ${i === 14 ? 'bg-brand/5 border-brand/50' : 'bg-white'}`}>
                 <span className={`text-sm font-bold ${i === 14 ? 'text-brand' : 'text-gray-700'}`}>{i + 1}</span>
                 {i === 11 && <div className="mt-auto w-full h-1.5 bg-blue-400 rounded-full"></div>}
                 {i === 14 && <div className="mt-auto w-full h-1.5 bg-green-500 rounded-full"></div>}
                 {i === 28 && <div className="mt-auto w-full h-1.5 bg-amber-400 rounded-full"></div>}
               </div>
             ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
           <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
             <Calendar className="w-5 h-5 text-gray-400" /> Key Milestones
           </h3>
           <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
             {events.map((ev, i) => {
               const Icon = ev.icon;
               return (
                 <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                   <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-gray-50 bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                     <Icon className={`w-4 h-4 ${ev.status === 'completed' ? 'text-green-500' : 'text-brand'}`} />
                   </div>
                   <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                     <div className="flex justify-between items-center mb-1">
                       <span className="text-xs font-bold text-gray-400">{ev.date}</span>
                       {ev.status === 'completed' && <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Done</span>}
                     </div>
                     <p className={`font-bold text-sm ${ev.status === 'completed' ? 'text-gray-500 line-through decoration-gray-300' : 'text-gray-900'}`}>{ev.title}</p>
                   </div>
                 </div>
               )
             })}
           </div>
        </div>
      </div>
    </div>
  );
}
