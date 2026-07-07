import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Map, ScanEye, Satellite, Navigation, 
  TestTube, CloudSun, CalendarDays, Droplets, Package, 
  Store, BarChart3, FileText, Mic, Users, Settings, Bell, ChevronDown, LogOut
} from 'lucide-react';
import Farms from './components/Farms';
import Scanner from './components/Scanner';
import Marketplace from './components/Marketplace';
import VoiceAssistant from './components/VoiceAssistant';
import DashboardOverview from './components/Dashboard';
import WeatherIntelligence from './components/WeatherIntelligence';
import SatelliteMonitor from './components/SatelliteMonitor';
import DroneMonitoring from './components/DroneMonitoring';
import SoilAnalysis from './components/SoilAnalysis';
import CropCalendar from './components/CropCalendar';
import IrrigationManager from './components/IrrigationManager';
import Inventory from './components/Inventory';
import Analytics from './components/Analytics';
import Reports from './components/Reports';
import Community from './components/Community';
import SettingsView from './components/Settings';
import Login from './components/Login';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'farms', label: 'My Farms & Map', icon: Map },
  { id: 'scanner', label: 'Disease Scan AI', icon: ScanEye },
  { id: 'satellite', label: 'Satellite Monitor', icon: Satellite },
  { id: 'drone', label: 'Drone Monitoring', icon: Navigation },
  { id: 'soil', label: 'Soil Analysis', icon: TestTube },
  { id: 'weather', label: 'Weather Intelligence', icon: CloudSun },
  { id: 'calendar', label: 'Crop Calendar', icon: CalendarDays },
  { id: 'irrigation', label: 'Irrigation Manager', icon: Droplets },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'marketplace', label: 'Marketplace', icon: Store },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'voice', label: 'Voice Assistant', icon: Mic },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({ name: 'Guest', email: 'guest@agrovision.ai' });
  const [currentView, setCurrentView] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  if (!isAuthenticated) {
    return <Login onLogin={(userData) => { 
      setIsAuthenticated(true); 
      setUser(userData || { name: 'John Doe', email: 'john.doe@agrovision.ai' });
    }} />;
  }

  // Router Logic
  const renderView = () => {
    switch(currentView) {
      case 'dashboard': return <DashboardOverview setCurrentView={setCurrentView} />;
      case 'farms': return <Farms />;
      case 'scanner': return <Scanner />;
      case 'marketplace': return <Marketplace />;
      case 'voice': return <VoiceAssistant />;
      case 'weather': return <WeatherIntelligence />;
      case 'satellite': return <SatelliteMonitor />;
      case 'drone': return <DroneMonitoring />;
      case 'soil': return <SoilAnalysis />;
      case 'calendar': return <CropCalendar />;
      case 'irrigation': return <IrrigationManager />;
      case 'inventory': return <Inventory />;
      case 'analytics': return <Analytics />;
      case 'reports': return <Reports />;
      case 'community': return <Community />;
      case 'settings': return <SettingsView />;
      default: 
        return (
          <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="w-24 h-24 bg-brand/10 rounded-full flex items-center justify-center mb-6 shadow-soft ring-4 ring-white">
               <Settings className="w-10 h-10 text-brand animate-[spin_4s_linear_infinite]" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Coming Soon</h2>
            <p className="text-gray-500 mt-3 max-w-md">The <span className="font-semibold text-gray-700">{SIDEBAR_ITEMS.find(i => i.id === currentView)?.label}</span> module is currently under development.</p>
            <button onClick={() => setCurrentView('dashboard')} className="mt-8 bg-brand text-white px-6 py-2.5 rounded-xl font-semibold shadow-float hover:scale-105 transition-all">
              Return to Dashboard
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-gray-900 font-sans antialiased overflow-hidden selection:bg-brand selection:text-white">
      {/* SaaS Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 hidden md:flex flex-col shadow-soft z-20 flex-shrink-0">
        <div className="p-6 border-b border-gray-50 flex items-center space-x-3 bg-white/50 backdrop-blur-md sticky top-0 z-10">
          <div className="bg-brand w-10 h-10 rounded-xl shadow-brand/20 shadow-lg flex items-center justify-center">
             <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
            Agro<span className="text-brand">Vision</span><span className="text-gray-300 ml-1 font-light">AI</span>
          </h1>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 mt-1 px-3">Main Menu</div>
          {SIDEBAR_ITEMS.map(item => {
             const Icon = item.icon;
             const isActive = currentView === item.id;
             return (
               <button
                 key={item.id}
                 onClick={() => setCurrentView(item.id)}
                 className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group relative ${
                   isActive 
                     ? 'bg-brand/10 text-brand shadow-sm ring-1 ring-brand/20' 
                     : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                 }`}
               >
                 <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-brand' : 'text-gray-400 group-hover:text-gray-600'}`} />
                 <span>{item.label}</span>
                 {isActive && (
                   <motion.div layoutId="activeTab" className="absolute right-2 w-1.5 h-1.5 rounded-full bg-brand" />
                 )}
               </button>
             );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative h-full overflow-hidden">
        {/* Sticky Top Navbar */}
        <header className="h-[72px] bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30 flex-shrink-0">
          <div className="flex items-center">
            <h2 className="text-xl font-bold text-gray-800 tracking-tight">
              {SIDEBAR_ITEMS.find(i => i.id === currentView)?.label}
            </h2>
          </div>
          
          <div className="flex items-center space-x-5">
            {/* Global Voice Assistant Floating Action Button Placeholder */}
            <button 
              onClick={() => setCurrentView('voice')}
              className="hidden sm:flex items-center space-x-2 bg-gray-50 border border-gray-200 hover:border-brand/50 hover:bg-brand/5 px-4 py-1.5 rounded-full text-sm font-semibold text-gray-600 transition-all group"
            >
              <Mic className="w-4 h-4 text-brand group-hover:animate-pulse" />
              <span>Ask AI...</span>
            </button>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                className="relative p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-full transition-all"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-14 right-0 w-80 bg-white rounded-2xl shadow-float border border-gray-100 overflow-hidden"
                  >
                    <div className="p-4 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
                       <span className="font-bold text-gray-800 text-sm">Notifications</span>
                       <span className="text-xs text-brand font-medium cursor-pointer hover:underline">Mark all read</span>
                    </div>
                    <div className="divide-y divide-gray-50">
                      <div className="p-4 hover:bg-gray-50 cursor-pointer transition-colors flex gap-3">
                        <div className="mt-0.5"><div className="w-2 h-2 bg-red-500 rounded-full"></div></div>
                        <div>
                          <div className="text-sm font-bold text-gray-900">High Humidity Alert</div>
                          <div className="text-xs text-gray-500 mt-0.5">Field A reached 85% humidity. Risk of blight.</div>
                          <div className="text-[10px] text-gray-400 mt-1.5">10 minutes ago</div>
                        </div>
                      </div>
                      <div className="p-4 hover:bg-gray-50 cursor-pointer transition-colors flex gap-3">
                        <div className="mt-0.5"><div className="w-2 h-2 bg-brand rounded-full"></div></div>
                        <div>
                          <div className="text-sm font-bold text-gray-900">Marketplace Inquiry</div>
                          <div className="text-xs text-gray-500 mt-0.5">A buyer viewed your Sugarcane listing.</div>
                          <div className="text-[10px] text-gray-400 mt-1.5">2 hours ago</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-6 w-px bg-gray-200"></div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                className="flex items-center space-x-3 p-1 pr-2 rounded-full hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100"
              >
                <div className="w-9 h-9 bg-gradient-to-tr from-brand-dark to-brand rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm ring-2 ring-white">
                  {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-sm font-bold text-gray-900 leading-none">{user.name}</div>
                  <div className="text-[10px] font-medium text-gray-500 mt-1">Enterprise Plan</div>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              <AnimatePresence>
                {showProfile && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-14 right-0 w-64 bg-white rounded-2xl shadow-float border border-gray-100 overflow-hidden"
                  >
                    <div className="p-5 border-b border-gray-50 bg-gradient-to-b from-gray-50/50 to-white">
                      <div className="font-bold text-gray-900">{user.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{user.email}</div>
                    </div>
                    <div className="p-2">
                      <button onClick={() => setCurrentView('settings')} className="w-full text-left px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-brand rounded-xl transition-all flex items-center gap-2">
                         <Settings className="w-4 h-4 text-gray-400" /> Account Settings
                      </button>
                      <button onClick={() => setCurrentView('settings')} className="w-full text-left px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-brand rounded-xl transition-all flex items-center gap-2">
                         <Store className="w-4 h-4 text-gray-400" /> Billing & Plans
                      </button>
                    </div>
                    <div className="p-2 border-t border-gray-50">
                      <button onClick={() => { setIsAuthenticated(false); setShowProfile(false); setCurrentView('dashboard'); }} className="w-full text-left px-3 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-all flex items-center gap-2">
                         <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Dynamic Router View Area */}
        <div 
          className="flex-1 overflow-y-auto bg-[#F8FAFC] p-8 scrollbar-hide"
          onClick={() => { setShowNotifications(false); setShowProfile(false); }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="h-full max-w-[1600px] mx-auto"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
