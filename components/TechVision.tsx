import React from 'react';
import { Layers, Eye, Smartphone, Cpu, ArrowRight } from 'lucide-react';

const TechVision: React.FC = () => {
  const techs = [
    { icon: <Cpu />, name: "YOLOv7" },
    { icon: <Eye />, name: "Google MATE OCR" },
    { icon: <Smartphone />, name: "Apple LiDAR" },
    { icon: <Layers />, name: "Neural Motifs" },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10">
      <div className="container mx-auto px-6">
        
        {/* Tech Stack Marquee */}
        <div className="mb-20">
          <h3 className="text-center text-slate-500 text-sm uppercase tracking-[0.3em] mb-8">Powered By Cutting Edge Tech</h3>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70">
            {techs.map((tech, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 group">
                <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all duration-500">
                  <div className="text-slate-300 group-hover:text-cyan-400 transition-colors">
                    {React.cloneElement(tech.icon as React.ReactElement<any>, { size: 32 })}
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-500">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden mb-20 border border-slate-800">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Join the Accessible Revolution</h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
              Become a beta tester or a community volunteer. Help us map the unseen world.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-full flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                Download AuraLink App <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-transparent border border-slate-600 hover:border-white text-white font-bold rounded-full transition-all">
                Join Volunteer Community
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-900 text-slate-600 text-sm">
          <p>© 2024 AuraLink. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-cyan-400">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default TechVision;