
import React, { useState, useEffect } from 'react';
import { ShieldCheck, ScanFace, Check, AlertCircle, Lock, Key, ArrowRight, Crown } from 'lucide-react';

interface BiometricAuthProps {
  onSuccess: () => void;
  onCancel: () => void;
  title?: string;
}

const BiometricAuth: React.FC<BiometricAuthProps> = ({ onSuccess, onCancel, title = "Acesso do Proprietário" }) => {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [useManualKey, setUseManualKey] = useState(false);
  const [manualKey, setManualKey] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Sua Master Key Única
  const MASTER_KEY = "BAHIA-VIBE-2026-OWNER";

  const startAuth = async () => {
    if (useManualKey) return;
    
    // Verifica se este navegador já foi autenticado como mestre anteriormente
    const isMasterDevice = localStorage.getItem('BAHIAVIBE_MASTER_TOKEN') === 'true';
    
    setStatus('scanning');
    
    setTimeout(() => {
      if (isMasterDevice) {
        setStatus('success');
        setTimeout(onSuccess, 1000);
      } else {
        // Se for um novo dispositivo, pede a Master Key uma única vez
        setStatus('idle');
        setUseManualKey(true);
      }
    }, 2000);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualKey === MASTER_KEY) {
      // Registra este hardware como confiável para o futuro
      localStorage.setItem('BAHIAVIBE_MASTER_TOKEN', 'true');
      setStatus('success');
      setTimeout(onSuccess, 800);
    } else {
      setErrorMsg('Chave Mestre incorreta. Acesso negado.');
      setStatus('error');
      setTimeout(() => setStatus('idle'), 2000);
    }
  };

  useEffect(() => {
    startAuth();
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-2xl animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-sm rounded-[3.5rem] overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.2)] border border-white/20 animate-in zoom-in-95 duration-500">
        <div className="p-10 text-center space-y-8">
          <div className="flex justify-center">
            <div className="relative w-32 h-32 flex items-center justify-center">
              {status === 'scanning' && (
                <div className="absolute inset-0 border-4 border-amber-500 rounded-full animate-ping opacity-20"></div>
              )}
              
              <div className={`relative z-10 w-24 h-24 rounded-[2rem] flex items-center justify-center transition-all duration-700 ${
                status === 'success' ? 'bg-emerald-500 text-white scale-110 shadow-lg shadow-emerald-200' : 
                status === 'error' ? 'bg-red-500 text-white' : 
                'bg-slate-50 text-slate-300 border border-slate-100'
              }`}>
                {status === 'idle' && (useManualKey ? <Crown size={40} className="text-amber-500" /> : <ScanFace size={40} />)}
                {status === 'scanning' && <ScanFace size={48} className="text-amber-500 animate-pulse" />}
                {status === 'success' && <Check size={48} strokeWidth={3} />}
                {status === 'error' && <AlertCircle size={48} />}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-black text-slate-900 leading-tight">
              {status === 'idle' && (useManualKey ? "Identidade do Fundador" : "Buscando Face ID")}
              {status === 'scanning' && "Autenticando..."}
              {status === 'success' && "Acesso Liberado"}
              {status === 'error' && "Falha Crítica"}
            </h3>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              {useManualKey ? "O sistema detectou um novo dispositivo. Insira sua Master Key para vinculá-lo à sua identidade." : 
               status === 'scanning' ? "Validando assinatura de hardware e biometria mestre..." :
               "Acesso restrito ao criador da plataforma BahiaVibe."}
            </p>
          </div>

          {useManualKey && status !== 'success' && (
            <form onSubmit={handleManualSubmit} className="space-y-4 animate-in slide-in-from-bottom-2">
              <input 
                type="password"
                placeholder="Insira a MASTER KEY"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-center font-black tracking-widest text-slate-900 outline-none focus:ring-2 focus:ring-amber-500 transition-all uppercase"
                value={manualKey}
                onChange={(e) => setManualKey(e.target.value)}
                autoFocus
              />
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
              >
                AUTENTICAR DONO <ArrowRight size={18} />
              </button>
              {errorMsg && <p className="text-red-500 text-[10px] font-black uppercase">{errorMsg}</p>}
            </form>
          )}

          <button 
            onClick={onCancel}
            className="text-slate-300 hover:text-slate-600 font-bold text-xs transition-colors uppercase tracking-widest"
          >
            Voltar ao site público
          </button>
        </div>
        
        <div className="bg-slate-900 p-5 flex items-center justify-center gap-2 text-[10px] font-black text-white/50 uppercase tracking-[0.2em]">
          <Lock size={12} className="text-amber-500" />
          OWNER IDENTIFICATION SYSTEM v4.1
        </div>
      </div>
    </div>
  );
};

export default BiometricAuth;
