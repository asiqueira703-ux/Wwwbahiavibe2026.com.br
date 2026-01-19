
import React from 'react';
import { Shield, Car, Clock, Star, MapPin } from 'lucide-react';

const TransferSection: React.FC = () => {
  return (
    <section id="transfers" className="py-24 px-4 md:px-12 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full font-bold text-sm">CONFORTO & SEGURANÇA</div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Transfer VIP: Do Aeroporto <br />ao seu Resort
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              Frota própria de veículos de luxo, motoristas bilíngues e monitoramento 24h. A melhor logística para Lauro de Freitas e Linha Verde.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Shield className="text-amber-500" />, title: 'Blindagem Nível III-A', desc: 'Opção de veículos blindados para total paz de espírito.' },
                { icon: <Car className="text-amber-500" />, title: 'Frota Premium', desc: 'Mercedes-Benz, BMW e SUVs de última geração.' },
                { icon: <Clock className="text-amber-500" />, title: 'Disponibilidade 24/7', desc: 'Sempre prontos, independente do seu horário de voo.' },
                { icon: <Star className="text-amber-500" />, title: 'Serviço Concierge', desc: 'Água gourmet, snacks e Wi-Fi de alta velocidade.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-3xl bg-white border border-slate-100 shadow-sm">
                  <div className="p-3 bg-amber-50 rounded-2xl h-fit">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 font-medium leading-normal">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a 
              href="https://www.luckyreceptivo.com.br/transfers-bahia" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-xl text-center active:scale-95"
            >
              Agendar Transfer VIP
            </a>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-400/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-400/20 rounded-full blur-3xl"></div>
            <div className="relative glass rounded-[3rem] p-4 shadow-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80" 
                  alt="Luxury Transfer Bahia" 
                  className="rounded-[2.5rem] w-full aspect-[4/5] object-cover"
                />
                <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl">
                    <div className="flex items-center gap-4 mb-2">
                        <img src="https://i.pravatar.cc/100?u=1" className="w-12 h-12 rounded-full border-2 border-amber-500" />
                        <div>
                            <p className="font-bold text-slate-900">Ricardo S.</p>
                            <div className="flex gap-1">
                                {[1,2,3,4,5].map(s => <Star key={s} size={12} className="text-amber-500 fill-amber-500" />)}
                            </div>
                        </div>
                    </div>
                    <p className="text-slate-600 text-sm font-medium italic">"Serviço impecável do aeroporto até o Iberostar. Pontuais e veículo extremamente limpo."</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransferSection;
