import { MessageSquare, ThumbsUp, Share2, Search, TrendingUp, Users, Award } from 'lucide-react';

const posts = [
  { id: 1, author: 'Maria Garcia', role: 'Agronomist', avatar: 'MG', time: '2 hours ago', title: 'Best practices for late blight prevention in Tomatoes?', content: 'With the upcoming humidity spike, what preventative measures are you all taking for your tomato crops? I usually use copper fungicides but looking for organic alternatives.', likes: 24, comments: 8 },
  { id: 2, author: 'David Chen', role: 'Farm Owner', avatar: 'DC', time: '5 hours ago', title: 'Success with the new AI Irrigation schedule', content: 'Just wanted to share that after letting the AI manage my irrigation for the past month, we have reduced water usage by 18% without any drop in soil moisture levels. Highly recommend it!', likes: 156, comments: 12 },
  { id: 3, author: 'Sarah Jenkins', role: 'Crop Consultant', avatar: 'SJ', time: '1 day ago', title: 'Market price trends for Q4 Wheat', content: 'I have attached a brief analysis of the current market trends for wheat. Looks like a slight increase in demand globally might drive prices up by 5-7% next quarter.', likes: 89, comments: 34 },
];

export default function Community() {
  return (
    <div className="space-y-8 pb-12 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Farmer Community</h2>
          <p className="text-gray-500 mt-2 text-lg">Connect, learn, and share insights with other growers.</p>
        </div>
        <button className="bg-brand text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-float hover:scale-105 transition-transform">
          <MessageSquare className="w-4 h-4" /> New Discussion
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Feed */}
        <div className="lg:col-span-8 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search discussions, tags, or members..." 
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all shadow-sm font-medium"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
             {['All Topics', 'Agronomy', 'Market Prices', 'Equipment', 'Organic Farming', 'Pest Control'].map((tag, i) => (
               <button key={i} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${i === 0 ? 'bg-brand text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
                 {tag}
               </button>
             ))}
          </div>

          <div className="space-y-6">
            {posts.map(post => (
              <div key={post.id} className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 hover:border-brand/30 transition-colors group cursor-pointer">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-dark to-brand text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    {post.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm leading-tight">{post.author}</h4>
                    <p className="text-xs text-gray-500 font-medium">{post.role} • {post.time}</p>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand transition-colors">{post.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.content}</p>
                
                <div className="flex items-center gap-6 border-t border-gray-50 pt-4 mt-4">
                  <button className="flex items-center gap-2 text-gray-500 hover:text-brand font-bold text-sm transition-colors">
                    <ThumbsUp className="w-4 h-4" /> {post.likes}
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-brand font-bold text-sm transition-colors">
                    <MessageSquare className="w-4 h-4" /> {post.comments} Comments
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-brand font-bold text-sm transition-colors ml-auto">
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-gradient-to-br from-brand-dark to-brand p-6 rounded-3xl text-white shadow-float relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-xl transform translate-x-1/2 -translate-y-1/2"></div>
             <h3 className="text-lg font-bold mb-2 relative z-10 flex items-center gap-2"><Award className="w-5 h-5" /> Top Contributor</h3>
             <p className="text-sm text-brand-light mb-4 relative z-10">You're in the top 10% of active community members this month!</p>
             <div className="w-full bg-black/20 rounded-full h-2 mb-2 relative z-10">
               <div className="bg-white h-2 rounded-full w-[85%]"></div>
             </div>
             <p className="text-xs text-brand-light font-bold text-right relative z-10">150 pts to next rank</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
             <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-gray-400" /> Trending Topics</h3>
             <ul className="space-y-4">
               <li>
                 <p className="font-bold text-sm text-gray-900 hover:text-brand cursor-pointer transition-colors">#RegenerativeAg</p>
                 <p className="text-xs text-gray-500">1.2k discussions today</p>
               </li>
               <li>
                 <p className="font-bold text-sm text-gray-900 hover:text-brand cursor-pointer transition-colors">#SoybeanYields</p>
                 <p className="text-xs text-gray-500">850 discussions today</p>
               </li>
               <li>
                 <p className="font-bold text-sm text-gray-900 hover:text-brand cursor-pointer transition-colors">#DroneRegulations</p>
                 <p className="text-xs text-gray-500">420 discussions today</p>
               </li>
             </ul>
          </div>
          
          <div className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100">
             <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-gray-400" /> Suggested Experts</h3>
             <div className="space-y-4">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500 text-xs">EX</div>
                     <div>
                       <p className="text-sm font-bold text-gray-900">Dr. Robert {i === 1 ? 'Smith' : i === 2 ? 'Chen' : 'Lee'}</p>
                       <p className="text-xs text-gray-500">Soil Pathologist</p>
                     </div>
                   </div>
                   <button className="text-brand font-bold text-xs hover:bg-brand/5 px-3 py-1.5 rounded-lg transition-colors">Follow</button>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
