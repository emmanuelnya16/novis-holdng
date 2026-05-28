import React, { useState } from 'react';
import { 
  Project, 
  Partner, 
  Article, 
  PhotoItem, 
  Candidature 
} from '../types';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  BookOpen, 
  Image as ImageIcon, 
  Inbox, 
  Plus, 
  Trash2, 
  Edit, 
  Check, 
  X, 
  Eye, 
  CheckCircle2, 
  TrendingUp, 
  Calendar, 
  MapPin, 
  Lock, 
  PlusCircle, 
  Save, 
  Filter,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminProps {
  language: 'FR' | 'EN';
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  partners: Partner[];
  setPartners: React.Dispatch<React.SetStateAction<Partner[]>>;
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  photos: PhotoItem[];
  setPhotos: React.Dispatch<React.SetStateAction<PhotoItem[]>>;
  candidatures: Candidature[];
  setCandidatures: React.Dispatch<React.SetStateAction<Candidature[]>>;
}

type AdminTab = 'stats' | 'projects' | 'partners' | 'blog' | 'gallery' | 'candidatures';

export default function Admin({
  language,
  projects,
  setProjects,
  partners,
  setPartners,
  articles,
  setArticles,
  photos,
  setPhotos,
  candidatures,
  setCandidatures
}: AdminProps) {
  // Authentication state (simple, secure visual credential wrapper)
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Default direct access to let users play with it instantly
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Active workspace tab
  const [activeTab, setActiveTab] = useState<AdminTab>('stats');
  
  // Toast notifications
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Search/Filters in Admin panel
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [candidatureFilter, setCandidatureFilter] = useState<string>('all');

  // Modal CRUD controllers (Entity manipulation state)
  const [activeItem, setActiveItem] = useState<{
    type: 'project' | 'partner' | 'article' | 'photo' | 'candidature';
    mode: 'create' | 'edit' | 'view';
    data: any;
  } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Gérant code is 2026 for easy testing or 'novis2026'
    if (passcode === '2026' || passcode.toLowerCase() === 'novis') {
      setIsAuthenticated(true);
      showToast(language === 'FR' ? 'Accès autorisé à Yaoundé Bastos Console' : 'Access granted to Yaoundé Bastos desk', 'success');
    } else {
      setAuthError(language === 'FR' ? 'Code confidentiel incorrect.' : 'Invalid passcode.');
    }
  };

  // COUNTERS / ANALYTICAL INSIGHTS
  const statsSummary = {
    totalProjects: projects.length,
    activeProjects: projects.filter(p => p.status === 'en_cours').length,
    completedProjects: projects.filter(p => p.status === 'termine').length,
    totalPartners: partners.length,
    totalArticles: articles.length,
    totalPhotos: photos.length,
    totalCandidatures: candidatures.length,
    unreadCandidatures: candidatures.filter(c => c.status === 'non_lu').length,
    averageMaturity: Math.round(projects.reduce((sum, p) => sum + p.maturity, 0) / (projects.length || 1))
  };

  // CANDIDATURE TRASH & UPDATE TRIGGERS
  const updateCandidatureStatus = (id: string, newStatus: 'non_lu' | 'lu' | 'traite' | 'archive') => {
    setCandidatures(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
    showToast(
      language === 'FR' 
        ? `Statut de candidature mis à jour : ${newStatus.toUpperCase()}` 
        : `Candidate status updated: ${newStatus.toUpperCase()}`,
      'info'
    );
  };

  const deleteCandidature = (id: string) => {
    if (confirm(language === 'FR' ? 'Confirmer la suppression de ce message / dossier ?' : 'Confirm deletion of this candidate file?')) {
      setCandidatures(prev => prev.filter(c => c.id !== id));
      showToast(language === 'FR' ? 'Dossier supprimé du registre.' : 'Record deleted from registry.', 'error');
    }
  };

  // GENERAL DELETE UTILITY
  const deleteItem = (type: 'project' | 'partner' | 'article' | 'photo', idOrSlug: string) => {
    if (confirm(language === 'FR' ? `Êtes-vous sûr de vouloir supprimer cet élément ?` : `Are you sure you want to delete this element?`)) {
      switch (type) {
        case 'project':
          setProjects(prev => prev.filter(p => p.id !== idOrSlug));
          break;
        case 'partner':
          setPartners(prev => prev.filter(p => p.id !== idOrSlug));
          break;
        case 'article':
          setArticles(prev => prev.filter(a => a.slug !== idOrSlug));
          break;
        case 'photo':
          setPhotos(prev => prev.filter(ph => ph.id !== idOrSlug));
          break;
      }
      showToast(
        language === 'FR' ? 'Élément supprimé avec succès.' : 'Element deleted successfully.', 
        'error'
      );
    }
  };

  // MODAL SAVE HANDLER (CRUD CREATE OR UPDATE)
  const saveItemChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeItem) return;

    const { type, mode, data } = activeItem;

    if (type === 'project') {
      if (mode === 'create') {
        const newProj: Project = {
          ...data,
          id: `proj-${Date.now()}`,
          maturity: Number(data.maturity) || 0
        };
        setProjects(prev => [newProj, ...prev]);
        showToast(language === 'FR' ? 'Projet ajouté en maturation.' : 'Project added to maturation.', 'success');
      } else {
        setProjects(prev => prev.map(p => p.id === data.id ? { ...data, maturity: Number(data.maturity) } : p));
        showToast(language === 'FR' ? 'Modifications de l\'actif enregistrées.' : 'Asset modifications saved.', 'success');
      }
    } else if (type === 'partner') {
      if (mode === 'create') {
        const newPartner: Partner = {
          ...data,
          id: `part-${Date.now()}`
        };
        setPartners(prev => [newPartner, ...prev]);
        showToast(language === 'FR' ? 'Nouveau partenaire allié enregistré.' : 'New strategic partner registered.', 'success');
      } else {
        setPartners(prev => prev.map(p => p.id === data.id ? data : p));
        showToast(language === 'FR' ? 'Données partenaire actualisées.' : 'Partner parameters updated.', 'success');
      }
    } else if (type === 'article') {
      if (mode === 'create') {
        const autoSlug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const newArt: Article = {
          ...data,
          slug: data.slug || autoSlug,
          date: data.date || new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
          readingTime: data.readingTime || '4 min'
        };
        setArticles(prev => [newArt, ...prev]);
        showToast(language === 'FR' ? 'Article de blog publié dans la revue.' : 'Blog article published in review.', 'success');
      } else {
        setArticles(prev => prev.map(a => a.slug === data.slug ? data : a));
        showToast(language === 'FR' ? 'Article éditorial actualisé.' : 'Editorial article synchronized.', 'success');
      }
    } else if (type === 'photo') {
      if (mode === 'create') {
        const newPhoto: PhotoItem = {
          ...data,
          id: `photo-${Date.now()}`
        };
        setPhotos(prev => [newPhoto, ...prev]);
        showToast(language === 'FR' ? 'Illustration ajoutée au mur.' : 'Illustration added to gallery wall.', 'success');
      } else {
        setPhotos(prev => prev.map(ph => ph.id === data.id ? data : ph));
        showToast(language === 'FR' ? 'Métadonnées photo modifiées.' : 'Photo metadata scaled.', 'success');
      }
    }

    setActiveItem(null); // Close modal
  };

  const openCreateModal = (type: 'project' | 'partner' | 'article' | 'photo') => {
    let initialData = {};
    if (type === 'project') {
      initialData = { title: '', category: 'participation', status: 'en_cours', sector: '', location: '', description: '', longDescription: '', maturity: 20, date: 'Juin 2026', image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1200' };
    } else if (type === 'partner') {
      initialData = { name: '', logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400', type: 'prive', description: '' };
    } else if (type === 'article') {
      initialData = { title: '', category: 'finance', author: 'EGOLO EFOUDEBE Achille Thierry', excerpt: '', content: '## Nouveau titre éditorial\n\nRédigez l\'article de blog en markdown...', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200' };
    } else if (type === 'photo') {
      initialData = { title: '', category: 'projets', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800' };
    }

    setActiveItem({
      type,
      mode: 'create',
      data: initialData
    });
  };

  const openEditModal = (type: 'project' | 'partner' | 'article' | 'photo', existingObj: any) => {
    setActiveItem({
      type,
      mode: 'edit',
      data: { ...existingObj }
    });
  };

  const openViewModal = (type: 'candidature', existingObj: any) => {
    // Automatically mark as read if it was unread
    if (existingObj.status === 'non_lu') {
      updateCandidatureStatus(existingObj.id, 'lu');
    }
    setActiveItem({
      type,
      mode: 'view',
      data: existingObj
    });
  };

  if (!isAuthenticated) {
    // Premium Lock screen design
    return (
      <div className="pt-32 pb-24 min-h-screen bg-slate-900 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-950 border border-slate-800 p-8 sm:p-12 rounded-3xl max-w-md w-full text-center space-y-6 shadow-2xl"
        >
          <div className="w-16 h-16 rounded-2xl bg-novis-orange/10 border border-novis-gold/30 flex items-center justify-center text-novis-gold mx-auto animate-bounce">
            <Lock size={28} />
          </div>
          
          <div className="space-y-2">
            <h2 className="font-display font-bold text-2xl text-white">
              {language === 'FR' ? 'Accès Restreint Gérant' : 'Restricted Desk Access'}
            </h2>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              {language === 'FR' 
                ? 'Cette console est réservée au cabinet d\'investissement de Yaoundé-Bastos. Pour tester, saisissez "novis" ou "2026".'
                : 'This system is secured by Bastos credit managers. To access in developer preview, use "novis" or "2026".'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="password"
              placeholder="•••••"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setAuthError('');
              }}
              className="w-full bg-slate-900 border border-slate-800 focus:border-novis-orange rounded-xl text-center py-3 text-lg text-white font-mono outline-none tracking-widest focus:ring-2 focus:ring-novis-orange"
            />
            {authError && (
              <p className="text-xs text-rose-500 font-medium font-sans">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-bold font-montserrat uppercase rounded-xl tracking-wider cursor-pointer shadow-lg transition-transform active:scale-95"
            >
              {language === 'FR' ? 'SE CONNECTER' : 'ACCESS DESK'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div id="admin-workspace-root" className="bg-[#f8fafc] dark:bg-slate-950 min-h-screen pt-24 pb-20 text-slate-800 dark:text-slate-100 font-sans">
      
      {/* Dynamic Toast Feedback Overlay */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`fixed top-20 right-6 z-50 py-3 px-5 rounded-xl text-xs font-semibold shadow-2xl flex items-center gap-2 border border-black/10 animate-fade-in ${
              toast.type === 'success' 
                ? 'bg-emerald-500 text-white' 
                : toast.type === 'error' 
                ? 'bg-rose-500 text-white' 
                : 'bg-novis-blue text-white'
            }`}
          >
            <CheckCircle2 size={15} />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* TOP HEADER PANEL */}
        <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-8 border-b border-slate-200/60 dark:border-slate-800 mb-10">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-novis-gold uppercase">
                {language === 'FR' ? 'Système Opérationnel • Yaoundé Bastos' : 'System Operations • Bastos Desk'}
              </span>
            </div>
            <h1 className="font-display font-medium text-3xl sm:text-4xl text-novis-blue dark:text-white flex items-center gap-3">
              <span className="text-novis-orange"><LayoutDashboard size={30} /></span>
              <span>{language === 'FR' ? 'Console de Direction' : 'Executive Management Console'}</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-550 dark:text-slate-400 font-light leading-relaxed">
              {language === 'FR' 
                ? 'Administrez le catalogue d\'investissements, les revues d\'actualités techniques de NOVIS et répondez aux candidatures.' 
                : 'Coordinate project registry, corporate alliances, financial revues, and dispatch partner files.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAuthenticated(false)}
              className="py-2.5 px-4 rounded-xl border border-slate-200/80 hover:bg-slate-100 text-slate-600 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 text-xs font-montserrat font-bold cursor-pointer transition-colors"
            >
              {language === 'FR' ? 'SE DÉCONNECTER' : 'LOCK CONSOLE'}
            </button>
          </div>
        </section>

        {/* WORKSPACE LAYOUT (LEFT SIDEBAR NAVIGATION & RIGHT WORKSPACE TABLE) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Menu Block */}
          <div className="lg:col-span-3 space-y-3 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-5 rounded-2xl">
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider px-3 block mb-1">
              {language === 'FR' ? 'OPTIONS MENU' : 'WORKSPACE SECTIONS'}
            </span>
            {[
              { id: 'stats', labelFr: 'Statistiques & Vue globale', labelEn: 'Overview Indicators', icon: TrendingUp, count: null },
              { id: 'projects', labelFr: 'Gérer les Projets', labelEn: 'Manage Projects', icon: Briefcase, count: projects.length },
              { id: 'partners', labelFr: 'Alliances Partenaires', labelEn: 'Partners Alliances', icon: Users, count: partners.length },
              { id: 'blog', labelFr: 'Gestion Blog & Revue', labelEn: 'Blog Revue & Editorial', icon: BookOpen, count: articles.length },
              { id: 'gallery', labelFr: 'Galerie Médias', labelEn: 'Media Walls', icon: ImageIcon, count: photos.length },
              { id: 'candidatures', labelFr: 'Candidatures & Demandes', labelEn: 'Submissions Box', icon: Inbox, count: candidatures.length, highlight: statsSummary.unreadCandidatures }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`w-full flex items-center justify-between py-3 px-4 rounded-xl text-xs font-bold transition-all duration-300 group cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-novis-blue-vivid text-white shadow-md shadow-novis-blue-vivid/10'
                    : 'text-slate-650 hover:bg-slate-50 dark:text-slate-350 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon size={16} />
                  <span>{language === 'FR' ? tab.labelFr : tab.labelEn}</span>
                </div>
                {tab.count !== null && (
                  <span className={`text-[10px] py-0.5 px-2 rounded-full font-mono font-bold ${
                    tab.highlight 
                      ? 'bg-novis-orange text-white animate-pulse' 
                      : activeTab === tab.id 
                      ? 'bg-white/20 text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-550'
                  }`}>
                    {tab.highlight ? `+${tab.highlight}` : tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Core Content Block Workspace */}
          <div className="lg:col-span-9 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs p-6 sm:p-8 min-h-[500px]">
            
            {/* 1. OVERVIEW & ANALYTICAL METRICS PANEL */}
            {activeTab === 'stats' && (
              <div className="space-y-8 animate-in fade-in duration-350">
                <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex justify-between items-center">
                  <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white">
                    {language === 'FR' ? 'Tableau de bord d\'indicateurs' : 'Core Indicators Dashboard'}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400"> Yaoundé, Bastos desk active</span>
                </div>

                {/* Bento Statistics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Metric 1 */}
                  <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between gap-4">
                    <div className="flex justify-between items-center text-novis-orange">
                      <Briefcase size={20} />
                      <span className="text-[10px] font-mono text-slate-450 dark:text-slate-500">PROJECTS</span>
                    </div>
                    <div>
                      <span className="font-display font-bold text-4xl block text-slate-900 dark:text-white">
                        {statsSummary.totalProjects}
                      </span>
                      <span className="text-[11px] text-slate-405 leading-relaxed font-light dark:text-slate-400">
                        {language === 'FR' 
                          ? `${statsSummary.activeProjects}actifs · ${statsSummary.completedProjects} accomplis` 
                          : `${statsSummary.activeProjects} active · ${statsSummary.completedProjects} delivered`}
                      </span>
                    </div>
                  </div>

                  {/* Metric 2 */}
                  <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between gap-4">
                    <div className="flex justify-between items-center text-novis-gold">
                      <Inbox size={20} />
                      <span className="text-[10px] font-mono text-slate-450 dark:text-slate-500">CANDIDATURES</span>
                    </div>
                    <div>
                      <span className="font-display font-medium text-4xl block text-slate-900 dark:text-white flex items-baseline gap-2">
                        {statsSummary.totalCandidatures}
                        {statsSummary.unreadCandidatures > 0 && (
                          <span className="text-xs text-rose-500 font-bold bg-rose-500/10 py-0.5 px-2 rounded">
                            {statsSummary.unreadCandidatures} unread
                          </span>
                        )}
                      </span>
                      <span className="text-[11px] text-slate-405 font-light dark:text-slate-400">
                        {language === 'FR' ? 'Demandes enregistrées (contact)' : 'Transmitted files from inbox'}
                      </span>
                    </div>
                  </div>

                  {/* Metric 3 */}
                  <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between gap-4">
                    <div className="flex justify-between items-center text-novis-blue">
                      <Users size={20} />
                      <span className="text-[10px] font-mono text-slate-450 dark:text-slate-500">PARTNERS</span>
                    </div>
                    <div>
                      <span className="font-display font-bold text-4xl block text-slate-900 dark:text-white">
                        {statsSummary.totalPartners}
                      </span>
                      <span className="text-[11px] text-slate-405 font-light dark:text-slate-400">
                        {language === 'FR' ? 'Partenaires stratégiques listés' : 'Active strategic corporations'}
                      </span>
                    </div>
                  </div>

                  {/* Metric 4 */}
                  <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between gap-4">
                    <div className="flex justify-between items-center text-emerald-500">
                      <TrendingUp size={20} />
                      <span className="text-[10px] font-mono text-slate-450 dark:text-slate-500">MATURATION</span>
                    </div>
                    <div>
                      <span className="font-display font-bold text-4xl block text-slate-900 dark:text-white">
                        {statsSummary.averageMaturity}%
                      </span>
                      <span className="text-[11px] text-slate-405 font-light dark:text-slate-400">
                        {language === 'FR' ? 'Niveau d\'avancement moyen' : 'Average maturation indexes scale'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live Activity Recap */}
                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 space-y-4">
                  <h4 className="font-display font-semibold text-sm text-novis-blue dark:text-white">
                    {language === 'FR' ? 'Candidatures & Demandes de Financement Récentes' : 'Recent Portfolio Applications & Inquiries'}
                  </h4>
                  <div className="space-y-3">
                    {candidatures.slice(0, 3).map(c => (
                      <div 
                        key={c.id} 
                        className="bg-white dark:bg-slate-900 border border-slate-105 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-xs"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs">{c.name}</span>
                            <span className="text-[10px] text-slate-400">{c.date}</span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 italic">
                            "{c.message}"
                          </p>
                        </div>
                        <span className={`text-[10px] px-2.5 py-1 rounded font-bold ${
                          c.status === 'non_lu' 
                            ? 'bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-450' 
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {c.status.toUpperCase()}
                        </span>
                      </div>
                    ))}
                    <button 
                      onClick={() => setActiveTab('candidatures')}
                      className="text-xs text-novis-orange hover:text-novis-orange-burnt font-bold flex items-center gap-1 cursor-pointer pt-2"
                    >
                      <span>{language === 'FR' ? 'Voir toutes les demandes' : 'View all requests'}</span>
                      <Plus size={12} className="mt-[1px]" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. PROJECTS MANAGEMENT PANEL */}
            {activeTab === 'projects' && (
              <div className="space-y-6 animate-in fade-in duration-350">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white">
                      {language === 'FR' ? 'Gestion des actifs et portefeuilles' : 'Assets & Projects Registry'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {language === 'FR' ? 'Modifiez ou ajoutez des investissements.' : 'Create, edit or withdraw investments.'}
                    </p>
                  </div>

                  <button
                    onClick={() => openCreateModal('project')}
                    className="py-2.5 px-5 bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-montserrat font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <PlusCircle size={15} />
                    <span>{language === 'FR' ? 'NOUVEAU ACTIF' : 'ADD NEW PROJECT'}</span>
                  </button>
                </div>

                {/* Filter and project index list */}
                <div className="space-y-4">
                  <div className="flex gap-2 text-xs font-bold font-montserrat">
                    {['all', 'participation', 'financement', 'maturation'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setProjectFilter(cat)}
                        className={`py-1.5 px-4 rounded-lg cursor-pointer transition-colors ${
                          projectFilter === cat
                            ? 'bg-novis-blue text-white'
                            : 'bg-slate-50 border border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {cat.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {projects
                      .filter(p => projectFilter === 'all' || p.category === projectFilter)
                      .map(p => (
                        <div key={p.id} className="py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                          <div className="flex items-center gap-4">
                            <img 
                              src={p.image} 
                              alt={p.title} 
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 rounded-lg object-cover bg-slate-100" 
                            />
                            <div>
                              <h4 className="font-semibold text-sm leading-tight">{p.title}</h4>
                              <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                                <span className="text-novis-gold font-bold text-[10px] uppercase font-mono">{p.category}</span>
                                <span>·</span>
                                <span className="flex items-center gap-0.5 text-[10px]"><MapPin size={10} /> {p.location}</span>
                                <span>·</span>
                                <span className="font-mono text-emerald-500 font-bold">{p.maturity}% matured</span>
                              </div>
                            </div>
                          </div>

                          <div id={`actions-project-${p.id}`} className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                            <button
                              onClick={() => openEditModal('project', p)}
                              className="p-2 text-slate-400 hover:text-novis-orange bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                              title="Modify Project"
                            >
                              <Edit size={14} />
                            </button>
                            <button
                              onClick={() => deleteItem('project', p.id)}
                              className="p-2 text-slate-400 hover:text-rose-500 bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                              title="Delete Project"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* 3. PARTNERS MANAGEMENT PANEL */}
            {activeTab === 'partners' && (
              <div className="space-y-6 animate-in fade-in duration-350">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white">
                      {language === 'FR' ? 'Gestion des Alliances et Partenaires' : 'Corporate Partner Directory'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {language === 'FR' ? 'Gérez la liste de syndications institutionnelles.' : 'Establish or change alliance profiles.'}
                    </p>
                  </div>

                  <button
                    onClick={() => openCreateModal('partner')}
                    className="py-2.5 px-5 bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-montserrat font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <PlusCircle size={15} />
                    <span>{language === 'FR' ? 'AJOUTER PARTENAIRE' : 'NEW ALLIANCE'}</span>
                  </button>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {partners.map(p => (
                    <div key={p.id} className="py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={p.logo} 
                          alt={p.name} 
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-contain bg-slate-100 p-2 border" 
                        />
                        <div>
                          <h4 className="font-semibold text-sm leading-tight">{p.name}</h4>
                          <span className="bg-slate-100 text-slate-650 text-[10px] font-bold py-0.5 px-2 rounded uppercase font-mono mt-1 inline-block">
                            {p.type}
                          </span>
                        </div>
                      </div>

                      <div id={`actions-partner-${p.id}`} className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                        <button
                          onClick={() => openEditModal('partner', p)}
                          className="p-2 text-slate-400 hover:text-novis-orange bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => deleteItem('partner', p.id)}
                          className="p-2 text-slate-400 hover:text-rose-500 bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. BLOG EDITORIAL PANEL */}
            {activeTab === 'blog' && (
              <div className="space-y-6 animate-in fade-in duration-350">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white">
                      {language === 'FR' ? 'Gestion Éditoriale - Revue & Blog' : 'Blog Revue & Editorial Engine'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {language === 'FR' ? 'Publiez des articles analytiques et de perspectives.' : 'Author economic and transition papers.'}
                    </p>
                  </div>

                  <button
                    onClick={() => openCreateModal('article')}
                    className="py-2.5 px-5 bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-montserrat font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <PlusCircle size={15} />
                    <span>{language === 'FR' ? 'ÉCRIRE UN ARTICLE' : 'WRITE ARTICLE'}</span>
                  </button>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {articles.map(art => (
                    <div key={art.slug} className="py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={art.image} 
                          alt={art.title} 
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover bg-slate-100" 
                        />
                        <div>
                          <h4 className="font-semibold text-sm leading-tight line-clamp-1">{art.title}</h4>
                          <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                            <span className="text-novis-gold font-bold text-[10px] uppercase font-mono">{art.category}</span>
                            <span>·</span>
                            <span className="text-[10px] italic">By {art.author}</span>
                            <span>·</span>
                            <span className="text-[10px]">{art.date}</span>
                          </div>
                        </div>
                      </div>

                      <div id={`actions-blog-${art.slug}`} className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                        <button
                          onClick={() => openEditModal('article', art)}
                          className="p-2 text-slate-400 hover:text-novis-orange bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => deleteItem('article', art.slug)}
                          className="p-2 text-slate-400 hover:text-rose-500 bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. GALLERY MANAGEMENT PANEL */}
            {activeTab === 'gallery' && (
              <div className="space-y-6 animate-in fade-in duration-350">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white">
                      {language === 'FR' ? 'Comité Galerie Médias' : 'Executive Photo Wall Registry'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {language === 'FR' ? 'Visualisez et ajoutez des portraits et clichés.' : 'Publish high-resolution executive moments.'}
                    </p>
                  </div>

                  <button
                    onClick={() => openCreateModal('photo')}
                    className="py-2.5 px-5 bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-montserrat font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <PlusCircle size={15} />
                    <span>{language === 'FR' ? 'AJOUTER CLICHÉ' : 'UPLOAD PHOTO'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {photos.map(ph => (
                    <div key={ph.id} className="relative group rounded-xl overflow-hidden aspect-square self-center justify-self-stretch bg-slate-100 border">
                      <img 
                        src={ph.image} 
                        alt={ph.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                      <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3 text-white">
                        <span className="text-[9px] font-mono bg-white/10 p-1 rounded max-w-max uppercase">
                          {ph.category}
                        </span>
                        
                        <div className="space-y-2">
                          <p className="text-[11px] font-medium line-clamp-1">{ph.title}</p>
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => deleteItem('photo', ph.id)}
                              className="p-1 px-1.5 bg-rose-500 hover:bg-rose-600 rounded text-xs text-white transition-colors cursor-pointer"
                              title="Delete Item"
                            >
                              <Trash2 size={12} className="inline" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. SUBMISSIONS / CANDIDATURES INBOX PANEL */}
            {activeTab === 'candidatures' && (
              <div className="space-y-6 animate-in fade-in duration-350">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-novis-blue dark:text-white flex items-center gap-2">
                      <Inbox className="text-novis-orange shrink-0" />
                      <span>{language === 'FR' ? 'Boîte des demandes et candidatures' : 'Operational Applications Box'}</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {language === 'FR' 
                        ? 'Enregistrez et traitez les dossiers et candidatures soumis depuis Bastos.' 
                        : 'Review, lock and reply to dossiers sent from contact panels.'}
                    </p>
                  </div>
                </div>

                {/* Submissions items filter list */}
                <div className="space-y-4">
                  <div className="flex gap-2 text-xs font-bold font-montserrat">
                    {['all', 'non_lu', 'lu', 'traite', 'archive'].map(status => (
                      <button
                        key={status}
                        onClick={() => setCandidatureFilter(status)}
                        className={`py-1.5 px-3 rounded-lg cursor-pointer transition-colors ${
                          candidatureFilter === status
                            ? 'bg-novis-blue text-white'
                            : 'bg-slate-50 border border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {status.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3">
                    {candidatures
                      .filter(c => candidatureFilter === 'all' || c.status === candidatureFilter)
                      .map(cand => (
                        <div 
                          key={cand.id} 
                          className={`border rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start gap-4 transition-all duration-300 shadow-xs ${
                            cand.status === 'non_lu' 
                              ? 'bg-orange-50/20 border-novis-orange/40 dark:bg-orange-950/10 dark:border-novis-orange/20' 
                              : 'bg-slate-50 border-slate-200/50 dark:bg-slate-900/40 dark:border-slate-800'
                          }`}
                        >
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center flex-wrap gap-2">
                              {cand.status === 'non_lu' && (
                                <span className="bg-novis-orange text-white text-[9px] font-bold py-0.5 px-2 rounded-md animate-pulse">
                                  NEW
                                </span>
                              )}
                              <h4 className="font-bold text-sm tracking-wide text-novis-blue dark:text-white">
                                {cand.name}
                              </h4>
                              {cand.company && (
                                <span className="text-[10px] bg-slate-105 border py-0.5 px-2 rounded font-medium text-slate-500 font-mono">
                                  {cand.company}
                                </span>
                              )}
                              <span className="text-[11px] text-slate-400 font-mono italic">
                                {cand.date}
                              </span>
                            </div>

                            <p className="text-xs text-slate-550 dark:text-slate-300 font-light max-w-2xl leading-relaxed">
                              {cand.message}
                            </p>

                            <div className="flex items-center flex-wrap gap-3 text-[10px] text-slate-450 dark:text-slate-400">
                              <span className="bg-novis-gold/15 text-novis-gold-dark dark:text-novis-gold py-0.5 px-2.5 rounded font-bold font-mono">
                                {cand.projectSector}
                              </span>
                              <span>·</span>
                              <span className="font-mono">{cand.phone}</span>
                              <span>·</span>
                              <span className="font-mono">{cand.email}</span>
                              <span>·</span>
                              <span className="font-bold text-novis-orange">{cand.capitalRange}</span>
                            </div>
                          </div>

                          <div id={`actions-cand-${cand.id}`} className="flex sm:flex-col justify-end gap-2 w-full sm:w-auto shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 sm:border-none">
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => openViewModal('candidature', cand)}
                                className="p-2 text-slate-400 hover:text-novis-blue bg-white dark:bg-slate-800 border rounded-lg transition-colors cursor-pointer"
                                title="Enlarge Submission"
                              >
                                <Eye size={13} />
                              </button>
                              
                              <select
                                value={cand.status}
                                onChange={(e) => updateCandidatureStatus(cand.id, e.target.value as any)}
                                className="text-[10px] bg-white dark:bg-slate-850 p-1.5 border dark:border-slate-750 dark:text-slate-200 rounded font-bold"
                              >
                                <option value="non_lu">NON LU</option>
                                <option value="lu">LU / VU</option>
                                <option value="traite">TRAITÉ</option>
                                <option value="archive">ARCHIVÉ</option>
                              </select>

                              <button
                                onClick={() => deleteCandidature(cand.id)}
                                className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800/60 rounded-lg transition-colors cursor-pointer"
                                title="Delete Dossier"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}

                    {candidatures.filter(c => candidatureFilter === 'all' || c.status === candidatureFilter).length === 0 && (
                      <div className="text-center py-16 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <p className="text-slate-550 dark:text-slate-400 text-xs">
                          {language === 'FR' ? 'Aucune candidature dans cette sous-boîte.' : 'No dossiers found in this category.'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* CORE FORM MODALS (CRUD POPUPS DETAILS AND FORMS) */}
      {activeItem && (
        <div id="admin-crud-modal-portal" className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white dark:bg-novis-blue-dark rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border dark:border-slate-800"
          >
            {/* Modal header details */}
            <div className="p-6 bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-novis-gold text-[10px] font-mono font-bold uppercase tracking-widest block">
                  {activeItem.type.toUpperCase()} · MODE {activeItem.mode.toUpperCase()}
                </span>
                <h3 className="font-display font-bold text-lg text-novis-blue dark:text-white capitalize">
                  {language === 'FR' 
                    ? `${activeItem.mode === 'create' ? 'Ajouter' : activeItem.mode === 'edit' ? 'Modifier' : 'Consulter'} un élément` 
                    : `${activeItem.mode === 'create' ? 'Add' : activeItem.mode === 'edit' ? 'Modify' : 'View'} entity`}
                </h3>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 hover:text-black dark:hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Form or View Content */}
            <form onSubmit={saveItemChanges} className="p-8 space-y-6">
              
              {/* project form inputs */}
              {activeItem.type === 'project' && (
                <div className="space-y-4 text-xs font-sans">
                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">TITRE DU PROJET</label>
                    <input 
                      type="text" 
                      required 
                      value={activeItem.data.title}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, title: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-novis-orange text-xs dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">CATÉGORIE STRATÉGIQUE</label>
                      <select 
                        value={activeItem.data.category}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, category: e.target.value as any } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 outline-none text-xs dark:text-white"
                      >
                        <option value="participation">Participation Directe</option>
                        <option value="financement">Financement structuré</option>
                        <option value="maturation">Maturation</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">STATUT OPERATIONNEL</label>
                      <select 
                        value={activeItem.data.status}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, status: e.target.value as any } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      >
                        <option value="en_cours">En Maturation / En cours</option>
                        <option value="termine">Accompli / Terminé</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">SECTEUR ACTIVITÉ</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ex: Énergies Renouvelables, Agro-industrie..."
                        value={activeItem.data.sector}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, sector: e.target.value } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">LOCALISATION GÉOGRAPHIQUE</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ex: Garoua, Nord Cameroun"
                        value={activeItem.data.location}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, location: e.target.value } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">DATE DE MATURATION / LANCEMENT</label>
                      <input 
                        type="text" 
                        required 
                        value={activeItem.data.date}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, date: e.target.value } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">AVANCEMENT POURCENTAGE (0-100%)</label>
                      <input 
                        type="number" 
                        min="0" 
                        max="100"
                        required 
                        value={activeItem.data.maturity}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, maturity: e.target.value } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">URL ILLUSTRATION VISUELLE (IMAGE)</label>
                    <input 
                      type="url" 
                      required 
                      value={activeItem.data.image}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, image: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">RÉSUMÉ RAPIDE</label>
                    <textarea 
                      required 
                      rows={2}
                      value={activeItem.data.description}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, description: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">DESCRIPTION STRUCTURÉE ET IMPACT</label>
                    <textarea 
                      required 
                      rows={4}
                      value={activeItem.data.longDescription}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, longDescription: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* partner editing form inputs */}
              {activeItem.type === 'partner' && (
                <div className="space-y-4 text-xs">
                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">NOM DE L\'INSTITUTION</label>
                    <input 
                      type="text" 
                      required 
                      value={activeItem.data.name}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, name: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">TYPE D\'AGENCE</label>
                      <select 
                        value={activeItem.data.type}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, type: e.target.value as any } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      >
                        <option value="prive">Secteur Privé/Banque</option>
                        <option value="public">Secteur Public / Souverain</option>
                        <option value="international">Organisme International</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">LOGO IMAGE URL</label>
                      <input 
                        type="url" 
                        required 
                        value={activeItem.data.logo}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, logo: e.target.value } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">REPRÉSENTATION ET COOPÉRATION</label>
                    <textarea 
                      required 
                      rows={4}
                      value={activeItem.data.description}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, description: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* articles blog form inputs */}
              {activeItem.type === 'article' && (
                <div className="space-y-4 text-xs">
                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">TITRE DE L\'ARTICLE</label>
                    <input 
                      type="text" 
                      required 
                      value={activeItem.data.title}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, title: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">CATÉGORIE EDITORIALE</label>
                      <select 
                        value={activeItem.data.category}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, category: e.target.value as any } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      >
                        <option value="finance">Analyse Financière</option>
                        <option value="rse">RSE / Vert</option>
                        <option value="economie">Économie Locale</option>
                        <option value="strategie">Stratégie OHADA</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">AUTEUR / CRÉDITS</label>
                      <input 
                        type="text" 
                        required 
                        value={activeItem.data.author}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, author: e.target.value } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">IMAGE DE COUVERTURE URL</label>
                    <input 
                      type="url" 
                      required 
                      value={activeItem.data.image}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, image: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">ACCROCHE/EXTRAIT (EXCERPT)</label>
                    <textarea 
                      required 
                      rows={2}
                      value={activeItem.data.excerpt}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, excerpt: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">CONTENU TECHNIQUE (Markdown supporté)</label>
                    <textarea 
                      required 
                      rows={6}
                      value={activeItem.data.content}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, content: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs font-mono dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* photos form inputs */}
              {activeItem.type === 'photo' && (
                <div className="space-y-4 text-xs">
                  <div className="flex flex-col gap-2">
                    <label className="font-bold text-slate-500">LÉGENDE DU CLICHÉ</label>
                    <input 
                      type="text" 
                      required 
                      value={activeItem.data.title}
                      onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, title: e.target.value } })}
                      className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">SÉLECTION CATÉGORIE</label>
                      <select 
                        value={activeItem.data.category}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, category: e.target.value as any } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      >
                        <option value="projets">Portefeuille Chantiers</option>
                        <option value="office">Sièges / Bureaux Bastos</option>
                        <option value="events">Événements CEMAC</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-slate-500">IMAGE URL</label>
                      <input 
                        type="url" 
                        required 
                        value={activeItem.data.image}
                        onChange={(e) => setActiveItem({ ...activeItem, data: { ...activeItem.data, image: e.target.value } })}
                        className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 rounded-lg p-3 text-xs dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* view file details (read-only candidature review pane) */}
              {activeItem.type === 'candidature' && activeItem.mode === 'view' && (
                <div className="space-y-6 text-xs text-left">
                  <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border flex flex-col gap-3">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                      <span>Dossier client n° {activeItem.data.id}</span>
                      <span>Transmis le {activeItem.data.date}</span>
                    </div>
                    
                    <h2 className="font-display font-medium text-xl text-novis-blue dark:text-white leading-none">
                      {activeItem.data.name}
                    </h2>
                    {activeItem.data.company && (
                      <div className="inline-flex self-start items-center gap-1.5 font-bold text-xs bg-slate-200 dark:bg-slate-800 select-none py-1 px-3 rounded text-slate-500">
                        Compagnie : {activeItem.data.company}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border">
                      <p className="text-slate-400 uppercase tracking-widest font-bold text-[9px]">Secteur ciblé</p>
                      <p className="text-sm font-sans font-bold text-slate-800 dark:text-white mt-1">{activeItem.data.projectSector}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border">
                      <p className="text-slate-400 uppercase tracking-widest font-bold text-[9px]">Enveloppe requise</p>
                      <p className="text-sm font-sans font-bold text-novis-orange mt-1">{activeItem.data.capitalRange}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border animate-none">
                      <p className="text-slate-400 uppercase tracking-widest font-bold text-[9px]">Téléphone</p>
                      <p className="text-sm font-sans font-bold text-slate-800 dark:text-white mt-1">{activeItem.data.phone}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border">
                      <p className="text-slate-400 uppercase tracking-widest font-bold text-[9px]">Email direct</p>
                      <p className="text-sm font-sans font-bold text-slate-800 dark:text-white mt-1">{activeItem.data.email}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display font-bold uppercase tracking-widest text-[10px] text-slate-450 dark:text-slate-500">
                      Lettre de Motivation & Soumission
                    </h4>
                    <p className="text-slate-550 dark:text-slate-300 text-sm font-light leading-relaxed bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border font-sans whitespace-pre-wrap italic">
                      "{activeItem.data.message}"
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-4 border-t">
                    <label className="font-bold text-slate-500">MODIFIER STATUT DE TRAITEMENT</label>
                    <div className="flex gap-2">
                      {['non_lu', 'lu', 'traite', 'archive'].map(status => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => {
                            updateCandidatureStatus(activeItem.data.id, status as any);
                            setActiveItem({ ...activeItem, data: { ...activeItem.data, status: status as any } });
                          }}
                          className={`flex-1 py-2 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                            activeItem.data.status === status
                              ? 'bg-novis-orange text-white border-novis-orange'
                              : 'bg-white text-slate-600 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {status.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Form operations buttons */}
              {activeItem.mode !== 'view' ? (
                <div className="flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    className="px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-705 text-slate-700 dark:text-white text-xs font-bold font-montserrat rounded-xl transition-colors cursor-pointer"
                  >
                    {language === 'FR' ? 'ANNULER' : 'CANCEL'}
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-novis-orange hover:bg-novis-orange-burnt text-white text-xs font-bold font-montserrat rounded-xl shadow-md cursor-pointer flex items-center gap-1.5"
                  >
                    <Save size={14} />
                    <span>{language === 'FR' ? 'SAUVEGARDER L\'ÉLÉMENT' : 'STORE PARAMS'}</span>
                  </button>
                </div>
              ) : (
                <div className="flex justify-end pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-white text-xs font-bold rounded-full font-montserrat cursor-pointer"
                  >
                    {language === 'FR' ? 'FERMER LE DOSSIER' : 'CLOSE DOSSIER'}
                  </button>
                </div>
              )}

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
