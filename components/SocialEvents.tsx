import React, { useState } from 'react';
import { Calendar, Star, Volume2, CheckCircle2, Heart } from 'lucide-react';
import { SocialEvent } from '../types';

const events: SocialEvent[] = [
  {
    id: 1,
    title: "Blind Reading Club: Wednesday Meetup",
    organizer: "Dublin City Library",
    accessibilityScore: 4.9,
    tags: ["Wheelchair Access", "Braille Support", "Guide Dog Friendly"],
    description: "Join us for a discussion on Irish classics. Staff trained in visual assistance available.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800" // Library/Books
  },
  {
    id: 2,
    title: "Sensory Coffee Tasting",
    organizer: "Third Space Cafe",
    accessibilityScore: 4.8,
    tags: ["Large Print Menu", "Audio Description", "Level Access"],
    description: "Experience coffee through aroma and taste. A fully guided sensory journey.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800" // Coffee
  }
];

const SocialEvents: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section id="social" className="py-20 bg-slate-900 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Accessible Connect</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Find events verified by the Aura community. Our "Aura Verified" badge ensures the venue meets strict accessibility standards.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left: Event Cards */}
          <div className="w-full lg:w-1/2 space-y-8">
            {events.map((evt) => (
              <div 
                key={evt.id}
                onMouseEnter={() => setActiveCard(evt.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`
                  group relative rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden
                  ${activeCard === evt.id ? 'bg-slate-800 border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.15)] scale-102' : 'bg-slate-800/50 border-slate-700'}
                `}
              >
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden">
                    <img 
                        src={evt.image} 
                        alt={evt.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                    
                    {/* Gold Verified Badge */}
                    <div className="absolute top-0 right-0 bg-gradient-to-bl from-amber-400 to-amber-600 text-slate-900 px-3 py-1 rounded-bl-xl font-bold text-xs flex items-center gap-1 z-10">
                      <CheckCircle2 className="w-3 h-3" /> Aura Verified
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-6 pt-2">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{evt.title}</h3>
                    </div>
                    <p className="text-sm text-slate-400 mb-4">{evt.organizer}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {evt.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">{tag}</span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-700 pt-4 mt-4">
                      <div className="flex items-center text-amber-400 font-bold text-sm">
                        <Star className="w-4 h-4 fill-amber-400 mr-1" />
                        {evt.accessibilityScore}/5.0
                      </div>
                      <div className="flex items-center text-cyan-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <Volume2 className="w-4 h-4 mr-2" />
                        Audio Description Available
                      </div>
                    </div>
                </div>
              </div>
            ))}

            {/* Merchant CTA */}
            <div className="p-8 rounded-2xl border border-dashed border-slate-600 flex items-center justify-center flex-col text-center hover:bg-slate-800/30 transition-colors cursor-pointer">
              <Heart className="w-8 h-8 text-slate-500 mb-2" />
              <h4 className="text-lg font-semibold text-slate-300">Are you a business owner?</h4>
              <p className="text-sm text-slate-500">Get Aura Verified and reach the community.</p>
            </div>
          </div>

          {/* Right: Phone Simulation */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative w-[300px] h-[600px] bg-black rounded-[40px] border-8 border-slate-800 shadow-2xl overflow-hidden">
              {/* Dynamic Screen Content */}
              <div className="absolute inset-0 bg-slate-900 flex flex-col">
                {/* Map/Route Header */}
                <div className="h-1/2 bg-slate-800 relative overflow-hidden group">
                   {/* Realistic Map Background */}
                   <div className="absolute inset-0">
                      <img 
                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600" 
                        alt="Map Background" 
                        className="w-full h-full object-cover opacity-60 grayscale-[50%] contrast-125"
                      />
                      <div className="absolute inset-0 bg-slate-900/40 mix-blend-multiply"></div>
                   </div>

                   {/* Location Marker */}
                   <div className="absolute top-1/2 left-1/2 w-32 h-32 border-2 border-cyan-500 rounded-full -translate-x-1/2 -translate-y-1/2 animate-ping opacity-20"></div>
                   <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-cyan-400 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_cyan] border-2 border-white"></div>
                   
                   {/* Haptic Simulation Ring */}
                   {activeCard && (
                     <div className="absolute inset-0 border-4 border-cyan-500 animate-pulse opacity-50 z-50"></div>
                   )}
                </div>

                {/* Bottom Sheet */}
                <div className="h-1/2 bg-slate-900 p-6 rounded-t-3xl -mt-6 relative z-10 border-t border-slate-700 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
                  <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-6"></div>
                  {activeCard ? (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                      <div className="inline-block px-3 py-1 bg-emerald-900/50 text-emerald-400 rounded-full text-xs font-bold mb-4">
                        Route Optimized
                      </div>
                      
                      {/* Thumbnail on phone */}
                      <div className="h-20 w-full mb-3 rounded-xl overflow-hidden relative border border-slate-700">
                         <img 
                            src={events.find(e => e.id === activeCard)?.image} 
                            className="w-full h-full object-cover" 
                            alt="Event thumbnail"
                         />
                      </div>

                      <h3 className="text-lg font-bold text-white mb-1 leading-tight">{events.find(e => e.id === activeCard)?.title}</h3>
                      <p className="text-xs text-slate-400 mb-4">0.8km • No stairs detected on route.</p>
                      
                      <button className="w-full py-3 bg-cyan-500 text-black font-bold rounded-xl hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2 text-sm">
                         <Volume2 className="w-4 h-4" /> Start Guidance
                      </button>
                    </div>
                  ) : (
                    <div className="text-center text-slate-500 mt-10">
                      <p>Select an event to see accessibility details and haptic route.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Dynamic Haptic Message - Appears outside phone */}
              {activeCard && (
                 <div className="absolute -right-12 top-1/3 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 text-xs text-white animate-bounce">
                    📳 Haptic Feedback Active
                 </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialEvents;