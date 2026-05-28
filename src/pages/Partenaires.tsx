import React, { useState } from 'react';
import { Page, Partner } from '../types';
import { Handshake, Target, ArrowRight, CheckCircle, ShieldCheck, Mail } from 'lucide-react';

interface PartenairesProps {
  setCurrentPage: (page: Page) => void;
  language: 'FR' | 'EN';
  partners: Partner[];
}

export default function Partenaires({ setCurrentPage, language, partners }: PartenairesProps) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [partnerType, setPartnerType] = useState('prive');
  const [email, setEmail] = useState('');
  const [proposal, setProposal] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && org && email && proposal) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setName('');
        setOrg('');
        setEmail('');
        setProposal('');
      }, 5000);
    }
  };

  return (
    <div id="partners-page-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20">
      {/* 1. INTERNAL HERO */}
      <section className="relative py-20 bg-novis-blue-dark text-white overflow-hidden text-center">
        <div className="absolute inset-x-0 inset-y-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-br from-novis-blue-dark/95 to-novis-blue-royal/90" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-4">
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'ALLIANCES STRATÉGIQUES' : 'ALLIANCE ECOSYSTEM'}
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
            {language === 'FR' ? 'Nos partenaires institutionnels' : 'Our Institutional Alliances'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
            {language === 'FR'
              ? 'Nous coopérons avec les ministères régulateurs, les banques d\'affaires de la CEMAC et les institutions d\'appui locales.'
              : 'We operate along sovereign regulatory offices, Central African banks, and investment support structures.'}
          </p>
        </div>
      </section>

      {/* 2. ALLIANCES DIRECTORY */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-8 flex flex-col sm:flex-row gap-6 items-center shadow-xs hover:shadow-lg transition-shadow"
              >
                <div className="w-28 h-28 bg-white dark:bg-slate-800 rounded-xl overflow-hidden shrink-0 border border-slate-100 dark:border-slate-700 p-3 flex items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <span className="bg-novis-blue/10 dark:bg-white/10 text-novis-blue-vivid dark:text-novis-gold text-[10px] font-bold py-1 px-3 rounded-md uppercase tracking-wide">
                    {partner.type}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white mt-3 mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COOP TYPES CARD INFO */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
            <Handshake className="text-novis-gold mx-auto" size={32} />
            <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
              {language === 'FR' ? 'SECTORIAL TYPES' : 'ALLIANCE MATRIX'}
            </span>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-novis-blue dark:text-white">
              {language === 'FR' ? 'Comment nous coopérons ?' : 'Our cooperation models'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col gap-4">
              <span className="font-display font-bold text-lg text-novis-blue dark:text-white">
                 {language === 'FR' ? 'Syndication Financière' : 'Investment Syndicate'}
              </span>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light">
                {language === 'FR'
                  ? 'Co-investissement stratégique sur des projets matures requérant un syndicat de dette majeur ou des fonds d\'apport stable.'
                  : 'Strategic co-capital placements alongside commercial banks and state asset registries.'}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col gap-4">
              <span className="font-display font-bold text-lg text-novis-blue dark:text-white">
                 {language === 'FR' ? 'Développement RSE Vert' : 'CSR & Ecology Joint-Venture'}
              </span>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light">
                {language === 'FR'
                  ? 'Partenariats avec des fonds environnementaux mondiaux pour déployer des infrastructures solaires métropolitaines et des constructions bioclimatiques.'
                  : 'Alliances with global green registries to build urban solar assets and bioclimatic eco-concrete structures.'}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col gap-4">
              <span className="font-display font-bold text-lg text-novis-blue dark:text-white">
                 {language === 'FR' ? 'Accompagnement OHADA' : 'Legal & Compliance Desk'}
              </span>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-light">
                {language === 'FR'
                  ? 'Collaboration directe avec des cabinets d\'avocats internationaux pour garantir une sécurité d\'investissements maximale.'
                  : 'Direct interfaces with international corporate cabinets to bulletproof legal frameworks under OHADA rules.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BECOME A PARTNER SIMULATION FORM */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 sm:p-12 rounded-3xl shadow-lg">
            <div className="text-center mb-10 flex flex-col gap-3">
              <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
                {language === 'FR' ? 'SOUMETTRE UN PROJET' : 'BECOME STRATEGIC ALLY'}
              </span>
              <h2 className="font-display font-semibold text-2xl text-novis-blue dark:text-white">
                {language === 'FR' ? 'Proposer une synergie de partenariat' : 'Submit a partnership synergy'}
              </h2>
            </div>

            {isSubmitted ? (
              <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
                <CheckCircle className="text-emerald-500 mx-auto" size={48} />
                <h4 className="font-display font-bold text-lg text-slate-800 dark:text-white">
                  {language === 'FR' ? 'Proposition transmise avec succès !' : 'Proposal successfully dispatched!'}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs max-w-sm mx-auto leading-relaxed">
                  {language === 'FR'
                    ? 'Le bureau d\'EGOLO EFOUDEBE Achille Thierry examinera votre document d\'ici sous 72 heures ouvrables.'
                    : 'The direct office of manager Achille Thierry Egolo will inspect your assets under 72 open business hours.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {language === 'FR' ? 'Nom du Représentant' : 'Representative Name'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl py-3 px-4 text-xs dark:text-white outline-none focus:ring-2 focus:ring-novis-orange focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {language === 'FR' ? 'Institution / Compagnie' : 'Institution / Company'}
                    </label>
                    <input
                      type="text"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl py-3 px-4 text-xs dark:text-white outline-none focus:ring-2 focus:ring-novis-orange focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {language === 'FR' ? 'Adresse Email de Contact' : 'Office Email'}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl py-3 px-4 text-xs dark:text-white outline-none focus:ring-2 focus:ring-novis-orange focus:border-transparent"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {language === 'FR' ? 'Type de Partenariat' : 'Cooperation Structure'}
                    </label>
                    <select
                      value={partnerType}
                      onChange={(e) => setPartnerType(e.target.value)}
                      className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl py-3 px-3 text-xs dark:text-white outline-none focus:ring-2 focus:ring-novis-orange focus:border-transparent"
                    >
                      <option value="prive">{language === 'FR' ? 'Co-financement Privé' : 'Co-funding Private'}</option>
                      <option value="public">{language === 'FR' ? 'Synergie Publique (EDF / SND30)' : 'Sovereign Desk Support'}</option>
                      <option value="international">{language === 'FR' ? 'Fonds Écologiques Internationaux' : 'Ecology Green Registry'}</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {language === 'FR' ? 'Description de la synergie' : 'Cooperation blueprint summary'}
                  </label>
                  <textarea
                    rows={4}
                    value={proposal}
                    onChange={(e) => setProposal(e.target.value)}
                    required
                    placeholder={language === 'FR' ? 'Décrivez comment NOVIS et votre compagnie peuvent co-investir...' : 'Explain how we can synergize asset deployment...'}
                    className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl py-3 px-4 text-xs dark:text-white outline-none focus:ring-2 focus:ring-novis-orange focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-novis-orange-burnt hover:bg-novis-orange-dark text-white text-xs font-montserrat font-bold py-4 rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{language === 'FR' ? 'TRANSMETTRE LA PROPOSITION' : 'DISPATCH PARTNERSHIP DOSSIER'}</span>
                  <ArrowRight size={14} className="mt-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
