import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowRight, LayoutDashboard } from 'lucide-react';
import { Page } from '../types';
interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  language: 'FR' | 'EN';
  setLanguage: (lang: 'FR' | 'EN') => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}
// @ts-ignore
import logoNovis from '../assets/images/novis_logo_emblem_1779927876686.png';
export default function Header({
  currentPage,
  setCurrentPage,
  language,
  setLanguage,
  darkMode,
  setDarkMode
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll to change navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync scroll lock when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navItems: { id: Page; labelFr: string; labelEn: string }[] = [
    { id: 'accueil', labelFr: 'Accueil', labelEn: 'Home' },
    { id: 'about', labelFr: 'À Propos', labelEn: 'About' },
    { id: 'activites', labelFr: 'Activités', labelEn: 'Activities' },
    { id: 'projets', labelFr: 'Projets', labelEn: 'Projects' },
    { id: 'partenaires', labelFr: 'Partenaires', labelEn: 'Partners' },
    { id: 'blog', labelFr: 'Blog', labelEn: 'Blog' },
    { id: 'galerie', labelFr: 'Galerie', labelEn: 'Gallery' },
    { id: 'contact', labelFr: 'Contact', labelEn: 'Contact' },
  ];

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSolid = isScrolled || currentPage !== 'accueil';

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isSolid
          ? 'h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/60 dark:bg-novis-blue-dark/95 dark:border-slate-800/80 shadow-sm py-3'
          : 'h-20 bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Logo Section */}
        <div
          id="navbar-brand-logo"
          onClick={() => handleNavClick('accueil')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {/* Logo Container */}
          <div className="w-16 h-16 flex items-center justify-center transition-all duration-300 bg-white shadow-md group-hover:scale-105 p-1">
            <img src={logoNovis} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-base tracking-wide flex items-center gap-1">
              <span className="text-novis-orange">NOVIS</span>{' '}
              <span className={isSolid ? 'text-slate-900 dark:text-white' : 'text-white'}>
                HOLDING
              </span>
            </span>
            <span className="font-display text-[10px] font-bold tracking-[0.12em] text-novis-gold">
              CAMEROUN
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-3.5 xl:gap-6">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative font-sans text-xs xl:text-sm font-medium tracking-wide transition-colors duration-300 py-2 hover:text-novis-orange shrink-0 ${
                  isActive
                    ? 'text-novis-orange dark:text-novis-orange font-semibold'
                    : isSolid
                    ? 'text-slate-700 dark:text-slate-200 hover:text-novis-orange dark:hover:text-novis-orange'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {language === 'FR' ? item.labelFr : item.labelEn}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-novis-orange" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div id="desktop-and-mobile-controls" className="flex items-center gap-3.5">
          {/* Language Toggle */}
          <div className="flex items-center font-montserrat text-xs font-bold tracking-wider shrink-0">
            <button
              onClick={() => setLanguage('FR')}
              className={`transition-colors py-1 px-1.5 rounded ${
                language === 'FR'
                  ? 'text-novis-orange'
                  : isSolid
                  ? 'text-slate-500 dark:text-slate-400 hover:text-novis-blue dark:hover:text-white'
                  : 'text-slate-300/60 hover:text-white'
              }`}
            >
              FR
            </button>
            <span className={isSolid ? 'text-slate-300 dark:text-slate-700' : 'text-white/30'}>/</span>
            <button
              onClick={() => setLanguage('EN')}
              className={`transition-colors py-1 px-1.5 rounded ${
                language === 'EN'
                  ? 'text-novis-orange'
                  : isSolid
                  ? 'text-slate-500 dark:text-slate-400 hover:text-novis-blue dark:hover:text-white'
                  : 'text-slate-300/60 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Switcher Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer shrink-0 ${
              isSolid
                ? 'bg-slate-100 hover:bg-slate-200 text-novis-blue dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-yellow-400'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            title={language === 'FR' ? 'Changer de thème' : 'Switch theme'}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Admin Dashboard Button */}
          <button
            onClick={() => handleNavClick('admin')}
            className={`p-2 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer shrink-0 ${
              currentPage === 'admin'
                ? 'bg-novis-orange text-white ring-2 ring-novis-orange ring-offset-2 dark:ring-offset-slate-900'
                : isSolid
                ? 'bg-slate-100 hover:bg-slate-200 text-novis-blue dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            title={language === 'FR' ? 'Console Administration' : 'Management Console'}
          >
            <LayoutDashboard size={16} />
          </button>

          {/* Call to action "Contact" btn */}
          <button
            onClick={() => handleNavClick('contact')}
            className="hidden xl:flex items-center gap-2 bg-novis-orange-burnt hover:bg-novis-orange-dark text-white text-xs font-montserrat font-bold py-2.5 px-5 rounded-full transition-all duration-300 scale-100 hover:scale-[1.03] active:scale-95 shadow-sm hover:shadow-md cursor-pointer shrink-0 animate-in fade-in zoom-in-95 duration-200"
          >
            <span>{language === 'FR' ? 'CONTACT' : 'CONTACT US'}</span>
            <ArrowRight size={14} className="mt-0.5" />
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-full transition-all cursor-pointer ${
              isSolid
                ? 'bg-slate-100 dark:bg-slate-800 text-novis-blue dark:text-white'
                : 'bg-white/10 text-white'
            }`}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu Drawer (Animates opacity and translate from top) */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden fixed inset-0 top-[64px] z-40 bg-novis-blue-dark bg-opacity-98 backdrop-blur-lg flex flex-col justify-between p-8 text-white transition-all duration-300"
        >
          <div className="flex flex-col gap-6 mt-4">
            {navItems.map((item, index) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{ animationDelay: `${index * 50}ms` }}
                  className={`w-full text-left font-sans text-xl font-semibold tracking-wide py-3 border-b border-white/10 hover:text-novis-orange transition-colors ${
                    isActive ? 'text-novis-orange font-bold' : 'text-slate-300'
                  }`}
                >
                  {language === 'FR' ? item.labelFr : item.labelEn}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 mb-20">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full flex items-center justify-center gap-2 bg-novis-orange-burnt text-white font-montserrat font-bold py-4 rounded-xl shadow-md hover:bg-novis-orange-dark transition-all duration-300"
            >
              <span>{language === 'FR' ? 'PARLER À NOTRE ÉQUIPE' : 'DISCUSS WITH OUR TEAM'}</span>
              <ArrowRight size={16} />
            </button>
            <div className="text-center text-xs text-slate-500 font-sans tracking-wide">
              RCCM CM-NSI-01-2026-B13-00309 · Bastos, Yaoundé
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
