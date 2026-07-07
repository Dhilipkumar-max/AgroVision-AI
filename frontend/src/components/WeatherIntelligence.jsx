import { useState } from 'react';
import { CloudRain, Sun, Wind, Droplets, Thermometer, CloudLightning, Map, ArrowRight, Cloud, CloudFog } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data
const hourlyForecast = [
  { time: '08:00', temp: 24, rainChance: 10 },
  { time: '12:00', temp: 28, rainChance: 20 },
  { time: '16:00', temp: 27, rainChance: 60 },
  { time: '20:00', temp: 22, rainChance: 80 },
  { time: '00:00', temp: 19, rainChance: 30 },
  { time: '04:00', temp: 18, rainChance: 10 },
];

const weeklyForecast = [
  { day: 'Mon', high: 28, low: 18, icon: Sun },
  { day: 'Tue', high: 29, low: 19, icon: Cloud },
  { day: 'Wed', high: 25, low: 16, icon: CloudRain },
  { day: 'Thu', high: 22, low: 15, icon: CloudLightning },
  { day: 'Fri', high: 24, low: 14, icon: CloudFog },
  { day: 'Sat', high: 26, low: 16, icon: Sun },
  { day: 'Sun', high: 27, low: 17, icon: Sun },
];

export default function WeatherIntelligence() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Weather Intelligence</h2>
          <p className="text-gray-500 mt-2 text-lg">Hyper-local microclimate tracking and predictive risk models.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
          <Map className="w-5 h-5 text-brand" />
          <span className="font-semibold text-gray-700">North Valley Estate</span>
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        </div>
      </div>

      {/* Main Current Weather Card */}
      <div className="bg-gradient-to-br from-blue-900 to-brand-dark rounded-3xl p-8 text-white shadow-float relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="bg-white/20 p-6 rounded-3xl backdrop-blur-md">
              <Sun className="w-20 h-20 text-yellow-300" />
            </div>
            <div>
              <div className="text-7xl font-black tracking-tighter">28°<span className="text-4xl text-blue-200">C</span></div>
              <p className="text-blue-100 text-xl font-medium mt-2">Mostly Sunny</p>
              <p className="text-blue-200/80 text-sm mt-1">Feels like 31°C</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-x-12 gap-y-6 bg-black/20 p-8 rounded-3xl backdrop-blur-sm border border-white/10 w-full md:w-auto">
            <div>
              <p className="text-blue-200/80 text-xs font-bold uppercase tracking-wider mb-1">Humidity</p>
              <p className="text-2xl font-bold flex items-center gap-2"><Droplets className="w-5 h-5 text-blue-300" /> 64%</p>
            </div>
            <div>
              <p className="text-blue-200/80 text-xs font-bold uppercase tracking-wider mb-1">Wind Speed</p>
              <p className="text-2xl font-bold flex items-center gap-2"><Wind className="w-5 h-5 text-gray-300" /> 12 km/h</p>
            </div>
            <div>
              <p className="text-blue-200/80 text-xs font-bold uppercase tracking-wider mb-1">Precipitation</p>
              <p className="text-2xl font-bold flex items-center gap-2"><CloudRain className="w-5 h-5 text-blue-300" /> 0 mm</p>
            </div>
            <div>
              <p className="text-blue-200/80 text-xs font-bold uppercase tracking-wider mb-1">UV Index</p>
              <p className="text-2xl font-bold flex items-center gap-2"><Sun className="w-5 h-5 text-yellow-300" /> 7 (High)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly Forecast */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
          <div className="mb-6 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Today's Temperature</h3>
            <button className="text-brand text-sm font-semibold hover:underline">View Radar</button>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="temp" stroke="#F59E0B" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" name="Temp (°C)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Agronomy Insights */}
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-3xl border border-orange-100 shadow-sm flex flex-col">
          <div className="mb-6 flex items-center gap-3">
             <div className="bg-orange-500 p-2 rounded-xl text-white shadow-lg shadow-orange-500/30">
               <Thermometer className="w-5 h-5" />
             </div>
             <h3 className="text-lg font-bold text-gray-900">AI Agronomy Impact</h3>
          </div>
          <div className="space-y-4 flex-1">
             <div className="bg-white/60 p-4 rounded-2xl">
               <p className="text-sm font-bold text-gray-800 mb-1">Spraying Conditions</p>
               <p className="text-xs text-gray-600">Optimal between 08:00 and 11:00 today. High winds expected in afternoon.</p>
             </div>
             <div className="bg-white/60 p-4 rounded-2xl">
               <p className="text-sm font-bold text-red-600 mb-1">Disease Risk: High</p>
               <p className="text-xs text-gray-600">Upcoming rain and current heat increases blight risk for Tomatoes. Consider preventative spray.</p>
             </div>
             <div className="bg-white/60 p-4 rounded-2xl">
               <p className="text-sm font-bold text-gray-800 mb-1">Irrigation Advice</p>
               <p className="text-xs text-gray-600">Skip scheduled watering today; 60% chance of heavy rain tomorrow.</p>
             </div>
          </div>
        </div>
      </div>

      {/* 7-Day Forecast */}
      <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
         <h3 className="text-lg font-bold text-gray-900 mb-6">7-Day Outlook</h3>
         <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
           {weeklyForecast.map((day, i) => {
             const Icon = day.icon;
             return (
               <div key={i} className="flex flex-col items-center p-4 rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                 <span className="text-sm font-bold text-gray-500 mb-3">{day.day}</span>
                 <Icon className={`w-8 h-8 mb-4 ${day.icon === Sun ? 'text-yellow-400' : 'text-blue-400'}`} />
                 <div className="flex gap-3 text-sm font-bold">
                   <span className="text-gray-900">{day.high}°</span>
                   <span className="text-gray-400">{day.low}°</span>
                 </div>
               </div>
             )
           })}
         </div>
      </div>

    </div>
  );
}
