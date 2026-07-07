import { BarChart3, TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Line } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 12000, expenses: 8000 },
  { month: 'Feb', revenue: 19000, expenses: 9000 },
  { month: 'Mar', revenue: 15000, expenses: 8500 },
  { month: 'Apr', revenue: 22000, expenses: 10000 },
  { month: 'May', revenue: 28000, expenses: 11000 },
  { month: 'Jun', revenue: 35000, expenses: 12000 },
];

const yieldComparison = [
  { crop: 'Tomatoes', '2025': 45, '2026': 52 },
  { crop: 'Paddy', '2025': 120, '2026': 145 },
  { crop: 'Sugarcane', '2025': 80, '2026': 95 },
  { crop: 'Apples', '2025': 30, '2026': 28 },
];

export default function Analytics() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Farm Analytics</h2>
          <p className="text-gray-500 mt-2 text-lg">Financial performance and historical yield data.</p>
        </div>
        <div className="flex bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
           <button className="px-4 py-2 text-sm font-bold bg-brand text-white">YTD</button>
           <button className="px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50">1Y</button>
           <button className="px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50">All Time</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Total Revenue</p>
            <p className="text-3xl font-black text-gray-900">$131,000</p>
          </div>
          <div className="bg-green-100 p-4 rounded-2xl text-green-600"><TrendingUp className="w-8 h-8" /></div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Total Expenses</p>
            <p className="text-3xl font-black text-gray-900">$58,500</p>
          </div>
          <div className="bg-red-100 p-4 rounded-2xl text-red-600"><TrendingDown className="w-8 h-8" /></div>
        </div>
        <div className="bg-gradient-to-br from-brand-dark to-brand p-6 rounded-3xl shadow-float text-white flex items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10">
            <p className="text-xs text-brand-light font-bold uppercase tracking-wider mb-1">Net Profit</p>
            <p className="text-3xl font-black">$72,500</p>
          </div>
          <div className="bg-white/20 p-4 rounded-2xl text-white backdrop-blur-md relative z-10"><Wallet className="w-8 h-8" /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue vs Expenses */}
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
           <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900">Financial Overview</h3>
              <p className="text-sm text-gray-500">Revenue vs Operational Expenses</p>
           </div>
           <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }} />
                  <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} barSize={20} name="Revenue ($)" />
                  <Bar dataKey="expenses" fill="#EF4444" radius={[4, 4, 0, 0]} barSize={20} name="Expenses ($)" />
                  <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Yield Comparison */}
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
           <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900">Yield Comparison (Tons)</h3>
              <p className="text-sm text-gray-500">2025 Actual vs 2026 Projected</p>
           </div>
           <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yieldComparison} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="crop" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }} />
                  <Bar dataKey="2025" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={24} name="2025" />
                  <Bar dataKey="2026" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={24} name="2026 (Proj)" />
                </BarChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
}
