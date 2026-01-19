
import React, { useState } from 'react';
import { Sun, Languages, Coins, Gem } from 'lucide-react';

interface NavbarProps {
  onAdminToggle: () => void;
  isAdmin: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onAdminToggle, isAdmin }) => {
  const [currency, setCurrency] = useState('USD');
  const [lang, setLang] = useState('EN');

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] glass px-4 py-4 md:px-12 flex justify-between items-center shadow-2xl border-b border-white/10">
      <div className="flex items-center gap-2 select-none">
        <div className="bg-gradient-to-br from-amber-400 to-orange-600 p-2.5 rounded-2xl text-slate-900 shadow-xl">
          <Sun size={24} strokeWidth={3} />
        </div>
        <div className="flex flex-col -space-y-1">
          <span className="text-2xl font-black tracking-tighter text-slate-900 italic uppercase">
            BahiaVibe<span className="text-amber-500">.com</span>
          </span>
          <span className="text-[7px] font-black tracking-[0.4em] text-slate-400 uppercase">Global Luxury Network</span>
        </div>
      </div>

      <div className="hidden lg:flex gap-10 font-black text-slate-400 text-[9px] uppercase tracking-[0.2em] italic">
        <a href="#hotels" className="hover:text-amber-500 transition-all flex items-center gap-2 group">
          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
          Resorts
        </a>
        <a href="#beach-clubs" className="hover:text-amber-500 transition-all flex items-center gap-2 group">
          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
          Beach Clubs
        </a>
        <a href="#carnaval" className="hover:text-amber-500 transition-all flex items-center gap-2 group text-pink-500">
          <span className="w-1.5 h-1.5 bg-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
          Carnival 2026
        </a>
        <a href="#transfers" className="hover:text-amber-500 transition-all flex items-center gap-2 group">
          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
          VIP Transfers
        </a>
      </div>

      <div className="flex items-center gap-3 relative">
        {/* GLOBAL CONVERSION BAR */}
        <div className="flex items-center bg-slate-900/5 backdrop-blur-xl rounded-3xl p-1.5 border border-slate-200/50 shadow-inner">
          <button 
            onClick={() => setLang(lang === 'PT' ? 'EN' : 'PT')}
            className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white shadow-sm border border-slate-100 hover:scale-105 transition-all group"
          >
            <Languages size={14} className="text-amber-500" />
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-tighter">{lang === 'PT' ? '🇧🇷 PT' : '🇺🇸 EN'}</span>
          </button>

          <div className="hidden sm:block w-[1px] h-4 bg-slate-200 mx-2"></div>

          <button 
            onClick={() => setCurrency(currency === 'BRL' ? 'USD' : 'BRL')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 hover:bg-white rounded-2xl transition-all group"
          >
             <Coins size={14} className="text-emerald-500 group-hover:rotate-12 transition-transform" />
             <span className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">{currency}</span>
          </button>
        </div>

        {/* Gatilho Administrativo Sutil e quase invisível na parte inferior direita da barra */}
        <button 
          onClick={onAdminToggle}
          className="absolute -bottom-4 -right-2 opacity-[0.03] hover:opacity-100 text-amber-500 transition-all cursor-default hover:cursor-pointer p-1"
          aria-hidden="true"
        >
          <Gem size={10} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
