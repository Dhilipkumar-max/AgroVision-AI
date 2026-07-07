import { PackageSearch, AlertTriangle, Plus, Search, Filter, ShoppingCart } from 'lucide-react';

const inventoryItems = [
  { id: 1, name: 'Tomato Seeds (Roma)', category: 'Seeds', stock: 45, unit: 'kg', status: 'Optimal', location: 'Warehouse A' },
  { id: 2, name: 'NPK 15-15-15', category: 'Fertilizer', stock: 120, unit: 'bags', status: 'Optimal', location: 'Warehouse B' },
  { id: 3, name: 'Neem Oil Extract', category: 'Pesticide', stock: 5, unit: 'liters', status: 'Low Stock', location: 'Shed 1' },
  { id: 4, name: 'Drip Tape (16mm)', category: 'Equipment', stock: 2, unit: 'rolls', status: 'Critical', location: 'Warehouse A' },
  { id: 5, name: 'Urea (46-0-0)', category: 'Fertilizer', stock: 50, unit: 'bags', status: 'Optimal', location: 'Warehouse B' },
];

export default function Inventory() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Farm Inventory</h2>
          <p className="text-gray-500 mt-2 text-lg">Manage seeds, fertilizers, chemicals, and equipment.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
           <button className="bg-white text-gray-700 px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 border border-gray-200 hover:bg-gray-50 transition-colors w-full justify-center md:w-auto">
             <ShoppingCart className="w-4 h-4" /> Order Supplies
           </button>
           <button className="bg-brand text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-float hover:scale-105 transition-transform w-full justify-center md:w-auto">
             <Plus className="w-4 h-4" /> Add Item
           </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-soft border border-gray-100 overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all text-sm"
            />
          </div>
          <button className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-semibold text-sm px-4 py-2 bg-white border border-gray-200 rounded-xl w-full sm:w-auto justify-center">
            <Filter className="w-4 h-4" /> Filter by Category
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Item Name</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Stock Level</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {inventoryItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{item.name}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">{item.category}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-black text-gray-900">{item.stock}</span>
                      <span className="text-xs text-gray-500 font-medium">{item.unit}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      item.status === 'Optimal' ? 'bg-green-100 text-green-700' :
                      item.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.status !== 'Optimal' && <AlertTriangle className="w-3 h-3" />}
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">{item.location}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-brand font-bold text-sm hover:underline opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Empty State / AI Insight */}
        {inventoryItems.length > 0 && (
          <div className="p-4 bg-orange-50 border-t border-orange-100 flex items-start gap-3">
             <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
             <div>
               <p className="font-bold text-orange-800 text-sm">Action Required: Low Stock Detected</p>
               <p className="text-xs text-orange-700 mt-0.5">Drip Tape and Neem Oil are running low. We recommend placing an order before next week's scheduled activities.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
