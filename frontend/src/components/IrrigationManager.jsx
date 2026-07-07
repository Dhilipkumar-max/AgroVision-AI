import { useState } from 'react';
import { Droplets, Settings2, Power, CloudRain, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const usageData = [
  { day: 'Mon', liters: 1200 }, { day: 'Tue', liters: 1350 }, { day: 'Wed', liters: 1100 },
  { day: 'Thu', liters: 1400 }, { day: 'Fri', liters: 1300 }, { day: 'Sat', liters: 1250 }, { day: 'Sun', liters: 1450 }
];

export default function IrrigationManager() {
  const [valves, setValves] = useState([
    { id: 1, name: 'Field A (Tomatoes)', active: true, moisture: 68 },
    { id: 2, name: 'Field B (Paddy)', active: false, moisture: 85 },
    { id: 3, name: 'Orchard (Apples)', active: true, moisture: 62 },
  ]);

  const toggleValve = (id) => {
    setValves(valves.map(v => v.id === id ? { ...v, active: !v.active } : v));
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Irrigation Manager</h2>
          <p className="text-gray-500 mt-2 text-lg">Smart water control and consumption analytics.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl text-blue-700 font-bold border border-blue-100">
             <CloudRain className="w-5 h-5" /> Auto-skip active (Rain forecast)
          </div>
          <button className="bg-gray-900 text-white p-3 rounded-xl shadow-float hover:scale-105 transition-transform">
             <Settings2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Valve Controls */}
        <div className="lg:col-span-5 space-y-6">
           <h3 className="text-xl font-bold text-gray-900">Active Zones</h3>
           {valves.map(valve => (
             <div key={valve.id} className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex items-center justify-between group hover:border-brand/30 transition-colors">
               <div className="flex items-center gap-4">
                 <div className={`p-3 rounded-xl transition-colors ${valve.active ? 'bg-blue-500 shadow-lg shadow-blue-500/30' : 'bg-gray-100'}`}>
                   <Droplets className={`w-6 h-6 ${valve.active ? 'text-white' : 'text-gray-400'}`} />
                 </div>
                 <div>
                   <h4 className="font-bold text-gray-900">{valve.name}</h4>
                   <p className="text-xs text-gray-500 font-medium mt-1">Moisture: <span className={valve.moisture < 65 ? 'text-orange-500' : 'text-green-500'}>{valve.moisture}%</span></p>
                 </div>
               </div>
               
               <button 
                 onClick={() => toggleValve(valve.id)}
                 className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${valve.active ? 'bg-blue-500' : 'bg-gray-200'}`}
               >
                 <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${valve.active ? 'translate-x-6' : 'translate-x-1'}`} />
               </button>
             </div>
           ))}

           <div className="bg-gradient-to-br from-brand to-brand-dark p-6 rounded-3xl text-white shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-xl transform translate-x-1/2 -translate-y-1/2"></div>
             <div className="flex items-start gap-4 relative z-10">
               <Clock className="w-8 h-8 text-white/80" />
               <div>
                 <h4 className="font-bold text-lg mb-1">AI Smart Schedule</h4>
                 <p className="text-sm text-white/80 mb-4">Watering optimized for 04:00 AM to minimize evaporation loss.</p>
                 <button className="bg-white text-brand-dark px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-gray-50 transition-colors">Edit Schedule</button>
               </div>
             </div>
           </div>
        </div>

        {/* Analytics & History */}
        <div className="lg:col-span-7 space-y-6">
           <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
             <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Water Consumption</h3>
                  <p className="text-sm text-gray-500">Weekly usage vs AI optimal target</p>
                </div>
                <div className="bg-green-50 text-green-700 px-3 py-1 rounded-lg text-xs font-bold border border-green-100">
                  -12% vs last week
                </div>
             </div>
             
             <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={usageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }}
                      itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="liters" stroke="#3B82F6" strokeWidth={4} fillOpacity={1} fill="url(#colorWater)" name="Liters" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
