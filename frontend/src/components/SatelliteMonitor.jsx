import { Satellite, Map as MapIcon, Image as ImageIcon, Activity, RefreshCw } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ndviData = [
  { week: 'W1', ndvi: 0.4 }, { week: 'W2', ndvi: 0.45 }, { week: 'W3', ndvi: 0.52 },
  { week: 'W4', ndvi: 0.58 }, { week: 'W5', ndvi: 0.65 }, { week: 'W6', ndvi: 0.72 },
];

export default function SatelliteMonitor() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Satellite Monitor</h2>
          <p className="text-gray-500 mt-2 text-lg">Multi-spectral orbital imagery and NDVI analysis.</p>
        </div>
        <button className="bg-brand text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-float hover:scale-105 transition-transform">
          <RefreshCw className="w-4 h-4" /> Sync Latest Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Imagery Viewer Placeholder */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-soft border border-gray-100 overflow-hidden relative min-h-[400px] group">
          <div className="absolute inset-0 bg-gray-900 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-90"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark/80 to-transparent mix-blend-multiply"></div>
          
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
            <div className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-lg font-mono text-sm shadow-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> REC: Sentinel-2A
            </div>
            <div className="flex gap-2">
              <button className="bg-white/90 hover:bg-white text-gray-900 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm transition-colors">NDVI</button>
              <button className="bg-white/20 hover:bg-white/40 text-white backdrop-blur-md px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm transition-colors">RGB</button>
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center z-0 opacity-50 group-hover:scale-105 transition-transform duration-1000">
            <MapIcon className="w-48 h-48 text-white/20" />
          </div>

          <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-4 text-white border border-white/20">
            <div className="flex justify-between items-center">
              <div>
                 <p className="text-xs text-blue-200 font-bold uppercase tracking-wider">Coordinates</p>
                 <p className="font-mono text-sm">34.0522° N, 118.2437° W</p>
              </div>
              <div className="text-right">
                 <p className="text-xs text-blue-200 font-bold uppercase tracking-wider">Resolution</p>
                 <p className="font-mono text-sm">10m / pixel</p>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-2xl text-green-600"><Activity className="w-8 h-8" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Avg NDVI Score</p>
              <p className="text-3xl font-black text-gray-900">0.72</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex items-center gap-4">
            <div className="bg-blue-100 p-4 rounded-2xl text-blue-600"><ImageIcon className="w-8 h-8" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Cloud Cover</p>
              <p className="text-3xl font-black text-gray-900">12%</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex items-center gap-4">
            <div className="bg-brand/10 p-4 rounded-2xl text-brand"><Satellite className="w-8 h-8" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Next Pass</p>
              <p className="text-2xl font-black text-gray-900">in 14 hrs</p>
            </div>
          </div>
        </div>
      </div>

      {/* NDVI Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
         <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Vegetation Vigor Trend (NDVI)</h3>
            <p className="text-sm text-gray-500">Historical canopy health over the last 6 weeks.</p>
         </div>
         <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ndviData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorNdvi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }}
                />
                <Area type="monotone" dataKey="ndvi" stroke="#10B981" strokeWidth={4} fillOpacity={1} fill="url(#colorNdvi)" />
              </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
}
