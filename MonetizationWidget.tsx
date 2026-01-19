
import React, { useState, useEffect } from 'react';
import { Share2, Gift, DollarSign, Copy, Check, Users, Globe, TrendingUp, X, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';

const MonetizationWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [refCode, setRefCode] = useState('');

  useEffect(() => {
    let code = localStorage.getItem('BAHIAVIBE_REF_USER');
    if (!code) {
      code = Math.random().toString(36).substring(2, 8).toUpperCase();
      localStorage.setItem('BAHIAVIBE_REF_USER', code);
    }
    setRefCode(code);
  }, []);

  const handleCopy = () => {
    const url = `${window.location.origin}/?ref=${refCode}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    // Fix: Wrapping emoji in span to satisfy ToastIcon type
    toast.success('Link de Embaixador Global copiado!', { icon: <span>🌍</span> });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-[90] bg-slate-900 text-white p-5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-110 active:scale-95 transition-all flex items-center gap-2 border-4 border-amber-500 animate-bounce group"
      >
        <Globe size={24} className="text-amber-500 animate-pulse" />
        <span className="max-w-xs overflow-hidden font-black text-[10px] uppercase tracking-[0.2em] px-2 hidden md:block">
          Seja um Parceiro Global
        </span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[4rem] p-12 shadow-2xl space-y-10 relative overflow-hidden border border-white/20">
             <div className="absolute top-0 right-0 w-48 h-48 bg-amber-100 rounded-full -mr-24 -mt-24 blur-3xl opacity-50"></div>
             
             <button 
               onClick={() => setIsOpen(false)}
               className="absolute top-10 right-10 text-slate-300 hover:text-slate-900 p-2 hover:bg-slate-100 rounded-full transition-all"
             >
               <X size={28} />
             </button>

             <div className="text-center space-y-6">
               <div className="w-24 h-24 bg-slate-900 rounded-[2rem] mx-auto flex items-center justify-center text-amber-500 shadow-2xl relative">
                  <DollarSign size={48} />
                  <div className="absolute -top-2 -right-2 bg-emerald-500 text-white p-2 rounded-full border-4 border-white">
                     <TrendingUp size={16} />
                  </div>
               </div>
               <div className="space-y-2">
                 <h3 className="text-4xl font-black italic uppercase tracking-tighter text-slate-900 leading-none">Embaixador<br/><span className="text-amber-500">BahiaVibe</span></h3>
                 <p className="text-slate-500 font-semibold text-sm max-w-sm mx-auto">Promova o Verão da Bahia para o mundo e ganhe comissões em USD ou EUR por cada reserva global.</p>
               </div>
             </div>

             <div className="space-y-6">
                <div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100 space-y-4">
                   <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] px-2">
                      <span>Portal de Afiliados Ativo</span>
                      <span className="flex items-center gap-1 text-emerald-600"><Users size={12} /> Live Tracking</span>
                   </div>
                   <div className="flex gap-3">
                      <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-5 font-mono text-xs text-slate-400 truncate shadow-inner">
                         bahiavibe.com/?ref={refCode}
                      </div>
                      <button 
                        onClick={handleCopy}
                        className="bg-slate-900 text-white p-5 rounded-2xl hover:bg-amber-500 transition-all flex items-center justify-center shadow-xl group"
                      >
                        {copied ? <Check size={24} className="text-emerald-400" /> : <Copy size={24} className="group-hover:rotate-12 transition-transform" />}
                      </button>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                   <div className="p-8 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 text-center space-y-1">
                      <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Ganhos em USD</p>
                      <p className="text-3xl font-black text-slate-900 italic">$ 0.00</p>
                   </div>
                   <div className="p-8 bg-slate-900 rounded-[2.5rem] text-center space-y-1 text-white">
                      <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Global Rank</p>
                      <p className="text-3xl font-black text-amber-500 italic">NEW</p>
                   </div>
                </div>
             </div>

             <button 
               onClick={() => setIsOpen(false)}
               className="w-full bg-slate-900 text-white py-7 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.3em] hover:bg-amber-500 hover:text-slate-900 transition-all shadow-2xl active:scale-95"
             >
               Começar Promoção Global
             </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MonetizationWidget;
