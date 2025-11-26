import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Youtube, 
  Instagram, 
  Feather, 
  Film, 
  PenTool, 
  Smartphone, 
  ArrowRight, 
  CheckCircle, 
  X, 
  FileText, 
  BookOpen, 
  Scroll, 
  Camera,
  Monitor,
  MousePointer,
  Scissors,
  Cpu
} from 'lucide-react';

// --- Components ---

const Navigation = ({ activeTab, setActiveTab, theme }) => {
  const isWriter = activeTab === 'writer';
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-colors duration-500 border-b ${
      isWriter 
        ? 'bg-stone-950/80 border-amber-900/30 text-amber-500' 
        : 'bg-white/80 border-gray-200/50 text-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <div 
            className="font-semibold text-lg tracking-tight cursor-pointer flex items-center gap-2"
            onClick={() => setActiveTab('home')}
          >
            {activeTab !== 'home' && <ArrowRight className="w-4 h-4 rotate-180" />}
            <span className={isWriter ? "font-serif tracking-widest" : "font-sans"}>
              PORTFOLIO
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8 text-xs font-medium tracking-wide">
            <button onClick={() => setActiveTab('video')} className="hover:opacity-60 transition-opacity">Video Editor</button>
            <button onClick={() => setActiveTab('smm')} className="hover:opacity-60 transition-opacity">Social Media</button>
            <button onClick={() => setActiveTab('writer')} className="hover:opacity-60 transition-opacity">Writer</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const BentoCard = ({ title, subtitle, icon: Icon, onClick, bgClass, textClass, delay }) => (
  <div 
    onClick={onClick}
    className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${bgClass} p-8 flex flex-col justify-between h-[400px] animate-fadeIn opacity-0`}
    style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
  >
    <div className="z-10">
      <div className="mb-4 opacity-70 font-medium tracking-wide uppercase text-xs">{subtitle}</div>
      <h3 className={`text-4xl font-bold tracking-tight ${textClass}`}>{title}</h3>
    </div>
    <div className="z-10 flex justify-between items-end">
      <div className="p-3 rounded-full bg-white/20 backdrop-blur-md group-hover:bg-white/30 transition-colors">
        <Icon size={32} className={textClass} />
      </div>
      <span className={`text-sm font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 ${textClass}`}>
        View Portfolio <ArrowRight size={16} />
      </span>
    </div>
    
    {/* Background Visuals */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-black" />
  </div>
);

const Home = ({ setTab }) => {
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-24 animate-slideUp">
        <h2 className="text-sm font-semibold tracking-[0.3em] text-blue-600 uppercase mb-6">
          Mohd Yasir Salmani
        </h2>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-gray-900 mb-6">
          Creative.<span className="text-gray-400">Versatile.</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          A multi-disciplinary portfolio showcasing excellence in visual storytelling, digital growth, and narrative weaving.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BentoCard 
          title="Video Editor" 
          subtitle="Post-Production Specialist" 
          icon={Film} 
          bgClass="bg-neutral-900" 
          textClass="text-white"
          onClick={() => setTab('video')}
          delay={100}
        />
        <BentoCard 
          title="Social Media" 
          subtitle="Growth & Strategy" 
          icon={Instagram} 
          bgClass="bg-gradient-to-br from-pink-50 to-white border border-gray-100" 
          textClass="text-gray-900"
          onClick={() => setTab('smm')}
          delay={200}
        />
        <BentoCard 
          title="The Writer" 
          subtitle="Novels & Scripts" 
          icon={Feather} 
          bgClass="bg-stone-100 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" 
          textClass="text-stone-800"
          onClick={() => setTab('writer')}
          delay={300}
        />
      </div>
    </div>
  );
};

// --- Video Editor Portfolio ---

const VideoCard = ({ title, type, views }) => (
  <div className="bg-neutral-800 rounded-2xl overflow-hidden group cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all">
    <div className="aspect-video bg-neutral-900 relative flex items-center justify-center group-hover:bg-neutral-950 transition-colors">
      <Play className="text-white/50 group-hover:text-white group-hover:scale-125 transition-all duration-300" size={48} />
      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-mono">
        {type === 'reel' ? '0:59' : '12:45'}
      </div>
    </div>
    <div className="p-4">
      <div className="flex justify-between items-start">
        <h4 className="text-white font-medium truncate pr-2">{title}</h4>
        <Youtube size={16} className="text-red-500 shrink-0 mt-1" />
      </div>
      <p className="text-neutral-400 text-sm mt-1">{views} views</p>
    </div>
  </div>
);

const VideoPortfolio = () => {
  const tools = ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut", "Audition", "Photoshop"];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-20 text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-600">
            Visual Storyteller.
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Specializing in high-retention editing for YouTube and Reels. I turn raw footage into compelling narratives that hook viewers from the first second.
          </p>
        </header>

        {/* Tools Checklist */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {tools.map((tool, i) => (
            <div key={i} className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-full text-sm text-neutral-300">
              <CheckCircle size={14} className="text-green-500" /> {tool}
            </div>
          ))}
        </div>

        {/* Reels Section */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Smartphone className="text-blue-500" />
            <h3 className="text-2xl font-bold">Short Form / Reels</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="aspect-[9/16] bg-neutral-900 rounded-2xl relative group overflow-hidden border border-neutral-800">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-500 group-hover:text-white transition-colors">
                  <Play size={48} />
                  <span className="mt-4 font-medium">Reel Edit {item}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* YouTube Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Monitor className="text-red-500" />
            <h3 className="text-2xl font-bold">Long Form / YouTube</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <VideoCard title="Tech Review: M3 MacBook Air" type="yt" views="250K" />
            <VideoCard title="Vlog: A Day in Tokyo" type="yt" views="1.2M" />
            <VideoCard title="Documentary: The Last Artisan" type="yt" views="45K" />
          </div>
        </section>
      </div>
    </div>
  );
};

// --- SMM Portfolio ---

const InstagramPost = ({ color }) => (
  <div className={`aspect-square bg-${color}-100 relative group cursor-pointer overflow-hidden`}>
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
      <div className="opacity-0 group-hover:opacity-100 text-white font-bold flex gap-4">
        <span>♥ 1.2k</span>
        <span>💬 45</span>
      </div>
    </div>
    <img 
      src={`https://placehold.co/400x400/${color}/white?text=Post`} 
      alt="Post" 
      className="w-full h-full object-cover" 
    />
  </div>
);

const SMMPortfolio = () => {
  return (
    <div className="min-h-screen bg-white pt-24 pb-20 px-4 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-white p-1">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=SMM" alt="Profile" className="w-full h-full rounded-full bg-gray-100" />
            </div>
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900">Social Growth Expert</h2>
            <p className="text-gray-500 mt-2">Helping brands build communities, not just followers.</p>
            <div className="flex gap-6 mt-6 justify-center md:justify-start">
              <div className="text-center">
                <span className="block font-bold text-xl">50k+</span>
                <span className="text-xs text-gray-400 uppercase tracking-wide">Followers Gained</span>
              </div>
              <div className="text-center">
                <span className="block font-bold text-xl">3.5M</span>
                <span className="text-xs text-gray-400 uppercase tracking-wide">Reach / Mo</span>
              </div>
              <div className="text-center">
                <span className="block font-bold text-xl">15+</span>
                <span className="text-xs text-gray-400 uppercase tracking-wide">Brands</span>
              </div>
            </div>
            <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors">
              Download Strategy Deck
            </button>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-10">
          <div className="flex justify-center gap-12 mb-10 text-sm font-medium text-gray-400 uppercase tracking-widest">
            <span className="text-gray-900 border-t-2 border-gray-900 -mt-10 pt-10">Grid Layout</span>
            <span>Reels</span>
            <span>Tagged</span>
          </div>
          
          <div className="grid grid-cols-3 gap-1 md:gap-8">
            {/* Mock Grid representing a cohesive theme */}
            <InstagramPost color="e9d5ff" />
            <InstagramPost color="fbcfe8" />
            <InstagramPost color="bfdbfe" />
            <InstagramPost color="bbf7d0" />
            <InstagramPost color="fef3c7" />
            <InstagramPost color="fed7aa" />
            <InstagramPost color="ddd6fe" />
            <InstagramPost color="e2e8f0" />
            <InstagramPost color="fecaca" />
          </div>
        </div>
        
        <div className="mt-24 bg-gray-50 rounded-3xl p-12 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to scale?</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">I handle content creation, community engagement, and analytics reporting so you can focus on your business.</p>
            <div className="flex justify-center gap-4">
                <span className="px-4 py-2 bg-white shadow-sm rounded-lg text-sm text-gray-600">Content Calendar</span>
                <span className="px-4 py-2 bg-white shadow-sm rounded-lg text-sm text-gray-600">Hashtag Strategy</span>
                <span className="px-4 py-2 bg-white shadow-sm rounded-lg text-sm text-gray-600">Community Mgmt</span>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- Writer Portfolio (Egypt/Tomb Vibe) ---

const PapyrusDoc = ({ title, type, snippet }) => (
  <div className="relative group cursor-pointer">
    <div className="absolute inset-0 bg-amber-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
    <div className="relative bg-[#1a1612] border border-[#8B6F4E]/30 p-8 hover:border-[#C5A059]/60 transition-colors duration-500 h-full">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent opacity-20"></div>
      <div className="flex justify-between items-start mb-4">
        <span className="text-[#8B6F4E] text-xs tracking-[0.2em] uppercase font-serif">{type}</span>
        <BookOpen size={16} className="text-[#C5A059]/50" />
      </div>
      <h3 className="text-[#E6D2B5] text-xl font-serif mb-4 leading-snug">{title}</h3>
      <p className="text-[#8B6F4E] font-serif italic text-sm leading-relaxed opacity-70">
        "{snippet}..."
      </p>
      <div className="mt-6 flex items-center text-[#C5A059] text-xs uppercase tracking-widest gap-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
        <span>Unearth Document</span>
        <ArrowRight size={12} />
      </div>
    </div>
  </div>
);

const WriterPortfolio = () => {
  return (
    <div className="min-h-screen bg-[#0C0A09] text-[#E6D2B5] pt-32 pb-20 px-4 relative overflow-hidden">
      {/* Atmospheric Background Effects */}
      <div className="fixed inset-0 pointer-events-none opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-900/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <header className="text-center mb-24">
          <div className="inline-block mb-4">
            <PenTool className="w-12 h-12 text-[#C5A059] mx-auto mb-6 opacity-80" />
          </div>
          <h2 className="text-5xl md:text-7xl font-serif tracking-widest text-[#C5A059] mb-6 drop-shadow-lg">
            THE ARCHIVES
          </h2>
          <p className="text-[#8B6F4E] text-lg font-serif italic max-w-xl mx-auto leading-loose">
            Step into the shadows. Here lie stories of suspense, mystery, and the ancient world.
            Words that echo from the tomb.
          </p>
        </header>

        {/* Navigation/Filter for writings */}
        <div className="flex flex-wrap justify-center gap-8 mb-16 font-serif text-[#8B6F4E] text-sm tracking-[0.2em]">
          <button className="text-[#C5A059] border-b border-[#C5A059] pb-1">ALL SCROLLS</button>
          <button className="hover:text-[#E6D2B5] transition-colors">NOVELS</button>
          <button className="hover:text-[#E6D2B5] transition-colors">POETRY</button>
          <button className="hover:text-[#E6D2B5] transition-colors">COPYWRITING</button>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PapyrusDoc 
                type="Short Story" 
                title="The Obsidian Sarcophagus" 
                snippet="The air grew heavy, tasting of dust and stale spices. He knew, before the torchlight hit the inscription, that he was not alone in the burial chamber"
            />
            <PapyrusDoc 
                type="Novel Excerpt" 
                title="Whispers of the Nile" 
                snippet="She walked not as a queen, but as a predator. The gold bands on her arms were cold against her skin, a reminder of the shackles she had forged for herself"
            />
            <PapyrusDoc 
                type="Poem" 
                title="Sand & Bone" 
                snippet="Time is but sand slipping through ribs of stone, / A king on a throne is a beggar alone"
            />
            <PapyrusDoc 
                type="Copywriting" 
                title="Luxor Luxury Hotel" 
                snippet="Experience timeless elegance where the desert meets the divine. A sanctuary built for the modern pharaoh"
            />
            <PapyrusDoc 
                type="Screenplay" 
                title="Fade to Black" 
                snippet="INT. ABANDONED WAREHOUSE - NIGHT. Rain hammers against the corrugated iron roof. A single lightbulb swings, casting long, dancing shadows"
            />
             <PapyrusDoc 
                type="Flash Fiction" 
                title="The Last Curator" 
                snippet="He didn't just catalog the artifacts; he listened to them. And tonight, the Anubis statue was screaming"
            />
        </div>

        <div className="mt-32 text-center border-t border-[#8B6F4E]/20 pt-12">
            <p className="text-[#8B6F4E] font-serif text-sm tracking-widest mb-4">SEEKING A SCRIBE?</p>
            <button className="px-8 py-3 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-500 font-serif tracking-widest text-sm">
                SEND A MISSIVE
            </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isAnimating, setIsAnimating] = useState(false);

  // Handle tab switching with a small delay for smoother feel if needed, 
  // but standard state switch works well for responsiveness.
  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setIsAnimating(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setActiveTab(tab);
      setIsAnimating(false);
    }, 300);
  };

  // Render content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'video': return <VideoPortfolio />;
      case 'smm': return <SMMPortfolio />;
      case 'writer': return <WriterPortfolio />;
      default: return <Home setTab={handleTabChange} />;
    }
  };

  return (
    <div className="font-sans selection:bg-gray-200 selection:text-black">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.8s ease-out forwards; }
        .animate-slideUp { animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
      
      <Navigation activeTab={activeTab} setActiveTab={handleTabChange} />
      
      <main className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
        {renderContent()}
      </main>
      
      {/* Footer */}
      {activeTab !== 'writer' && (
        <footer className={`${activeTab === 'video' ? 'bg-neutral-900 text-neutral-500' : 'bg-gray-50 text-gray-500'} py-12 text-center text-sm`}>
          <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        </footer>
      )}
    </div>
  );
};

export default App;