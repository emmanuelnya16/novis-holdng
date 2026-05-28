import { useState, useEffect } from 'react';
import { Article } from '../types';
import { Share2, ArrowLeft, Bookmark, Calendar, ArrowRight, ThumbsUp, Heart, Send } from 'lucide-react';
import { motion } from 'motion/react';

interface BlogProps {
  selectedArticle: Article | null;
  setSelectedArticle: (art: Article | null) => void;
  language: 'FR' | 'EN';
  articles: Article[];
}

export default function Blog({ selectedArticle, setSelectedArticle, language, articles }: BlogProps) {
  const [filter, setFilter] = useState<'tous' | 'finance' | 'rse' | 'economie' | 'strategie'>('tous');
  const [likes, setLikes] = useState(14);
  const [hasLiked, setHasLiked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Dynamic initialization with selectedArticle from App level
  useEffect(() => {
    // If selectedArticle changes from outside, it reflects on active state
  }, [selectedArticle]);

  const categories = [
    { id: 'tous', labelFr: 'Tous les insights', labelEn: 'All Insights' },
    { id: 'finance', labelFr: 'Finance', labelEn: 'Corporate Finance' },
    { id: 'rse', labelFr: 'RSE & Impact', labelEn: 'CSR & Impact' },
    { id: 'strategie', labelFr: 'Stratégie', labelEn: 'Capital Strategy' }
  ];

  const filteredArticles = articles.filter(art => 
    filter === 'tous' || art.category === filter
  );

  const handleShare = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(likes + 1);
      setHasLiked(true);
    } else {
      setLikes(likes - 1);
      setHasLiked(false);
    }
  };

  // 1. DETAIL ARTICLE VIEW RENDER
  if (selectedArticle) {
    return (
      <div id="blog-article-detail-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20 min-h-screen">
        {/* Article header banner height 50vh */}
        <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
          <img
            src={selectedArticle.image}
            alt={selectedArticle.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          <div className="absolute bottom-10 left-0 right-0 z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto px-6 flex flex-col gap-4"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center gap-2 text-white bg-white/10 hover:bg-white/20 backdrop-blur-md font-montserrat text-xs font-bold py-2 px-4 rounded-full max-w-max transition-all hover:-translate-x-1 cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>{language === 'FR' ? 'RETOURNER AUX ARTICLES' : 'BACK TO INDEX'}</span>
              </button>

              <span className="bg-novis-orange text-white text-[10px] font-bold py-1 px-3 rounded-md uppercase tracking-wider max-w-max font-montserrat">
                {selectedArticle.category}
              </span>
              
              <h1 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
                {selectedArticle.title}
              </h1>

              <div className="flex items-center gap-4 text-xs text-slate-300 font-light font-sans mt-2">
                <span>{selectedArticle.date}</span>
                <span>·</span>
                <span>{selectedArticle.readingTime} {language === 'FR' ? 'de lecture' : 'read'}</span>
                <span>·</span>
                <span>Par: <span className="text-novis-gold font-bold">{selectedArticle.author}</span></span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Body columns */}
        <section className="py-16 bg-white dark:bg-slate-950">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto px-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left text body */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                
                {/* Simulated prose renderer supporting markdown blocks */}
                <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 antialiased space-y-6">
                  {selectedArticle.content.split('\n\n').map((paragraph, index) => {
                    if (paragraph.startsWith('## ')) {
                      return (
                        <h2 key={index} className="font-display font-semibold text-2xl text-novis-blue dark:text-white pt-4">
                          {paragraph.replace('## ', '')}
                        </h2>
                      );
                    }
                    if (paragraph.startsWith('### ')) {
                      return (
                        <h3 key={index} className="font-display font-semibold text-xl text-slate-800 dark:text-white pt-2">
                          {paragraph.replace('### ', '')}
                        </h3>
                      );
                    }
                    if (paragraph.startsWith('* ')) {
                      return (
                        <ul key={index} className="list-disc pl-5 space-y-2 text-sm leading-relaxed font-light">
                          {paragraph.split('\n').map((li, i) => (
                            <li key={i}>{li.replace('* ', '')}</li>
                          ))}
                        </ul>
                      );
                    }
                    if (paragraph.startsWith('1. ')) {
                      return (
                        <ol key={index} className="list-decimal pl-5 space-y-2 text-sm leading-relaxed font-light">
                          {paragraph.split('\n').map((li, i) => (
                            <li key={i}>{li.replace(/^\d+\.\s+/, '')}</li>
                          ))}
                        </ol>
                      );
                    }
                    return (
                      <p key={index} className="text-sm sm:text-base leading-relaxed font-light font-sans whitespace-pre-wrap">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {/* Feedback rating block */}
                <div className="border-t border-slate-100 dark:border-slate-800 mt-12 pt-8 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleLike}
                      className={`flex items-center gap-2 py-2 px-4 rounded-full border transition-all cursor-pointer ${
                        hasLiked 
                          ? 'bg-red-50 dark:bg-red-950/20 text-red-500 border-red-200' 
                          : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      <ThumbsUp size={14} />
                      <span className="text-xs font-bold">{likes} Likes</span>
                    </button>
                    <button className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-slate-400 hover:text-red-500 transition-colors">
                      <Heart size={14} />
                    </button>
                  </div>
                  
                  <div className="text-xs text-slate-400 font-mono">
                    RCCM CM-NSI-01-2026-B13-00309
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {/* Author profile */}
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 text-center shadow-xs">
                  <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white mb-2 uppercase tracking-wide">
                    {language === 'FR' ? 'Auteur de l\'article' : 'Author'}
                  </h4>
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-100 mx-auto mb-3">
                    <img
                      src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80"
                      alt={selectedArticle.author}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-display font-bold text-sm text-slate-800 dark:text-white block">{selectedArticle.author}</span>
                  <span className="text-[10px] text-slate-400 font-light block mt-1 leading-snug">
                     {language === 'FR' ? 'Analyste & Gérant NOVIS' : 'Lead Analyst & Manager'}
                  </span>
                </div>

                {/* Share Sidebar tools */}
                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6">
                  <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white mb-4 uppercase tracking-wide">
                    {language === 'FR' ? 'Partager l\'insight' : 'Share report'}
                  </h4>
                  <div className="flex flex-col gap-2.5">
                    <button
                      onClick={handleShare}
                      className="w-full flex items-center justify-between bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-100 dark:border-slate-700 py-2.5 px-4 rounded-xl text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300"
                    >
                      <span>{copiedLink ? (language === 'FR' ? 'LIEN COPIÉ !' : 'LINK COPIED !') : (language === 'FR' ? 'COPIER LE LIEN' : 'COPY OFFICE URL')}</span>
                      <Share2 size={13} className="text-slate-400" />
                    </button>
                    <button className="w-full flex items-center justify-between bg-emerald-50 hover:bg-emerald-100 text-emerald-700 py-2.5 px-4 rounded-xl text-xs font-semibold">
                      <span>WhatsApp</span>
                      <Send size={13} className="text-emerald-400" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </section>
      </div>
    );
  }

  // 2. BLOG INDEX VIEW RENDER
  return (
    <div id="blog-index-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20 min-h-screen">
      {/* Internal Hero */}
      <section className="relative py-20 bg-novis-blue-dark text-white overflow-hidden text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542744173-8e18308e5488?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-br from-novis-blue-dark/95 to-novis-blue/90" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-4"
        >
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'ACTUALITÉS & RECHERCHES' : 'PRESS CENTER'}
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
            {language === 'FR' ? 'Rapports & Insights financiers' : 'Insights and financial reports'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
            {language === 'FR'
              ? 'Découvrez nos décryptages réguliers sur le droit OHADA, les levées de fonds CEMAC et les analyses sectorielles RSE au Cameroun.'
              : 'Our periodic decryptions on CEMAC regulatory compliance, private equity allocations, and ESG reports in Central Africa.'}
          </p>
        </motion.div>
      </section>

      {/* Grid of articles */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Controls category bar */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2.5 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`py-2 px-5 rounded-full font-montserrat text-xs font-bold transition-all duration-300 cursor-pointer ${
                  filter === cat.id
                    ? 'bg-novis-blue-vivid text-white shadow-md shadow-novis-blue-vivid/10'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {language === 'FR' ? cat.labelFr : cat.labelEn}
              </button>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((art, idx) => (
              <motion.div
                key={art.slug}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => setSelectedArticle(art)}
                className="group cursor-pointer flex flex-col bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div className="h-48 overflow-hidden relative">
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
                    <div className="text-xs text-slate-400 font-light mb-2 text-left">
                      {art.date} · {art.readingTime}
                    </div>
                    <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white mb-2 group-hover:text-novis-orange transition-colors text-left">
                      {art.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3 font-light mb-4 text-left">
                      {art.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-montserrat font-bold text-novis-blue-vivid inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    <span>{language === 'FR' ? 'LIRE L\'ARTICLE' : 'READ ARTICLE'}</span>
                    <ArrowRight size={12} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
