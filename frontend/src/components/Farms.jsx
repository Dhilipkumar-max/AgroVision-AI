import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import FarmChat from './FarmChat';
import L from 'leaflet';

// Fix for default Leaflet marker icons in React
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function Farms() {
  const [farms, setFarms] = useState([]);
  const [activeFarm, setActiveFarm] = useState(null);

  // Generate some dummy coordinates around a center point for visual demo
  const centerLat = 37.7749;
  const centerLng = -122.4194;

  useEffect(() => {
    // Connect to the backend API
    fetch('http://localhost:5000/api/v1/farms')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          // Attach random coords for demo
          const farmsWithCoords = data.map(f => ({
            ...f,
            lat: centerLat + (Math.random() - 0.5) * 0.1,
            lng: centerLng + (Math.random() - 0.5) * 0.1
          }));
          setFarms(farmsWithCoords);
        } else {
          setFarms(getDummyFarms());
        }
      })
      .catch(err => {
        console.error("Backend connection failed", err);
        setFarms(getDummyFarms(true));
      });
  }, []);

  function getDummyFarms(offline = false) {
    const baseFarms = [
      { _id: 1, name: "North Valley Estate", current_crop: "Tomatoes", size_acres: 12, health: "92%", status: "Good" },
      { _id: 2, name: "East Riverside", current_crop: "Paddy (Rice)", size_acres: 24, health: "85%", status: "Warning" },
      { _id: 3, name: "Highland Terrace", current_crop: "Sugarcane", size_acres: 8, health: "98%", status: "Excellent" },
      { _id: 4, name: "Sunset Meadows", current_crop: "Wheat", size_acres: 45, health: "88%", status: "Good" }
    ];
    
    return baseFarms.map((f, i) => ({
      ...f,
      name: offline ? `${f.name} (Offline)` : f.name,
      lat: centerLat + (Math.random() - 0.5) * 0.1,
      lng: centerLng + (Math.random() - 0.5) * 0.1
    }));
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">My Farms & Fields</h2>
        <button className="bg-brand text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-brand-dark transition-colors">
          + Add New Field
        </button>
      </div>

      {/* Leaflet Map Section */}
      <div className="w-full h-[500px] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative z-0">
        <MapContainer center={[centerLat, centerLng]} zoom={12} scrollWheelZoom={false} className="w-full h-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {farms.map(farm => (
            <Marker 
              key={farm._id} 
              position={[farm.lat, farm.lng]}
              eventHandlers={{
                click: () => setActiveFarm(farm),
              }}
            >
              <Popup className="custom-popup" minWidth={350}>
                <div className="mb-2 border-b border-gray-100 pb-2">
                  <h3 className="font-bold text-gray-900 text-lg m-0">{farm.name}</h3>
                  <p className="text-xs text-gray-500 m-0">{farm.current_crop} • {farm.size_acres} Acres</p>
                </div>
                {/* Embedded Chat Reply Interface */}
                <FarmChat farmId={farm._id.toString()} farmName={farm.name} />
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {farms.map(farm => (
          <div key={farm._id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg text-gray-900 truncate max-w-[150px]">{farm.name}</h3>
                <p className="text-sm text-gray-500">{farm.size_acres} Acres</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                farm.status === 'Warning' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'
              }`}>
                {farm.status || 'Good'}
              </span>
            </div>
            
            <div className="space-y-3 border-t border-gray-100 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Crop</span>
                <span className="font-medium text-gray-900">{farm.current_crop || 'Fallow'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Health</span>
                <span className="font-medium text-brand-dark">{farm.health || '90%'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
