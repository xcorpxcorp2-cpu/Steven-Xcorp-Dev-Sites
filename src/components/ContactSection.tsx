import React from 'react';
import { COMPANY_DETAILS } from '../data/mockData';
import { Mail, Phone, Clock, ShieldCheck, Sparkles, MessageSquare, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

interface ContactSectionProps {
  initialSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialSubject }) => {
  const defaultMsg = initialSubject
    ? `Olá Steven Xcorp! Vim pelo site e gostaria de conversar sobre: ${initialSubject}`
    : 'Olá Steven Xcorp! Vim pelo site e gostaria de tirar dúvidas e iniciar meu novo projeto web.';

  const whatsappUrl = `https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;

  return (
    <section id="contato" className="py-24 bg-[#0A0204] relative overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-red-600/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-rose-600/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* High-Impact Final Pitch Banner */}
        <div className="bg-gradient-to-r from-red-950/90 via-[#120306] to-rose-950/90 border border-rose-500/30 rounded-3xl p-8 sm:p-12 mb-16 shadow-2xl text-center space-y-6">
          <span className="text-xs font-mono uppercase text-rose-300 font-bold bg-[#1A0408] px-3 py-1 rounded-full border border-rose-500/40 inline-block">
            DESENVOLVIMENTO WEB & SEO DE ALTA PERFORMANCE
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Seu negócio merece uma presença digital dominante.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Não perca clientes qualificados para concorrentes por conta de um site ultrapassado. Fale diretamente com nossa equipe e garanta a construção da sua nova plataforma.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4 text-xs font-mono text-rose-300">
            <span className="flex items-center gap-1.5 bg-[#1A0408] border border-rose-500/30 px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 text-red-500" />
              Atendimento e Resposta Rápida via WhatsApp
            </span>
            <span className="flex items-center gap-1.5 bg-[#1A0408] border border-rose-500/30 px-3 py-1 rounded-full text-rose-300">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
              Garantia de Confidencialidade e Qualidade
            </span>
          </div>
        </div>

        {/* Direct Contact Options - NO FORMS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main WhatsApp Direct Action Card */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#180408] via-[#120306] to-[#1F050A] border border-rose-500/40 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between space-y-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none group-hover:bg-red-600/20 transition-all duration-500" />
            
            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-rose-500/50 text-rose-300 text-xs font-mono font-bold">
                <Zap className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                ATENDIMENTO DIRETO E INSTANTÂNEO
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                Converse via WhatsApp sem preencher formulários
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Nossa equipe está disponível para tirar dúvidas, alinhar o escopo da sua empresa e apresentar a melhor solução técnica imediatamente.
              </p>

              <div className="pt-2 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Sem formulários burocráticos ou espera demorada por e-mail</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Análise inicial gratuita do seu nicho e concorrentes</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Atendimento humano focado em resultados reais para sua empresa</span>
                </div>
              </div>
            </div>

            <div className="pt-4 relative z-10 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 px-8 rounded-2xl text-sm font-extrabold text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 shadow-xl shadow-red-900/60 hover:shadow-red-700/80 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer group/btn"
              >
                <MessageSquare className="w-5 h-5 text-white" />
                <span>Iniciar Conversa no WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-white group-hover/btn:translate-x-1 transition-transform" />
              </a>

              <p className="text-center text-[11px] text-slate-400 font-mono">
                Número Oficial: {COMPANY_DETAILS.phone} • Resposta Rápida
              </p>
            </div>
          </div>

          {/* Secondary Direct Channels */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Direct Email Card */}
            <a
              href={`mailto:${COMPANY_DETAILS.email}`}
              className="bg-[#120306] border border-red-900/50 hover:border-rose-500/60 rounded-3xl p-6 sm:p-7 shadow-xl transition-all duration-300 block group hover:bg-[#1A0408]"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-950 border border-rose-500/40 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform shrink-0">
                  <Mail className="w-6 h-6 text-rose-400" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-rose-400 font-mono font-bold block uppercase tracking-wider">
                    E-mail Direto
                  </span>
                  <h4 className="text-base font-extrabold text-white group-hover:text-rose-300 transition-colors">
                    {COMPANY_DETAILS.email}
                  </h4>
                  <p className="text-xs text-slate-400">
                    Clique para abrir seu cliente de e-mail e enviar sua mensagem diretamente.
                  </p>
                </div>
              </div>
            </a>

            {/* Direct Phone Card */}
            <a
              href={`tel:${COMPANY_DETAILS.phone.replace(/\D/g, '')}`}
              className="bg-[#120306] border border-red-900/50 hover:border-rose-500/60 rounded-3xl p-6 sm:p-7 shadow-xl transition-all duration-300 block group hover:bg-[#1A0408]"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-950 border border-rose-500/40 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform shrink-0">
                  <Phone className="w-6 h-6 text-rose-400" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-rose-400 font-mono font-bold block uppercase tracking-wider">
                    Ligação Direta
                  </span>
                  <h4 className="text-base font-extrabold text-white group-hover:text-rose-300 transition-colors">
                    {COMPANY_DETAILS.phone}
                  </h4>
                  <p className="text-xs text-slate-400">
                    Ligue diretamente para falar com nosso atendimento comercial.
                  </p>
                </div>
              </div>
            </a>

            {/* Digital Coverage Card */}
            <div className="bg-[#120306]/80 border border-red-900/40 rounded-3xl p-6 sm:p-7 shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-950/80 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
                <Sparkles className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 font-mono block uppercase">Atendimento Nacional</span>
                <span className="text-xs font-semibold text-slate-300 leading-relaxed block">
                  {COMPANY_DETAILS.coverage}
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
