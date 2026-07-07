import { FileText, Download, Share2, Search, Filter } from 'lucide-react';

const reports = [
  { id: 1, name: 'Q3 Financial Summary', type: 'Financial', date: 'Oct 01, 2026', size: '2.4 MB' },
  { id: 2, name: 'North Valley - Soil Analysis', type: 'Agronomy', date: 'Sep 28, 2026', size: '1.1 MB' },
  { id: 3, name: 'Monthly Drone Survey (Sep)', type: 'Surveillance', date: 'Sep 25, 2026', size: '15.8 MB' },
  { id: 4, name: 'Water Usage & Conservation', type: 'Irrigation', date: 'Sep 15, 2026', size: '3.2 MB' },
  { id: 5, name: 'Pest Risk Assessment', type: 'Agronomy', date: 'Sep 10, 2026', size: '1.8 MB' },
  { id: 6, name: 'Harvest Projection - Tomatoes', type: 'Yield', date: 'Sep 01, 2026', size: '1.5 MB' },
];

export default function Reports() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Reports & Documents</h2>
          <p className="text-gray-500 mt-2 text-lg">Auto-generated insights, compliance, and financial reports.</p>
        </div>
        <button className="bg-brand text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-float hover:scale-105 transition-transform">
          Generate Custom Report
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-soft border border-gray-100 overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search reports by name or date..." 
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all text-sm"
            />
          </div>
          <button className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-semibold text-sm px-4 py-2 bg-white border border-gray-200 rounded-xl w-full sm:w-auto justify-center">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>

        {/* List */}
        <div className="divide-y divide-gray-50">
          {reports.map((report) => (
            <div key={report.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50 transition-colors group">
              <div className="flex items-start gap-4">
                 <div className="bg-brand/10 p-3 rounded-2xl text-brand shrink-0">
                   <FileText className="w-6 h-6" />
                 </div>
                 <div>
                   <h4 className="text-gray-900 font-bold">{report.name}</h4>
                   <div className="flex items-center gap-3 mt-1">
                     <span className="text-xs font-bold text-gray-400">{report.date}</span>
                     <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                     <span className="text-xs font-bold text-gray-500">{report.type}</span>
                     <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                     <span className="text-xs font-bold text-gray-400">{report.size}</span>
                   </div>
                 </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                 <button className="flex-1 sm:flex-none flex justify-center items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm">
                   <Share2 className="w-4 h-4" /> <span className="sm:hidden">Share</span>
                 </button>
                 <button className="flex-1 sm:flex-none flex justify-center items-center gap-2 bg-brand text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-brand-dark transition-colors">
                   <Download className="w-4 h-4" /> Download
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
