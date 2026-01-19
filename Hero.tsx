
import React, { useState } from 'react';
// Added Star to imports
import { Search, Sparkles, MapPin, Star } from 'lucide-react';
import { getTravelRecommendation } from '../services/geminiService';

const Hero: React.FC = () => {
  const [query, setQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAiSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    const recommendation = await getTravelRecommendation(query);
    setAiResponse(recommendation);
    setLoading(false);
  };

  return (
    <div className="relative min-h-[70vh] flex flex-col items-center justify-center pt-24 px-4 overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-slate-50">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-200/40 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-200/40 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-4xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 font-bold text-sm uppercase tracking-wider mb-2">
          <Sparkles size={16} /> Verão & Carnaval 2026
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">
          A Sua Experiência de <br />
          <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 bg-clip-text text-transparent">
            Luxo na Bahia
          </span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
          O melhor de Salvador, Linha Verde e resorts exclusivos. Do transfer VIP ao camarote mais desejado do planeta.
        </p>

        <form onSubmit={handleAiSearch} className="relative max-w-2xl mx-auto mt-12 w-full">
          <div className="relative glass shadow-[0_30px_60px_-15px_rgba(245,158,11,0.25)] rounded-[2.5rem] p-3 flex flex-col md:flex-row gap-2 border-amber-200/50">
            <div className="flex-1 flex items-center px-6 gap-4">
              <MapPin className="text-amber-500 shrink-0" size={24} />
              <input 
                type="text" 
                placeholder="Ex: Quero um resort all-inclusive em Praia do Forte"
                className="w-full bg-transparent outline-none py-4 text-slate-800 font-bold placeholder:text-slate-400 text-lg"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="bg-slate-900 hover:bg-amber-500 hover:text-slate-900 text-white px-10 py-5 rounded-[1.8rem] font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50 shadow-2xl"
            >
              {loading ? <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" /> : <Sparkles size={18} />}
              AI Concierge
            </button>
          </div>
        </form>

        {aiResponse && (
          <div className="mt-8 p-8 glass border-amber-200 rounded-[3rem] text-left shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 bg-amber-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-amber-200">
                <Sparkles size={20} />
              </div>
              <h3 className="font-black text-slate-900 text-xl italic uppercase tracking-tight">Roteiro BahiaVibe</h3>
            </div>
            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap font-medium text-lg">
              {aiResponse}
            </p>
            <div className="mt-6 flex gap-4">
              <button className="bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-amber-500 transition-colors">Agendar Agora</button>
              <button className="text-sm font-black text-slate-400 hover:text-amber-600 transition-colors uppercase tracking-widest px-4 py-3">Refinar Busca</button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-8 md:gap-16 opacity-40">
        <div className="flex items-center gap-2 font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">
          {/* Fixed: Star is now imported */}
          <Star size={16} fill="currentColor" /> 50k+ Avaliações Reais
        </div>
        <div className="flex items-center gap-2 font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">
          <MapPin size={16} fill="currentColor" /> 100+ Resorts Bahia
        </div>
      </div>
    </div>
  );
};

export default Hero;
