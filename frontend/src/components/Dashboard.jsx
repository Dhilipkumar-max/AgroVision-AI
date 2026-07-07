import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Leaf, Droplets, Sprout, AlertTriangle, CloudRain, Wallet, MoveUpRight, ArrowRight, ShieldCheck, ThermometerSun, Database, LineChart as LineChartIcon, ScanEye } from 'lucide-react';

// Mock Data for Charts
const healthData = [
  { name: 'Mon', health: 85 }, { name: 'Tue', health: 86 }, { name: 'Wed', health: 88 },
  { name: 'Thu', health: 89 }, { name: 'Fri', health: 91 }, { name: 'Sat', health: 92 }, { name: 'Sun', health: 92 }
];

const yieldData = [
  { month: 'Jan', tons: 45 }, { month: 'Feb', tons: 52 }, { month: 'Mar', tons: 48 },
  { month: 'Apr', tons: 61 }, { month: 'May', tons: 65 }, { month: 'Jun', tons: 72 }
];

const waterData = [
  { day: '1', usage: 120 }, { day: '2', usage: 135 }, { day: '3', usage: 110 },
  { day: '4', usage: 140 }, { day: '5', usage: 130 }, { day: '6', usage: 125 }
];

export default function Dashboard({ setCurrentView }) {

  const MetricCard = ({ title, value, subtitle, icon: Icon, trend, colorClass }) => (
    <div className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100 hover:shadow-float hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10 group-hover:scale-110 transition-transform`}>
          <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
        </div>
        {trend && (
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${trend.startsWith('+') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-gray-500 text-sm font-semibold mb-1">{title}</h3>
        <div className="text-3xl font-extrabold text-gray-900 tracking-tight">{value}</div>
        {subtitle && <p className="text-xs text-gray-400 mt-2 font-medium">{subtitle}</p>}
      </div>
    </div>
  );

  return (
    <div className="space-y-8 pb-12">

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-dark to-brand rounded-3xl p-8 text-white shadow-float relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold mb-2">Good morning, Nishal! </h2>
            <p className="text-brand-light/90 text-sm max-w-xl">Your farm is operating at 92% optimal health today. We detected a slight humidity risk in Field A. Your AI analysis suggests applying Neem Oil.</p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4">
            <button onClick={() => setCurrentView('scanner')} className="bg-white text-brand-dark px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <ScanEye className="w-5 h-5" /> Run AI Scan
            </button>
          </div>
        </div>
      </div>

      {/* 10+ Metric Cards Grid (Premium Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Overall Farm Health" value="92%" subtitle="Based on 45 active sensors" icon={ShieldCheck} trend="+2.4%" colorClass="bg-green-500" />
        <MetricCard title="Today's AI Scans" value="14" subtitle="3 anomalies detected" icon={ScanEye} trend="+5" colorClass="bg-blue-500" />
        <MetricCard title="Weather Risk" value="Medium" subtitle="85% humidity expected" icon={CloudRain} trend="Warning" colorClass="bg-orange-500" />
        <MetricCard title="Active Treatments" value="3" subtitle="Neem oil scheduled today" icon={AlertTriangle} colorClass="bg-red-500" />

        <MetricCard title="Estimated Yield" value="72 Tons" subtitle="Projected harvest for Q4" icon={Sprout} trend="+12%" colorClass="bg-emerald-500" />
        <MetricCard title="Water Usage" value="1.2k L" subtitle="Saved 300L using AI schedule" icon={Droplets} trend="-15%" colorClass="bg-cyan-500" />
        <MetricCard title="Soil Moisture" value="68%" subtitle="Optimal range (60-70%)" icon={ThermometerSun} colorClass="bg-amber-500" />
        <MetricCard title="Profit Estimation" value="$32,450" subtitle="Based on live market rates" icon={Wallet} trend="+$4.2k" colorClass="bg-indigo-500" />
      </div>

      {/* Advanced Recharts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Yield Area Chart */}
        <div className="xl:col-span-2 bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Yield Prediction Forecast</h3>
              <p className="text-sm text-gray-500">Historical performance vs AI projection</p>
            </div>
            <button className="text-brand hover:text-brand-dark flex items-center text-sm font-semibold transition-colors">
              View Report <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={yieldData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="tons" stroke="#22C55E" strokeWidth={3} fillOpacity={1} fill="url(#colorYield)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Health Trend Line Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex flex-col">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Crop Health Index</h3>
            <p className="text-sm text-gray-500">Real-time vitality tracking</p>
          </div>
          <div className="flex-1 min-h-[250px] w-full relative">
            {/* Large background number */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <span className="text-8xl font-black text-brand">92</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={healthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }}
                />
                <Line type="monotone" dataKey="health" stroke="#16A34A" strokeWidth={4} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6, fill: '#16A34A' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    </div>
  );
}
