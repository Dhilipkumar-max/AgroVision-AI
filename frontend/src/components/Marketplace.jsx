import { useState, useEffect } from 'react';

export default function Marketplace() {
  const [listings, setListings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newListing, setNewListing] = useState({
    crop_type: '',
    predicted_yield_tons: '',
    est_harvest_date: '',
    asking_price_per_ton: ''
  });

  useEffect(() => {
    // Connect to the backend API
    fetch('http://localhost:5000/api/v1/marketplace')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setListings(data);
        } else {
          // Fallback to dummy data if DB is empty for demo purposes
          setListings([
            { _id: 1, seller: { name: "John Doe (Offline Mode)" }, crop_type: "Organic Tomatoes", predicted_yield_tons: 4.5, est_harvest_date: "2026-10-15", asking_price_per_ton: 450 },
            { _id: 2, seller: { name: "Alice Smith (Offline Mode)" }, crop_type: "Premium Paddy", predicted_yield_tons: 12, est_harvest_date: "2026-11-02", asking_price_per_ton: 320 },
            { _id: 3, seller: { name: "Green Farms Ltd (Offline Mode)" }, crop_type: "Sugarcane", predicted_yield_tons: 8.2, est_harvest_date: "2026-09-28", asking_price_per_ton: 210 }
          ]);
        }
      })
      .catch(err => {
        console.error("Backend connection failed", err);
        // Robust Fallback if backend is not running
        setListings([
          { _id: 1, seller: { name: "John Doe (Offline Mode)" }, crop_type: "Organic Tomatoes", predicted_yield_tons: 4.5, est_harvest_date: "2026-10-15", asking_price_per_ton: 450 },
          { _id: 2, seller: { name: "Alice Smith (Offline Mode)" }, crop_type: "Premium Paddy", predicted_yield_tons: 12, est_harvest_date: "2026-11-02", asking_price_per_ton: 320 },
          { _id: 3, seller: { name: "Green Farms Ltd (Offline Mode)" }, crop_type: "Sugarcane", predicted_yield_tons: 8.2, est_harvest_date: "2026-09-28", asking_price_per_ton: 210 }
        ]);
      });
  }, []);

  const handleCreateListing = (e) => {
    e.preventDefault();
    const listingData = {
      _id: Date.now(), // Temporary ID
      seller: { name: "You" },
      crop_type: newListing.crop_type,
      predicted_yield_tons: parseFloat(newListing.predicted_yield_tons),
      est_harvest_date: newListing.est_harvest_date,
      asking_price_per_ton: parseFloat(newListing.asking_price_per_ton)
    };
    
    // Instantly update the UI for a snappy demo experience
    setListings(prev => [listingData, ...prev]);
    setShowModal(false);
    
    // Clear form
    setNewListing({ crop_type: '', predicted_yield_tons: '', est_harvest_date: '', asking_price_per_ton: '' });

    // Attempt to sync with backend (silently fails if offline)
    fetch('http://localhost:5000/api/v1/marketplace', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(listingData)
    }).catch(err => console.log("Offline mode: new listing saved to local state only."));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">B2B Yield Marketplace</h2>
          <p className="text-gray-500 text-sm mt-1">Connect with verified buyers for your upcoming harvest.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-brand text-white px-5 py-2.5 rounded-lg font-medium shadow-sm hover:bg-brand-dark hover:scale-105 transition-all">
          + Create Listing
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crop & Seller</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Predicted Yield</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Est. Harvest Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asking Price</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {listings.map((listing) => (
              <tr key={listing._id} className="hover:bg-gray-50 transition-colors animate-in fade-in">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-bold text-gray-900">{listing.crop_type}</div>
                  <div className="text-sm text-gray-500">by {listing.seller?.name || "Local Farmer"}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {listing.predicted_yield_tons} Tons
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(listing.est_harvest_date).toLocaleDateString() !== "Invalid Date" ? new Date(listing.est_harvest_date).toLocaleDateString() : listing.est_harvest_date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  ${listing.asking_price_per_ton} / Ton
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  {listing.seller?.name === "You" ? (
                    <span className="text-gray-400 font-medium">Your Listing</span>
                  ) : (
                    <button className="text-brand hover:text-brand-dark font-medium border border-brand/20 px-3 py-1.5 rounded-lg hover:bg-brand/5 transition-colors">Contact Buyer</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Listing Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 m-4 animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-gray-900 mb-5">Create Marketplace Listing</h3>
            <form onSubmit={handleCreateListing} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Crop Type</label>
                <input required type="text" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all" placeholder="e.g. Organic Tomatoes" 
                  value={newListing.crop_type} onChange={e => setNewListing({...newListing, crop_type: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Predicted Yield (Tons)</label>
                  <input required type="number" step="0.1" min="0" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all" placeholder="4.5"
                    value={newListing.predicted_yield_tons} onChange={e => setNewListing({...newListing, predicted_yield_tons: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Asking Price ($/Ton)</label>
                  <input required type="number" min="0" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all" placeholder="450"
                    value={newListing.asking_price_per_ton} onChange={e => setNewListing({...newListing, asking_price_per_ton: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Harvest Date</label>
                <input required type="date" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                  value={newListing.est_harvest_date} onChange={e => setNewListing({...newListing, est_harvest_date: e.target.value})} />
              </div>
              <div className="flex space-x-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 bg-brand text-white py-3 rounded-xl font-bold shadow-md shadow-brand/30 hover:bg-brand-dark transition-all">Publish Listing</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
