interface MentionsProps {
  language: 'FR' | 'EN';
}

export default function Mentions({ language }: MentionsProps) {
  return (
    <div id="mentions-page-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20">
      {/* internal header */}
      <section className="relative py-20 bg-novis-blue-dark text-white overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-novis-blue-dark/95 to-novis-blue/90" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-4">
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'CONFIDENTIALITÉ & TRANSPARENCE' : 'OFFICIAL DISCLAIMERS'}
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
            {language === 'FR' ? 'Mentions Légales & Statuts OHADA' : 'Legal Mentions & OHADA Status'}
          </h1>
        </div>
      </section>

      {/* content body */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-6 space-y-8 text-sm sm:text-base leading-relaxed text-slate-500 dark:text-slate-300 font-light">
          
          <div className="border-b border-slate-150 pb-6">
            <h3 className="font-display font-semibold text-xl text-novis-blue dark:text-white mb-3">
              {language === 'FR' ? '1. Identification de la Société' : '1. Corporate Identification'}
            </h3>
            <p>
              {language === 'FR' ? (
                <>
                  Le présent site internet est la propriété exclusive de{' '}
                  <strong>NOVIS HOLDING CAMEROUN SARL</strong>, société à responsabilité limitée régie par le traité pour l’harmonisation en Afrique du droit des affaires (OHADA) relative au droit des sociétés commerciales. <br/>
                  <span className="font-mono mt-2 block bg-slate-50 dark:bg-slate-900 border p-3 rounded-lg text-xs leading-relaxed text-slate-500">
                    Dénomination sociale : NOVIS HOLDING CAMEROUN SARL <br/>
                    Gérant Statutaire : M. EGOLO EFOUDEBE Achille Thierry <br/>
                    Numéro de RCCM : CM-NSI-01-2026-B13-00309 <br/>
                    Capital Social : 100 000 FCFA <br/>
                    Siège Social : Yaoundé-Bastos (Derrière l’Ambassade de Chine), Cameroun
                  </span>
                </>
              ) : (
                <>
                  This sovereign legal repository is issued directly by{' '}
                  <strong>NOVIS HOLDING CAMEROUN SARL</strong>, structured under Central African OHADA laws. <br/>
                  <span className="font-mono mt-2 block bg-slate-50 dark:bg-slate-900 border p-3 rounded-lg text-xs leading-relaxed text-slate-500">
                    Social Name: NOVIS HOLDING CAMEROUN SARL <br/>
                    Managing Director: Mr EGOLO EFOUDEBE Achille Thierry <br/>
                    RCCM Registry: CM-NSI-01-2026-B13-00309 <br/>
                    Authorized Capital: 100,000 FCFA <br/>
                    Director office: Yaoundé-Bastos (Behind Chinese Embassy), Cameroon
                  </span>
                </>
              )}
            </p>
          </div>

          <div className="border-b border-slate-150 pb-6">
            <h3 className="font-display font-semibold text-xl text-novis-blue dark:text-white mb-3">
              {language === 'FR' ? '2. Propriété Intellectuelle' : '2. Intellectual Property'}
            </h3>
            <p>
              {language === 'FR' ? (
                <>
                  L’ensemble de ce site (logo, textes, grilles taxonomiques, design system, icônes) relève de la législation camerounaise et africaine de la propriété intellectuelle. Toute copie ou contrefaçon est passible de sanctions conformément aux juridictions OHADA de Yaoundé.
                </>
              ) : (
                <>
                  All trademarks, layouts, fonts pairings, color variables and components displayed in this portal are the intellectual assets of under Cameroon laws. Any non-authorized reproduction is punishable by central legal units in Cameroonian courts.
                </>
              )}
            </p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-xl text-novis-blue dark:text-white mb-3">
              {language === 'FR' ? '3. Limitation de Responsabilité' : '3. General Disclaimer'}
            </h3>
            <p>
              {language === 'FR' ? (
                <>
                  Les données financières, de maturation et d’analyses publiées dans nos articles sont partagées à titre informatif et d’expertise institutionnelle. Elles ne sauraient se substituer à des offres bancaires contractuelles formelles, et font l’objet de conventions distinctes signées sous seing privé.
                </>
              ) : (
                <>
                  The analytical reports, portfolios parameters, estimation figures, and blog decryptions are published strictly as professional insight pointers. Formal backing operations and private equity placements are exclusively formalized on separate contractual covenants signed off-line.
                </>
              )}
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
