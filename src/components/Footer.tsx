import React, { useState } from 'react';
import { Page } from '../types';
import { Mail, Linkedin, PhoneCall, ArrowRight, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  language: 'FR' | 'EN';
}

export default function Footer({ setCurrentPage, language }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="global-application-footer" className="bg-novis-blue-dark border-t-2 border-novis-orange text-slate-300 font-sans">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Identity & Ambition */}
          <div id="footer-branding-identity" className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-xl bg-novis-orange text-white shadow">
                N
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base tracking-wide text-white">
                  <span className="text-novis-orange">NOVIS</span> HOLDING
                </span>
                <span className="font-montserrat text-[10px] font-bold tracking-[0.12em] text-novis-gold">
                  CAMEROUN
                </span>
              </div>
            </div>
            
            <p className="text-sm leading-relaxed text-slate-400 font-light mt-2">
              {language === 'FR' 
                ? 'La finance de croissance et l\'ingénierie au service du développement économique durable au Cameroun et en Afrique centrale.' 
                : 'Growth finance and engineering at the service of sustainable economic development in Cameroon and Central Africa.'}
            </p>

            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-novis-orange transition-all duration-300 hover:scale-105"
                title="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:contact@novisholding.cm"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-novis-orange transition-all duration-300 hover:scale-105"
                title="Email Support"
              >
                <Mail size={16} />
              </a>
              <a
                href="tel:+237600000000"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-novis-orange transition-all duration-300 hover:scale-105"
                title="Téléphone"
              >
                <PhoneCall size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Map */}
          <div id="footer-navigation-map" className="flex flex-col gap-4">
            <h4 className="font-montserrat text-xs font-bold tracking-widest text-novis-gold uppercase">
              {language === 'FR' ? 'NAVIGATION' : 'NAVIGATION'}
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNavClick('accueil')}
                  className="hover:text-white transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-novis-orange transition-colors" />
                  <span>{language === 'FR' ? 'Accueil' : 'Home'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-white transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-novis-orange transition-colors" />
                  <span>{language === 'FR' ? 'À propos de nous' : 'About us'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('activites')}
                  className="hover:text-white transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-novis-orange transition-colors" />
                  <span>{language === 'FR' ? 'Nos Expertises' : 'Our Activities'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('projets')}
                  className="hover:text-white transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-novis-orange transition-colors" />
                  <span>{language === 'FR' ? 'Portfolio Projets' : 'Projects Portfolio'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('partenaires')}
                  className="hover:text-white transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-novis-orange transition-colors" />
                  <span>{language === 'FR' ? 'Nos Partenaires' : 'Our Partners'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('blog')}
                  className="hover:text-white transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1 group text-left cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-novis-orange transition-colors" />
                  <span>{language === 'FR' ? 'Actualités & Blog' : 'News & Blog'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Focus Sectors */}
          <div id="footer-focus-sectors" className="flex flex-col gap-4">
            <h4 className="font-montserrat text-xs font-bold tracking-widest text-novis-gold uppercase">
              {language === 'FR' ? 'POLES STRATÉGIQUES' : 'STRATEGIC POLOS'}
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-400 font-light">
              <li className="flex items-start gap-2">
                <span className="text-novis-orange mt-1">•</span>
                <span>{language === 'FR' ? 'Participation Financière Directe' : 'Direct Capital Equity'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-novis-orange mt-1">•</span>
                <span>{language === 'FR' ? 'Financement d\'Entreprises Structuré' : 'Structured Business Finance'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-novis-orange mt-1">•</span>
                <span>{language === 'FR' ? 'Maturation de Projets d\'Envergure' : 'Major Project Maturation'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-novis-orange mt-1">•</span>
                <span>{language === 'FR' ? 'Agro-industrie et Transition Solaire' : 'Agro-industry & Solar Transition'}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Premium Newsletter */}
          <div id="footer-newsletter-section" className="flex flex-col gap-4">
            <h4 className="font-montserrat text-xs font-bold tracking-widest text-novis-gold uppercase">
              {language === 'FR' ? 'RESTEZ INFORMÉ' : 'STAY INFORMED'}
            </h4>
            <p className="text-xs leading-relaxed text-slate-400 font-light">
              {language === 'FR'
                ? 'Abonnez-vous pour recevoir nos rapports financiers de maturation et nos perspectives économiques CEMAC.'
                : 'Subscribe to receive our financial maturation reports and economic CEMAC outlines.'}
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col gap-2 mt-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={language === 'FR' ? 'Adresse email locale...' : 'Local email address...'}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-3 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-novis-orange transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-[3.5px] p-1.5 bg-novis-orange hover:bg-novis-orange-dark text-white rounded-md transition-colors cursor-pointer"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
              {isSubscribed && (
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs mt-1 animate-fade-in animate-duration-300">
                  <CheckCircle2 size={13} />
                  <span>{language === 'FR' ? 'Abonnement validé !' : 'Subscription successfully analytical!'}</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Separator line */}
        <div className="border-t border-slate-800 my-10" />

        {/* OHADA official legal information bar */}
        <div id="footer-legal-bar" className="flex flex-col lg:flex-row justify-between items-center gap-6 text-xs text-slate-500 font-light">
          <div className="flex flex-col gap-1 tracking-wide text-center lg:text-left">
            <div>
              © {currentYear} <strong>NOVIS HOLDING CAMEROUN SARL</strong>. All rights reserved. Registered under Cameroon OHADA law.
            </div>
            <div className="text-[10px] text-slate-600 font-mono">
              RCCM : CM-NSI-01-2026-B13-00309 | Gérant : M. EGOLO EFOUDEBE Achille Thierry | Capital : 100 000 FCFA
            </div>
            <div className="text-[10px] text-slate-600">
              {language === 'FR'
                ? 'Yaoundé-Bastos, Derrière l\'Ambassade de Chine'
                : 'Yaoundé-Bastos, Behind the Embassy of China'}
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-4 sm:gap-6 justify-center lg:justify-end font-medium">
            <button
              onClick={() => handleNavClick('mentions')}
              className="hover:text-white transition-colors text-[11px] cursor-pointer"
            >
              {language === 'FR' ? 'Mentions Légales' : 'Legal Mentions'}
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={() => handleNavClick('admin')}
              className="hover:text-novis-gold text-novis-orange transition-all text-[11px] cursor-pointer font-bold uppercase tracking-widest flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-novis-orange animate-pulse" />
              <span>{language === 'FR' ? 'Console Admin' : 'Admin Console'}</span>
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={() => handleNavClick('accueil')}
              className="hover:text-white transition-colors text-[11px] cursor-pointer"
            >
              {language === 'FR' ? 'Gestion cookies' : 'Cookie Management'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
