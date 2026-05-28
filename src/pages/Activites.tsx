import { Page } from '../types';
import { SERVICES, FAQS } from '../data';
import { useState } from 'react';
import { Briefcase, LineChart, Cpu, ArrowRight, ShieldCheck, HelpCircle, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ActivitesProps {
  setCurrentPage: (page: Page) => void;
  language: 'FR' | 'EN';
}

export default function Activites({ setCurrentPage, language }: ActivitesProps) {
  const [activeTab, setActiveTab] = useState<'participation' | 'financement' | 'maturation'>('participation');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const getIcon = (id: string) => {
    switch (id) {
      case 'participation':
        return <Briefcase size={28} className="text-novis-blue-vivid" />;
      case 'financement':
        return <LineChart size={28} className="text-novis-blue-vivid" />;
      case 'maturation':
        return <Cpu size={28} className="text-novis-blue-vivid" />;
      default:
        return <Briefcase size={28} className="text-novis-blue-vivid" />;
    }
  };

  const activeSrvInfo = SERVICES.find(s => s.id === activeTab);

  const workflowSteps = [
    {
      num: '01',
      titleFr: 'Analyse opportuniste',
      titleEn: 'Opportunistic Screening',
      descFr: 'Nos analystes étudient la viabilité commerciale du secteur, la rigueur des promoteurs et la conformité OHADA préliminaire.',
      descEn: 'Our metrics filter examines commercial sector viability, operational track record, and preliminary OHADA compliance.'
    },
    {
      num: '02',
      titleFr: 'Ingénierie financière & Maturation',
      titleEn: 'Financial Structuration',
      descFr: 'Nous mettons sur pied les bilans prévisionnels, structurons la dette syndiquée ou le capital requis de démarrage.',
      descEn: 'We model predictive sheets, draft syndicate debt terms, and formalize early risk and corporate agreements.'
    },
    {
      num: '03',
      titleFr: 'Prise d\'actifs & Accompagnement',
      titleEn: 'Equity Allocation',
      descFr: 'Injection de fonds stables, intégration au conseil de surveillance de la holding et pilotage des KPI de croissance.',
      descEn: 'Injecting growth capital, deploying surveillance boards, and tracking operational KPIs to double efficiency.'
    }
  ];

  return (
    <div id="activities-page-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20">
      {/* 1. INTERNAL PAGE HERO */}
      <section className="relative py-20 bg-novis-blue-dark text-white overflow-hidden text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-br from-novis-blue-dark/95 to-novis-blue-royal/90" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-4"
        >
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'NOS COMPÉTENCES STRATÉGIQUES' : 'OUR STRATEGIC PILLARS'}
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
            {language === 'FR' ? '3 Métiers au service de vos ambitions' : '3 Divisions aligned with your goals'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
            {language === 'FR'
              ? 'Participation financière directe, structuration de financement de croissance de PME d\'émergence et maturation de grands projets industriels.'
              : 'Direct capital backing, SME growth credit solutions, and high-performance project pre-feasibility incubation desks.'}
          </p>
        </motion.div>
      </section>

      {/* 2. DYNAMIC WORKSPACE TABS */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left Nav tabs */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/3 flex flex-col gap-4"
            >
              <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase mb-2 block text-left">
                {language === 'FR' ? 'SECTORIAL DIVISIONS' : 'CORES SECTORIAL'}
              </span>
              
              {SERVICES.map((srv) => {
                const isActive = activeTab === srv.id;
                return (
                  <button
                    key={srv.id}
                    onClick={() => setActiveTab(srv.id as any)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 text-left cursor-pointer ${
                      isActive
                        ? 'bg-novis-blue-dark border-transparent text-white shadow-lg translate-x-2'
                        : 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${isActive ? 'bg-white/10 text-white' : 'bg-novis-blue-vivid/5 text-novis-blue-vivid'}`}>
                        {getIcon(srv.id)}
                      </div>
                      <span className="font-display font-semibold text-base sm:text-lg">{srv.title}</span>
                    </div>
                  </button>
                );
              })}
            </motion.div>

            {/* Right Side Content Tab */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:w-2/3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 sm:p-12 rounded-3xl shadow-xs transition-all flex flex-col justify-between"
            >
              {activeSrvInfo && (
                <div key={activeTab} className="flex flex-col gap-6 animate-in fade-in duration-300">
                  <span className="font-mono text-xs text-novis-orange uppercase tracking-widest font-bold text-left">
                    {language === 'FR' ? 'Focus Opérationnel' : 'Strategic Focus'}
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-novis-blue dark:text-white leading-snug text-left">
                    {activeSrvInfo.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-light font-sans text-left">
                    {activeSrvInfo.longDescription}
                  </p>
                  
                  <div className="border-t border-slate-200/60 dark:border-slate-800 mt-6 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="text-novis-green shrink-0" size={18} />
                      <span className="text-xs text-slate-400 font-medium">{language === 'FR' ? 'Prise de décision rapide' : 'Fast and agile governance'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="text-novis-green shrink-0" size={18} />
                      <span className="text-xs text-slate-400 font-medium">{language === 'FR' ? 'Accompagnement de Bout en Bout' : 'End-to-end advisory'}</span>
                    </div>
                  </div>
                </div>
              )}
              
              <button
                onClick={() => setCurrentPage('contact')}
                className="mt-10 bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-montserrat font-bold py-3.5 px-6 rounded-full max-w-max transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{language === 'FR' ? 'SOUMETTRE UN PROJET DE FINANCEMENT' : 'SUBMIT ASSETS FOR COLLABORATION'}</span>
                <ArrowRight size={14} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. DETAILED IMPLEMENTATION SYSTEM WORKFLOW (Steps horizontal) */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3"
          >
            <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
              {language === 'FR' ? 'PROCESSUS EXÉCUTIF' : 'EXECUTIVE WORKFLOW'}
            </span>
            <h2 className="font-display font-semibold text-3xl text-novis-blue dark:text-white">
              {language === 'FR' ? 'Notre méthodologie d\'action' : 'Our action blueprint'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-light max-w-md mx-auto">
              {language === 'FR'
                ? 'Une approche rigoureuse inspirée des banques d\'affaires européennes adaptées aux réalités CEMAC et OHADA.'
                : 'A rigorous protocol inspired by global invest houses customized for Central Africa.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {workflowSteps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between h-72 group hover:translate-y-[-4px] transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <span className="font-display font-bold text-4xl text-novis-orange/30 group-hover:text-novis-orange transition-colors">
                    {step.num}
                  </span>
                  <ShieldCheck className="text-novis-gold/20 group-hover:text-novis-gold transition-colors" size={24} />
                </div>
                
                <div>
                  <h4 className="font-display font-semibold text-lg text-novis-blue dark:text-white mb-2 leading-tight text-left">
                    {language === 'FR' ? step.titleFr : step.titleEn}
                  </h4>
                  <p className="text-slate-400 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-light text-left">
                    {language === 'FR' ? step.descFr : step.descEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ACCORDION FAQ BLOCK */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 flex flex-col gap-3"
          >
            <HelpCircle className="text-novis-gold mx-auto" size={36} />
            <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
              {language === 'FR' ? 'FOIRE AUX QUESTIONS' : 'GENERAL FAQS'}
            </span>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-novis-blue dark:text-white">
              {language === 'FR' ? 'Des réponses claires à vos questions' : 'Answers and legal guidance'}
            </h2>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isFaqOpen = openFaq === idx;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isFaqOpen ? null : idx)}
                    className="w-full text-left p-6 font-display font-semibold text-base sm:text-lg text-novis-blue dark:text-white flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`text-novis-orange transition-transform duration-300 shrink-0 ${
                        isFaqOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      size={18}
                    />
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isFaqOpen ? 'max-h-[300px] border-t border-slate-200/60 dark:border-slate-800' : 'max-h-0'
                    }`}
                  >
                    <div className="p-6 text-slate-500 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-light font-sans text-left">
                      {faq.a}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
