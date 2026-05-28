import { useState } from 'react';
import { VIDEOS } from '../data';
import { PhotoItem } from '../types';
import { Play, Grid, X, Eye, Video, ZoomIn } from 'lucide-react';

interface GalerieProps {
  language: 'FR' | 'EN';
  photos: PhotoItem[];
}

export default function Galerie({ language, photos }: GalerieProps) {
  const [filter, setFilter] = useState<'tous' | 'projets' | 'office' | 'events'>('tous');
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);

  const filteredPhotos = photos.filter(ph => 
    filter === 'tous' || ph.category === filter
  );

  return (
    <div id="gallery-page-root" className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pt-20">
      {/* 1. HERO DESCRIPTION */}
      <section className="relative py-20 bg-novis-blue-dark text-white overflow-hidden text-center">
        <div className="absolute inset-x-0 inset-y-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-br from-novis-blue-dark/95 to-novis-blue/90" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-4">
          <span className="text-novis-gold font-montserrat text-xs tracking-widest font-bold uppercase">
            {language === 'FR' ? 'NOTRE IMPREINTE VISUELLE' : 'MEDIA MEDIA'}
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
            {language === 'FR' ? 'La galerie photos & vidéos NOVIS' : 'Immersive photo & video gallery'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
            {language === 'FR'
              ? 'Découvrez en images nos sites de maturation agro-industriels, nos bureaux d\'affaires et nos prises de parole CEMAC.'
              : 'Discover in frames our agro-industrial maturation sites, central executive office blocks, and strategic addresses.'}
          </p>
        </div>
      </section>

      {/* 2. VIDEO SPOTLIGHT MODAL AREA */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8 pb-3 border-b border-slate-150">
            <Video className="text-novis-orange" />
            <h3 className="font-display font-semibold text-xl text-novis-blue dark:text-white uppercase tracking-wide">
              {language === 'FR' ? 'Vidéos & Interlocutions' : 'Video Press Casts'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VIDEOS.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveVideo(vid.videoUrl)}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-44 overflow-hidden bg-slate-200">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors" />
                  
                  {/* Play circle btn middle */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-novis-orange text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play size={20} className="ml-1 shrink-0" />
                    </div>
                  </div>
                  
                  <span className="absolute bottom-3 right-3 bg-black/60 text-white font-mono text-[10px] py-1 px-2 rounded-md">
                    {vid.duration}
                  </span>
                </div>

                <div className="p-4 flex items-center justify-between">
                  <h4 className="font-display font-medium text-slate-850 dark:text-slate-100 text-sm line-clamp-1">
                    {vid.title}
                  </h4>
                  <span className="text-[10px] font-bold text-novis-gold font-mono uppercase shrink-0">
                    {vid.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PHOTO WALL MASONRY LAYOUT */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/10 border-t border-slate-150">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 border-b border-slate-200/50 pb-6">
            <div className="flex items-center gap-3">
              <Grid className="text-novis-orange" />
              <h3 className="font-display font-semibold text-xl text-novis-blue dark:text-white uppercase tracking-wide">
                {language === 'FR' ? 'Portraits Photos & Projets' : 'Photo Gallery Wall'}
              </h3>
            </div>

            {/* Sub-Filters */}
            <div className="flex flex-wrap gap-2 text-xs font-montserrat font-bold">
              {[
                { id: 'tous', fr: 'Tous', en: 'All' },
                { id: 'projets', fr: 'Chantiers Projets', en: 'Assets' },
                { id: 'office', fr: 'Bureaux', en: 'Offices' },
                { id: 'events', fr: 'Événements', en: 'Conferences' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setFilter(item.id as any)}
                  className={`py-1.5 px-4 rounded-lg cursor-pointer transition-colors ${
                    filter === item.id
                      ? 'bg-novis-blue text-white'
                      : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {language === 'FR' ? item.fr : item.en}
                </button>
              ))}
            </div>
          </div>

          {/* Core Masonry-like dynamic Columns */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setActivePhoto(photo.image)}
                className="break-inside-avoid relative rounded-2xl overflow-hidden bg-slate-300 group cursor-pointer shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Immersive hover mask layout block */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white text-left">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-mono text-novis-gold font-semibold uppercase block tracking-wider mb-1">
                        {photo.category}
                      </span>
                      <h4 className="font-display font-semibold text-sm">
                        {photo.title}
                      </h4>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                      <ZoomIn size={14} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. MODAL VIDEO PLAYER */}
      {activeVideo && (
        <div id="video-lightbox-overlay" className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
            <iframe
              src={activeVideo}
              title="NOVIS TV Broadcast"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      )}

      {/* 5. PHOTO LIGHTBOX ENLARGER */}
      {activePhoto && (
        <div id="photo-lightbox-overlay" className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setActivePhoto(null)}>
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-3xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white p-2.5 rounded-full backdrop-blur-md transition-all sm:scale-105 cursor-pointer text-white"
            >
              <X size={20} />
            </button>
            <img
              src={activePhoto}
              alt="Expanded Enlarger"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl block"
            />
          </div>
        </div>
      )}
    </div>
  );
}
