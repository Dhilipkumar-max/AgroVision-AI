import { TestTube, Droplets, Leaf, FlaskConical, AlertTriangle, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const npkData = [
  { subject: 'Nitrogen (N)', A: 85, fullMark: 100 },
  { subject: 'Phosphorus (P)', A: 65, fullMark: 100 },
  { subject: 'Potassium (K)', A: 90, fullMark: 100 },
  { subject: 'Calcium (Ca)', A: 75, fullMark: 100 },
  { subject: 'Magnesium (Mg)', A: 60, fullMark: 100 },
  { subject: 'Sulfur (S)', A: 80, fullMark: 100 },
];

const phHistory = [
  { month: 'Jan', ph: 6.2 }, { month: 'Feb', ph: 6.3 }, { month: 'Mar', ph: 6.5 },
  { month: 'Apr', ph: 6.4 }, { month: 'May', ph: 6.7 }, { month: 'Jun', ph: 6.8 },
];

export default function SoilAnalysis() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Soil Analysis</h2>
          <p className="text-gray-500 mt-2 text-lg">Macronutrient profiles and pH balancing.</p>
        </div>
        <button className="bg-brand text-white px-5 py-2.5 rounded-xl font-bold shadow-float hover:scale-105 transition-transform">
          Request Lab Test
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* NPK Radar Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex flex-col items-center">
          <h3 className="text-lg font-bold text-gray-900 w-full mb-2">Nutrient Profile</h3>
          <p className="text-sm text-gray-500 w-full mb-4">Current N-P-K & Secondary levels</p>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={npkData}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 11, fontWeight: 600}} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Field A" dataKey="A" stroke="#22C55E" strokeWidth={3} fill="#22C55E" fillOpacity={0.4} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex flex-col justify-center">
            <div className="bg-amber-100 w-12 h-12 rounded-xl flex items-center justify-center text-amber-600 mb-4"><FlaskConical className="w-6 h-6" /></div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Soil pH Level</p>
            <p className="text-3xl font-black text-gray-900">6.8 <span className="text-sm text-green-500 font-bold">Optimal</span></p>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex flex-col justify-center">
            <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 mb-4"><Droplets className="w-6 h-6" /></div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Moisture (Depth)</p>
            <p className="text-3xl font-black text-gray-900">42%</p>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex flex-col justify-center">
            <div className="bg-brand/10 w-12 h-12 rounded-xl flex items-center justify-center text-brand mb-4"><Leaf className="w-6 h-6" /></div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Organic Matter</p>
            <p className="text-3xl font-black text-gray-900">4.5%</p>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 flex flex-col justify-center">
            <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center text-purple-600 mb-4"><TestTube className="w-6 h-6" /></div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Salinity (EC)</p>
            <p className="text-3xl font-black text-gray-900">1.2 <span className="text-sm font-medium text-gray-500">dS/m</span></p>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-gradient-to-br from-brand-dark to-brand rounded-3xl p-6 text-white shadow-float relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl transform translate-x-1/3 -translate-y-1/3"></div>
          <h3 className="text-lg font-bold mb-6 relative z-10">AI Fertilizer Rx</h3>
          
          <div className="space-y-4 relative z-10 flex-1">
             <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
               <div className="flex items-start gap-3">
                 <AlertTriangle className="w-5 h-5 text-yellow-300 mt-0.5 flex-shrink-0" />
                 <div>
                   <p className="font-bold text-sm">Phosphorus Deficiency</p>
                   <p className="text-xs text-brand-light mt-1">Levels at 65%. Apply 50kg/ha of DAP (Diammonium Phosphate) before next rain cycle.</p>
                 </div>
               </div>
             </div>
             <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
               <div className="flex items-start gap-3">
                 <AlertTriangle className="w-5 h-5 text-orange-300 mt-0.5 flex-shrink-0" />
                 <div>
                   <p className="font-bold text-sm">Magnesium Low</p>
                   <p className="text-xs text-brand-light mt-1">Consider Epsom salt foliar spray (2% solution) in Field B.</p>
                 </div>
               </div>
             </div>
          </div>
          
          <button className="mt-4 w-full bg-white text-brand-dark py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-gray-50 transition-colors">
            Order Supplies <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* pH History */}
      <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
         <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Historical pH Trend</h3>
            <p className="text-sm text-gray-500">6-Month tracking of soil acidity levels.</p>
         </div>
         <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={phHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis domain={[5, 8]} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)' }}
                  cursor={{fill: '#f8fafc'}}
                />
                <Bar dataKey="ph" fill="#16A34A" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
}
