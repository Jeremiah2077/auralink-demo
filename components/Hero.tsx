import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Hero3D from './Hero3D';
import { ChevronDown, Activity } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative w-full h-screen bg-slate-950 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 12], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <Hero3D />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950 z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center items-start pt-20">
        <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-sm tracking-widest animate-pulse">
            <Activity className="w-4 h-4" />
            SYSTEM ONLINE: PERCEPTION ENHANCED
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="text-white">AuraLink: </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Reconstructing Senses
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-2xl">
            The Digital Twin for Accessibility. We fuse LiDAR point clouds with semantic AI to let you hear the city's pulse.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-cyan-50 transition-colors shadow-lg shadow-cyan-500/20">
              Explore the Twin City
            </button>
            <button className="px-8 py-4 border border-slate-600 rounded-full text-slate-300 font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-all backdrop-blur-sm">
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      {/* Aura Assistant Indicator - Bottom Right */}
      <div className="absolute bottom-8 right-8 z-30 hidden md:flex items-center gap-4 bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shadow-2xl">
        <div className="text-right">
          <p className="text-xs text-slate-400 uppercase tracking-wider">Aura Assistant</p>
          <p className="text-sm font-semibold text-emerald-400">Listening & Analyzing</p>
        </div>
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="absolute w-full h-full bg-cyan-500 rounded-full opacity-20 animate-ping"></div>
          <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_15px_#22d3ee]"></div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce text-slate-500">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;