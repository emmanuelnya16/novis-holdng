import { useState, useEffect } from 'react';
import { Page, Project, Article, Partner } from '../types';
import { SERVICES } from '../data';
import { 
  ArrowRight, ShieldCheck, Clock, Coins, Globe, 
  Cpu, Briefcase, LineChart, Users, FileSpreadsheet, Building2, CheckCircle, ChevronDown
} from 'lucide-react';
import { motion } from 'motion/react';

interface AccueilProps {
  setCurrentPage: (page: Page) => void;
  setSelectedProject: (proj: Project | null) => void;
  setSelectedArticle: (art: Article | null) => void;
  language: 'FR' | 'EN';
  projects: Project[];
  partners: Partner[];
  articles: Article[];
}

export default function Accueil({ 
  setCurrentPage, 
  setSelectedProject, 
  setSelectedArticle, 
  language,
  projects,
  partners,
  articles
}: AccueilProps) {
  // Hero slider photos
  const heroImages = [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80', // Glass Corporate facade
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1920&q=80', // Africa meeting business
    'https://images.unsplash.com/photo-1542744173-8e18308e5488?auto=format&fit=crop&w=1920&q=80', // Strategy planning bastos focus
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Automatic slides carousel
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, []);

  // Quick state scroll reveal counts
  const [stats, setStats] = useState({ years: 0, projects: 0, capital: 0, cities: 0 });
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({ years: 99, projects: 4, capital: 100, cities: 3 });
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectClick = (proj: Project) => {
    setSelectedProject(proj);
    setCurrentPage('projets');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleArticleClick = (art: Article) => {
    setSelectedArticle(art);
    setCurrentPage('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="homepage-root" className="bg-[#f8fafc] dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      {/* 1. HERO - SLIDER BANNER (Full min-h-screen) */}
      <section id="hero-banner-section" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Carousel images with Ken Burns zoom animations */}
        {heroImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
              currentSlide === idx ? 'opacity-100 z-0' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={img}
              alt={`Slide ${idx + 1}`}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition-transform duration-[6000ms] ${
                currentSlide === idx ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        ))}

        {/* Dynamic dark gradient overlays guaranteeing high-contrast visibility */}
        <div className="absolute inset-0 z-1 bg-gradient-to-r from-novis-blue-dark/95 via-novis-blue/80 to-novis-blue-royal/40" />

        {/* Content body content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center lg:text-left pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl flex flex-col gap-6"
          >
            <span className="text-novis-gold font-montserrat text-xs lg:text-sm font-bold tracking-[0.2em] uppercase max-w-max mx-auto lg:mx-0 py-1 border-b-2 border-novis-gold/30">
              {language === 'FR' 
                ? 'HOLDING D\'INVESTISSEMENT · YAOUNDÉ · CAMEROUN' 
                : 'INVESTMENT HOLDING · YAOUNDE · CAMEROON'}
            </span>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl leading-tight text-white tracking-tight">
              {language === 'FR' ? (
                <>
                  Nous finançons les <span className="text-novis-orange">Ambitions Africaines</span>
                </>
              ) : (
                <>
                  We finance <span className="text-novis-orange">African Ambitions</span>
                </>
              )}
            </h1>

            <p className="font-sans font-light text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl">
              {language === 'FR'
                ? 'NOVIS HOLDING CAMEROUN — Participation financière stratégique, structuration de financement des entreprises de croissance et maturation rigoureuse de projets.'
                : 'NOVIS HOLDING CAMEROUN — Strategic financial equity, corporate growth finance structuration and rigorous project bankability engineering.'}
            </p>

            {/* Premium quote line */}
            <div className="border-l-4 border-novis-gold pl-4 text-left my-2">
              <span className="font-display italic text-novis-gold text-[15px] sm:text-[17px] block">
                {language === 'FR'
                  ? '"La finance au service de l\'émergence et de la prospérité économique locale d\'Afrique."'
                  : '"Finance at the service of local emergence and economic prosperity in Africa."'}
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-6">
              <button
                onClick={() => handlePageChange('activites')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-novis-orange-burnt hover:bg-novis-orange-dark text-white text-sm font-montserrat font-semibold py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-orange-500/10 cursor-pointer"
              >
                <span>{language === 'FR' ? 'Découvrir nos activités' : 'Explore what we do'}</span>
                <ArrowRight size={16} />
              </button>
              
              <button
                onClick={() => handlePageChange('contact')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 border-2 border-white hover:bg-white/10 text-white text-sm font-montserrat font-semibold py-3.5 px-8 rounded-full transition-all duration-300 cursor-pointer"
              >
                <span>{language === 'FR' ? 'Nous contacter' : 'Contact office'}</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Carousel indicators dot bottom */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlide === idx ? 'bg-novis-orange w-8' : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Animated bounce scroll arrow */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 text-white cursor-pointer hover:text-novis-orange transition-colors">
          <ChevronDown size={28} className="animate-bounce" />
        </div>
      </section>

      {/* 2. VALUE PROPOSITION & CORES (Why Novis) */}
      <section id="why-novis-section" className="py-24 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3"
          >
            <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
              {language === 'FR' ? 'NOS VALEURS FONDAMENTALES' : 'OUR CORE VALUES'}
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-novis-blue dark:text-white">
              {language === 'FR' ? 'Pourquoi choisir NOVIS ?' : 'Why deploy with NOVIS?'}
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-light max-w-xl mx-auto">
              {language === 'FR'
                ? 'Une vision moderne, de l\'agilité sous régionale et de l\'excellence financière régie par le traité OHADA.'
                : 'A modern vision, subregional agility, and world-class finance compliance under the OHADA treaty.'}
            </p>
          </motion.div>

          {/* Cards Value Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((srv, idx) => {
              const iconsList = [Briefcase, LineChart, Cpu];
              const IconComp = iconsList[idx] || Briefcase;
              return (
                <motion.div
                  key={srv.id}
                  id={`value-card-${srv.id}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-novis-blue/5 dark:bg-white/5 flex items-center justify-center text-novis-blue-vivid group-hover:bg-novis-orange group-hover:text-white transition-all duration-300">
                      <IconComp size={24} />
                    </div>
                    <h3 className="font-display font-semibold text-xl text-novis-blue dark:text-white mt-6 mb-3">
                      {srv.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                      {srv.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handlePageChange('activites')}
                    className="text-xs font-montserrat font-bold text-novis-orange mt-6 flex items-center gap-1 group-hover:gap-2 transition-all "
                  >
                    <span>{language === 'FR' ? 'EN SAVOIR PLUS' : 'LEARN MORE'}</span>
                    <ArrowRight size={14} />
                  </button>
                </motion.div>
              );
            })}

            {/* RSE Fourth Element */}
            <motion.div 
              id="value-card-rse" 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gradient-to-br from-novis-blue-royal to-novis-blue p-8 rounded-2xl flex flex-col justify-between text-white shadow-md"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-novis-gold">
                  <Globe size={24} />
                </div>
                <h3 className="font-display font-semibold text-xl text-white mt-6 mb-3">
                  {language === 'FR' ? 'Responsabilité Sociétale (RSE)' : 'CSR Impact Policy'}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                  {language === 'FR'
                    ? 'Nous intégrons des critères de durabilité et d\'impact environnemental exigeants dans chaque évaluation d\'actifs.'
                    : 'We integrate rigorous green criteria and environmental sustainability in each equity appraisal we check.'}
                </p>
              </div>
              <button
                onClick={() => handlePageChange('about')}
                className="text-xs font-montserrat font-bold text-novis-gold mt-6 flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                <span>{language === 'FR' ? 'NOTRE VISION RSE' : 'OUR CSR CHARTER'}</span>
                <ArrowRight size={14} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. SOLID DARK STATISTICAL BLOCK (Count-up layout) */}
      <section id="counter-stats-block" className="py-20 bg-novis-blue-dark relative overflow-hidden text-white">
        {/* Subtle glowing halo */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-novis-blue-royal/20 blur-3xl rounded-full" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          >
            {/* Stat 1 */}
            <div className="flex flex-col gap-2">
              <span className="font-display font-bold text-4xl sm:text-6xl text-novis-orange">
                2026/27
              </span>
              <span className="font-montserrat text-[11px] font-bold tracking-widest text-novis-gold uppercase">
                {language === 'FR' ? 'Année de Fondation' : 'Year of Incorporation'}
              </span>
              <span className="text-xs text-slate-400 font-light">{language === 'FR' ? 'Yaoundé Cameroun' : 'Yaoundé Cameroon'}</span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col gap-2 border-l border-slate-800/80">
              <span className="font-display font-bold text-4xl sm:text-6xl text-novis-gold">
                {stats.projects}
              </span>
              <span className="font-montserrat text-[11px] font-bold tracking-widest text-white/70 uppercase">
                {language === 'FR' ? 'Actifs Majeurs' : 'Major Assets'}
              </span>
              <span className="text-xs text-slate-400 font-light">{language === 'FR' ? 'En partenariat' : 'In direct syndicate'}</span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col gap-2 lg:border-l border-slate-800/80">
              <span className="font-display font-bold text-4xl sm:text-6xl text-novis-orange">
                {stats.years} ans
              </span>
              <span className="font-montserrat text-[11px] font-bold tracking-widest text-novis-gold uppercase">
                {language === 'FR' ? 'Durée Statutaire' : 'Statutary Life-span'}
              </span>
              <span className="text-xs text-slate-400 font-light">{language === 'FR' ? 'Engagement pérenne' : 'Pérenne commitment'}</span>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col gap-2 border-l border-slate-800/80">
              <span className="font-display font-bold text-4xl sm:text-6xl text-white">
                100 M
              </span>
              <span className="font-montserrat text-[11px] font-bold tracking-widest text-white/70 uppercase">
                {language === 'FR' ? 'Capital Autorisé' : 'Authorized Capital'}
              </span>
              <span className="text-xs text-slate-400 font-light">{language === 'FR' ? 'Fonds Fondateurs' : 'Founding Equity'}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. KEY PORTFOLIO TEASER SECTION (Projects preview) */}
      <section id="portfolio-teaser-section" className="py-24 bg-[#f8fafc] dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6"
          >
            <div className="flex flex-col gap-3">
              <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
                {language === 'FR' ? 'NOTRE IMPREINTE DE DÉVELOPPEMENT' : 'OUR DEVELOPMENT IMPACT'}
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-novis-blue dark:text-white">
                {language === 'FR' ? 'Des projets qui transforment l\'Afrique' : 'Projects transforming the Continent'}
              </h2>
            </div>
            <button
              onClick={() => handlePageChange('projets')}
              className="group inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-novis-blue dark:text-white text-xs font-montserrat font-bold py-3 px-6 rounded-full transition-all cursor-pointer"
            >
              <span>{language === 'FR' ? 'VOIR TOUS LES PROJETS' : 'VIEW ALL PROJECTS'}</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Cards Teaser Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => handleProjectClick(proj)}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-novis-blue text-white text-[11px] font-bold tracking-wider py-1 px-3 rounded-full uppercase">
                    {proj.category}
                  </span>
                  
                  {/* Status Indicator */}
                  <span className={`absolute top-4 right-4 text-[10px] font-bold tracking-wider py-1 px-2.5 rounded-md ${
                    proj.status === 'termine' ? 'bg-emerald-500 text-white' : 'bg-novis-orange text-white'
                  }`}>
                    {proj.status === 'termine' ? (language === 'FR' ? 'LIVRÉ' : 'DELIVERED') : (language === 'FR' ? 'EN APPRENTISSAGE' : 'ONGOING')}
                  </span>
                </div>

                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-montserrat font-bold text-novis-orange uppercase tracking-wide">
                      {proj.sector}
                    </span>
                    <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white mt-2 mb-3 leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm line-clamp-2">
                      {proj.description}
                    </p>
                  </div>

                  {/* Maturity visual bar gauge */}
                  <div className="mt-6 pt-6 border-t border-slate-200/60 dark:border-slate-800">
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
                      <span>{language === 'FR' ? 'Avancement / Maturité' : 'Maturity progress'}</span>
                      <span className="font-mono text-novis-blue-vivid font-bold">{proj.maturity}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-novis-orange to-novis-blue-royal rounded-full transition-all duration-1000"
                        style={{ width: `${proj.maturity}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BRAND MARQUEE ( strategic alliances infinity loop) */}
      <section id="marquee-cooperation-section" className="py-20 bg-slate-50 dark:bg-slate-900/25 border-y border-slate-100 dark:border-slate-800/80">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-6 mb-10 text-center"
        >
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'COOPÉRATIONS STRATÉGIQUES' : 'ALLIANCE & SYNDICATES'}
          </span>
          <h3 className="font-display font-semibold text-2xl text-novis-blue dark:text-white mt-1">
            {language === 'FR' ? 'Ils nous accordent leur confiance' : 'Strategic Alliances we deploy with'}
          </h3>
        </motion.div>

        {/* Scrolling marquee wrapper */}
        <div className="w-full overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none" />
          
          <div className="animate-marquee flex gap-8 py-4">
            {/* Double the list to support seamless infinite loops */}
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="w-56 h-28 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800/80 p-5 flex items-center justify-center shadow-xs group shrink-0"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEWSLETTER / RECENT BLOG EDITORIALS */}
      <section id="blog-editorial-teaser" className="py-24 bg-[#f8fafc] dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
              {language === 'FR' ? 'INSIGHTS FINANCIERS' : 'FINANCIAL INSIGHTS'}
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-novis-blue dark:text-white mt-1">
              {language === 'FR' ? 'Nos analyses récentes' : 'Our recent publications'}
            </h2>
          </motion.div>

          {/* Grid articles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((art, idx) => (
              <motion.div
                key={art.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => handleArticleClick(art)}
                className="group cursor-pointer flex flex-col bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={art.image}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 bg-novis-orange text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-md">
                    {art.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-400 font-light mb-2">
                      {art.date} · {art.readingTime}
                    </div>
                    <h3 className="font-display font-semibold text-base sm:text-lg text-novis-blue dark:text-white mb-3 group-hover:text-novis-orange transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed line-clamp-3 font-light mb-4">
                      {art.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-montserrat font-bold text-novis-blue-vivid inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    <span>{language === 'FR' ? 'LIRE L\'ARTICLE' : 'READ REPORT'}</span>
                    <ArrowRight size={12} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRE FINAL CALL-TO-ACTION BANNER */}
      <section id="ultimate-landing-cta" className="py-24 bg-gradient-to-br from-novis-blue-dark to-novis-blue relative text-white text-center overflow-hidden">
        {/* Vector Background overlay dots */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_1px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col gap-6 items-center"
        >
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'CONSTRUISONS LES PROJETS DE DEMAIN' : 'ARCHITECT THE FUTURE OF FINANCE'}
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-white tracking-tight">
            {language === 'FR' 
              ? 'Votre initiative mérite le meilleur accompagnement' 
              : 'Your initiative deserves state-of-the-art backing'}
          </h2>
          <p className="text-slate-300 font-light text-sm sm:text-base leading-relaxed max-w-xl">
            {language === 'FR'
              ? 'Qu\'il s\'agisse d\'investir en participation, de structurer un financement d\'entreprise ou de faire maturer un projet complexe, nos analystes de Bastos sont à votre écoute.'
              : 'Whether backing a strategic equity project, structuring green business credit or accelerating a sophisticated maturation, our Bastos analyst desk is available.'}
          </p>
          <button
            onClick={() => handlePageChange('contact')}
            className="mt-4 bg-novis-orange-burnt hover:bg-novis-orange-dark text-white text-sm font-montserrat font-bold py-4 px-10 rounded-full transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-orange-500/20 active:scale-95 cursor-pointer"
          >
            {language === 'FR' ? 'PARLER À NOTRE ÉQUIPE' : 'DISCUSS WITH OUR DESK'}
          </button>
        </motion.div>
      </section>
    </div>
  );
}
