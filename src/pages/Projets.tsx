import { useState } from 'react';
import { Project } from '../types';
import { Search, Calendar, MapPin, X, ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjetsProps {
  selectedProject: Project | null;
  setSelectedProject: (proj: Project | null) => void;
  language: 'FR' | 'EN';
  projects: Project[];
}

export default function Projets({ selectedProject, setSelectedProject, language, projects }: ProjetsProps) {
  const [filter, setFilter] = useState<'tous' | 'participation' | 'financement' | 'maturation'>('tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    { id: 'tous', labelFr: 'Tous les projets', labelEn: 'All Projects' },
    { id: 'participation', labelFr: 'Participation', labelEn: 'Direct Equity' },
    { id: 'financement', labelFr: 'Financement', labelEn: 'Structured Debt' },
    { id: 'maturation', labelFr: 'Maturation', labelEn: 'In-maturation' }
  ];

  // Filtering list
  const filteredProjects = projects.filter((proj) => {
    const matchesCategory = filter === 'tous' || proj.category === filter;
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCardClick = (proj: Project) => {
    setActiveProject(proj);
    setDetailModalOpen(true);
  };

  const handleCloseModal = () => {
    setDetailModalOpen(false);
    setActiveProject(null);
  };

  return (
    <div id="projects-page-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20 min-h-screen">
      {/* 1. INTERNAL HERO */}
      <section className="relative py-20 bg-novis-blue-dark text-white overflow-hidden text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-br from-novis-blue-dark/95 to-novis-blue/90" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-4"
        >
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'ACTIFS & PORTEFEUILLE' : 'ASSET REGISTRY'}
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
            {language === 'FR' ? 'Des projets durables à fort impact' : 'Sustainable projects building growth'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
            {language === 'FR'
              ? 'Découvrez nos initiatives sectorielles au Cameroun, du développement agro-industriel aux solutions d\'éco-construction urbaine.'
              : 'Discover our focused initiatives in Cameroon, transforming agro-industrial plants and developing zero-emission assets.'}
          </p>
        </motion.div>
      </section>

      {/* 2. DYNAMIC CONTROLS & GRID */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Controls Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col lg:flex-row gap-6 justify-between items-center mb-12"
          >
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id as any)}
                  className={`py-2.5 px-6 rounded-full font-montserrat text-xs font-bold transition-all duration-300 cursor-pointer ${
                    filter === cat.id
                      ? 'bg-novis-blue-vivid text-white shadow-md shadow-novis-blue-vivid/10'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {language === 'FR' ? cat.labelFr : cat.labelEn}
                </button>
              ))}
            </div>

            {/* Search Input bar */}
            <div className="relative w-full lg:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'FR' ? 'Rechercher un secteur, lieu...' : 'Query by sector, state...'}
                className="w-full bg-slate-50 border border-slate-200/80 dark:bg-slate-900 dark:border-slate-800 rounded-full py-2.5 pl-10 pr-4 text-xs font-sans text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-novis-orange focus:border-transparent transition-all"
              />
              <Search className="absolute left-3.5 top-[11.5px] text-slate-400" size={14} />
            </div>
          </motion.div>

          {/* Grid Layout Cards */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((proj, idx) => (
                <motion.div
                  key={proj.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onClick={() => handleCardClick(proj)}
                  className="bg-slate-50 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/80 rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-novis-blue text-white text-[10px] font-bold tracking-widest py-1 px-3 rounded-full uppercase font-montserrat">
                      {proj.category}
                    </span>
                    
                    <span className={`absolute top-4 right-4 text-[10px] font-bold tracking-wider py-1 px-2.5 rounded-md ${
                      proj.status === 'termine' ? 'bg-emerald-500 text-white' : 'bg-novis-orange text-white'
                    }`}>
                      {proj.status === 'termine' ? (language === 'FR' ? 'ACCOMPLI' : 'DELIVERED') : (language === 'FR' ? 'MATURATION' : 'PROGRESS')}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-novis-orange text-[10px] font-bold uppercase tracking-wider mb-2">
                        <span>{proj.sector}</span>
                      </div>
                      <h3 className="font-display font-semibold text-lg sm:text-lg text-novis-blue dark:text-white mb-2 leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3 font-light mb-4">
                        {proj.description}
                      </p>
                    </div>

                    {/* Progress indicators */}
                    <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
                      <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
                        <span>{language === 'FR' ? 'Niveau d\'avancement' : 'Maturation indices'}</span>
                        <span className="font-mono text-novis-blue-vivid font-bold">{proj.maturity}%</span>
                      </div>
                      <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-novis-orange to-novis-blue-vivid rounded-full"
                          style={{ width: `${proj.maturity}%` }}
                        />
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-3 font-mono">
                        <span className="flex items-center gap-1"><MapPin size={11} className="text-novis-orange" /> {proj.location}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1"><Calendar size={11} /> {proj.date}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                {language === 'FR' ? 'Aucun actif ne correspond à vos critères.' : 'No active projects matched your criteria.'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. DETAIL MODAL VIEW (Portal) */}
      {detailModalOpen && activeProject && (
        <motion.div 
          id="project-details-modal-overlay" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="bg-white dark:bg-novis-blue-dark rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Image top */}
            <div className="relative h-64 sm:h-80">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white rounded-full transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
              
              <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col gap-1.5">
                <span className="bg-novis-orange text-white text-[10px] font-bold py-1 px-3 rounded-md max-w-max uppercase font-montserrat">
                  {activeProject.category}
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl leading-none">
                  {activeProject.title}
                </h2>
              </div>
            </div>

            {/* Content body modal */}
            <div className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-xs font-mono text-slate-400 uppercase border-b border-slate-100 dark:border-slate-800 pb-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-novis-gold font-bold">{language === 'FR' ? 'Secteur stratégique' : 'Secteur'}</span>
                  <span className="text-slate-800 dark:text-slate-200 normal-case font-sans font-semibold">{activeProject.sector}</span>
                </div>
                <div className="flex flex-col gap-1.5 border-t sm:border-t-0 sm:border-l border-slate-100 dark:border-slate-800 sm:pl-6">
                  <span className="text-novis-gold font-bold">{language === 'FR' ? 'Localisation' : 'Location'}</span>
                  <span className="text-slate-800 dark:text-slate-200 normal-case font-sans font-semibold">{activeProject.location}</span>
                </div>
                <div className="flex flex-col gap-1.5 border-t sm:border-t-0 sm:border-l border-slate-100 dark:border-slate-800 sm:pl-6">
                  <span className="text-novis-gold font-bold">{language === 'FR' ? 'Début de projet' : 'Project launch'}</span>
                  <span className="text-slate-800 dark:text-slate-200 normal-case font-sans font-semibold">{activeProject.date}</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-lg text-novis-blue dark:text-white">
                  {language === 'FR' ? 'Résumé de l\'investissement & Impact' : 'Investment summary & Impact'}
                </h4>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-300 font-light">
                  {activeProject.longDescription}
                </p>

                {/* Progress bar info */}
                <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-105 mt-6">
                  <div className="flex justify-between items-center text-xs text-slate-500 mb-2">
                    <span className="font-semibold">{language === 'FR' ? 'Niveau d\'avancement de la maturation' : 'Maturation indices level'}</span>
                    <span className="font-mono text-novis-blue-vivid font-bold">{activeProject.maturity}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-novis-orange to-novis-blue-vivid rounded-full"
                      style={{ width: `${activeProject.maturity}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2 mt-4 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle size={14} className="shrink-0" />
                    <span>
                      {language === 'FR' 
                        ? 'Actif structuré fiscalement en conformité CEMAC.' 
                        : 'Fully aligned with Central Africa regulatory compliance.'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={handleCloseModal}
                  className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white text-xs font-bold rounded-full transition-colors font-montserrat cursor-pointer"
                >
                  {language === 'FR' ? 'FERMER' : 'CLOSE'}
                </button>
                <button
                  onClick={() => {
                    handleCloseModal();
                    setSelectedProject(null);
                  }}
                  className="px-6 py-2.5 bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-bold rounded-full transition-colors font-montserrat flex items-center gap-1 cursor-pointer"
                >
                  <span>{language === 'FR' ? 'DEMANDER UN ENTRETIEN' : 'REQUEST AUDIENCE'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
