import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import OmniGuardian from './components/OmniGuardian';
import AudioDrift from './components/AudioDrift';
import SocialEvents from './components/SocialEvents';
import TechVision from './components/TechVision';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-slate-950 text-white selection:bg-cyan-500 selection:text-black">
      <Navigation />
      
      {/* 1. Awakening Perception */}
      <Hero />
      
      {/* 2. The Omni-Guardian (LiDAR Map) */}
      <OmniGuardian />
      
      {/* 3. Audio Drift Bottles (Sound Capsules) */}
      <AudioDrift />
      
      {/* 4. Accessible Social (Cards & Interaction) */}
      <SocialEvents />
      
      {/* 5. Tech Stack & Footer */}
      <TechVision />
    </main>
  );
};

export default App;