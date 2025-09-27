import React, { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from "../contexts/LanguageContext";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  // Logo desde public/img
  const logo = "/quantum_hackaton/img/HackathonLogoHeader.png";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'
    } border-b border-slate-200/50`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo con link al sitio principal */}
          <div className="flex items-center space-x-4">
            <a
              href="http://ingenieria.um.edu.uy/quantum_hackaton/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-2 group transition-all duration-300 hover:scale-105"
            >
              <img
                src={logo}
                alt="Hackathon Logo"
                className="h-8 w-auto transition-transform duration-300 group-hover:rotate-3"
              />
              <div className="text-left space-y-1">
                <p className="text-sm font-semibold text-slate-800 group-hover:text-[#a2832f] transition-colors whitespace-nowrap">
                  Quantum LATAM 2025
                </p>
                <p className="text-xs text-slate-600 whitespace-nowrap">Universidad de Montevideo</p>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#a2832f] transition-colors" />
            </a>
            
            {/* Mobile Logo */}
            <a
              href="http://ingenieria.um.edu.uy/quantum_hackaton/"
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden flex items-center space-x-2 group transition-all duration-300"
            >
              <img
                src={logo}
                alt="Hackathon Logo"
                className="h-8 w-auto transition-transform duration-300 group-hover:rotate-3"
              />
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#a2832f] transition-colors" />
            </a>
          </div>

          {/* Título de la página */}
          <div className="flex-1 text-center">
            <button
              onClick={scrollToTop}
              className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#075184] via-blue-600 to-indigo-600 hover:scale-105 transition-transform duration-300"
            >
              {t('teams.title')}
            </button>
          </div>

          {/* Selector de idioma */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setLanguage('es')}
              className={`flex items-center justify-center space-x-1 w-10 h-8 rounded-lg transition-all ${
                language === 'es'
                  ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                  : 'text-slate-600 hover:text-[#a2832f]'
              }`}
            >
              <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1ea-1f1f8.png" alt="ES" className="h-4 w-4"/>
              <span className="text-xs font-medium hidden sm:inline">ES</span>
            </button>
            
            <button
              onClick={() => setLanguage('en')}
              className={`flex items-center justify-center space-x-1 w-10 h-8 rounded-lg transition-all ${
                language === 'en'
                  ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                  : 'text-slate-600 hover:text-[#a2832f]'
              }`}
            >
              <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1ec-1f1e7.png" alt="EN" className="h-4 w-4"/>
              <span className="text-xs font-medium hidden sm:inline">EN</span>
            </button>
            
            <button
              onClick={() => setLanguage('pt')}
              className={`flex items-center justify-center space-x-1 w-10 h-8 rounded-lg transition-all ${
                language === 'pt'
                  ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                  : 'text-slate-600 hover:text-[#a2832f]'
              }`}
            >
              <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1f5-1f1f9.png" alt="PT" className="h-4 w-4"/>
              <span className="text-xs font-medium hidden sm:inline">PT</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;