import React, { useState } from 'react';
import { PROJECTS } from '../data/mockData';
import { Project } from '../types';
import { ExternalLink, Sparkles, Gauge, ArrowRight, X, CheckCircle2, ShieldCheck, Monitor, Smartphone, Globe } from 'lucide-react';

interface PortfolioProps {
  onOpenContact: (subject?: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onOpenContact }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  const categories = [
    { key: 'all', label: 'Todos os Projetos' },
    { key: 'saas', label: 'Fintech & B2B' },
    { key: 'saude_advocacia', label: 'Saúde & Direito' },
    { key: 'ecommerce', label: 'E-Commerce' },
    { key: 'landing', label: 'Landing Pages' }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-[#070204] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#120306] border border-rose-500/30 text-rose-300 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Portfólio & Demonstração</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Projetos criados para{' '}
            <span className="bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              gerar autoridade e vendas.
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Conheça alguns dos projetos desenvolvidos pela Steven Xcorp com foco em alta velocidade, design refinado e otimização para o topo do Google.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.key
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold shadow-lg shadow-red-900/50'
                  : 'bg-[#120306] text-slate-400 hover:text-white border border-red-900/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-[#120306]/90 border border-red-900/50 hover:border-rose-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-red-900/20 flex flex-col justify-between"
            >
              <div>
                {/* Image & Metric Badges Frame */}
                <div className="relative aspect-video overflow-hidden bg-[#0A0204]">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0204] via-transparent to-black/40" />

                  {/* PageSpeed Badge */}
                  <div className="absolute top-3 left-3 bg-[#0A0204]/90 border border-rose-500/40 text-rose-300 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Gauge className="w-3 h-3 text-rose-400" />
                    <span>PageSpeed {project.metrics.pagespeed}/100</span>
                  </div>

                  {/* Category Label */}
                  <div className="absolute top-3 right-3 bg-[#1A0408]/90 border border-red-900/60 text-rose-300 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {project.categoryLabel}
                  </div>

                  {/* Main Metric Banner */}
                  <div className="absolute bottom-3 left-3 right-3 bg-[#0A0204]/90 border border-red-900/60 backdrop-blur-md p-2.5 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium">Resultado Principal:</span>
                    <span className="text-rose-300 font-mono font-extrabold">{project.metrics.primary}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                    {project.segment}
                  </span>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-300 transition-colors">
                    {project.name}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
                    {project.objective}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span key={i} className="text-[10px] font-mono text-slate-400 bg-[#0A0204] px-2 py-0.5 rounded border border-red-900/50">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-6 pt-0">
                <button
                  onClick={() => setActiveProjectModal(project)}
                  className="w-full py-3 rounded-xl text-xs font-bold text-slate-200 bg-[#0A0204] hover:bg-red-950/40 hover:text-white border border-red-900/50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Ver Estudo de Caso Completo</span>
                  <ArrowRight className="w-3.5 h-3.5 text-rose-400" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Study Prototype Modal */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#120306] border border-rose-500/40 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[92vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveProjectModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl bg-[#0A0204] border border-red-900/50 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono uppercase text-rose-300 font-bold bg-[#1A0408] px-3 py-1 rounded-full border border-rose-500/30">
                  Case Study • {activeProjectModal.categoryLabel}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {activeProjectModal.name}
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Cliente: {activeProjectModal.client} | Segmento: {activeProjectModal.segment}
                </p>
              </div>

              {/* Device Preview Toggle */}
              <div className="flex items-center gap-1 bg-[#0A0204] p-1 rounded-xl border border-red-900/50">
                <button
                  onClick={() => setPreviewDevice('desktop')}
                  className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
                    previewDevice === 'desktop' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  <span className="hidden sm:inline">Desktop</span>
                </button>
                <button
                  onClick={() => setPreviewDevice('mobile')}
                  className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
                    previewDevice === 'mobile' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span className="hidden sm:inline">Mobile</span>
                </button>
              </div>
            </div>

            {/* Interactive Device Preview Frame */}
            <div className="mb-8 flex justify-center bg-[#0A0204] p-4 rounded-2xl border border-red-900/50">
              <div
                className={`transition-all duration-300 rounded-xl overflow-hidden border border-red-900/50 shadow-2xl bg-[#070204] ${
                  previewDevice === 'desktop' ? 'w-full max-w-3xl aspect-[16/9]' : 'w-[280px] aspect-[9/16]'
                }`}
              >
                {/* Browser top bar */}
                <div className="bg-[#120306] px-3 py-2 border-b border-red-900/40 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  </div>
                  <span className="truncate max-w-[200px] text-slate-300">
                    https://{activeProjectModal.id}.stevenxcorp.com
                  </span>
                  <Globe className="w-3.5 h-3.5 text-rose-400" />
                </div>

                <div className="relative w-full h-[calc(100%-33px)] overflow-y-auto">
                  <img
                    src={activeProjectModal.image}
                    alt={activeProjectModal.name}
                    className="w-full h-auto object-cover"
                  />
                  <div className="p-4 bg-[#0A0204]/95 text-xs space-y-2 border-t border-red-900/40">
                    <div className="text-rose-400 font-mono font-bold">PROTÓTIPO EM FUNCIONAMENTO</div>
                    <div className="text-white font-semibold">{activeProjectModal.objective}</div>
                    <div className="text-slate-400 text-[11px] leading-relaxed">{activeProjectModal.solution}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#0A0204] p-4 rounded-xl border border-red-900/50">
                <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Métrica Chave</span>
                <strong className="text-rose-400 text-lg font-mono block">{activeProjectModal.metrics.primary}</strong>
              </div>

              <div className="bg-[#0A0204] p-4 rounded-xl border border-red-900/50">
                <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Desempenho Adicional</span>
                <strong className="text-rose-300 text-sm block">{activeProjectModal.metrics.secondary}</strong>
              </div>

              <div className="bg-[#0A0204] p-4 rounded-xl border border-red-900/50">
                <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Google PageSpeed</span>
                <strong className="text-amber-400 text-lg font-mono block">{activeProjectModal.metrics.pagespeed} / 100</strong>
              </div>
            </div>

            {/* Expected Outcome */}
            <div className="bg-[#1A0408] p-4 rounded-xl border border-rose-500/30 mb-6">
              <h4 className="text-xs font-mono font-bold text-rose-300 uppercase mb-1">Impacto nos Negócios do Cliente:</h4>
              <p className="text-slate-200 text-sm leading-relaxed">{activeProjectModal.expectedOutcome}</p>
            </div>

            {/* Footer Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  const name = activeProjectModal.name;
                  setActiveProjectModal(null);
                  onOpenContact(`Solicitar orçamento estilo ${name}`);
                }}
                className="flex-1 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 shadow-lg shadow-red-900/50 text-center cursor-pointer"
              >
                Solicitar Orçamento para Este Modelo
              </button>

              <button
                onClick={() => setActiveProjectModal(null)}
                className="py-3.5 px-6 rounded-xl text-xs font-semibold text-slate-300 bg-[#0A0204] hover:bg-red-950/40 border border-red-900/50 text-center cursor-pointer"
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

