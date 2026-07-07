import { Navigation, Battery, Video, AlertTriangle, Play, Pause, Camera } from 'lucide-react';
import { useState } from 'react';

const flightLogs = [
  { id: 1, date: 'Today, 08:00 AM', field: 'North Valley', status: 'Completed', anomalies: 2 },
  { id: 2, date: 'Yesterday, 09:30 AM', field: 'East Riverside', status: 'Completed', anomalies: 0 },
  { id: 3, date: 'Oct 15, 07:15 AM', field: 'Highland Terrace', status: 'Aborted', anomalies: 1 },
];

export default function DroneMonitoring() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Drone Fleet</h2>
          <p className="text-gray-500 mt-2 text-lg">Autonomous aerial surveillance and live feed.</p>
        </div>
        <button className="bg-brand text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-float hover:scale-105 transition-transform">
          <Navigation className="w-4 h-4" /> Deploy Drone
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Live Feed Container */}
        <div className="xl:col-span-2 bg-gray-900 rounded-3xl overflow-hidden shadow-soft relative min-h-[450px] border border-gray-800">
          <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586771107445-d3af9e15fa19?q=80&w=2000&auto=format&fit=crop')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-gray-900/40"></div>
          
          <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10">
            <div className="bg-red-500 text-white px-3 py-1 rounded-full font-bold text-xs flex items-center gap-2 shadow-lg animate-pulse">
              <span className="w-2 h-2 rounded-full bg-white"></span> LIVE
            </div>
            <div className="flex gap-3">
              <div className="bg-black/40 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-sm font-bold border border-white/10 flex items-center gap-2">
                <Battery className="w-4 h-4 text-green-400" /> 84%
              </div>
              <div className="bg-black/40 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-sm font-bold border border-white/10 flex items-center gap-2">
                <Video className="w-4 h-4 text-blue-400" /> 4K 60fps
              </div>
            </div>
          </div>

          {/* Target Reticle (Mock) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50 z-0">
             <div className="w-32 h-32 border border-brand/50 rounded-full flex items-center justify-center relative">
               <div className="absolute w-2 h-2 bg-brand rounded-full"></div>
               <div className="absolute top-0 w-px h-4 bg-brand"></div>
               <div className="absolute bottom-0 w-px h-4 bg-brand"></div>
               <div className="absolute left-0 h-px w-4 bg-brand"></div>
               <div className="absolute right-0 h-px w-4 bg-brand"></div>
             </div>
          </div>

          {/* Controls */}
          <div className="absolute bottom-6 left-6 right-6 flex justify-center z-10">
            <div className="bg-black/50 backdrop-blur-xl p-2 rounded-2xl border border-white/10 flex items-center gap-2 shadow-2xl">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 bg-brand text-white rounded-xl flex items-center justify-center hover:bg-brand-dark transition-colors"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
              </button>
              <button className="w-12 h-12 bg-white/10 text-white rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                <Camera className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Status & Logs */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 relative overflow-hidden">
             <div className="absolute right-0 top-0 w-32 h-32 bg-brand/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
             <h3 className="text-lg font-bold text-gray-900 mb-2 relative z-10">Drone DJI Agras T40</h3>
             <p className="text-sm text-gray-500 mb-4 relative z-10">Status: <span className="text-green-600 font-bold">Airborne</span></p>
             
             <div className="space-y-3 relative z-10">
               <div className="flex justify-between text-sm border-b border-gray-50 pb-2">
                 <span className="text-gray-500">Altitude</span>
                 <span className="font-bold text-gray-900">45 meters</span>
               </div>
               <div className="flex justify-between text-sm border-b border-gray-50 pb-2">
                 <span className="text-gray-500">Speed</span>
                 <span className="font-bold text-gray-900">12 m/s</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-gray-500">Tank Cap. (Sprayer)</span>
                 <span className="font-bold text-brand">78%</span>
               </div>
             </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Flight Logs</h3>
            <div className="space-y-4">
              {flightLogs.map(log => (
                <div key={log.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-brand/30 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-gray-400">{log.date}</span>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                      log.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                  <p className="font-bold text-gray-900 text-sm mb-2">{log.field}</p>
                  {log.anomalies > 0 ? (
                    <div className="flex items-center gap-1 text-xs font-bold text-orange-500 bg-orange-50 w-max px-2 py-1 rounded-lg">
                      <AlertTriangle className="w-3 h-3" /> {log.anomalies} Anomalies Found
                    </div>
                  ) : (
                    <div className="text-xs text-gray-500">Clear scan.</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
