import React, { useState } from 'react';
import { Mail, PhoneCall, MapPin, Send, CheckCircle2, ChevronRight, MessageSquare, Landmark } from 'lucide-react';
import { Candidature } from '../types';

interface ContactProps {
  language: 'FR' | 'EN';
  onAddCandidature: (c: Omit<Candidature, 'id' | 'date' | 'status'>) => void;
}

export default function Contact({ language, onAddCandidature }: ContactProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectSector: 'Agro-industrie',
    capitalRange: '10M - 50M FCFA',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (step === 1 && formData.name && formData.email) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setIsSending(true);
      setTimeout(() => {
        onAddCandidature(formData);
        setIsSending(false);
        setIsSuccess(true);
        setStep(1);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          projectSector: 'Agro-industrie',
          capitalRange: '10M - 50M FCFA',
          message: ''
        });
        setTimeout(() => setIsSuccess(false), 5000);
      }, 1500);
    }
  };

  return (
    <div id="contact-page-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20">
      {/* 1. INTERNAL PAGE HERO */}
      <section className="relative py-20 bg-novis-blue-dark text-white overflow-hidden text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-br from-novis-blue-dark/95 to-novis-blue/90" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-4">
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'CENTRE DE COOPÉRATION' : 'GET IN TOUCH'}
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
            {language === 'FR' ? 'Contactez nos analystes de Bastos' : 'Submit your query to Bastos desk'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl font-sans">
            {language === 'FR'
              ? 'Soumettez un projet d\'investissement ou planifiez un entretien d\'accompagnement financier avec nos cadres.'
              : 'Submit a growth project or arrange a private audience with our investment managers.'}
          </p>
        </div>
      </section>

      {/* 2. CORE WORKSPACE GRID (2 COLUMNS) */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Coordinates & Map Frame */}
            <div className="lg:col-span-5 space-y-8">
              <div className="flex flex-col gap-3">
                <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
                  {language === 'FR' ? 'SIÈGE DE DIRECTION' : 'EXECUTIVE DESK'}
                </span>
                <h2 className="font-display font-semibold text-2xl text-novis-blue dark:text-white leading-tight">
                  {language === 'FR' ? 'Yaoundé-Bastos Cameroun' : 'Bastos, Yaoundé'}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed font-light font-sans">
                  {language === 'FR'
                    ? 'Nos locaux sont situés au cœur du quartier diplomatique, offrant un environnement serein pour négocier des prises d\'actifs stratégiques.'
                    : 'Our workspace occupies Bastos central business circles, guaranteeing supreme confidentiality to partners and executives.'}
                </p>
              </div>

              {/* Icon Details */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-novis-orange/10 flex items-center justify-center text-novis-orange shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white uppercase tracking-wide">
                      {language === 'FR' ? 'Adresse physique' : 'Location Address'}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed mt-1 font-sans">
                      {language === 'FR' 
                        ? 'Yaoundé-Bastos, Derrière l\'Ambassade de Chine' 
                        : 'Yaoundé-Bastos diplomatic quarter, Behind the Embassy of China'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-novis-blue/5 flex items-center justify-center text-novis-blue-vivid shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white uppercase tracking-wide">
                      {language === 'FR' ? 'Emails officiels' : 'Office Emails'}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed mt-1 font-sans">
                      contact@novisholding.cm <br/>
                      invest@novisholding.cm
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                    <PhoneCall size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white uppercase tracking-wide">
                      {language === 'FR' ? 'Permanence Téléphonique' : 'Line center'}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed mt-1 font-mono">
                      +237 600 000 000 <br/>
                      +237 222 000 000
                    </p>
                  </div>
                </div>
              </div>

              {/* Map card wrapper */}
              <div className="rounded-3xl overflow-hidden border border-slate-200/50 dark:border-slate-800 h-64 bg-slate-200 shadow-sm relative">
                {/* Embed OpenStreetMap centered around Bastos area */}
                <iframe
                  title="Yaoundé-Bastos maps context"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=11.5050%2C3.8800%2C11.5250%2C3.9000&amp;layer=mapnik&amp;marker=3.8900%2C11.5150"
                  className="w-full h-full border-none filter contrast-[1.1] grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            {/* Right Column: Multi-Step Interactive Form */}
            <div className="lg:col-span-7 bg-slate-100/60 dark:bg-slate-900 border border-slate-105 p-8 sm:p-12 rounded-3xl shadow-xl">
              
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200/50 dark:border-slate-800">
                <span className="text-[11px] font-montserrat font-bold text-novis-orange uppercase tracking-widest">
                  {language === 'FR' ? `Étape de demande : ${step} sur 2` : `Inquiry step: ${step} of 2`}
                </span>
                
                {/* Step indicators */}
                <div className="flex gap-1">
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 ${step >= 1 ? 'bg-novis-orange' : 'bg-slate-350'}`} />
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 ${step >= 2 ? 'bg-novis-orange w-6' : 'bg-slate-300'}`} />
                </div>
              </div>

              {isSuccess ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
                  <CheckCircle2 className="text-emerald-500 mx-auto" size={56} />
                  <h3 className="font-display font-bold text-xl text-slate-800 dark:text-white">
                     {language === 'FR' ? 'Votre demande a été enregistrée !' : 'Your inquiry was successfully compiled !'}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed font-light">
                     {language === 'FR'
                       ? 'Un email de réception automatique vous a été envoyé. Un gestionnaire de compte de Yaoundé-Bastos prendra attache d\'ici sous 48h.'
                       : 'Our automatic dispatch validated your inputs. A dedicated credit desk manager of Bastos HQ will return to you shortly.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* STEP 1: PERSONAL OR COMPAGNY IDENTIFIERS */}
                  {step === 1 && (
                    <div className="space-y-6 animate-in fade-in duration-300">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {language === 'FR' ? 'Nom ou Raison de contact' : 'Full Name'}
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl py-3 px-4 text-xs dark:text-white outline-none focus:ring-2 focus:ring-novis-orange"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {language === 'FR' ? 'Adresse Email professionnelle' : 'Office Email'}
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl py-3 px-4 text-xs dark:text-white outline-none focus:ring-2 focus:ring-novis-orange animate-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {language === 'FR' ? 'Numéro de Téléphone (+237 / autre)' : 'Phone coordinates'}
                          </label>
                          <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+237 ..."
                            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl py-3 px-4 text-xs dark:text-white outline-none"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {language === 'FR' ? 'Nom de votre Entreprise (si applicable)' : 'Corporate Name'}
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="SARL ... SA ... PME ..."
                            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl py-3 px-4 text-xs dark:text-white outline-none"
                          />
                        </div>
                      </div>

                      <div className="pt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNextStep}
                          disabled={!formData.name || !formData.email}
                          className="px-6 py-3 bg-novis-blue hover:bg-novis-blue-vivid text-white text-xs font-montserrat font-bold rounded-xl shadow-md flex items-center gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <span>{language === 'FR' ? 'ÉTAPE SUIVANTE' : 'NEXT STEP'}</span>
                          <ChevronRight size={14} className="mt-0.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: FINANCING / MESSAGE DETAILS */}
                  {step === 2 && (
                    <div className="space-y-6 animate-in fade-in duration-300">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {language === 'FR' ? 'Division sectorielle ciblée' : 'Target division sector'}
                          </label>
                          <select
                            name="projectSector"
                            value={formData.projectSector}
                            onChange={handleInputChange}
                            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl py-3.5 px-3 text-xs dark:text-white outline-none"
                          >
                            <option value="Agro-industrie">{language === 'FR' ? 'Agro-industrie et Souveraineté' : 'Agro-industrial & Plants'}</option>
                            <option value="Energie solaire">{language === 'FR' ? 'Transition Énergétique Solaire' : 'Solar Hybrid grid'}</option>
                            <option value="Logistique durable">{language === 'FR' ? 'Logistique Urbaine durable' : 'Logistical metro transport'}</option>
                            <option value="Eco immobilier">{language === 'FR' ? 'Éco-construction et Matériaux' : 'Eco Housing materials'}</option>
                          </select>
                        </div>

                        <div className="flex flex-col gap-2">
                          <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {language === 'FR' ? 'Enveloppe financiaire requise' : 'Financing brackets required'}
                          </label>
                          <select
                            name="capitalRange"
                            value={formData.capitalRange}
                            onChange={handleInputChange}
                            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl py-3.5 px-3 text-xs dark:text-white outline-none"
                          >
                            <option value="10M - 50M FCFA">10M - 50M FCFA</option>
                            <option value="50M - 200M FCFA">50M - 200M FCFA</option>
                            <option value="200M - 1B FCFA">200M - 1B FCFA</option>
                            <option value="Supérieur à 1B FCFA">Plus de 1B FCFA</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="font-montserrat text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          {language === 'FR' ? 'Note de présentation / Message' : 'Proposal draft or inquiry message'}
                        </label>
                        <textarea
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          placeholder={language === 'FR' ? 'Veuillez rédiger les détails de votre projet industriel...' : 'Outline your asset requirements ...'}
                          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl py-3.5 px-4 text-xs dark:text-white outline-none focus:ring-2 focus:ring-novis-orange"
                        />
                      </div>

                      <div className="pt-4 flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="px-5 py-3 border border-slate-200 hover:bg-slate-100 text-slate-600 dark:border-slate-700 dark:text-slate-350 text-xs font-montserrat font-bold rounded-xl cursor-pointer"
                        >
                          {language === 'FR' ? 'RETOUR' : 'PREVIOUS'}
                        </button>

                        <button
                          type="submit"
                          disabled={isSending || !formData.message}
                          className="px-6 py-3 bg-novis-orange-burnt hover:bg-novis-orange-dark text-white text-xs font-montserrat font-bold rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {isSending ? (
                            <>
                              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                              <span>{language === 'FR' ? 'ENVOI EN COURS...' : 'SENDING...'}</span>
                            </>
                          ) : (
                            <>
                              <span>{language === 'FR' ? 'SOUMETTRE MON DOSSIER' : 'TRANSMIT PORTFOLIO'}</span>
                              <Send size={14} />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
