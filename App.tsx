
import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import HotelGrid from './HotelGrid';
import CarnivalSection from './CarnivalSection';
import TransferSection from './TransferSection';
import BeachClubSection from './BeachClubSection';
import AdminDashboard from '../AdminDashboard';
import BiometricAuth from './BiometricAuth';
import SEOMediator from './SEOMediator';
import MonetizationWidget from './MonetizationWidget';
import UndecidedTravelerSection from './UndecidedTravelerSection';
import { MessageCircle, Sun, Gem, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showBiometric, setShowBiometric] = useState(false);
  const [isSecurelyAuthenticated, setIsSecurelyAuthenticated] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      const locations = ['São Paulo', 'Miami', 'Buenos Aires', 'Lisboa', 'Rio de Janeiro'];
      const loc = locations[Math.floor(Math.random() * locations.length)];
      toast.info(`Um turista de ${loc} acaba de reservar um pacote premium!`, {
        icon: <span>💎</span>,
        position: "bottom-left",
        autoClose: 5000
      });
    }, 8000);
  }, []);

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
      setIsSecurelyAuthenticated(false);
    } else {
      setShowBiometric(true);
    }
  };

  const onBiometricSuccess = () => {
    setShowBiometric(false);
    setIsSecurelyAuthenticated(true);
    setIsAdmin(true);
  };

  return (
    <div className="min-h-screen">
      <SEOMediator />
      
      <Navbar onAdminToggle={handleAdminToggle} isAdmin={isAdmin} />
      
      {showBiometric && (
        <BiometricAuth 
          onSuccess={onBiometricSuccess} 
          onCancel={() => setShowBiometric(false)} 
        />
      )}

      {isAdmin && isSecurelyAuthenticated ? (
        <AdminDashboard />
      ) : (
        <main className="animate-in fade-in duration-500">
          <Hero />
          <HotelGrid />
          <UndecidedTravelerSection />
          <CarnivalSection />
          <BeachClubSection />
          <TransferSection />
          
          <footer className="py-24 px-4 bg-slate-900 text-white text-center border-t border-amber-500/10 relative">
             <div className="max-w-4xl mx-auto space-y-12">
                <div className="flex justify-center gap-4">
                   <div className="bg-amber-500 p-3 rounded-2xl text-slate-900"><Sun size={32} /></div>
                   <div className="text-left">
                      <h2 className="text-3xl font-black italic uppercase tracking-tighter">BahiaVibe Premium</h2>
                      <p className="text-amber-500 text-[9px] font-black tracking-[0.4em] uppercase">The Gold Standard of Travel</p>
                   </div>
                </div>
                <div className="flex flex-wrap justify-center gap-10 text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em]">
                   <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
                   <a href="#" className="hover:text-amber-500 transition-colors">Global Terms</a>
                   <a href="#" className="hover:text-amber-500 transition-colors">Contact Support</a>
                </div>
                <div className="flex justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Logo_TripAdvisor.svg" className="h-6" />
                   <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Booking.com_logo.svg" className="h-6" />
                </div>
                <p className="text-slate-600 text-[10px] font-medium tracking-widest">© 2026 BAHIA VIBE LUXURY TRAVEL GROUP. OPERATED BY FOUNDERS WORLDWIDE.</p>
             </div>
          </footer>
        </main>
      )}

      {/* Gatilho Admin - Diamante Dourado ULTRA VISÍVEL agora na PARTE INFERIOR ao lado do suporte */}
      {!isAdmin && (
        <button 
          onClick={handleAdminToggle}
          className="fixed bottom-6 right-28 z-[150] p-5 rounded-full transition-all cursor-pointer flex items-center justify-center group overflow-visible scale-110 hover:scale-125 shadow-[0_10px_40px_rgba(245,158,11,0.5)]"
          aria-label="Acesso Admin"
          title="Acesso Master do Fundador"
        >
          {/* Círculo Principal com Gradiente de Ouro Real */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#8a6d3b] via-[#f9d423] to-[#fffc00] rounded-full border-4 border-white animate-pulse-gold"></div>
          
          {/* Ícone de Diamante Gigante */}
          <Gem size={32} className="relative z-10 text-slate-900 drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] group-hover:rotate-[360deg] transition-transform duration-700" />
          
          {/* Efeito de Sparkles */}
          <Sparkles className="absolute -top-2 -right-2 text-white animate-bounce pointer-events-none" size={18} />
          
          {/* Texto de Identificação ao lado do suporte */}
          <span className="absolute -top-8 whitespace-nowrap text-[8px] font-black text-amber-600 uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 px-3 py-1 rounded-full shadow-sm">
            Founder Admin
          </span>
        </button>
      )}

      {!isAdmin && (
        <>
          <MonetizationWidget />
          <button className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group border-4 border-white">
            <MessageCircle size={28} />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-black whitespace-nowrap text-xs">
              Suporte Concierge 24h
            </span>
          </button>
        </>
      )}

      <style>{`
        @keyframes pulse-gold {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(255,252,0,0.5), inset 0 0 10px rgba(255,255,255,0.4); 
            transform: scale(1);
          }
          50% { 
            box-shadow: 0 0 50px rgba(255,252,0,1), inset 0 0 20px rgba(255,255,255,0.7);
            transform: scale(1.05);
          }
        }
        .animate-pulse-gold {
          animation: pulse-gold 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
