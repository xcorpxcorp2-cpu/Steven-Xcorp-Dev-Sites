import React, { useState } from 'react';
import { MessageSquare, Mail, X, Send, Copy, Check, Sparkles, ExternalLink, Phone } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/mockData';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleOpenWhatsAppDirect = () => {
    const text = 'Olá Steven Xcorp! Vim pelo site e gostaria de conversar sobre o desenvolvimento do meu novo site.';
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encoded}`, '_blank');
    setIsOpen(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(COMPANY_DETAILS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Popover Card */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-[#120306]/95 border border-rose-500/60 rounded-3xl p-5 shadow-[0_0_50px_rgba(225,29,72,0.4)] backdrop-blur-md animate-in slide-in-from-bottom-5 duration-300 relative overflow-hidden">
          
          {/* Glowing Ambient Backdrop */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-600/20 blur-2xl rounded-full pointer-events-none" />

          <div className="flex items-center justify-between pb-3 border-b border-red-900/50 mb-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 to-rose-500 flex items-center justify-center text-white shadow-md shadow-rose-900/50">
                  <Sparkles className="w-5 h-5 fill-white/20" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#120306]" />
              </div>
              <div>
                <strong className="text-sm font-extrabold text-white block tracking-tight">Steven Xcorp Core</strong>
                <span className="text-[11px] font-mono text-rose-300 block">Atendimento On-Line</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1.5 rounded-xl bg-red-950/40 border border-red-900/40 hover:border-rose-500/40 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed mb-4 relative z-10">
            Escolha o canal de sua preferência para iniciar atendimento comercial direto com nossa equipe:
          </p>

          {/* Interactive Action Buttons for WhatsApp and Email */}
          <div className="space-y-3 relative z-10">
            
            {/* 1. WhatsApp Button with Pulse Glow */}
            <button
              onClick={handleOpenWhatsAppDirect}
              className="w-full py-3.5 px-4 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 transition-all shadow-lg shadow-red-900/60 hover:shadow-red-700/80 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 fill-white" />
                </div>
                <span className="tracking-wide">WhatsApp ({COMPANY_DETAILS.phone})</span>
              </div>
              <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* 2. Direct Email Interactive Button */}
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="flex-1 py-3 px-3.5 rounded-2xl text-xs font-bold text-rose-200 bg-[#1A0408] border border-rose-500/40 hover:border-rose-400 hover:bg-red-950/70 transition-all flex items-center justify-between group cursor-pointer shadow-md shadow-rose-950/50"
              >
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-rose-400 shrink-0" />
                  <span className="truncate">{COMPANY_DETAILS.email}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-rose-400 group-hover:scale-110 transition-transform shrink-0" />
              </a>

              <button
                onClick={handleCopyEmail}
                title="Copiar E-mail"
                className="p-3 rounded-2xl bg-[#1A0408] border border-rose-500/40 hover:border-rose-400 text-rose-300 hover:text-white transition-all cursor-pointer shrink-0"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Direct Call Button */}
            <a
              href={`tel:${COMPANY_DETAILS.phone.replace(/\D/g, '')}`}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-slate-300 bg-[#0A0204] border border-red-900/50 hover:bg-red-950/40 transition-colors flex items-center justify-center gap-2 block text-center"
            >
              <Phone className="w-3.5 h-3.5 text-rose-400" />
              <span>Ligação Direta: {COMPANY_DETAILS.phone}</span>
            </a>

          </div>

          {copiedEmail && (
            <p className="text-[11px] font-mono text-emerald-400 text-center mt-3 animate-pulse">
              E-mail copiado para a área de transferência!
            </p>
          )}

        </div>
      )}

      {/* Trigger Buttons: Dual Compact Badges or Main Glowing Trigger */}
      <div className="flex items-center gap-3">
        {/* Quick Email Launcher Pill */}
        <a
          href={`mailto:${COMPANY_DETAILS.email}`}
          className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#120306]/90 border border-rose-500/40 hover:border-rose-400 text-xs font-bold text-white shadow-lg shadow-rose-950/80 hover:scale-105 active:scale-95 transition-all backdrop-blur-md cursor-pointer group"
          title="Enviar E-mail"
        >
          <Mail className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
          <span>{COMPANY_DETAILS.email}</span>
        </a>

        {/* Main Floating Trigger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 via-rose-500 to-amber-500 p-[2px] shadow-[0_0_30px_rgba(225,29,72,0.8)] hover:shadow-[0_0_45px_rgba(225,29,72,1)] hover:scale-110 active:scale-95 transition-all cursor-pointer group relative"
          aria-label="Atendimento WhatsApp e E-mail"
        >
          <div className="w-full h-full bg-[#0A0204] rounded-[14px] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-rose-600/20 animate-pulse" />
            <MessageSquare className="w-6 h-6 text-rose-400 group-hover:scale-110 transition-transform relative z-10" />
            <span className="absolute top-1.5 right-1.5 w-3 h-3 rounded-full bg-rose-500 animate-ping" />
          </div>
        </button>
      </div>

    </div>
  );
};
