import React from 'react';
import { COMPARISON_ITEMS } from '../data/mockData';
import { Check, X, ShieldCheck, Sparkles, Award } from 'lucide-react';

interface ComparisonProps {
  onOpenContact: (subject?: string) => void;
}

export const Comparison: React.FC<ComparisonProps> = ({ onOpenContact }) => {
  return (
    <section id="diferenciais" className="py-24 bg-[#0A0204] relative overflow-hidden">
      
      {/* Subtle Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#120306] border border-rose-500/30 text-rose-300 text-xs font-mono uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-rose-400" />
            <span>Padrão de Qualidade Superior</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Steven Xcorp vs.{' '}
            <span className="bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              Mercado Comum
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Veja por que grandes e pequenas empresas escolhem o padrão de engenharia e a visão de crescimento da Steven Xcorp.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-[#120306]/90 border border-red-900/50 rounded-3xl p-4 sm:p-8 shadow-2xl overflow-x-auto backdrop-blur-xl">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-red-900/40">
                <th className="py-4 px-4 text-xs font-mono text-slate-400 uppercase tracking-wider w-1/3">
                  Critério de Avaliação
                </th>
                <th className="py-4 px-4 text-sm font-bold text-white bg-[#1A0408] rounded-t-2xl border-t border-x border-rose-500/40 w-1/3">
                  <div className="flex items-center gap-2 text-rose-300">
                    <ShieldCheck className="w-4 h-4 text-rose-400" />
                    <span>STEVEN XCORP</span>
                    <span className="text-[10px] bg-rose-600 text-white px-2 py-0.5 rounded-full font-mono font-bold">
                      EXCLUSIVO
                    </span>
                  </div>
                </th>
                <th className="py-4 px-4 text-sm font-semibold text-slate-400 w-1/3">
                  Agências Comuns / Freelancers
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-900/30 text-xs sm:text-sm">
              {COMPARISON_ITEMS.map((item, idx) => (
                <tr key={idx} className="hover:bg-red-950/20 transition-colors">
                  {/* Feature Title */}
                  <td className="py-5 px-4 font-semibold text-slate-200">
                    {item.feature}
                  </td>

                  {/* Steven Xcorp Column */}
                  <td className="py-5 px-4 bg-[#1A0408]/50 border-x border-rose-500/20 text-slate-100 font-medium">
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-rose-400" />
                      </div>
                      <span className="text-rose-200/90 leading-relaxed font-normal">
                        {item.stevenXcorp}
                      </span>
                    </div>
                  </td>

                  {/* Others Column */}
                  <td className="py-5 px-4 text-slate-400">
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-slate-400" />
                      </div>
                      <span className="text-slate-400 leading-relaxed">
                        {item.others}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA Callout */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-sm mb-4">
            Não corra o risco de investir em um site amador que afasta seus clientes.
          </p>
          <button
            onClick={() => onOpenContact('Solicitar Proposta no Padrão Steven Xcorp')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 shadow-xl shadow-red-900/50 hover:scale-105 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Construir Meu Site no Padrão Steven Xcorp</span>
          </button>
        </div>

      </div>
    </section>
  );
};

