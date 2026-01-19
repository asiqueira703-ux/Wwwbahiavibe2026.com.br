
import React, { useState } from 'react';
import { HelpCircle, Sparkles, MapPin, ArrowRight, Sun, Palmtree } from 'lucide-react';
import { getDestinationConsultancy } from '../services/geminiService';

const UndecidedTravelerSection: React.FC = () => {
  const [mood, setMood] = useState('');
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConsultancy = async () => {
    if (!mood) return;
    setLoading(true);
    const result = await getDestinationConsultancy(mood);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <section className="py-24 px-4 md:px-12 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(245,158,11,0.1),transparent)] pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-12 relative z-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest text-amber-500">
            <HelpCircle size={14} /> Ainda em dúvida sobre o destino?
          </div>
          <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter leading-none">
            A Bahia é a sua <br />
            <span className="text-amber-500">Resposta Final</span>
          </h2>
          <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto">
            Diga-nos o que você busca (Ex: agito, paz total, natureza) e nossa IA explicará por que nenhum outro lugar no Brasil se compara à Bahia este verão.
          </p>
        </div>

        <div className="w-full max-w-2xl bg-white/5 backdrop-blur-xl p-3 rounded-[3rem] border border-white/10 shadow-2xl flex flex-col md:flex-row gap-3">
          <input 
            type="text" 
            placeholder="Como seria o seu verão ideal?" 
            className="flex-1 bg-transparent px-8 py-5 font-bold text-lg outline-none placeholder:text-slate-600 text-white"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
          />
          <button 
            onClick={handleConsultancy}
            disabled={loading}
            className="bg-amber-500 text-slate-900 px-10 py-5 rounded-[2.5rem] font-black uppercase text-xs tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <RefreshCw className="animate-spin" size={18} /> : <Sparkles size={18} />} Convencer-me
          </button>
        </div>

        {advice && (
          <div className="w-full max-w-3xl bg-white p-12 rounded-[4rem] text-slate-900 text-left shadow-[0_50px_100px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-6 duration-700">
             <div className="flex items-center gap-4 mb-6">
                <div className="bg-slate-900 text-amber-500 p-4 rounded-3xl"><Sun size={28} /></div>
                <h4 className="text-2xl font-black italic uppercase text-slate-900">Veredito BahiaVibe</h4>
             </div>
             <p className="text-lg font-medium leading-relaxed text-slate-600 whitespace-pre-wrap">
               {advice}
             </p>
             <div className="mt-8 pt-8 border-t border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest">
                   <Palmtree size={16} /> 100% Match com seu perfil
                </div>
                <button className="flex items-center gap-2 text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] hover:text-amber-500 transition-colors">
                   Ver Resorts Sugeridos <ArrowRight size={14} />
                </button>
             </div>
          </div>
        )}
      </div>
    </section>
  );
};

const RefreshCw = ({size, className}: {size: number, className?: string}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M3 21v-5h5"></path></svg>
);

export default UndecidedTravelerSection;
