import React from 'react';
import { Sparkles, Zap, Target, TrendingUp, ShieldCheck, Cpu, Smartphone, BarChart3, CheckCircle2 } from 'lucide-react';
import { WHY_US_PILLARS } from '../data/mockData';

interface ValueProofProps {
  onOpenContact: (subject?: string) => void;
}

export const ValueProof: React.FC<ValueProofProps> = ({ onOpenContact }) => {
  return (
    <section id="prova-de-valor" className="py-24 bg-[#0A0204] relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#120306] border border-rose-500/30 text-rose-300 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Por que a Steven Xcorp?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            A diferença entre um site comum e um ativo digital de{' '}
            <span className="bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              alta performance.
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Seu site é o primeiro aperto de mão com seu cliente. Criamos plataformas completas, ultrarrápidas e persuasivas que transmitem a verdadeira grandeza da sua empresa.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {WHY_US_PILLARS.map((pillar, idx) => {
            const icons = [Sparkles, Zap, Target, TrendingUp];
            const IconComponent = icons[idx % icons.length];

            return (
              <div
                key={idx}
                className="group relative bg-[#120306]/90 border border-red-900/50 hover:border-rose-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-900/20"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600/20 to-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-5 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-rose-300 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Feature Deep Dive Box */}
        <div className="bg-gradient-to-br from-[#120306]/90 via-[#120306] to-[#120306]/90 border border-red-900/50 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono text-rose-300 uppercase tracking-widest bg-[#1A0408] px-3 py-1 rounded-full border border-rose-500/30">
                ENGENHARIA E CONVERSÃO
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Entregamos mais do que páginas bonitas: entregamos uma máquina de gerar autoridade e novos negócios.
              </h3>

              <div className="space-y-3 pt-2">
                {[
                  {
                    title: 'Carregamento instantâneo em conexões 4G/5G',
                    desc: 'Sem recarregar a tela inteira — transições instantâneas que mantêm a atenção do cliente.'
                  },
                  {
                    title: 'Segurança e Conformidade LGPD',
                    desc: 'Certificado SSL ativo, políticas transparentes e proteção total.'
                  },
                  {
                    title: 'Mobile-First com toque ergonômico',
                    desc: 'Experiência impecável no celular onde está a maioria dos seus clientes.'
                  },
                  {
                    title: 'Estrutura otimizada para o topo do Google',
                    desc: 'SEO técnico de ponta para atrair buscas orgânicas de qualidade.'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-semibold">{item.title}</strong>
                      <span className="text-slate-400 text-xs">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onOpenContact('Solicitar Proposta Comercial')}
                  className="px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 transition-all shadow-lg shadow-red-900/50 cursor-pointer"
                >
                  Solicitar Proposta Comercial
                </button>
              </div>

            </div>

            {/* Right Side Stats Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-[#0A0204] border border-red-900/50 rounded-2xl p-5 text-center space-y-2">
                <div className="text-3xl sm:text-4xl font-extrabold text-rose-400 font-mono">
                  &lt; 0.8s
                </div>
                <div className="text-xs font-medium text-slate-300">Tempo Médio de Abertura</div>
                <p className="text-[11px] text-slate-400">Páginas velozes aumentam retenção de visitantes.</p>
              </div>

              <div className="bg-[#0A0204] border border-red-900/50 rounded-2xl p-5 text-center space-y-2">
                <div className="text-3xl sm:text-4xl font-extrabold text-rose-300 font-mono">
                  98/100
                </div>
                <div className="text-xs font-medium text-slate-300">Média no Google PageSpeed</div>
                <p className="text-[11px] text-slate-400">Pontuação alta exigida pelos algoritmos do Google.</p>
              </div>

              <div className="bg-[#0A0204] border border-red-900/50 rounded-2xl p-5 text-center space-y-2">
                <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono">
                  100%
                </div>
                <div className="text-xs font-medium text-slate-300">Design Autoral e Sob Medida</div>
                <p className="text-[11px] text-slate-400">Zero templates genéricos. Código limpo feito do zero.</p>
              </div>

              <div className="bg-[#0A0204] border border-red-900/50 rounded-2xl p-5 text-center space-y-2">
                <div className="text-3xl sm:text-4xl font-extrabold text-rose-400 font-mono">
                  24/7
                </div>
                <div className="text-xs font-medium text-slate-300">Monitoramento On-Line</div>
                <p className="text-[11px] text-slate-400">Seu site no ar com alta disponibilidade.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

