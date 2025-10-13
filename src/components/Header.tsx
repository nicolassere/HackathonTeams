import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from "../contexts/LanguageContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  // Logo desde public/img - usando ruta relativa
  const logo = "./quantum_hackaton/img/HackathonLogoHeader.png";

  // Estamos siempre en la página de teams
  const currentPage = 'teams';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (sectionId: string) => {
    // Siempre ir a la página principal con la sección específica
    window.location.assign(`http://ingenieria.um.edu.uy/quantum_hackaton/#${sectionId}`);
    setIsMenuOpen(false);
  };

  const handleTeamsNavigation = () => {
    // Ya estamos en teams, solo scroll al top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleCommitteeNavigation = () => {
    // Navegar a la página de committee
    window.location.assign('http://ingenieria.um.edu.uy/committee/');
    setIsMenuOpen(false);
  };

  const handleLogoClick = () => {
    // Volver al home principal
    window.location.assign('http://ingenieria.um.edu.uy/quantum_hackaton/');
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'
    } border-b border-slate-200/50`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Enhanced Logo */}
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLogoClick}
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
            </button>
            {/* Mobile Logo */}
            <button
              onClick={handleLogoClick}
              className="sm:hidden flex items-center space-x-2 group transition-all duration-300"
            >
              <img
                src={logo}
                alt="Hackathon Logo"
                className="h-8 w-auto transition-transform duration-300 group-hover:rotate-3"
              />
            </button>
          </div>

          {/* Enhanced Desktop Navigation */}
          <nav className="hidden md:flex w-full items-center px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center flex-1 space-x-4">
              <button
                onClick={() => handleNavigation('hero')}
                className="px-2 text-center transition-all duration-300 font-medium relative group text-slate-700 hover:text-[#a2832f]"
              >
                {t('nav.home')}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2832f] transition-all duration-300 group-hover:w-full"></span>
              </button>

              <button
                onClick={() => handleNavigation('event-info')}
                className="px-2 text-center text-slate-700 hover:text-[#a2832f] transition-all duration-300 font-medium relative group"
              >
                {t('nav.event')}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2832f] transition-all duration-300 group-hover:w-full"></span>
              </button>

              <button
                onClick={() => handleNavigation('requirements')}
                className="px-2 text-center text-slate-700 hover:text-[#a2832f] transition-all duration-300 font-medium relative group"
              >
                {t('nav.requirements')}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2832f] transition-all duration-300 group-hover:w-full"></span>
              </button>

              <button
                onClick={() => handleNavigation('inscripcion')}
                className="px-2 text-center text-slate-700 hover:text-[#a2832f] transition-all duration-300 font-medium relative group"
              >
                {t('nav.registration')}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2832f] transition-all duration-300 group-hover:w-full"></span>
              </button>

              <button
                onClick={handleTeamsNavigation}
                className="px-2 text-center transition-all duration-300 font-medium relative group text-slate-700 hover:text-[#a2832f]"
              >
                {t('nav.teams')}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2832f] transition-all duration-300 group-hover:w-full"></span>
              </button>

              <button
                onClick={() => handleNavigation('timetable')}
                className="px-2 text-center text-slate-700 hover:text-[#a2832f] transition-all duration-300 font-medium relative group"
              >
                {t('nav.timetable')}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2832f] transition-all duration-300 group-hover:w-full"></span>
              </button>

              <button
                onClick={handleCommitteeNavigation}
                className="px-2 text-center text-slate-700 hover:text-[#a2832f] transition-all duration-300 font-medium relative group"
              >
                {t('nav.committee')}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2832f] transition-all duration-300 group-hover:w-full"></span>
              </button>

              <button
                onClick={() => handleNavigation('partners')}
                className="px-2 text-center text-slate-700 hover:text-[#a2832f] transition-all duration-300 font-medium relative group"
              >
                {t('nav.partners')}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#a2832f] transition-all duration-300 group-hover:w-full"></span>
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setLanguage('es')}
                className={`flex items-center justify-center space-x-1 w-12 h-8 rounded-lg transition-all ${
                  language === 'es'
                    ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                    : 'text-slate-600 hover:text-[#a2832f]'
                }`}
              >
                <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1ea-1f1f8.png" alt="ES" className="h-5 w-5"/>
                <span className="text-sm font-medium">ES</span>
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`flex items-center justify-center space-x-1 w-12 h-8 rounded-lg transition-all ${
                  language === 'en'
                    ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                    : 'text-slate-600 hover:text-[#a2832f]'
                }`}
              >
                <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1ec-1f1e7.png" alt="EN" className="h-5 w-5"/>
                <span className="text-sm font-medium">EN</span>
              </button>
              <button
                onClick={() => setLanguage('pt')}
                className={`flex items-center justify-center space-x-1 w-12 h-8 rounded-lg transition-all ${
                  language === 'pt'
                    ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                    : 'text-slate-600 hover:text-[#a2832f]'
                }`}
              >
                <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1f5-1f1f9.png" alt="PT" className="h-5 w-5"/>
                <span className="text-sm font-medium">PT</span>
              </button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => handleNavigation('hero')}
                className="text-left text-slate-700 hover:text-[#a2832f] transition-colors font-medium"
              >
                {t('nav.home')}
              </button>

              <button
                onClick={() => handleNavigation('event-info')}
                className="text-left text-slate-700 hover:text-[#a2832f] transition-colors font-medium"
              >
                {t('nav.event')}
              </button>

              <button
                onClick={() => handleNavigation('requirements')}
                className="text-left text-slate-700 hover:text-[#a2832f] transition-colors font-medium"
              >
                {t('nav.requirements')}
              </button>

              <button
                onClick={() => handleNavigation('inscripcion')}
                className="text-left text-slate-700 hover:text-[#a2832f] transition-colors font-medium"
              >
                {t('nav.registration')}
              </button>

              <button
                onClick={handleTeamsNavigation}
                className="text-left text-slate-700 hover:text-[#a2832f] transition-colors font-medium"
              >
                {t('nav.teams')}
              </button>

              <button
                onClick={() => handleNavigation('timetable')}
                className="text-left text-slate-700 hover:text-[#a2832f] transition-colors font-medium"
              >
                {t('nav.timetable')}
              </button>

              <button
                onClick={handleCommitteeNavigation}
                className="text-left text-slate-700 hover:text-[#a2832f] transition-colors font-medium"
              >
                {t('nav.committee')}
              </button>

              <button
                onClick={() => handleNavigation('partners')}
                className="text-left text-slate-700 hover:text-[#a2832f] transition-colors font-medium"
              >
                {t('nav.partners')}
              </button>

              {/* Language Selector for Mobile */}
              <div className="pt-4 border-t border-slate-200">
                <p className="text-sm font-medium text-slate-600 mb-3">Idioma / Language</p>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setLanguage('es');
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                      language === 'es'
                        ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                        : 'text-slate-600 hover:text-[#a2832f] hover:bg-slate-50'
                    }`}
                  >
                    <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1ea-1f1f8.png" alt="ES" className="h-5 w-5"/>
                    <span className="text-sm font-medium">Español</span>
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('en');
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                      language === 'en'
                        ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                        : 'text-slate-600 hover:text-[#a2832f] hover:bg-slate-50'
                    }`}
                  >
                    <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1ec-1f1e7.png" alt="EN" className="h-5 w-5"/>
                    <span className="text-sm font-medium">English</span>
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('pt');
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                      language === 'pt'
                        ? 'bg-[#f0e6c8] text-[#a2832f] shadow-sm'
                        : 'text-slate-600 hover:text-[#a2832f] hover:bg-slate-50'
                    }`}
                  >
                    <img src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f1f5-1f1f9.png" alt="PT" className="h-5 w-5"/>
                    <span className="text-sm font-medium">Português</span>
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;