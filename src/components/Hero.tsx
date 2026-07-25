import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck, Zap, Gauge, CheckCircle2, Award, Code2, Lock, Play, Layers, Mail, MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/mockData';

interface HeroProps {
  onOpenContact: (subject?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const [activeTab, setActiveTab] = useState<'speed' | 'ux' | 'seo'>('speed');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Futuristic Motion Canvas Video Simulation Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 800;
      height = canvas.height = canvas.parentElement?.clientHeight || 600;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes for AI digital mesh
    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; color: string }> = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
        color: i % 3 === 0 ? '#06b6d4' : i % 3 === 1 ? '#6366f1' : '#10b981',
      });
    }

    let time = 0;
    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particle connections
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.15 * (1 - dist / 110)})`;
            ctx.stroke();
          }
        }
      }

      // Sine wave animation simulating AI Video motion
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      for (let x = 0; x < width; x += 5) {
        const y = Math.sin(x * 0.01 + time) * 30 + Math.cos(x * 0.005 + time * 0.8) * 20 + height / 2;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-[#070204]">
      
      {/* Background Interactive Motion Canvas */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Radial Red Glow Spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-gradient-to-tr from-red-600/25 via-rose-600/20 to-amber-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Prop & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-7 z-10">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#120306] border border-rose-500/40 text-rose-300 text-xs font-semibold tracking-wide shadow-inner shadow-red-500/10 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-ping" />
              <span className="font-mono uppercase text-[11px] tracking-wider">Desenvolvimento Web de Alta Performance</span>
              <span className="text-red-900">|</span>
              <span className="text-red-400 font-bold">STEVEN XCORP</span>
            </div>

            {/* Powerful Headline with Luke Baffait Editorial Luxury Serif Typography */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Criação de Sites <span className="font-luxury-serif text-rose-400 font-normal italic">Profissionais</span>,{' '}
              <span className="bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent">
                Otimização SEO
              </span>{' '}
              e Alta Conversão.
            </h1>

            {/* Subheadline with Google CEO Search Intent Phrases */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              A <strong className="text-white font-semibold">Steven Xcorp</strong> desenvolve sites de alta velocidade, landing pages de alta conversão e e-commerces estratégicos para empresários que desejam dominar o Google e multiplicar o faturamento digital da sua empresa.
            </p>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full pt-1">
              {[
                'Abertura instantânea (PageSpeed 95-100)',
                '1º lugar no Google com SEO On-Page nativo',
                'Design autoral focado em vendas e agendamentos',
                'Código React 19 + Node.js sem plugins pesados'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-[#120306]/80 border border-red-900/50 px-3.5 py-2 rounded-xl backdrop-blur-sm">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Direct CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 w-full pt-4">
              <a
                href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encodeURIComponent('Olá Steven Xcorp! Vim pelo site e gostaria de conversar sobre um projeto.')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 shadow-xl shadow-red-900/60 hover:shadow-red-700/80 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Atendimento WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm font-bold text-rose-200 bg-[#120306] border border-rose-500/60 hover:border-rose-400 hover:bg-red-950/60 transition-all cursor-pointer shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_35px_rgba(225,29,72,0.6)] group"
              >
                <Mail className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
                <span>{COMPANY_DETAILS.email}</span>
              </a>
            </div>

            {/* Social Trust Metrics */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-red-900/40 w-full text-slate-400 text-xs font-mono">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-rose-400" />
                <span>100% Projetos Exclusivos</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-red-400" />
                <span>Desenvolvimento Garantido</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-amber-400" />
                <span>Arquitetura Web de Alta Performance</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Luke Baffait Inspired Performance Terminal Card */}
          <div className="lg:col-span-5 relative z-10">
            
            {/* Glowing Backdrop */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500 rounded-3xl blur-2xl opacity-30 animate-pulse" />

            <div className="relative bg-[#070B14]/95 border border-slate-800/90 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
              
              {/* Header bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-[11px] text-slate-400 font-mono ml-2 flex items-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-400" />
                    stevenxcorp.com/live-demo
                  </span>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono">
                  SPEED: 0.35s
                </div>
              </div>

              {/* Interactive Tabs */}
              <div className="flex gap-2 my-4 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs">
                <button
                  onClick={() => setActiveTab('speed')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'speed'
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Core Web Vitals
                </button>
                <button
                  onClick={() => setActiveTab('ux')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'ux'
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Design UI/UX
                </button>
                <button
                  onClick={() => setActiveTab('seo')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'seo'
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  SEO & Google
                </button>
              </div>

              {/* Tab Display */}
              {activeTab === 'speed' && (
                <div className="space-y-4 py-2">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-slate-900/80 border border-emerald-500/30 rounded-xl p-3 flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center font-mono font-extrabold text-emerald-400 text-lg shadow-lg shadow-emerald-500/20">
                        99
                      </div>
                      <span className="text-[11px] font-medium text-slate-300 mt-2">Performance</span>
                    </div>

                    <div className="bg-slate-900/80 border border-emerald-500/30 rounded-xl p-3 flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center font-mono font-extrabold text-emerald-400 text-lg shadow-lg shadow-emerald-500/20">
                        100
                      </div>
                      <span className="text-[11px] font-medium text-slate-300 mt-2">Acessibilidade</span>
                    </div>

                    <div className="bg-slate-900/80 border border-cyan-500/30 rounded-xl p-3 flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-4 border-cyan-500 flex items-center justify-center font-mono font-extrabold text-cyan-400 text-lg shadow-lg shadow-cyan-500/20">
                        100
                      </div>
                      <span className="text-[11px] font-medium text-slate-300 mt-2">SEO Score</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 rounded-xl p-3.5 space-y-2 border border-slate-800 text-xs font-mono">
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Largest Contentful Paint (LCP):</span>
                      <span className="text-emerald-400 font-bold">0.38s (Instantâneo)</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">First Input Delay (FID):</span>
                      <span className="text-emerald-400 font-bold">2ms (Fluidez Total)</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Cumulative Layout Shift (CLS):</span>
                      <span className="text-emerald-400 font-bold">0.00 (Sem Oscilação)</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'ux' && (
                <div className="space-y-3 py-2 text-xs">
                  <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-cyan-300 font-semibold">
                      <span>Metodologia Luke Baffait Aesthetic</span>
                      <span className="text-emerald-400 font-mono">100% Autoral</span>
                    </div>
                    <p className="text-slate-400 leading-relaxed">
                      Efeitos de spotlight, animações fluídas de scroll e contraste tipográfico rigorosamente calculado.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-slate-300 font-semibold">Mobile Touch Target Strategy</span>
                    <p className="text-slate-400">Conforto imediato em telas sensíveis ao toque em iPhones e Androids.</p>
                  </div>
                </div>
              )}

              {activeTab === 'seo' && (
                <div className="space-y-3 py-2 text-xs">
                  <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Schema Org & Indexação Imediata</span>
                    </div>
                    <p className="text-slate-400 leading-relaxed">
                      Marcação semântica pronta para destacar seu negócio com Rich Snippets nas pesquisas.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Google Search Console Sync</span>
                    </div>
                    <p className="text-slate-400 leading-relaxed">
                      Indexação acelerada para atrair tráfego orgânico qualificado.
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom Card Action */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">
                  Quer este padrão no seu site?
                </span>
                <button
                  onClick={() => onOpenContact('Solicitar Projeto com Padrão High-End')}
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                >
                  <span>Solicitar Proposta</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Corporate Trust Banner / Segments */}
        <div className="mt-20 pt-10 border-t border-slate-800/80">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-slate-400 mb-6">
            Projetos sob medida para empresas nos segmentos:
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 opacity-90">
            {[
              'Fintechs & B2B',
              'Clínicas & Saúde',
              'Advocacia & Direito',
              'Engenharia & Indústria',
              'Consultorias & M&A'
            ].map((segment, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-slate-900/60 border border-slate-800 px-4 py-2 rounded-xl backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>{segment}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
