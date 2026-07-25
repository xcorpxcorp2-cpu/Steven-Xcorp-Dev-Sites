import React, { useState, useEffect } from 'react';
import { ShieldCheck, Menu, X, ArrowRight, MessageSquare, Mail } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/mockData';

interface HeaderProps {
  onOpenContact: (subject?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Portfólio', href: '#portfolio' },
    { label: 'Processo', href: '#processo' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Contato', href: '#contato' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0204]/90 backdrop-blur-md border-b border-rose-500/20 py-3 shadow-xl shadow-black/80'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-rose-500 to-amber-500 p-[1px] shadow-lg shadow-rose-600/30 group-hover:shadow-rose-600/50 transition-all">
              <div className="w-full h-full bg-[#0A0204] rounded-[11px] flex items-center justify-center">
                <span className="font-extrabold text-xl bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">
                  X
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-rose-400 transition-colors">
                STEVEN <span className="text-red-500">XCORP</span>
              </span>
              <span className="text-[10px] text-rose-300/70 tracking-wider font-mono uppercase font-semibold">
                Engenharia Digital & SEO
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-[#120306]/80 border border-red-900/40 rounded-full px-5 py-2 backdrop-blur-md shadow-inner shadow-red-500/10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs lg:text-sm font-medium text-slate-300 hover:text-rose-400 px-3.5 py-1.5 rounded-full transition-colors hover:bg-red-950/40"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs font-extrabold text-rose-300 bg-[#120306] border border-rose-500/50 hover:border-rose-400 px-3 py-2 rounded-xl transition-all shadow-[0_0_15px_rgba(225,29,72,0.3)] hover:shadow-[0_0_25px_rgba(225,29,72,0.6)] cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-rose-400 fill-rose-400/20" />
              <span>{COMPANY_DETAILS.phone}</span>
            </a>

            <a
              href={`mailto:${COMPANY_DETAILS.email}`}
              className="flex items-center gap-2 text-xs font-bold text-rose-200 bg-[#120306] border border-rose-500/40 hover:border-rose-400 px-3 py-2 rounded-xl transition-all cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-rose-400" />
              <span>{COMPANY_DETAILS.email}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-300 hover:text-white p-2 rounded-lg bg-[#120306] border border-red-900/50"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#0A0204]/95 border-b border-red-900/50 backdrop-blur-xl p-6 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 px-2 py-1 text-xs text-rose-400 font-mono">
              <ShieldCheck className="w-4 h-4 text-red-500" />
              Desenvolvimento de Sites & SEO Google para Empresas
            </div>
            
            <div className="h-[1px] bg-red-900/30" />

            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-medium text-slate-200 hover:text-rose-400 bg-[#120306] p-3 rounded-lg border border-red-900/40 hover:border-rose-500/50 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="h-[1px] bg-red-900/30 my-1" />

            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact('Solicitar Orçamento');
                }}
                className="w-full flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-red-600 to-rose-600 p-3.5 rounded-xl shadow-lg shadow-red-900/50"
              >
                <MessageSquare className="w-4 h-4" />
                Solicitar Orçamento
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

