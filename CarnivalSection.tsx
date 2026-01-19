
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Ticket, Music, Sparkles, ExternalLink, Hotel, Check, Search, 
  Map as MapIcon, Instagram, ArrowRight, Zap, Crown, ShieldCheck, 
  ChevronLeft, ChevronRight, Eye, X, Info, Calendar, Utensils, 
  Smartphone, Ruler, Users, MapPin, Share2, Compass, Flame, TrendingUp, Globe, ShoppingBag, Plus, Minus, Layers
} from 'lucide-react';
import { CAMAROTES_2026 } from '../constants';
import { Camarote } from '../types';
import { useSmartMonetization } from '../hooks/useSmartMonetization';
import { toast } from 'react-toastify';

const ITEMS_PER_PAGE = 3;

const CarnivalSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [modalCamarote, setModalCamarote] = useState<Camarote | null>(null);
  const [selectedCamarotes, setSelectedCamarotes] = useState<Camarote[]>([]);
  const { handlePartnerClick } = useSmartMonetization();

  const exchangeRate = 0.17; // BRL to USD simulation

  useEffect(() => {
    if (modalCamarote) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [modalCamarote]);

  const toggleCamaroteInPackage = (camarote: Camarote) => {
    setSelectedCamarotes(prev => {
      const exists = prev.find(c => c.id === camarote.id);
      if (exists) {
        toast.info(`${camarote.name} removido do seu pacote.`);
        return prev.filter(c => c.id !== camarote.id);
      } else {
        // Fix: Wrapping emoji in span to satisfy ToastIcon type
        toast.success(`${camarote.name} adicionado ao seu pacote VIP!`, { icon: <span>💎</span> });
        return [...prev, camarote];
      }
    });
  };

  const packageTotalBRL = useMemo(() => 
    selectedCamarotes.reduce((sum, c) => sum + c.price, 0), 
  [selectedCamarotes]);

  const filteredDirectory = useMemo(() => {
    return CAMAROTES_2026.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      c.circuit.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredDirectory.length / ITEMS_PER_PAGE);

  const currentCamarotes = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredDirectory.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredDirectory, currentPage]);

  const otherCamarotesInCircuit = useMemo(() => {
    if (!modalCamarote) return [];
    return CAMAROTES_2026.filter(c => 
      c.circuit === modalCamarote.circuit && c.id !== modalCamarote.id
    ).slice(0, 2);
  }, [modalCamarote]);

  const handlePackageCheckout = () => {
    if (selectedCamarotes.length === 0) return;
    
    if (selectedCamarotes.length === 1) {
      handlePartnerClick(selectedCamarotes[0].name, selectedCamarotes[0].purchaseLink, 'Booking');
    } else {
      toast.info("Processando seu Pacote Multidias VIP...", { position: "top-center" });
      setTimeout(() => {
        // Redireciona para o primeiro link como placeholder de checkout
        window.open(selectedCamarotes[0].purchaseLink, '_blank');
      }, 1500);
    }
  };

  const paginate = (page: number) => {
    setCurrentPage(page);
    document.getElementById('carnaval')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="carnaval" className="py-32 px-4 md:px-12 bg-[#080814] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.05),transparent)] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-6 py-2.5 rounded-full font-black text-[10px] tracking-[0.4em] uppercase backdrop-blur-md">
              <Globe size={14} className="animate-spin-slow" /> Global Booking System 2026
            </div>
            <h2 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.85]">
              Carnival <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">VIP Access</span>
            </h2>
          </div>

          <div className="relative w-full lg:w-[450px] group">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-[2.5rem] blur opacity-20 group-focus-within:opacity-100 transition duration-500"></div>
            <div className="relative flex items-center bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-2 backdrop-blur-2xl">
              <div className="pl-6 pr-2 text-amber-500"><Search size={22} /></div>
              <input 
                type="text" 
                placeholder="Busque por nome ou circuito..." 
                className="w-full bg-transparent py-5 font-bold text-lg outline-none text-white placeholder:text-slate-600"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {currentCamarotes.map((c) => {
            const isSelected = !!selectedCamarotes.find(sc => sc.id === c.id);
            return (
              <div 
                key={c.id} 
                className={`group relative bg-white/[0.02] border rounded-[4rem] p-6 md:p-12 flex flex-col lg:flex-row gap-12 transition-all duration-700 hover:bg-white/[0.05] shadow-2xl ${isSelected ? 'border-amber-500/40 bg-amber-500/[0.03]' : 'border-white/5'}`}
              >
                <div className="absolute -top-4 -right-4 z-20 flex gap-2">
                  {isSelected && (
                    <div className="bg-emerald-500 px-6 py-3 rounded-2xl shadow-2xl rotate-3 flex items-center gap-2 border-2 border-slate-900 animate-in zoom-in">
                        <Check size={16} className="text-white" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-white">No Pacote</span>
                    </div>
                  )}
                  <div className="bg-amber-500 px-6 py-3 rounded-2xl shadow-2xl -rotate-2 flex items-center gap-2 border-2 border-slate-900">
                      <Zap size={16} className="text-slate-900 fill-current" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Premium Curated</span>
                  </div>
                </div>

                <div 
                  className="w-full lg:w-[450px] h-[350px] lg:h-auto rounded-[3.5rem] overflow-hidden relative shrink-0 cursor-pointer"
                  onClick={() => setModalCamarote(c)}
                >
                  <img src={c.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={c.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
                  <div className="absolute top-6 left-6">
                     <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border border-white/10">
                        Circuito {c.circuit}
                     </div>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <h3 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white group-hover:text-amber-400 transition-colors leading-none">
                        {c.name}
                      </h3>
                    </div>
                    
                    <p className="text-slate-400 text-lg font-medium max-w-xl">
                      {c.characteristics[0]}. Serviço all-inclusive com padrão global. {c.locationDetail}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      {c.services.slice(0, 4).map((s, i) => (
                        <div key={i} className="bg-white/5 px-5 py-3 rounded-2xl border border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-300 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div> {s}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 mt-12 pt-8 border-t border-white/5">
                    <div className="flex gap-10">
                      <div>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-2">Preço Individual</p>
                        <span className="text-4xl font-black text-white">R$ {c.price.toLocaleString()}</span>
                      </div>
                      <div className="hidden md:block">
                        <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em] mb-2">Global Rate</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-black text-white tracking-tighter italic">
                            $ {(c.price * exchangeRate).toFixed(0)}
                          </span>
                          <span className="text-amber-500 text-[10px] font-black uppercase tracking-widest">USD</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex w-full sm:w-auto gap-4">
                      <button 
                        onClick={() => toggleCamaroteInPackage(c)}
                        className={`flex-1 sm:flex-none px-8 py-7 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 border-2 ${isSelected ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'}`}
                      >
                        {isSelected ? <Minus size={18} /> : <Plus size={18} />} {isSelected ? 'Remover' : 'Add ao Pacote'}
                      </button>
                      <button 
                        onClick={() => setModalCamarote(c)}
                        className="flex-1 sm:flex-none bg-white text-slate-900 px-12 py-7 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:bg-amber-400 transition-all hover:scale-105 active:scale-95"
                      >
                        Detalhes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 pt-12">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => paginate(i + 1)}
                className={`w-14 h-14 rounded-2xl font-black text-xs transition-all ${
                  currentPage === i + 1 
                    ? 'bg-amber-500 text-slate-900 shadow-2xl scale-110' 
                    : 'bg-white/5 border border-white/10 text-slate-500 hover:text-white'
                }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* STICKY PACKAGE BAR */}
      {selectedCamarotes.length > 0 && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[150] w-[90%] max-w-4xl bg-white text-slate-900 p-6 rounded-[3rem] shadow-[0_40px_100px_rgba(245,158,11,0.4)] flex flex-col md:flex-row items-center justify-between gap-6 animate-in slide-in-from-bottom-10 duration-700 border border-amber-500/20">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-amber-500 relative">
                 <ShoppingBag size={28} />
                 <div className="absolute -top-2 -right-2 bg-pink-500 text-white w-7 h-7 rounded-full flex items-center justify-center font-black text-xs border-4 border-white">
                    {selectedCamarotes.length}
                 </div>
              </div>
              <div>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Seu Pacote VIP Bahia 2026</p>
                 <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black italic tracking-tighter text-slate-900">R$ {packageTotalBRL.toLocaleString()}</span>
                    <span className="text-amber-600 font-bold text-sm">/ $ {(packageTotalBRL * exchangeRate).toFixed(0)}</span>
                 </div>
              </div>
           </div>
           
           <div className="flex gap-4 w-full md:w-auto">
              <button 
                onClick={() => setSelectedCamarotes([])}
                className="flex-1 md:flex-none px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
              >
                Limpar
              </button>
              <button 
                onClick={handlePackageCheckout}
                className="flex-1 md:flex-none bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-amber-500 hover:text-slate-900 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                Checkout VIP <ArrowRight size={18} />
              </button>
           </div>
        </div>
      )}

      {/* DETAIL MODAL WITH MULTI-DAY RECOMMENDATIONS */}
      {modalCamarote && (
        <div 
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-12 bg-slate-950/95 backdrop-blur-2xl animate-in fade-in"
          onClick={() => setModalCamarote(null)}
        >
          <div 
            className="bg-white text-slate-900 w-full max-w-7xl h-full lg:h-auto lg:max-h-[90vh] rounded-[4rem] overflow-hidden border border-white/20 shadow-2xl flex flex-col lg:flex-row relative animate-in zoom-in-95 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setModalCamarote(null)}
              className="absolute top-8 right-8 z-50 p-4 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-900 transition-all shadow-sm"
            >
              <X size={24} />
            </button>

            <div className="w-full lg:w-[45%] h-64 lg:h-auto relative">
              <img src={modalCamarote.imageUrl} className="w-full h-full object-cover" alt={modalCamarote.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-12 left-12 space-y-4">
                 <div className="bg-amber-500 text-slate-900 px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-2xl inline-block">
                    {modalCamarote.circuit} Experience
                 </div>
                 <h3 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white drop-shadow-lg leading-none">
                   {modalCamarote.name}
                 </h3>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 md:p-16 space-y-16 custom-scrollbar">
               <div className="space-y-12">
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">Destaques da Experiência</h5>
                    <p className="text-xl font-medium leading-relaxed text-slate-600">
                      O {modalCamarote.name} é {modalCamarote.characteristics[0].toLowerCase()}. Localizado estrategicamente em {modalCamarote.locationDetail}, oferece o máximo conforto with {modalCamarote.services.join(', ')}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                     <div className="space-y-6">
                        <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-500">Métricas & Acesso</h5>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-2">
                              <Users className="text-amber-500" size={20} />
                              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Capacidade</p>
                              <p className="font-black text-lg">{modalCamarote.capacity.toLocaleString()}</p>
                           </div>
                           <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-2">
                              <Layers className="text-amber-500" size={20} />
                              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Área Total</p>
                              <p className="font-black text-lg">{modalCamarote.size.toLocaleString()} m²</p>
                           </div>
                        </div>
                     </div>

                     <div className="space-y-6">
                        <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">Curadoria Especializada</h5>
                        <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100 flex items-center justify-between">
                           <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <ShieldCheck size={24} className="text-emerald-500" />
                                <span className="text-lg font-black text-slate-900 uppercase italic">Verificado VIP</span>
                              </div>
                              <p className="text-[9px] font-black text-emerald-600/60 uppercase tracking-widest">Acesso Direto e Garantido</p>
                           </div>
                           <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-sm">
                              <Zap size={20} className="text-amber-500" />
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* MULTI-DAY / MULTI-CAMAROTE RECOMMENDATIONS */}
                  {otherCamarotesInCircuit.length > 0 && (
                    <div className="space-y-8 animate-in slide-in-from-bottom-4">
                       <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                          <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">Complete seu Pacote no Circuito {modalCamarote.circuit}</h5>
                          <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full">Recomendado</span>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {otherCamarotesInCircuit.map(c => {
                             const isInPkg = !!selectedCamarotes.find(sc => sc.id === c.id);
                             return (
                               <div key={c.id} className="group/item flex items-center gap-4 p-4 bg-slate-50 rounded-3xl border border-slate-100 hover:border-amber-500 transition-all cursor-pointer" onClick={() => toggleCamaroteInPackage(c)}>
                                  <img src={c.imageUrl} className="w-16 h-16 rounded-2xl object-cover grayscale group-hover/item:grayscale-0 transition-all" />
                                  <div className="flex-1">
                                     <h6 className="font-black text-xs uppercase tracking-tight">{c.name}</h6>
                                     <p className="text-[9px] font-bold text-slate-400">R$ {c.price.toLocaleString()}</p>
                                  </div>
                                  <div className={`p-3 rounded-xl transition-all ${isInPkg ? 'bg-emerald-500 text-white' : 'bg-white text-slate-300 group-hover/item:text-amber-500'}`}>
                                     {isInPkg ? <Check size={16} /> : <Plus size={16} />}
                                  </div>
                               </div>
                             );
                          })}
                       </div>
                    </div>
                  )}

                  <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
                     <div className="text-center md:text-left">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total por pessoa (Individual)</p>
                        <div className="flex items-baseline gap-2">
                           <span className="text-5xl font-black italic tracking-tighter text-slate-900">R$ {modalCamarote.price.toLocaleString()}</span>
                        </div>
                     </div>

                     <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <button 
                          onClick={() => toggleCamaroteInPackage(modalCamarote)}
                          className={`flex-1 sm:flex-none px-12 py-7 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl transition-all flex items-center justify-center gap-3 border-2 ${selectedCamarotes.find(sc => sc.id === modalCamarote.id) ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-slate-900 border-slate-900 text-white hover:bg-amber-500 hover:text-slate-900 hover:border-amber-500'}`}
                        >
                          {selectedCamarotes.find(sc => sc.id === modalCamarote.id) ? <Check size={20} /> : <Plus size={20} />} 
                          {selectedCamarotes.find(sc => sc.id === modalCamarote.id) ? 'Adicionado ao Pacote' : 'Add ao meu Pacote'}
                        </button>
                        <button 
                          onClick={() => handlePartnerClick(modalCamarote.name, modalCamarote.purchaseLink, 'Booking')}
                          className="flex-1 sm:flex-none bg-white border-2 border-slate-200 text-slate-900 px-12 py-7 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
                        >
                          Checkout Direto <ExternalLink size={20} />
                        </button>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.05); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #fbbf24; border-radius: 10px; }
        .animate-spin-slow { animation: spin 12s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
};

export default CarnivalSection;
