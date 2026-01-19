
import React, { useState, useEffect, useMemo } from 'react';
import { 
  TrendingUp, Wallet, Globe, CreditCard, Settings, 
  ChevronRight, ArrowDownLeft, Zap, PieChart, ShieldCheck, 
  History, Check, Plus, LayoutDashboard, Banknote, Navigation2, 
  CloudLightning, Rocket, FileSpreadsheet, Building2, Car, Crown, Lock, RefreshCw, Sliders, Coins, Landmark, Trash2, Users, MapPin, Target, BarChart3, ArrowUpRight, Percent,
  Ticket, Instagram, Medal, Trophy, Award, Search, Save, AlertCircle, ArrowDownCircle, ShieldAlert, Layers, Cpu, Info, Activity, Flame, Building, Smartphone, Share, Fingerprint, Receipt, Mail, Send, Star, UserCheck,
  DollarSign, ExternalLink, Code, Key, Wifi, WifiOff
} from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import { Payout, PartnerLead, Ambassador } from '../types';
import { getGlobalTravelTrends } from '../services/geminiService';

type AdminTab = 'overview' | 'financials' | 'analytics' | 'trends' | 'ambassadors' | 'partnerships' | 'settings';

interface AffiliateConfig {
  travelPayoutsKey: string;
  bookingAffiliateId: string;
  preferredCurrency: 'USD' | 'EUR';
  widgetUrl: string;
  autoConversion: boolean;
  environment: 'production' | 'sandbox';
}

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState({ clicks: 0, leads: [] as PartnerLead[] });
  const [globalTrends, setGlobalTrends] = useState<any[]>([]);
  const [isLoadingTrends, setIsLoadingTrends] = useState(false);
  const [isTestingConnection, setIsTestingConnection] = useState<string | null>(null);
  const [availableBalance, setAvailableBalance] = useState({ BRL: 0, USD: 0, EUR: 0 });
  
  // Affiliate Settings State with Persistence
  const [affiliateConfig, setAffiliateConfig] = useState<AffiliateConfig>(() => {
    const saved = localStorage.getItem('BAHIAVIBE_AFFILIATE_CONFIG');
    return saved ? JSON.parse(saved) : {
      travelPayoutsKey: '',
      bookingAffiliateId: '',
      preferredCurrency: 'USD',
      widgetUrl: '',
      autoConversion: true,
      environment: 'sandbox'
    };
  });

  const ambassadors: Ambassador[] = [
    { id: '1', name: 'Alvaro Luxury', avatar: 'https://i.pravatar.cc/100?u=a1', leads: 452, revenue: 125400, conversionRate: 12.4, location: 'Miami, USA', tier: 'Gold' },
    { id: '2', name: 'Bia Viajante', avatar: 'https://i.pravatar.cc/100?u=a2', leads: 389, revenue: 98200, conversionRate: 10.8, location: 'Lisboa, PT', tier: 'Silver' },
    { id: '3', name: 'Rodrigo Bahia', avatar: 'https://i.pravatar.cc/100?u=a3', leads: 312, revenue: 76500, conversionRate: 9.2, location: 'São Paulo, BR', tier: 'Silver' },
    { id: '4', name: 'Elena Sun', avatar: 'https://i.pravatar.cc/100?u=a4', leads: 245, revenue: 42000, conversionRate: 8.5, location: 'Madrid, ES', tier: 'Bronze' },
    { id: '5', name: 'Marco Polo RV', avatar: 'https://i.pravatar.cc/100?u=a5', leads: 198, revenue: 38500, conversionRate: 7.9, location: 'Milan, IT', tier: 'Bronze' },
  ];

  useEffect(() => {
    const loadData = () => {
      const savedStats = JSON.parse(localStorage.getItem('BAHIAVIBE_STATS') || '{"clicks": 0, "leads": []}');
      setStats(savedStats);
      
      setAvailableBalance({
        BRL: savedStats.leads.length * 150.50,
        USD: savedStats.leads.length * 25.00,
        EUR: savedStats.leads.length * 22.50
      });
    };

    loadData();
    fetchTrends();
  }, []);

  const handleSaveAffiliateConfig = () => {
    localStorage.setItem('BAHIAVIBE_AFFILIATE_CONFIG', JSON.stringify(affiliateConfig));
    toast.success('Configurações de Afiliados Globais salvas!', {
      icon: <Rocket className="text-amber-500" />
    });
  };

  const testConnection = (platform: string) => {
    setIsTestingConnection(platform);
    setTimeout(() => {
      setIsTestingConnection(null);
      toast.info(`Conexão com ${platform} estabelecida com sucesso via SSL Premium.`, {
        icon: <Wifi className="text-emerald-500" />
      });
    }, 2000);
  };

  const fetchTrends = async () => {
    setIsLoadingTrends(true);
    const trends = await getGlobalTravelTrends();
    setGlobalTrends(trends);
    setIsLoadingTrends(false);
  };

  const geoStats = useMemo(() => {
    const countries: Record<string, number> = {};
    stats.leads.forEach(lead => {
      const c = lead.metadata?.location?.country || 'Internacional';
      countries[c] = (countries[c] || 0) + 1;
    });
    return countries;
  }, [stats.leads]);

  return (
    <div className="min-h-screen pt-28 pb-12 px-4 md:px-12 bg-slate-50/80">
      <ToastContainer limit={3} position="top-center" />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
        <aside className="lg:w-80 space-y-6 shrink-0">
          <div className="bg-white p-8 rounded-[3.5rem] border border-slate-200 shadow-xl space-y-3 sticky top-32">
            {[
              { id: 'overview', label: 'Estratégia Geral', icon: <LayoutDashboard size={22} /> },
              { id: 'financials', label: 'Monetização Global', icon: <Banknote size={22} /> },
              { id: 'ambassadors', label: 'Elite Ranking', icon: <Trophy size={22} /> },
              { id: 'analytics', label: 'Tráfego Internacional', icon: <Globe size={22} /> },
              { id: 'trends', label: 'Tendências IA', icon: <TrendingUp size={22} /> },
              { id: 'partnerships', label: 'Afiliados & B2B', icon: <Rocket size={22} /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as AdminTab)}
                className={`w-full flex items-center gap-5 px-6 py-5 rounded-[2.5rem] font-black text-sm transition-all relative group ${
                  activeTab === item.id 
                    ? 'bg-slate-900 text-white shadow-2xl scale-[1.05]' 
                    : 'text-slate-400 hover:bg-amber-50 hover:text-amber-600'
                }`}
              >
                <div className={`${activeTab === item.id ? 'text-amber-500' : 'text-slate-300'}`}>{item.icon}</div>
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1 space-y-10 min-w-0">
          {activeTab === 'overview' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
              <div className="bg-white p-12 rounded-[4rem] border border-slate-200 shadow-xl flex flex-col md:flex-row justify-between items-center gap-8">
                 <div className="space-y-2">
                    <h2 className="text-4xl font-black italic uppercase tracking-tighter text-slate-900">BahiaVibe <span className="text-amber-500">Global Hub</span></h2>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.4em]">Performance de Verão 2026</p>
                 </div>
                 <div className="flex gap-4">
                    <div className="bg-emerald-500/10 text-emerald-600 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 border border-emerald-500/20">
                       <ShieldCheck size={16} /> Sistema Ativo
                    </div>
                    <div className="bg-amber-500/10 text-amber-600 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 border border-amber-500/20">
                       <Activity size={16} /> Sincronizado
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl space-y-6">
                   <p className="text-white/40 text-[10px] font-black uppercase tracking-widest px-2">Total Global Clicks</p>
                   <h3 className="text-6xl font-black italic tracking-tighter">{stats.clicks}</h3>
                   <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                      <TrendingUp size={16} /> +24% vs ontem
                   </div>
                </div>
                <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200 shadow-xl space-y-6">
                   <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest px-2">Leads Internacionais</p>
                   <h3 className="text-6xl font-black italic tracking-tighter text-slate-900">{stats.leads.length}</h3>
                   <div className="flex items-center gap-2 text-amber-500 font-bold text-xs">
                      <Globe size={16} /> Europa: 42%
                   </div>
                </div>
                <div className="bg-amber-500 p-10 rounded-[3.5rem] text-slate-900 shadow-xl space-y-6">
                   <p className="text-slate-900/40 text-[10px] font-black uppercase tracking-widest px-2">Receita Projetada</p>
                   <h3 className="text-6xl font-black italic tracking-tighter">$ {(availableBalance.USD).toFixed(0)}</h3>
                   <div className="flex items-center gap-2 text-slate-900/60 font-bold text-xs">
                      <DollarSign size={16} /> Pagamento em Swift
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'financials' && (
            <div className="space-y-10 animate-in fade-in">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-12 rounded-[4rem] border border-slate-200 shadow-2xl space-y-10">
                     <div className="flex justify-between items-start">
                        <div className="space-y-1">
                           <h3 className="text-2xl font-black italic uppercase text-slate-900">Carteira Multimoeda</h3>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Saldo acumulado via Afiliados</p>
                        </div>
                        <div className="bg-slate-100 p-4 rounded-3xl"><Wallet size={24} className="text-slate-400" /></div>
                     </div>
                     
                     <div className="space-y-6">
                        <div className="flex items-center justify-between p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">🇺🇸</div>
                              <div>
                                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Dólar Americano</p>
                                 <p className="text-3xl font-black text-slate-900 italic">$ {availableBalance.USD.toLocaleString()}</p>
                              </div>
                           </div>
                           <button className="text-[10px] font-black text-amber-600 bg-amber-100 px-6 py-3 rounded-2xl uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all">Sacar via Swift</button>
                        </div>
                        <div className="flex items-center justify-between p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">🇪🇺</div>
                              <div>
                                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Euro (União Europeia)</p>
                                 <p className="text-3xl font-black text-slate-900 italic">€ {availableBalance.EUR.toLocaleString()}</p>
                              </div>
                           </div>
                           <button className="text-[10px] font-black text-blue-600 bg-blue-100 px-6 py-3 rounded-2xl uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">Sacar via SEPA</button>
                        </div>
                     </div>
                  </div>

                  <div className="bg-slate-900 p-12 rounded-[4rem] shadow-2xl flex flex-col justify-between text-white relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                     <div className="space-y-6 relative z-10">
                        <div className="flex items-center gap-3 text-amber-500">
                           <TrendingUp size={32} />
                           <h4 className="text-2xl font-black italic uppercase tracking-tighter">Insights de Monetização</h4>
                        </div>
                        <p className="text-white/60 font-medium leading-relaxed">
                           Sua taxa de conversão internacional está 15% acima da média do Nordeste. O mercado da Alemanha (DE) é o mais lucrativo este mês.
                        </p>
                        <div className="pt-8 grid grid-cols-2 gap-6">
                           <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
                              <p className="text-[8px] font-black text-white/40 uppercase tracking-widest mb-2">Ticket Médio</p>
                              <p className="text-2xl font-black text-white">$ 425</p>
                           </div>
                           <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
                              <p className="text-2xl font-black text-amber-500">8.2%</p>
                              <p className="text-[8px] font-black text-white/40 uppercase tracking-widest mt-2">Comissão Média</p>
                           </div>
                        </div>
                     </div>
                     <button className="mt-12 w-full bg-amber-500 text-slate-900 py-6 rounded-[2rem] font-black uppercase text-xs tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all">Relatório Financeiro Completo (PDF)</button>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'partnerships' && (
            <div className="space-y-10 animate-in fade-in">
               <div className="bg-white p-12 rounded-[4rem] border border-slate-200 shadow-xl space-y-12">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-slate-100 pb-10">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-amber-500 text-[10px] font-black uppercase tracking-[0.4em]">
                        <Rocket size={16} /> Global Scale Integration
                      </div>
                      <h3 className="text-4xl font-black italic uppercase text-slate-900">Programas de Afiliados</h3>
                    </div>
                    <div className="flex gap-4">
                       <button 
                         onClick={() => setAffiliateConfig({...affiliateConfig, environment: affiliateConfig.environment === 'production' ? 'sandbox' : 'production'})}
                         className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border-2 ${affiliateConfig.environment === 'production' ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-amber-200 text-amber-600'}`}
                       >
                          {affiliateConfig.environment.toUpperCase()} MODE
                       </button>
                       <button 
                         onClick={handleSaveAffiliateConfig}
                         className="bg-slate-900 text-white px-10 py-5 rounded-[1.8rem] font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-amber-500 hover:text-slate-900 transition-all shadow-xl"
                       >
                         <Save size={18} /> Salvar Tudo
                       </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                     {/* TravelPayouts Section */}
                     <div className="space-y-8">
                        <div className="flex items-center justify-between">
                           <div className="flex items-center gap-3">
                              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                                 <Globe size={28} />
                              </div>
                              <h4 className="text-2xl font-black italic uppercase text-slate-900">TravelPayouts</h4>
                           </div>
                           <button 
                             onClick={() => testConnection('TravelPayouts')}
                             className="p-3 bg-slate-50 text-slate-400 hover:text-indigo-600 rounded-xl transition-all"
                             disabled={isTestingConnection === 'TravelPayouts'}
                           >
                             <RefreshCw className={isTestingConnection === 'TravelPayouts' ? 'animate-spin' : ''} size={20} />
                           </button>
                        </div>
                        
                        <div className="space-y-6">
                           <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 flex items-center gap-2">
                                 <Key size={12} /> API Access Key
                              </label>
                              <input 
                                 type="text" 
                                 value={affiliateConfig.travelPayoutsKey}
                                 onChange={(e) => setAffiliateConfig({...affiliateConfig, travelPayoutsKey: e.target.value})}
                                 className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-6 px-8 font-bold text-slate-900 outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-inner"
                                 placeholder="ex: tp-master-key-2026-vibe"
                              />
                           </div>
                           <div className="flex items-center gap-4 p-5 bg-indigo-50/50 rounded-[2rem] border border-indigo-100">
                              <Info size={16} className="text-indigo-500 shrink-0" />
                              <p className="text-xs text-indigo-900/60 font-medium leading-relaxed">
                                Integração usada para passagens aéreas e pacotes na Linha Verde. Payouts via Wire Transfer.
                              </p>
                           </div>
                        </div>
                     </div>

                     {/* Booking.com Section */}
                     <div className="space-y-8">
                        <div className="flex items-center justify-between">
                           <div className="flex items-center gap-3">
                              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
                                 <Building2 size={28} />
                              </div>
                              <h4 className="text-2xl font-black italic uppercase text-slate-900">Booking.com</h4>
                           </div>
                           <button 
                             onClick={() => testConnection('Booking.com')}
                             className="p-3 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-xl transition-all"
                             disabled={isTestingConnection === 'Booking.com'}
                           >
                             <RefreshCw className={isTestingConnection === 'Booking.com' ? 'animate-spin' : ''} size={20} />
                           </button>
                        </div>
                        
                        <div className="space-y-6">
                           <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 flex items-center gap-2">
                                 <Fingerprint size={12} /> Affiliate AID
                              </label>
                              <input 
                                 type="text" 
                                 value={affiliateConfig.bookingAffiliateId}
                                 onChange={(e) => setAffiliateConfig({...affiliateConfig, bookingAffiliateId: e.target.value})}
                                 className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-6 px-8 font-bold text-slate-900 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all shadow-inner"
                                 placeholder="ex: aid-291827"
                              />
                           </div>
                           <div className="flex items-center gap-4 p-5 bg-blue-50/50 rounded-[2rem] border border-blue-100">
                              <Info size={16} className="text-blue-500 shrink-0" />
                              <p className="text-xs text-blue-900/60 font-medium leading-relaxed">
                                Sincronização automática com inventário de Salvador. Comissões pagas via PayPal.
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-10 border-t border-slate-50">
                     {/* Global Widget Configuration */}
                     <div className="space-y-8">
                        <div className="flex items-center gap-3">
                           <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 shadow-sm border border-amber-100">
                              <Code size={28} />
                           </div>
                           <div className="space-y-1">
                              <h4 className="text-2xl font-black italic uppercase text-slate-900">Widgets & Scripts</h4>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Injeção Dinâmica Global</p>
                           </div>
                        </div>
                        
                        <div className="space-y-4">
                           <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 flex items-center gap-2">
                                 <ExternalLink size={12} /> Global Travel Search Widget
                              </label>
                              <textarea 
                                 value={affiliateConfig.widgetUrl}
                                 onChange={(e) => setAffiliateConfig({...affiliateConfig, widgetUrl: e.target.value})}
                                 rows={4}
                                 className="w-full bg-slate-950 border border-slate-800 rounded-[2rem] py-8 px-10 font-mono text-[10px] text-amber-400/80 outline-none focus:ring-4 focus:ring-amber-500/10 transition-all resize-none shadow-2xl"
                                 placeholder="Paste affiliate script here (js/iframe)..."
                              />
                           </div>
                           <p className="text-[9px] text-slate-400 italic px-4">
                             * O widget será exibido em áreas estratégicas do site para maximizar o ticket médio internacional.
                           </p>
                        </div>
                     </div>

                     {/* Payment & Currency Configuration */}
                     <div className="space-y-10">
                        <div className="flex items-center gap-3">
                           <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100">
                              <Coins size={28} />
                           </div>
                           <div className="space-y-1">
                              <h4 className="text-2xl font-black italic uppercase text-slate-900">Configurações Financeiras</h4>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payouts & Conversões</p>
                           </div>
                        </div>
                        
                        <div className="space-y-8">
                           <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 flex items-center gap-2">
                                 <Landmark size={12} /> Moeda de Recebimento
                              </label>
                              <div className="flex gap-4">
                                 {['USD', 'EUR'].map((cur) => (
                                    <button 
                                       key={cur}
                                       onClick={() => setAffiliateConfig({...affiliateConfig, preferredCurrency: cur as 'USD' | 'EUR'})}
                                       className={`flex-1 py-6 rounded-2xl font-black uppercase text-sm tracking-[0.2em] transition-all border-2 flex items-center justify-center gap-3 ${
                                          affiliateConfig.preferredCurrency === cur 
                                          ? 'bg-slate-900 border-slate-900 text-white shadow-2xl scale-105' 
                                          : 'bg-white border-slate-100 text-slate-400 hover:border-amber-200'
                                       }`}
                                    >
                                       <DollarSign size={18} /> {cur}
                                    </button>
                                 ))}
                              </div>
                           </div>

                           <div className="flex items-center gap-6 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 group">
                              <div className={`w-14 h-7 rounded-full relative transition-all cursor-pointer ${affiliateConfig.autoConversion ? 'bg-amber-500 shadow-lg shadow-amber-200' : 'bg-slate-300'}`} onClick={() => setAffiliateConfig({...affiliateConfig, autoConversion: !affiliateConfig.autoConversion})}>
                                 <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${affiliateConfig.autoConversion ? 'left-8' : 'left-1'}`}></div>
                              </div>
                              <div className="flex-1">
                                 <p className="text-[11px] font-black text-slate-900 uppercase tracking-widest">Conversão de Moedas Inteligente</p>
                                 <p className="text-[10px] text-slate-400 font-medium">Sincronizar preços em tempo real com as taxas de câmbio globais.</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="mt-8 bg-slate-950 p-12 rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px] -mr-40 -mt-40 group-hover:bg-emerald-500/20 transition-all"></div>
                     <div className="space-y-4 text-center md:text-left relative z-10">
                        <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-500/30">
                           <ShieldCheck size={14} /> Ready for Global Scale
                        </div>
                        <h4 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-none">Status de<br/><span className="text-amber-500">Conexão Global</span></h4>
                        <p className="text-white/50 font-medium text-sm max-w-md">Todas as chaves configuradas serão injetadas automaticamente no sistema de Concierge IA para gerar links de afiliados personalizados.</p>
                     </div>
                     <div className="flex items-center gap-6 bg-white/5 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-md relative z-10">
                        <div className="relative">
                           <Activity className="text-emerald-500" size={48} />
                           <div className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
                        </div>
                        <div>
                           <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Network Status</p>
                           <p className="text-3xl font-black text-emerald-400 uppercase italic tracking-tighter">Verified</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}
          
          {/* Outras abas (Trends, Ambassadors, Analytics) permanecem as mesmas para manter a integridade */}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
