import React, { useState } from 'react';
import { SERVICES } from '../data/mockData';
import { Service, ServiceCategory } from '../types';
import { Building2, Zap, Search, ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';

interface ServicesProps {
  onOpenContact: (subject?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenContact }) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const [activeModalService, setActiveModalService] = useState<Service | null>(null);

  const categories: { key: ServiceCategory; label: string }[] = [
    { key: 'all', label: 'Todos os Serviços' },
    { key: 'sites', label: 'Sites Institucionais' },
    { key: 'landing', label: 'Landing Pages' },
    { key: 'seo', label: 'SEO Google' }
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES
    : SERVICES.filter((s) => s.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-6 h-6 text-rose-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-400" />;
      case 'Search': return <Search className="w-6 h-6 text-red-500" />;
      default: return <Sparkles className="w-6 h-6 text-rose-400" />;
    }
  };

  return (
    <section id="servicos" className="py-24 bg-[#070204] relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-red-600/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#120306] border border-rose-500/30 text-rose-300 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Soluções Especializadas Steven Xcorp</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Desenvolvimento Web de Alta Performance para{' '}
            <span className="bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              Empresas que Querem Vender Mais.
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Desenvolvimento autoral em React e Node.js sem templates genéricos. Cada projeto é construído com estética impecável, velocidade extrema e SEO avançado.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.key
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-900/50 font-bold scale-105'
                  : 'bg-[#120306] text-slate-400 hover:text-white border border-red-900/40 hover:border-rose-500/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative bg-[#120306]/90 border border-red-900/50 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-rose-500/60 hover:shadow-2xl hover:shadow-red-900/30"
            >
              {/* Badge */}
              {service.badge && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-red-900/30 to-rose-900/30 border border-rose-500/40 text-rose-300 text-[10px] font-mono font-bold uppercase px-3 py-1 rounded-full">
                  {service.badge}
                </div>
              )}

              <div>
                {/* Icon & Title */}
                <div className="w-12 h-12 rounded-xl bg-[#0A0204] border border-red-900/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-rose-400/90 font-mono mb-4">
                  {service.subtitle}
                </p>

                <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2.5 mb-6 border-t border-red-900/40 pt-5">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2">
                    Recursos inclusos:
                  </span>
                  {service.deliverables.map((deliverable, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                      <span>{deliverable}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Action */}
              <div className="border-t border-red-900/40 pt-5 mt-2 flex items-center gap-2">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="flex-1 py-3 px-3 rounded-xl text-xs font-semibold text-slate-300 bg-[#0A0204] hover:bg-red-950/40 hover:text-white border border-red-900/50 transition-colors cursor-pointer"
                >
                  Ver Detalhes
                </button>

                <button
                  onClick={() => onOpenContact(`Solicitar Orçamento: ${service.title}`)}
                  className="py-3 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-red-900/50"
                >
                  <span>Solicitar Orçamento</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Request Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#120306]/90 via-[#120306]/70 to-[#120306]/90 border border-red-900/50 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-bold text-white">
              Precisa de um projeto web sob medida para a sua empresa?
            </h4>
            <p className="text-sm text-slate-400">
              Engenheiros especialistas analisam seus objetivos e criam uma solução sob medida.
            </p>
          </div>
          <button
            onClick={() => onOpenContact('Projeto Web Customizado')}
            className="px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 shadow-lg shadow-red-900/50 whitespace-nowrap cursor-pointer"
          >
            Solicitar Orçamento
          </button>
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#120306] border border-rose-500/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl bg-[#0A0204] border border-red-900/50 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0A0204] border border-red-900/50 flex items-center justify-center">
                {getIcon(activeModalService.iconName)}
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-rose-300 font-bold bg-[#1A0408] px-2.5 py-0.5 rounded-full border border-rose-500/30">
                  {activeModalService.subtitle}
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1">
                  {activeModalService.title}
                </h3>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {activeModalService.description}
            </p>

            <div className="space-y-4 mb-6 bg-[#0A0204]/90 p-5 rounded-2xl border border-red-900/50">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Itens Inclusos no Projeto Steven Xcorp:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeModalService.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0A0204] p-4 rounded-xl border border-red-900/50 mb-6 text-xs text-slate-300">
              <span className="text-slate-400 font-mono block text-[10px] uppercase mb-1">Público Indicado</span>
              <p className="font-medium text-slate-200">{activeModalService.idealFor}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  const title = activeModalService.title;
                  setActiveModalService(null);
                  onOpenContact(`Solicitar Orçamento: ${title}`);
                }}
                className="flex-1 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 shadow-lg shadow-red-900/50 text-center cursor-pointer"
              >
                Solicitar Orçamento
              </button>

              <button
                onClick={() => setActiveModalService(null)}
                className="py-3.5 px-5 rounded-xl text-xs font-semibold text-slate-300 bg-[#0A0204] hover:bg-red-950/40 border border-red-900/50 text-center cursor-pointer"
              >
                Fechar
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

