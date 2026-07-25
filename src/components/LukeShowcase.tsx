import React, { useState } from 'react';
import { ExternalLink, Sparkles, ArrowUpRight, ShieldCheck, Cpu } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/mockData';

interface LukeShowcaseProps {
  onOpenContact: (subject?: string) => void;
}

interface ProjectShowcaseItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  highlightText: string;
  imageUrl: string;
  tags: string[];
  metrics: string;
}

const showcaseProjects: ProjectShowcaseItem[] = [
  {
    id: 'cyberdiag',
    index: '(01)',
    title: 'Aplicativo CyberDiag',
    category: 'Engenharia Web & Dashboard SaaS',
    year: '2026',
    highlightText: 'Plataforma de Diagnóstico Digital com tempo de resposta inferior a 25ms.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['React 18', 'Node.js', 'PageSpeed 100/100', 'Dark Luxury'],
    metrics: '+310% em Conversões'
  },
  {
    id: 'anima',
    index: '(02)',
    title: 'Anima Design System',
    category: 'Design System & Motion Autoral',
    year: '2026',
    highlightText: 'Interface ultrarrapída com animações fluidas a 60fps e SEO de primeira página.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Motion UI', 'Tailwind CSS', 'Vite', 'Ultra-Fast'],
    metrics: 'Carregamento < 0.4s'
  },
  {
    id: 'zenite',
    index: '(03)',
    title: 'Zênite Capital B2B',
    category: 'Plataforma Corporativa & B2B',
    year: '2025',
    highlightText: 'Arquitetura de alta autoridade para liderança de mercado e captura de grandes contas.',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    tags: ['B2B Sales', 'Next-Gen SEO', 'Criptografia', 'Cloud Run'],
    metrics: 'R$ 4.8M em Propostas'
  },
  {
    id: 'skymcdb',
    index: '(04)',
    title: 'SkymcDB E-Commerce Mobile',
    category: 'E-Commerce Mobile High-End',
    year: '2025',
    highlightText: 'Checkout em 1-clique otimizado para dispositivos móveis e integração total no WhatsApp.',
    imageUrl: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
    tags: ['Mobile First', 'WhatsApp Checkout', 'PWA', 'High Conversion'],
    metrics: '3.2x Mais Vendas'
  }
];

export const LukeShowcase: React.FC<LukeShowcaseProps> = () => {
  const [activeProject, setActiveProject] = useState<ProjectShowcaseItem>(showcaseProjects[0]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

  return (
    <section className="py-28 bg-[#050103] text-slate-100 relative overflow-hidden border-t border-b border-red-950/60">
      {/* Background Lighting */}
      <div className="absolute top-0 right-1/3 w-[600px] h-[600px] bg-red-600/10 blur-[180px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Luke Baffait-inspired Editorial Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-8 border-b border-red-900/40">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/80 border border-rose-500/40 text-rose-300 font-tech-mono text-xs">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span>SHOWCASE INTERATIVO • INSPIRAÇÃO DESIGN HIGH-END</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              Sua marca em <span className="font-luxury-serif text-rose-400 font-normal italic">movimento</span> e autoridade.
            </h2>
          </div>

          <p className="text-slate-400 text-sm max-w-md font-sans leading-relaxed">
            Passe o mouse sobre os projetos abaixo para visualizar previews interativos em tempo real desenvolvidos no padrão de engenharia Steven Xcorp.
          </p>
        </div>

        {/* Luke Baffait Grid Layout: Left List + Right Interactive Floating Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Project Typography List */}
          <div className="lg:col-span-7 space-y-3">
            {showcaseProjects.map((project, idx) => {
              const isSelected = activeProject.id === project.id;
              
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => {
                    setActiveProject(project);
                    setHoveredIndex(idx);
                  }}
                  className={`group relative p-6 rounded-2xl transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#150307] border-rose-500/60 shadow-[0_0_30px_rgba(225,29,72,0.25)]'
                      : 'bg-[#0A0204]/80 border-red-950/60 hover:border-rose-900/50 hover:bg-[#100306]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className={`font-tech-mono text-xs sm:text-sm font-bold transition-colors ${
                        isSelected ? 'text-rose-400' : 'text-slate-500 group-hover:text-slate-300'
                      }`}>
                        {project.index}
                      </span>

                      <h3 className={`text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight transition-all ${
                        isSelected
                          ? 'text-white translate-x-1'
                          : 'text-slate-300 group-hover:text-white'
                      }`}>
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline-block font-tech-mono text-xs text-rose-300 bg-red-950/80 px-2.5 py-1 rounded-full border border-rose-500/30">
                        {project.year}
                      </span>
                      <ArrowUpRight className={`w-5 h-5 transition-transform duration-300 ${
                        isSelected ? 'text-rose-400 rotate-45 scale-110' : 'text-slate-600 group-hover:text-slate-300'
                      }`} />
                    </div>
                  </div>

                  {/* Subtitle description shown when active */}
                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-red-950/80 animate-in fade-in duration-300 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm text-slate-300 font-sans">
                        {project.highlightText}
                      </p>
                      <span className="text-[11px] font-tech-mono text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                        {project.metrics}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Live Floating Preview Display Card (Luke Baffait Inspired Device Mockup) */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-28 bg-[#100306] border border-rose-500/50 rounded-3xl p-6 shadow-[0_0_50px_rgba(225,29,72,0.3)] backdrop-blur-md overflow-hidden group">
              
              {/* Top Bar Spec Header */}
              <div className="flex items-center justify-between pb-4 border-b border-red-900/50 mb-4 font-tech-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-rose-300 font-bold uppercase tracking-wider">PRÉ-VISUALIZAÇÃO LIVE</span>
                </div>
                <span className="text-slate-400">{activeProject.year} • {activeProject.category}</span>
              </div>

              {/* Dynamic Image Container with Filter Overlay */}
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-red-900/60 mb-5 bg-[#050103] group/img">
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover/img:scale-105"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0204] via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-xs font-tech-mono text-white font-bold bg-[#0A0204]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-rose-500/40">
                    {activeProject.title}
                  </span>
                  
                  <span className="text-xs font-tech-mono text-rose-300 bg-red-950/90 px-3 py-1.5 rounded-xl border border-rose-500/40 font-bold">
                    {activeProject.metrics}
                  </span>
                </div>
              </div>

              {/* Tag Pill Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="text-[11px] font-tech-mono text-slate-300 bg-[#1A0408] border border-red-900/60 px-2.5 py-1 rounded-lg">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Direct Action */}
              <a
                href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encodeURIComponent(`Olá Steven Xcorp! Vi o modelo ${activeProject.title} no site e gostaria de um projeto similar.`)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 transition-all shadow-lg shadow-red-900/60 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-white" />
                <span>Solicitar Projeto no Estilo {activeProject.title}</span>
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
