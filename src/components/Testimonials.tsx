import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-[#0A0204] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A0408] border border-rose-500/40 text-rose-300 text-xs font-mono uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
            <span>Prova Social Humana & Satisfação Comprovada</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Depoimentos de Empreendedores e Gestores que{' '}
            <span className="bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">
              Cresceram no Google.
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Aprecie a experiência real de grandes empresas e negócios locais que confiaram o seu posicionamento digital à Steven Xcorp.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#120306]/90 border border-red-900/50 hover:border-rose-500/60 rounded-2xl p-7 shadow-xl backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
            >
              <div>
                {/* Quote Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-[10px] font-mono text-rose-300 bg-red-950 px-2 py-0.5 rounded border border-rose-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-rose-400" />
                    {testimonial.verifiedBadge}
                  </span>
                </div>

                <p className="text-sm text-slate-200 leading-relaxed italic mb-6">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="border-t border-red-900/40 pt-4 flex items-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-11 h-11 rounded-full object-cover border border-rose-500/50"
                />
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-xs text-rose-400 font-mono">
                    {testimonial.role} • {testimonial.company}
                  </p>
                  <span className="text-[10px] text-slate-400 font-mono block">
                    Projeto: {testimonial.projectType}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Summary Bar */}
        <div className="bg-[#120306]/80 border border-red-900/40 rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-rose-400 font-mono">Até 30 Dias</div>
            <div className="text-xs text-slate-400">Prazo de Entrega Garantido</div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-red-500 font-mono">100%</div>
            <div className="text-xs text-slate-400">Projetos Entregues no Prazo</div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono">99.8%</div>
            <div className="text-xs text-slate-400">Satisfação Comprovada</div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-rose-300 font-mono">0.3s</div>
            <div className="text-xs text-slate-400">Velocidade Média de Carga</div>
          </div>
        </div>

      </div>
    </section>
  );
};

