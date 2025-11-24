import React, { useState, useEffect } from 'react';
import { Menu, X, Podcast } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Vision', href: '#hero' },
    { name: 'Omni-Guardian', href: '#guardian' },
    { name: 'Drift Bottles', href: '#bottles' },
    { name: 'Social', href: '#social' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.6)]">
            <Podcast className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-wider text-white">AuraLink</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-slate-300 hover:text-cyan-400 text-sm font-medium uppercase tracking-widest transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full text-white font-semibold hover:shadow-[0_0_20px_rgba(8,145,178,0.5)] transition-all transform hover:scale-105">
            Get App
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
             <a 
             key={link.name} 
             href={link.href}
             onClick={() => setMobileMenuOpen(false)}
             className="text-slate-300 hover:text-cyan-400 font-medium"
           >
             {link.name}
           </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;