
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Star, MapPin, SlidersHorizontal, ArrowRight, Building2, Palmtree, Check, Instagram, ChevronLeft, ChevronRight, Search, X, ShieldCheck, ExternalLink, RotateCcw, Map as MapIcon, Banknote, DollarSign, Camera, Car
} from 'lucide-react';
import { ToastContainer } from 'react-toastify';
import { BAHIA_HOTELS } from '../constants';
import { Category, BahiaLocation } from '../types';

const ITEMS_PER_PAGE = 3;

interface HotelCardProps {
  hotel: BahiaLocation;
  onShowDetails: (hotel: BahiaLocation) => void;
  onInstagram: (e: React.MouseEvent, link?: string) => void;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel, onShowDetails, onInstagram }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const gallery = hotel.galleryUrls && hotel.galleryUrls.length > 0 
    ? hotel.galleryUrls 
    : [hotel.imageUrl];

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % gallery.length);
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  return (
    <div 
      onClick={() => onShowDetails(hotel)}
      className="group bg-white rounded-[3.5rem] p-6 border border-slate-100 hover:shadow-[0_40px_100px_rgba(0,0,0,0.08)] transition-all relative cursor-pointer animate-in fade-in zoom-in duration-500"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] mb-6 aspect-[4/3] bg-slate-100">
        <div 
          className="flex h-full transition-transform duration-500 ease-out" 
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {gallery.map((url, i) => (
            <img 
              key={i} 
              src={url} 
              alt={`${hotel.name} - view ${i + 1}`} 
              className="w-full h-full object-cover shrink-0" 
            />
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none"></div>

        {gallery.length > 1 && (
          <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              onClick={prevPhoto}
              className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all hover:scale-110"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextPhoto}
              className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all hover:scale-110"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
           <div className="bg-emerald-500/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 font-black text-[9px] text-white uppercase tracking-widest shadow-xl">
              <ShieldCheck size={10} /> Link Oficial
           </div>
           {gallery.length > 1 && (
             <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 font-black text-[9px] text-slate-900 shadow-xl uppercase tracking-widest">
                <Camera size={10} className="text-amber-500" /> {currentIndex + 1}/{gallery.length}
             </div>
           )}
        </div>
        
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-1 font-black text-xs text-amber-600 shadow-xl pointer-events-none">
          <Star size={12} fill="currentColor" /> {hotel.rating}
        </div>

        {gallery.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {gallery.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentIndex ? 'bg-amber-400 w-4' : 'bg-white/60 hover:bg-white'}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
          <span className="flex items-center gap-1"><MapPin size={14} className="text-amber-500" /> {hotel.region}</span>
          <span className="text-slate-300">|</span>
          <span className="text-amber-500">{hotel.category}</span>
        </div>
        
        <div className="flex justify-between items-start gap-4">
          <div>
              <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-amber-500 transition-colors line-clamp-1">{hotel.name}</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">A partir de <span className="text-slate-900">R$ {hotel.pricePerNight?.toLocaleString('pt-BR')}</span> / noite</p>
          </div>
          {hotel.instagramLink && (
            <button 
              onClick={(e) => onInstagram(e, hotel.instagramLink)}
              className="p-3 bg-pink-50 text-pink-600 rounded-2xl hover:bg-pink-500 hover:text-white transition-all shadow-sm shrink-0"
              title="Ver Instagram Oficial"
            >
              <Instagram size={20} />
            </button>
          )}
        </div>
        
        <div className="pt-6 border-t border-slate-50 space-y-4">
           <div className="flex justify-between items-center">
              <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${hotel.id+i}`} className="w-8 h-8 rounded-full border-2 border-white" />
                 ))}
                 <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[8px] font-black text-slate-500">+12</div>
              </div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Clique para detalhes</p>
           </div>

           <div 
             className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-slate-900 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
           >
             VER DETALHES & RESERVAR <ArrowRight size={18} />
           </div>
        </div>
      </div>
    </div>
  );
};

const HotelGrid: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [minRating, setMinRating] = useState<number>(1);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [textSearch, setTextSearch] = useState('');
  const [selectedHotel, setSelectedHotel] = useState<BahiaLocation | null>(null);

  // Limite absoluto da base para referência
  const absoluteMax = useMemo(() => {
    return Math.max(...BAHIA_HOTELS.map(h => h.pricePerNight || 0), 10000);
  }, []);

  const [maxPrice, setMaxPrice] = useState<number>(absoluteMax);

  // Cálculo da Faixa Dinâmica baseada nos outros filtros ativos
  const { dynamicMinLimit, dynamicMaxLimit } = useMemo(() => {
    const baseFiltered = BAHIA_HOTELS.filter((hotel) => {
      const regionMatch = !selectedRegion || hotel.region === selectedRegion;
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(hotel.category);
      const textMatch = hotel.name.toLowerCase().includes(textSearch.toLowerCase()) || 
                        hotel.description.toLowerCase().includes(textSearch.toLowerCase());
      const ratingMatch = hotel.rating >= minRating;
      return regionMatch && categoryMatch && textMatch && ratingMatch;
    });

    if (baseFiltered.length === 0) return { dynamicMinLimit: 500, dynamicMaxLimit: absoluteMax };

    const prices = baseFiltered.map(h => h.pricePerNight || 0);
    return {
      dynamicMinLimit: Math.min(...prices),
      dynamicMaxLimit: Math.max(...prices)
    };
  }, [selectedRegion, selectedCategories, textSearch, minRating, absoluteMax]);

  // Sincronização Inteligente: Clamping do maxPrice quando os limites mudam
  useEffect(() => {
    if (maxPrice > dynamicMaxLimit) {
      setMaxPrice(dynamicMaxLimit);
    }
    // Se o preço máximo estava no topo absoluto e o limite caiu, mantemos no topo do novo limite
    // Isso garante que o usuário sempre veja o máximo disponível ao trocar de região
  }, [dynamicMaxLimit]);

  useEffect(() => {
    if (selectedHotel) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedHotel]);

  const categoriesList = [
    { id: Category.HOTEL, label: 'Hotéis Luxo', icon: <Building2 size={16} /> },
    { id: Category.RESORT, label: 'Resorts All-In', icon: <Palmtree size={16} /> }
  ];

  const regionsList = [
    { id: 'Salvador', label: 'Salvador' },
    { id: 'Linha Verde', label: 'Linha Verde' },
    { id: 'Lauro de Freitas', label: 'Lauro de Freitas' },
    { id: 'Ilhas', label: 'Ilhas & Sul' }
  ];

  const toggleCategory = (category: Category) => {
    setSelectedCategories(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
    setCurrentPage(1);
  };

  const toggleRegion = (region: string) => {
    setSelectedRegion(prev => prev === region ? null : region);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedRegion(null);
    setMinRating(1);
    setTextSearch('');
    setMaxPrice(absoluteMax);
    setCurrentPage(1);
  };

  const isFiltered = selectedCategories.length > 0 || selectedRegion !== null || textSearch !== '' || minRating > 1 || maxPrice < absoluteMax;

  const filteredHotels = useMemo(() => {
    return BAHIA_HOTELS.filter((hotel) => {
      const regionMatch = !selectedRegion || hotel.region === selectedRegion;
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(hotel.category);
      const textMatch = hotel.name.toLowerCase().includes(textSearch.toLowerCase()) || 
                        hotel.description.toLowerCase().includes(textSearch.toLowerCase());
      const ratingMatch = hotel.rating >= minRating;
      const priceMatch = (hotel.pricePerNight || 0) <= maxPrice;
      return regionMatch && categoryMatch && textMatch && ratingMatch && priceMatch;
    });
  }, [selectedRegion, selectedCategories, textSearch, minRating, maxPrice]);

  const totalPages = Math.ceil(filteredHotels.length / ITEMS_PER_PAGE);
  
  const currentHotels = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredHotels.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredHotels, currentPage]);

  const handleInstagramClick = (e: React.MouseEvent, link?: string) => {
    e.stopPropagation();
    if (link) window.open(link, '_blank');
  };

  const paginate = (page: number) => {
    setCurrentPage(page);
    document.getElementById('hotels')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hotels" className="pt-6 pb-24 px-4 md:px-12 bg-white relative">
      <ToastContainer limit={1} position="bottom-right" />
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex flex-col lg:flex-row gap-6 items-center">
          <div className="relative flex-1 group w-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors" size={24} />
            <input 
              type="text"
              placeholder="Pesquise por hotel, resort ou destino..."
              className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] py-6 pl-16 pr-12 font-bold text-lg outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-400 transition-all shadow-sm"
              value={textSearch}
              onChange={(e) => {
                setTextSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <div className="flex gap-3 w-full lg:w-auto">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`flex-1 lg:flex-none flex items-center justify-center gap-3 px-10 py-6 rounded-[2rem] font-black text-xs uppercase tracking-widest border transition-all h-full ${showFilters ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
              <SlidersHorizontal size={18} /> Filtros
            </button>
            {isFiltered && (
              <button 
                onClick={clearFilters}
                className="flex items-center justify-center p-6 rounded-[2rem] bg-slate-100 text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-all"
                title="Limpar Filtros"
              >
                <RotateCcw size={18} />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em]">
               <ShieldCheck size={14} /> Reservas Protegidas no Site Oficial
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight italic uppercase leading-none">Curadoria Verão 2026</h2>
          </div>
          
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <span className="text-slate-900">{filteredHotels.length}</span> destinos encontrados
          </div>
        </div>

        {showFilters && (
          <div className="mb-12 p-8 md:p-12 bg-slate-50 rounded-[3.5rem] border border-slate-100 animate-in slide-in-from-top-4 space-y-10 shadow-inner">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
               <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-2 flex items-center gap-2">
                   <Building2 size={12} /> Tipo de Hospedagem
                 </h4>
                 <div className="flex flex-wrap gap-3">
                   {categoriesList.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => toggleCategory(cat.id)}
                        className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border-2 ${
                          selectedCategories.includes(cat.id) 
                          ? 'bg-amber-500 border-amber-500 text-white shadow-lg' 
                          : 'bg-white border-slate-100 text-slate-600 hover:border-amber-200'
                        }`}
                      >
                        {selectedCategories.includes(cat.id) ? <Check size={16} /> : cat.icon}
                        {cat.label}
                      </button>
                   ))}
                 </div>
               </div>

               <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-2 flex items-center gap-2">
                   <MapIcon size={12} /> Regiões da Bahia
                 </h4>
                 <div className="flex flex-wrap gap-3">
                   {regionsList.map((reg) => (
                      <button
                        key={reg.id}
                        onClick={() => toggleRegion(reg.id)}
                        className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border-2 ${
                          selectedRegion === reg.id 
                          ? 'bg-slate-900 border-slate-900 text-white shadow-lg' 
                          : 'bg-white border-slate-100 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {selectedRegion === reg.id && <Check size={16} />}
                        {reg.label}
                      </button>
                   ))}
                 </div>
               </div>

               <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-2 flex items-center gap-2">
                   <Banknote size={12} /> Orçamento por Noite
                 </h4>
                 <div className="bg-white p-6 rounded-[2rem] border border-slate-100 space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5 font-black text-amber-500 text-sm italic">
                        Até R$ {maxPrice.toLocaleString('pt-BR')}
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ajuste Inteligente</span>
                    </div>
                    <input 
                      type="range" 
                      min={dynamicMinLimit} 
                      max={dynamicMaxLimit} 
                      step="50"
                      value={maxPrice}
                      onChange={(e) => {
                        setMaxPrice(parseInt(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <div className="flex justify-between text-[8px] font-black text-slate-300 uppercase tracking-widest">
                      <span className="text-slate-400 italic">Mín: R$ {dynamicMinLimit.toLocaleString('pt-BR')}</span>
                      <span className="text-amber-500 font-black">Escala Dinâmica</span>
                      <span className="text-slate-400 italic">Máx: R$ {dynamicMaxLimit.toLocaleString('pt-BR')}</span>
                    </div>
                 </div>
               </div>

               <div className="space-y-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-2 flex items-center gap-2">
                   <Star size={12} /> Avaliação Mínima
                 </h4>
                 <div className="bg-white p-6 rounded-[2rem] border border-slate-100 space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5 font-black text-amber-500 text-sm">
                        <Star size={18} fill="currentColor" /> {minRating.toFixed(1)}
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Estrelas</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="5" 
                      step="0.5"
                      value={minRating}
                      onChange={(e) => {
                        setMinRating(parseFloat(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <div className="flex justify-between text-[8px] font-black text-slate-300 uppercase tracking-widest">
                      <span>1.0</span>
                      <span>2.5</span>
                      <span>5.0</span>
                    </div>
                 </div>
               </div>
             </div>
          </div>
        )}

        {filteredHotels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {currentHotels.map((hotel) => (
              <HotelCard 
                key={hotel.id} 
                hotel={hotel} 
                onShowDetails={(h) => setSelectedHotel(h)} 
                onInstagram={handleInstagramClick} 
              />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center space-y-6 bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-200">
            <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-xl text-slate-300">
              <Search size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900 uppercase italic">Nenhum destino encontrado</h3>
              <p className="text-slate-500 font-medium">Tente ajustar seus filtros ou pesquisar por outro termo.</p>
            </div>
            <button 
              onClick={clearFilters}
              className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-500 transition-colors"
            >
              Limpar Todos os Filtros
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-16 flex justify-center items-center gap-3">
            <button 
              onClick={() => paginate(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-4 bg-slate-100 rounded-2xl text-slate-900 disabled:opacity-30 hover:bg-amber-500 hover:text-white transition-all shadow-sm"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => paginate(i + 1)}
                  className={`w-14 h-14 rounded-2xl font-black text-sm transition-all ${
                    currentPage === i + 1 
                      ? 'bg-slate-900 text-white shadow-xl scale-110' 
                      : 'bg-white border border-slate-100 text-slate-400 hover:bg-slate-50 shadow-sm'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button 
              onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-4 bg-slate-100 rounded-2xl text-slate-900 disabled:opacity-30 hover:bg-amber-500 hover:text-white transition-all shadow-sm"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}
      </div>

      {/* Hotel Detail Modal */}
      {selectedHotel && (
        <div 
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-12 bg-slate-950/90 backdrop-blur-2xl animate-in fade-in"
          onClick={() => setSelectedHotel(null)}
        >
          <div 
            className="bg-white w-full max-w-7xl max-h-[90vh] rounded-[4rem] overflow-hidden border border-slate-200 shadow-2xl flex flex-col lg:flex-row relative animate-in zoom-in-95 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedHotel(null)}
              className="absolute top-8 right-8 z-50 p-4 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-900 transition-all shadow-sm"
            >
              <X size={24} />
            </button>

            <div className="w-full lg:w-1/2 h-80 lg:h-auto relative">
              <img src={selectedHotel.imageUrl} className="w-full h-full object-cover" alt={selectedHotel.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-12 left-12 space-y-4">
                 <div className="bg-amber-500 text-slate-900 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-2xl inline-block">
                    {selectedHotel.category} Premium
                 </div>
                 <h3 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white drop-shadow-lg">
                   {selectedHotel.name}
                 </h3>
                 <div className="flex items-center gap-2 text-white font-bold uppercase tracking-widest text-xs">
                    <MapPin size={16} className="text-amber-400" /> {selectedHotel.region}
                 </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 md:p-16 space-y-12 custom-scrollbar">
              <div className="space-y-10">
                <div className="space-y-4">
                  <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">Sobre a Propriedade</h5>
                  <p className="text-lg font-medium leading-relaxed text-slate-600">
                    {selectedHotel.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-500">Destaques & Comodidades</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedHotel.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-700 font-bold text-sm">
                          <Check size={16} className="text-emerald-500 shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">Avaliações</h5>
                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex items-center justify-between">
                       <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Star size={24} className="text-amber-500 fill-amber-500" />
                            <span className="text-3xl font-black text-slate-900">{selectedHotel.rating}</span>
                          </div>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{selectedHotel.reviewsCount} opiniões de hóspedes</p>
                       </div>
                       <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-sm">
                          <Camera size={20} />
                       </div>
                    </div>
                  </div>
                </div>

                <div className="pt-12 border-t border-slate-100 space-y-8">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                     <div className="text-center md:text-left">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-2">A partir de</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-black text-slate-900 tracking-tighter italic">
                            R$ {selectedHotel.pricePerNight?.toLocaleString('pt-BR')}
                          </span>
                          <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">/ noite</span>
                        </div>
                     </div>
                     <div className="flex flex-col gap-4 w-full md:w-auto">
                        <button 
                          onClick={() => window.open(selectedHotel.officialBookingLink, '_blank')}
                          className="w-full bg-slate-900 text-white px-12 py-7 rounded-[2.5rem] font-black text-lg uppercase tracking-[0.2em] shadow-2xl hover:bg-amber-500 hover:text-slate-900 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
                        >
                          Reservar no Site Oficial <ExternalLink size={24} />
                        </button>
                        
                        {selectedHotel.transferLink && (
                          <button 
                            onClick={() => window.open(selectedHotel.transferLink, '_blank')}
                            className="w-full relative group bg-amber-500/10 text-amber-600 px-12 py-5 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-slate-900 transition-all flex items-center justify-center gap-3 border-2 border-amber-500/20 overflow-hidden shadow-sm"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none"></div>
                            Agendar Transfer VIP <Car size={20} className="group-hover:rotate-12 transition-transform" />
                          </button>
                        )}
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
    </section>
  );
};

export default HotelGrid;
