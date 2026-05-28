import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { Page, Project, Article, Partner, PhotoItem, Candidature } from './types';
import { PROJECTS, PARTNERS, ARTICLES, PHOTOS } from './data';

// Page components
import Accueil from './pages/Accueil';
import About from './pages/About';
import Activites from './pages/Activites';
import Projets from './pages/Projets';
import Partenaires from './pages/Partenaires';
import Blog from './pages/Blog';
import Galerie from './pages/Galerie';
import Contact from './pages/Contact';
import Mentions from './pages/Mentions';
import Admin from './pages/Admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('accueil');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [language, setLanguage] = useState<'FR' | 'EN'>('FR');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Check local storage or media preference
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('novis-theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Dynamic States managed by Admin Dashboard
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [partners, setPartners] = useState<Partner[]>(PARTNERS);
  const [articles, setArticles] = useState<Article[]>(ARTICLES);
  const [photos, setPhotos] = useState<PhotoItem[]>(PHOTOS);
  const [candidatures, setCandidatures] = useState<Candidature[]>([
    {
      id: "cand-1",
      name: "Emeka Ndongo Jean-Paul",
      email: "emeka.ndongo@agro-cam.com",
      phone: "+237 677 89 45 12",
      company: "Société des Plantations de Mbanga",
      projectSector: "Agro-industrie",
      capitalRange: "50M - 250M FCFA",
      message: "Monsieur le Directeur,\n\nNous sollicitons une prise de participation dans notre unité de production agro-industrielle d'extraction d'huile à Mbanga. Notre plan d'impact et d'extensibilité économique est à votre entière disposition.\n\nCordialement,\nEmeka Ndongo",
      date: "24 Mai 2026",
      status: "non_lu"
    },
    {
      id: "cand-2",
      name: "Dr. Fouda Marie-Noëlle",
      email: "m.fouda@solar-tech.cm",
      phone: "+237 691 22 88 44",
      company: "SolarTech Cameroun",
      projectSector: "Énergies Renouvelables",
      capitalRange: "250M - 500M FCFA",
      message: "Chers partenaires,\n\nNotre projet de micro-centrale solaire décentralisée à Garoua nécessite un co-financement structuré sous forme de dette subordonnée de 300 millions FCFA. Nous serions ravis de planifier une présentation Bastos.\n\nRespectueusement,\nDr. Fouda",
      date: "18 Mai 2026",
      status: "traite"
    }
  ]);

  const handleAddCandidature = (newCand: Omit<Candidature, 'id' | 'date' | 'status'>) => {
    const fullCand: Candidature = {
      ...newCand,
      id: `cand-${Date.now()}`,
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      status: 'non_lu'
    };
    setCandidatures(prev => [fullCand, ...prev]);
  };

  // Sync dark mode style on document root
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('novis-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('novis-theme', 'light');
    }
  }, [darkMode]);

  // Handle manual back-button or bookmark hash if present
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      const validPages: Page[] = ['accueil', 'about', 'activites', 'projets', 'partenaires', 'blog', 'galerie', 'contact', 'mentions', 'admin'];
      if (validPages.includes(hash as Page)) {
        setCurrentPage(hash as Page);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check
    const initialHash = window.location.hash.replace('#/', '');
    const validPages: Page[] = ['accueil', 'about', 'activites', 'projets', 'partenaires', 'blog', 'galerie', 'contact', 'mentions', 'admin'];
    if (validPages.includes(initialHash as Page)) {
      setCurrentPage(initialHash as Page);
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update hash dynamically upon page shift
  const handlePageShift = (page: Page) => {
    setCurrentPage(page);
    window.location.hash = `#/${page}`;
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'accueil':
        return (
          <Accueil
            setCurrentPage={handlePageShift}
            setSelectedProject={setSelectedProject}
            setSelectedArticle={setSelectedArticle}
            language={language}
            projects={projects}
            partners={partners}
            articles={articles}
          />
        );
      case 'about':
        return <About setCurrentPage={handlePageShift} language={language} />;
      case 'activites':
        return <Activites setCurrentPage={handlePageShift} language={language} />;
      case 'projets':
        return (
          <Projets
            selectedProject={selectedProject}
            setSelectedProject={setSelectedProject}
            language={language}
            projects={projects}
          />
        );
      case 'partenaires':
        return <Partenaires setCurrentPage={handlePageShift} language={language} partners={partners} />;
      case 'blog':
        return (
          <Blog
            selectedArticle={selectedArticle}
            setSelectedArticle={setSelectedArticle}
            language={language}
            articles={articles}
          />
        );
      case 'galerie':
        return <Galerie language={language} photos={photos} />;
      case 'contact':
        return <Contact language={language} onAddCandidature={handleAddCandidature} />;
      case 'mentions':
        return <Mentions language={language} />;
      case 'admin':
        return (
          <Admin
            language={language}
            projects={projects}
            setProjects={setProjects}
            partners={partners}
            setPartners={setPartners}
            articles={articles}
            setArticles={setArticles}
            photos={photos}
            setPhotos={setPhotos}
            candidatures={candidatures}
            setCandidatures={setCandidatures}
          />
        );
      default:
        return (
          <Accueil
            setCurrentPage={handlePageShift}
            setSelectedProject={setSelectedProject}
            setSelectedArticle={setSelectedArticle}
            language={language}
            projects={projects}
            partners={partners}
            articles={articles}
          />
        );
    }
  };

  return (
    <div id="application-container" className="min-h-screen flex flex-col justify-between bg-[#f8fafc] dark:bg-slate-950 transition-colors duration-300">
      {/* 1. SOLID TRANSITION NAVIGATION HEAD */}
      <Header
        currentPage={currentPage}
        setCurrentPage={handlePageShift}
        language={language}
        setLanguage={setLanguage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* 2. CORE RENDERING AREA */}
      <main id="main-content-flow" className="flex-1">
        {renderActivePage()}
      </main>

      {/* 3. FLOATING COGNITIVE BOT ASSISTANT */}
      <Chatbot language={language} />

      {/* 4. FOOTER IDENTIFIER */}
      <Footer setCurrentPage={handlePageShift} language={language} />
    </div>
  );
}
