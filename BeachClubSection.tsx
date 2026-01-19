
import React, { useState, useMemo } from 'react';
import { Waves, MapPin, Instagram, ArrowUpRight, Star, Globe, ChevronLeft, ChevronRight, Share2, Camera } from 'lucide-react';
import { BAHIA_BEACH_CLUBS } from '../constants';
import { BahiaLocation } from '../types';
import { useSmartMonetization } from '../hooks/useSmartMonetization';

const ITEMS_PER_PAGE = 3;

const BeachClubSection: React.FC = () => {
  const [filterRegion, setFilterRegion] = useState<'all' | 'Salvador' | 'Lauro de Freitas'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeGalleryIndices, setActiveGalleryIndices] = useState<Record<string, number>>({});
  const { handlePartnerClick } = useSmartMonetization();

  const filteredClubs = useMemo(() => {
    const clubs = filterRegion === 'all' 
      ? BAHIA_BEACH_CLUBS 
      : BAHIA_BEACH_CLUBS.filter(bc => bc.region === filterRegion);
    return clubs;
  }, [filterRegion]);

  const totalPages = Math.ceil(filteredClubs.length / ITEMS_PER_PAGE);

  const currentClubs = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredClubs.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredClubs, currentPage]);

  const paginate = (page: number) => {
    setCurrentPage(page);
    document.getElementById('beach-clubs')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTabChange = (region: 'all' | 'Salvador' | 'Lauro de Freitas') => {
    setFilterRegion(region);
    setCurrentPage(1);
  };

  const nextPhoto = (clubId: string, max: number) => {
    setActiveGalleryIndices(prev => ({
      ...prev,
      [clubId]: ((prev[clubId] || 0) + 1) % max
    }));
  };

  const prevPhoto = (clubId: string, max: number) => {
    setActiveGalleryIndices(prev => ({
      ...prev,
      [clubId]: ((prev[clubId] || 0) - 1 + max) % max
    }));
  };

  const openInstagram = (link?: string) => {
    if (link) window.open(link, '_blank');
  };

  return (
    <section id="beach-clubs" className="py-24 px-4 md:px-12 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/30 rounded-full blur-3xl -z-10 -mr-64 -mt-64"></div>
      
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-[0.3em]">
              <Waves size={16} /> Lifestyle & Gastronomia
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter italic uppercase">
              Beach Clubs <br />
              <span className="text-amber-500">Pé na Areia</span>
            </h2>
          </div>
          
          <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            {[
              { id: 'all', label: 'TODOS' },
              { id: 'Salvador', label: 'SALVADOR' },
              { id: 'Lauro de Freitas', label: 'LAURO' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as any)}
                className={`px-6 py-2.5 rounded-xl text-[10px] font-black tracking-widest transition-all ${
                  filterRegion === tab.id ? 'bg-white text-slate-900 shadow-md' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentClubs.map((club) => {
            const gallery = club.galleryUrls || [club.imageUrl];
            const currentIndex = activeGalleryIndices[club.id] || 0;
            
            return (
              <div key={club.id} className="group relative bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100 hover:border-amber-200 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(245,158,11,0.15)] animate-in fade-in zoom-in duration-500">
                <div className="relative h-80 overflow-hidden bg-slate-200">
                  <div className="flex transition-transform duration-500 ease-out h-full" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                    {gallery.map((url, i) => (
                      <img 
                        key={i}
                        src={url} 
                        alt={`${club.name} photo ${i + 1}`} 
                        className="w-full h-full object-cover shrink-0"
                        loading="lazy"
                      />
                    ))}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                  
                  {gallery.length > 1 && (
                    <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => prevPhoto(club.id, gallery.length)}
                        className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button 
                        onClick={() => nextPhoto(club.id, gallery.length)}
                        className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  )}

                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 font-black text-[9px] text-slate-900 shadow-xl uppercase tracking-widest">
                      <Camera size={10} className="text-amber-500" /> Fotos Reais
                    </div>
                    {club.trendingNow && (
                      <div className="bg-amber-500 text-slate-900 px-3 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest shadow-xl">
                        Hot Spot
                      </div>
                    )}
                  </div>

                  <div className="absolute top-6 right-6">
                    <div className="bg-slate-900/40 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-1.5 font-black text-[10px] text-white shadow-xl">
                      <Star size={12} className="text-amber-500 fill-amber-500" /> {club.rating}
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-8 right-8">
                     <div className="space-y-1">
                        <p className="flex items-center gap-1 text-white/80 font-bold text-[10px] uppercase tracking-widest">
                          <MapPin size={12} className="text-amber-400" /> {club.region}
                        </p>
                        <h4 className="text-2xl font-black text-white italic uppercase tracking-tight">{club.name}</h4>
                     </div>
                  </div>

                  {gallery.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
                      {gallery.map((_, i) => (
                        <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentIndex ? 'bg-amber-400 w-4' : 'bg-white/50'}`}></div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-8 space-y-6">
                  <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-2">
                    {club.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {club.features.slice(0, 3).map((f, i) => (
                      <span key={i} className="bg-white border border-slate-100 text-slate-400 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest">
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex gap-3">
                      <button 
                        onClick={() => openInstagram(club.instagramLink)}
                        className="p-4 bg-pink-50 rounded-2xl text-pink-600 hover:bg-pink-500 hover:text-white transition-all hover:scale-110 shadow-sm group/insta border border-pink-100"
                        title="Ir para Instagram Oficial"
                      >
                        <Instagram size={20} />
                      </button>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Day Use</p>
                        <p className="text-xl font-black text-slate-900">R$ {club.dayUsePrice}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handlePartnerClick(club.name, club.officialBookingLink, 'Official')}
                      className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-amber-500 transition-all hover:scale-110 active:scale-95 shadow-xl group/btn"
                    >
                      <Globe size={24} className="group-hover/btn:rotate-12 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 pt-8">
            <button 
              onClick={() => paginate(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-4 bg-slate-100 rounded-2xl text-slate-900 disabled:opacity-30 hover:bg-amber-500 hover:text-white transition-all shadow-sm border border-slate-100"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-4 bg-slate-100 rounded-2xl text-slate-900 disabled:opacity-30 hover:bg-amber-500 hover:text-white transition-all shadow-sm border border-slate-100"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}

        <div className="bg-amber-500 rounded-[3.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 text-slate-900">
           <div className="space-y-4 max-w-xl text-center md:text-left">
              <h3 className="text-3xl md:text-5xl font-black italic uppercase leading-none">
                Reserve seu Lounge <br /> com Mordomia
              </h3>
              <p className="font-bold text-slate-900/60 text-lg">
                Clientes BahiaVibe Premium possuem acesso prioritário e fotos verídicas garantidas por nossa curadoria.
              </p>
           </div>
           <button className="bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all">
              Falar com Concierge
           </button>
        </div>
      </div>
    </section>
  );
};

export default BeachClubSection;
