import React from 'react';
import { COMPANY_DETAILS } from '../data/mockData';
import { ShieldCheck, ArrowUp, Mail, Phone, Sparkles } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: 'terms' | 'privacy') => void;
  onOpenContact: (subject?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onOpenContact }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050103] border-t border-red-900/40 text-slate-400 text-xs py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 p-[1px]">
                <div className="w-full h-full bg-[#0A0204] rounded-[11px] flex items-center justify-center font-extrabold text-rose-500">
                  X
                </div>
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                STEVEN <span className="text-red-500">XCORP</span>
              </span>
            </a>

            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              Empresa especialista em desenvolvimento profissional de sites, landing pages de alta conversão, otimização SEO para o Google e soluções digitais de alto impacto.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-950/80 border border-rose-500/30 text-rose-300 font-mono text-[11px]">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>Sistemas On-Line 100% • Atendimento Ativo</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#servicos" className="hover:text-rose-400 transition-colors">Serviços Especializados</a></li>
              <li><a href="#diferenciais" className="hover:text-rose-400 transition-colors">Diferenciais & Tabela</a></li>
              <li><a href="#portfolio" className="hover:text-rose-400 transition-colors">Portfólio & Demonstração</a></li>
              <li><a href="#processo" className="hover:text-rose-400 transition-colors">Metodologia de Entrega</a></li>
              <li><a href="#depoimentos" className="hover:text-rose-400 transition-colors">Depoimentos de Clientes</a></li>
              <li><a href="#contato" className="hover:text-rose-400 transition-colors">Solicitar Orçamento</a></li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
              Soluções Web
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#servicos" className="hover:text-rose-400 transition-colors">Sites Institucionais Exclusivos</a></li>
              <li><a href="#servicos" className="hover:text-rose-400 transition-colors">Landing Pages de Alta Conversão</a></li>
              <li><a href="#servicos" className="hover:text-rose-400 transition-colors">SEO On-Page & Topo do Google</a></li>
              <li><a href="#contato" className="hover:text-rose-400 transition-colors">Projetos Web Personalizados</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3 font-mono text-[11px]">
            <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
              Canais de Contato
            </h4>
            <div className="space-y-2.5">
              <a
                href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#120306] border border-rose-500/50 text-rose-300 font-bold hover:border-rose-400 hover:shadow-[0_0_15px_rgba(225,29,72,0.4)] transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span>{COMPANY_DETAILS.phone}</span>
              </a>

              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#120306] border border-red-900/60 text-slate-300 font-semibold hover:border-rose-500 hover:shadow-[0_0_15px_rgba(225,29,72,0.3)] transition-all block max-w-full truncate"
              >
                <Mail className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span className="truncate">{COMPANY_DETAILS.email}</span>
              </a>

              <div className="text-slate-400 text-[10px] leading-tight pt-1">
                {COMPANY_DETAILS.coverage}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-red-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-500 font-mono text-[11px] text-center sm:text-left">
            © {new Date().getFullYear()} {COMPANY_DETAILS.name}. Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => onOpenLegal('terms')}
              className="hover:text-rose-400 transition-colors cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-rose-400 transition-colors cursor-pointer"
            >
              Política de Privacidade (LGPD)
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-[#120306] hover:bg-red-950/60 text-rose-400 border border-red-900/50 transition-colors cursor-pointer"
              title="Voltar ao Topo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

