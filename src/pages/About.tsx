import { Page } from '../types';
import { Shield, Target, Landmark, Award, ArrowRight, UserCheck, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
// @ts-ignore
import logoNovis from '../assets/images/novis_logo_emblem_1779927876686.png';

interface AboutProps {
  setCurrentPage: (page: Page) => void;
  language: 'FR' | 'EN';
}

export default function About({ setCurrentPage, language }: AboutProps) {
  const steps = [
    {
      year: '2026 Q1',
      titleFr: 'Fondation et agréments OHADA',
      titleEn: 'Incorporation & OHADA Registrations',
      descFr: 'Lancement officiel à Yaoundé-Bastos, obtention du RCCM CM-NSI-01-2026-B13-00309 et constitution d\'un capital solide de départ.',
      descEn: 'Official grand launch in Yaoundé-Bastos. Obtaining state registration and organizing core equity funds under subregional standards.'
    },
    {
      year: '2026 Q3',
      titleFr: 'Lancement du pôle Agro-Sanaga',
      titleEn: 'Sanaga Agro-Industrial Launch',
      descFr: 'Première prise de participation structurant à 35% pour moderniser les coopératives de transformation céréalière en zone Sanaga.',
      descEn: 'Strategic direct equity investment (35%) in Sanaga basin grain processing plants and agricultural cooperatives.'
    },
    {
      year: '2026 Q4',
      titleFr: 'Maturation logistique urbaine',
      titleEn: 'Urban Logistical Maturation',
      descFr: 'Lancement de l\'analyse technique et financière du hub logistique vert à Yaoundé-Bastos pour désengorger le transport métropolitain.',
      descEn: 'Deploying deep pre-feasibility analysis on zero-emission last-mile logistics in Bastos central hub.'
    },
    {
      year: '2027',
      titleFr: 'Expansion CEMAC et obligations vertes',
      titleEn: 'CEMAC Region Expansion',
      descFr: 'Syndication financière avec la BEAC pour lancer notre première ligne d\'obligations privées vertes régionales.',
      descEn: 'Structuring mutual private green bonds in Central Africa to finance regional solar infrastructures.'
    }
  ];

  return (
    <div id="about-page-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20">
      {/* 1. INTERNAL PAGE HERO */}
      <section className="relative py-20 bg-novis-blue-dark text-white overflow-hidden text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-br from-novis-blue-dark/95 to-novis-blue/90" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-4"
        >
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'NOTRE INSTITUTION' : 'OUR INSTITUTION'}
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
            {language === 'FR' ? 'Bâtir la souveraineté financière' : 'Building Financial Sovereignty'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
            {language === 'FR'
              ? 'NOVIS HOLDING CAMEROUN SARL canalise l\'épargne productive et les capitaux d\'excellence vers les secteurs à haut rendement de la sous région.'
              : 'NOVIS HOLDING CAMEROUN SARL structures and channels smart investment flows into high-yield sectors in the CEMAC region.'}
          </p>
        </motion.div>
      </section>

      {/* 2. CORPORATE CORE MISSION & VISION VALUES */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group h-[450px]"
            >
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80"
                alt="Corporate discussion office"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                <span className="font-montserrat text-[10px] font-bold tracking-widest text-novis-gold uppercase font-sans">NOVIS OFFICE</span>
                <h4 className="font-display font-semibold text-lg mt-1 font-sans">{language === 'FR' ? 'Siège social de Bastos, Yaoundé' : 'Bastos HQ, Yaoundé'}</h4>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
                {language === 'FR' ? 'NOTRE AMBITION SOCIO-ÉCONOMIQUE' : 'OUR STRATEGIC AMBITION'}
              </span>
              <h2 className="font-display font-semibold text-3xl text-novis-blue dark:text-white leading-tight">
                {language === 'FR' 
                  ? 'Accompagner la mutation industrielle du Cameroun' 
                  : 'Powering the Industrial emergence of Cameroon'}
              </h2>
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                {language === 'FR'
                  ? 'À l\'heure de la stratégie nationale SND30, NOVIS HOLDING CAMEROUN se positionne comme un pivot de co-développement financier régional. Nous intervenons en étroite coopération avec des acteurs bancaires et institutionnels pour lever les freins réglementaires, maturer les risques et injecter des capitaux sains.'
                  : 'In alignment with the SND30 national development framework, we act as a central hub for regional co-financial backing. We intervene alongside major corporate banks and regulatory offices to secure regulatory processes and de-risk early stage investments.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <Target size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-base text-novis-blue dark:text-white">{language === 'FR' ? 'L\'Impact Mesurable' : 'Measurable Impact'}</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{language === 'FR' ? 'Nous privilégions les projets créant plus de 100 emplois décents.' : 'We prioritize ventures and plants triggering over 100 green local employments.'}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-novis-blue/5 dark:bg-white/5 flex items-center justify-center text-novis-blue-vivid">
                    <Shield size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-base text-novis-blue dark:text-white">{language === 'FR' ? 'Sécurité Juridique' : 'Legal Compliance'}</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{language === 'FR' ? 'Application stricte des règles OHADA et de conformité fiscale.' : 'Under high strict compliance with uniform OHADA laws and local tax rules.'}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2.5 EMBLEMATIC LOGO & BRAND DESCRIPTION SECTION */}
      <section className="py-24 bg-[#fafbfc] dark:bg-slate-950/60 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left side: Animated Large Emblem Representation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative flex items-center justify-center p-4 sm:p-12 min-h-[420px]"
            >
              {/* Spinning orbiting lines */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25 dark:opacity-15">
                <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full border-2 border-dashed border-novis-gold animate-[spin_60s_linear_infinite]" />
                <div className="absolute w-[60%] h-[60%] rounded-full border border-double border-novis-orange animate-[spin_35s_linear_infinite_reverse]" />
              </div>

              {/* Ambient radiant color blobs */}
              <div className="absolute w-40 h-40 bg-novis-orange/15 dark:bg-novis-orange/5 rounded-full blur-3xl" />
              <div className="absolute w-56 h-56 bg-novis-blue-vivid/10 dark:bg-novis-blue-royal/5 rounded-full blur-3xl -translate-y-6" />

              {/* Monolithic Badge Layer */}
              <motion.div 
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="relative p-6 rounded-3xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-novis-blue-dark/95 border border-slate-200/80 dark:border-slate-800 shadow-2xl flex flex-col items-center justify-center max-w-sm w-full"
              >
                {/* Master Badge Icon Iconframe with Real Logo Image */}
                <div className="relative w-full aspect-[16/10] rounded-2xl bg-white flex items-center justify-center p-4 shadow-xl group overflow-hidden">
                  {/* Subtle hover shining reflection effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] pointer-events-none z-20" />
                  
                  {/* Beautiful logo image */}
                  <img 
                    src={logoNovis} 
                    alt="Logo NOVIS HOLDING" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain relative z-10 group-hover:scale-105 transition-transform duration-[850ms] ease-out" 
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Right side: Informative & Vision description */}
            <motion.div
              initial={{ opacity: 0, x: 45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="flex flex-col gap-6"
            >
              <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase text-left">
                {language === 'FR' ? 'NOTRE SIGNATURE VISUELLE' : 'OUR VISUAL IDENTITY'}
              </span>
              <h2 className="font-display font-bold text-3xl text-novis-blue dark:text-white leading-tight text-left">
                {language === 'FR' 
                  ? "L'Emblème d'une Ambition d'Excellence" 
                  : "The Seal of an Ambitious Future"}
              </h2>
              
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed font-light text-left">
                {language === 'FR'
                  ? "Le logotype officiel de NOVIS HOLDING CAMEROUN incarne de manière forte la solidité fiduciaire et la clarté stratégique de notre institution. En s'appuyant sur des bases géométriques strictes, notre design unifie l'éthique règlementaire de la zone CEMAC avec la vitalité constructive de l'agro-industrie régionale."
                  : "The official corporate insignia of NOVIS HOLDING CAMEROUN portrays fiduciary safety and deep sectorial strategic clarity. Governed by precise geometric layouts, it matches strict CEMAC regulatory guidelines with the dynamic forces of subregional industrial development."}
              </p>

              {/* Explanatory components of Logo colors */}
              <div className="space-y-4 border-t border-slate-100 dark:border-slate-800/80 pt-6 mt-2">
                <div className="flex items-start gap-4">
                  <div className="w-4 h-4 rounded-full bg-novis-blue-royal shrink-0 mt-1 shadow-sm border border-slate-200 dark:border-slate-800" />
                  <div className="text-left">
                    <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white">
                      {language === 'FR' ? 'Le Bleu Royal : Ordre, Rigueur & Confiance' : 'Royal Blue: Trust, Rigor & Stabilities'}
                    </h4>
                    <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                      {language === 'FR' 
                        ? "Il illustre l'alignement strict de notre holding sur les réglementations OHADA et la rigueur dans la syndication d'actifs avec les institutions de crédit mondiales." 
                        : "It underlines our direct alignment with OHADA statutes and the institutional rigor deployed within syndication flows with global investment houses."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-4 h-4 rounded-full bg-novis-gold shrink-0 mt-1 shadow-sm border border-slate-200 dark:border-slate-800" />
                  <div className="text-left">
                    <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white">
                      {language === 'FR' ? "L'Or Impérial : Souveraineté & Richesse Productive" : 'Imperial Gold: Regional Savings & Productivity'}
                    </h4>
                    <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                      {language === 'FR' 
                        ? "Représente la canalisation de l'épargne productive vers la création d'unités de transformation durables sur le territoire camerounais." 
                        : "Represents the active guidance of smart savings to structured, reliable, long-term processing plants in Central Africa."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-4 h-4 rounded-full bg-novis-orange shrink-0 mt-1 shadow-sm border border-slate-200 dark:border-slate-800" />
                  <div className="text-left">
                    <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white">
                      {language === 'FR' ? "L'Orange Incandescent : Agilité & Transition Énergétique" : 'Incandescent Orange: High Agility & Green Transition'}
                    </h4>
                    <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                      {language === 'FR' 
                        ? "Surnomme l'aurore industrielle, le dynamisme proactif de nos équipes sur le terrain et notre engagement rattaché aux critères RSE." 
                        : "Focuses on clean energy transition, the proactive dedication of our desk teams, and our direct support to zero-carbon operations."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. FOCUS PORTRAIT GÉRANT (EGOLO EFOUDEBE Achille Thierry) */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1"
            >
              <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase text-left">
                {language === 'FR' ? 'LE MOT DU GÉRANT' : 'MANAGER OFFICE ADRESSE'}
              </span>
              <h2 className="font-display font-semibold text-3xl text-novis-blue dark:text-white text-left">
                EGOLO EFOUDEBE Achille Thierry
              </h2>
              <span className="text-xs font-mono uppercase tracking-widest text-novis-orange font-bold -mt-3 text-left">
                {language === 'FR' ? 'Gérant Fondateur & Stratège Principal' : 'Founding Manager & Lead Strategist'}
              </span>
              
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed italic font-light font-sans border-l-4 border-novis-orange pl-4 py-1 text-left">
                {language === 'FR'
                  ? '"Notre engagement est de prouver que l\'Afrique centrale regorge d\'opportunités d\'investissement d\'envergure mondiale. NOVIS Holding n\'est pas un simple apporteur de fonds : nous sommes des bâtisseurs d\'écosystèmes industriels de haute performance."'
                  : '"Our core commitment is to prove that Central Africa is overflowing with world-class investment gems. NOVIS is not a simple silent capital sponsor: we structuralise high-performing modern industrial ecosystems."'}
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light text-left">
                {language === 'FR'
                  ? 'Financier de carrière et expert de la structuration des marchés de capitaux dans l\'espace CEMAC, Thierry Egolo dirige NOVIS avec la conviction que la maturation précoce des concepts est le seul garant de l\'attractivité des investisseurs institutionnels mondiaux.'
                  : 'A corporate financier and specialist in structuring capital assets in Central Africa, Thierry Egolo chairs NOVIS with the firm belief that robust early maturation of projects is the golden trigger to global institutional investor syndicates.'}
              </p>

              <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200/40 max-w-max">
                <UserCheck className="text-novis-gold shrink-0" size={20} />
                <span className="text-xs font-montserrat font-bold text-novis-blue dark:text-white">
                  {language === 'FR' ? 'RCCM CM-NSI-01-2026-B13-00309 validé' : 'OHADA RCCM Certified'}
                </span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 order-1 lg:order-2"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl bg-slate-300">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
                  alt="Portrait Achille Thierry EGOLO"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.93] contrast-[1.05]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-novis-blue-dark/95 via-novis-blue-dark/50 to-transparent p-6 text-white text-center">
                  <h3 className="font-display font-semibold text-lg">EGOLO EFOUDEBE Achille Thierry</h3>
                  <p className="text-xs text-novis-gold tracking-wide font-montserrat uppercase mt-0.5">{language === 'FR' ? 'Gérant NOVIS HOLDING CAMEROUN' : 'Manager Director'}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE TIMELINE / PAST AND FUTURE STEPS */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3"
          >
            <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
              {language === 'FR' ? 'FONDATIONS & PROGRES' : 'TIMELINE PROGRESS'}
            </span>
            <h2 className="font-display font-semibold text-3xl text-novis-blue dark:text-white">
              {language === 'FR' ? 'Notre feuille de route stratégique' : 'Our strategic agenda'}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative mt-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 relative z-10 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="text-novis-orange shrink-0" size={16} />
                    <span className="font-mono text-xs text-novis-orange font-bold tracking-wide">{step.year}</span>
                  </div>
                  <h4 className="font-display font-semibold text-base text-novis-blue dark:text-white mb-2 leading-tight">
                    {language === 'FR' ? step.titleFr : step.titleEn}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-light">
                    {language === 'FR' ? step.descFr : step.descEn}
                  </p>
                </div>
                
                {/* Visual Connector Dot */}
                <div className="absolute top-[22px] right-[-16px] w-[32px] h-[1px] bg-slate-200 dark:bg-slate-800 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PORTRAIT DE BRUITS DE FONDS - MENTIONS FIN DE PAGE */}
      <section className="py-20 bg-gradient-to-br from-novis-blue-dark to-novis-blue-royal text-white text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-6 flex flex-col gap-6 items-center"
        >
          <Landmark size={44} className="text-novis-gold" />
          <h2 className="font-display font-bold text-3xl">
            {language === 'FR' ? 'Un ancrage diplomatique et d\'affaires d\'exception' : 'Premier commercial district base'}
          </h2>
          <p className="text-slate-200 text-sm leading-relaxed max-w-xl font-light">
            {language === 'FR'
              ? 'Idéalement implanté à Yaoundé-Bastos, derrière l\'Ambassade de Chine, notre bureau de direction accueille les investisseurs et délégations gouvernementales sur rendez-vous.'
              : 'Our executive offices are physically situated in Bastos diplomatic quarter of Yaoundé, offering direct access to state structures and major diplomatic offices.'}
          </p>
          <button
            onClick={() => setCurrentPage('contact')}
            className="bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-montserrat font-bold py-3.5 px-6 rounded-full transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <span>{language === 'FR' ? 'PLANIFIER UN ENTRETIEN' : 'SCHEDULE AN AUDIENCE'}</span>
            <ArrowRight size={14} />
          </button>
        </motion.div>
      </section>
    </div>
  );
}
