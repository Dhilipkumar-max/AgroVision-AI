import { User, Bell, Lock, CreditCard, Shield, Smartphone, Globe, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaved, setIsSaved] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile & Account', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
  ];

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      <div>
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Settings</h2>
        <p className="text-gray-500 mt-2 text-lg">Manage your account preferences and configurations.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Settings Navigation */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                  isActive 
                    ? 'bg-brand text-white shadow-md shadow-brand/20' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 bg-white rounded-3xl shadow-soft border border-gray-100 p-8">
          
          {activeTab === 'profile' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
               <div>
                 <h3 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h3>
                 <div className="flex items-center gap-6 mb-8">
                    <div className="w-24 h-24 bg-gradient-to-tr from-brand-dark to-brand rounded-full text-white flex items-center justify-center font-bold text-3xl shadow-lg ring-4 ring-gray-50">
                      JD
                    </div>
                    <div>
                      <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm mb-2 block">Change Avatar</button>
                      <button className="text-red-500 text-sm font-bold hover:underline">Remove</button>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                      <input type="text" defaultValue="John" className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand font-medium text-gray-900 bg-gray-50/50" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                      <input type="text" defaultValue="Doe" className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand font-medium text-gray-900 bg-gray-50/50" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="email" defaultValue="john.doe@agrovision.ai" className="w-full pl-12 pr-4 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand font-medium text-gray-900 bg-gray-50/50" />
                      </div>
                    </div>
                 </div>
               </div>
               
               <div className="pt-6 border-t border-gray-100 flex justify-end items-center gap-4">
                 {isSaved && <span className="text-green-600 font-bold text-sm flex items-center gap-1"><Shield className="w-4 h-4"/> Changes saved!</span>}
                 <button 
                   onClick={() => {
                     setIsSaved(true);
                     setTimeout(() => setIsSaved(false), 3000);
                   }}
                   className="bg-brand text-white px-6 py-3 rounded-xl font-bold shadow-float hover:scale-105 transition-transform"
                 >
                   {isSaved ? 'Saved' : 'Save Changes'}
                 </button>
               </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
               <h3 className="text-xl font-bold text-gray-900 mb-6">Notification Preferences</h3>
               
               <div className="space-y-6">
                 {[
                   { title: 'Disease Alerts', desc: 'Critical alerts when AI detects high pathogen risk.', icon: Shield, active: true },
                   { title: 'Weather Warnings', desc: 'Storm, frost, or extreme heat warnings.', icon: Globe, active: true },
                   { title: 'Market Updates', desc: 'Weekly summaries of crop price fluctuations.', icon: CreditCard, active: false },
                   { title: 'Device Sync', desc: 'When IoT sensors successfully push data.', icon: Smartphone, active: false }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:border-brand/30 transition-colors">
                     <div className="flex items-start gap-4">
                       <div className={`p-3 rounded-xl ${item.active ? 'bg-brand/10 text-brand' : 'bg-gray-100 text-gray-400'}`}>
                         <item.icon className="w-5 h-5" />
                       </div>
                       <div>
                         <h4 className="font-bold text-gray-900">{item.title}</h4>
                         <p className="text-sm text-gray-500 mt-0.5">{item.desc}</p>
                       </div>
                     </div>
                     <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${item.active ? 'bg-brand' : 'bg-gray-200'}`}>
                       <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${item.active ? 'translate-x-6' : 'translate-x-1'}`} />
                     </button>
                   </div>
                 ))}
               </div>
            </div>
          )}

          {/* Fallback for other tabs */}
          {(activeTab === 'security' || activeTab === 'billing') && (
            <div className="h-full flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in-95 duration-300">
              <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mb-6">
                {activeTab === 'security' ? <Lock className="w-10 h-10 text-gray-400" /> : <CreditCard className="w-10 h-10 text-gray-400" />}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{activeTab === 'security' ? 'Security Settings' : 'Billing & Plans'}</h3>
              <p className="text-gray-500 text-sm max-w-sm text-center">Manage your {activeTab} configurations securely in this section. (Mock UI)</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
