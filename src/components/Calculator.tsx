import React, { useState } from 'react';
import { EstimationState } from '../types';
import { COMPANY_DETAILS } from '../data/mockData';
import { Calculator as CalcIcon, CheckCircle2, Clock, DollarSign, Send, Zap, Sparkles, ChevronRight, ShieldCheck } from 'lucide-react';

interface CalculatorProps {
  onOpenContact: (subject?: string) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ onOpenContact }) => {
  const [step, setStep] = useState<number>(1);
  const [estimation, setEstimation] = useState<EstimationState>({
    projectType: 'site',
    features: ['whatsapp_direct', 'mobile_first'],
    timeline: 'standard',
    seoLevel: 'pro',
    maintenance: true
  });

  const projectTypes = [
    { key: 'landing', label: 'Landing Page de Alta Conversão', basePrice: 1690, minDays: 5, maxDays: 7, desc: 'Página única focada em vendas de serviços ou produtos.' },
    { key: 'site', label: 'Site Institucional Premium', basePrice: 2890, minDays: 10, maxDays: 15, desc: 'Site completo corporativo para autoridade e captação B2B.' },
    { key: 'ecommerce', label: 'E-Commerce / Loja Virtual', basePrice: 4200, minDays: 15, maxDays: 25, desc: 'Plataforma completa de vendas com checkout transparente.' },
    { key: 'redesign', label: 'Redesign & Otimização de Speed', basePrice: 1980, minDays: 7, maxDays: 10, desc: 'Reformulação visual e aceleração de site antigo.' },
    { key: 'custom', label: 'Solução Web Sob Medida / SaaS', basePrice: 5500, minDays: 20, maxDays: 35, desc: 'Sistemas interativos, calculadoras e fluxos sob encomenda.' }
  ];

  const availableFeatures = [
    { id: 'whatsapp_direct', name: 'Integração Direta com WhatsApp Web', price: 0, tag: 'Incluso' },
    { id: 'mobile_first', name: 'Design Mobile-First Responsivo', price: 0, tag: 'Incluso' },
    { id: 'crm_integration', name: 'Conexão com CRM (HubSpot, RD Station, Pipedrive)', price: 350, tag: '+Recomendado' },
    { id: 'cms_blog', name: 'Painel para Gestão de Conteúdo / Blog', price: 450, tag: 'Popular' },
    { id: 'multilanguage', name: 'Suporte Multi-Idioma (Inglês / Espanhol)', price: 600, tag: 'Global' },
    { id: 'payment_gateway', name: 'Gateway de Pagamento Transparentes (Pix / Cartão)', price: 500, tag: 'E-commerce' },
    { id: 'interactive_calc', name: 'Calculadora / Simulador Interativo', price: 750, tag: 'Conversão+' },
    { id: 'client_portal', name: 'Área de Membros / Painel do Cliente', price: 900, tag: 'Exclusivo' }
  ];

  const timelineOptions = [
    { key: 'express', name: 'Entrega Express (Urgente)', multiplier: 1.25, timeFactor: 0.6, badge: '⚡ Prazo Prioritário' },
    { key: 'standard', name: 'Prazo Padrão Recomendado', multiplier: 1.0, timeFactor: 1.0, badge: '✓ Ritmo Ideal' },
    { key: 'planned', name: 'Prazo Estendido Planejado', multiplier: 0.95, timeFactor: 1.3, badge: ' Economia' }
  ];

  const seoOptions = [
    { key: 'basic', name: 'SEO Básico (Meta Tags & Indexação Google)', price: 0 },
    { key: 'pro', name: 'SEO Avançado (Schema.org + Palavras-Chave)', price: 400 },
    { key: 'domination', name: 'SEO de Domínio Local + Rich Snippets', price: 850 }
  ];

  // Calculate Estimation Totals
  const selectedTypeObj = projectTypes.find((p) => p.key === estimation.projectType) || projectTypes[0];
  const selectedTimelineObj = timelineOptions.find((t) => t.key === estimation.timeline) || timelineOptions[1];
  const selectedSeoObj = seoOptions.find((s) => s.key === estimation.seoLevel) || seoOptions[0];

  const featuresTotal = estimation.features.reduce((sum, featId) => {
    const feat = availableFeatures.find((f) => f.id === featId);
    return sum + (feat ? feat.price : 0);
  }, 0);

  const rawPrice = (selectedTypeObj.basePrice + featuresTotal + selectedSeoObj.price) * selectedTimelineObj.multiplier;
  const finalMinPrice = Math.round(rawPrice);
  const finalMaxPrice = Math.round(rawPrice * 1.15);

  const minDays = Math.max(3, Math.round(selectedTypeObj.minDays * selectedTimelineObj.timeFactor));
  const maxDays = Math.max(5, Math.round(selectedTypeObj.maxDays * selectedTimelineObj.timeFactor));

  const toggleFeature = (featId: string) => {
    if (featId === 'whatsapp_direct' || featId === 'mobile_first') return; // mandatory features
    setEstimation((prev) => {
      const exists = prev.features.includes(featId);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((f) => f !== featId)
          : [...prev.features, featId]
      };
    });
  };

  const handleSendProposalWhatsApp = () => {
    const featureNames = estimation.features
      ? estimation.features.map((fId) => availableFeatures.find((af) => af.id === fId)?.name).filter(Boolean).join(', ')
      : '';

    const text = `Olá Steven Xcorp! Realizei uma simulação de projeto no site:
📌 Tipo: ${selectedTypeObj.label}
⚡ Recursos: ${featureNames}
🕒 Prazo: ${selectedTimelineObj.name} (${minDays} a ${maxDays} dias)
🎯 Nível SEO: ${selectedSeoObj.name}
💰 Estimativa: R$ ${finalMinPrice.toLocaleString('pt-BR')} a R$ ${finalMaxPrice.toLocaleString('pt-BR')}

Gostaria de validar essa proposta com o time especialista!`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="calculadora" className="py-24 bg-[#0D111A] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider">
            <CalcIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ferramenta Transparente de Orçamento</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Simulador de Projetos{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Steven Xcorp
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Monte a estrutura perfeita para suas necessidades e receba uma estimativa transparente de investimento e prazo em segundos.
          </p>
        </div>

        {/* Wizard Card Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Wizard Steps */}
          <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-8">
            
            {/* Step Navigation Dots */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-800">
              {[
                { num: 1, label: 'Tipo de Projeto' },
                { num: 2, label: 'Funcionalidades' },
                { num: 3, label: 'Prazo & SEO' }
              ].map((s) => (
                <button
                  key={s.num}
                  onClick={() => setStep(s.num)}
                  className={`flex items-center gap-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    step === s.num
                      ? 'text-cyan-400 font-bold'
                      : step > s.num
                      ? 'text-emerald-400'
                      : 'text-slate-400'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs ${
                      step === s.num
                        ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/30'
                        : step > s.num
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {s.num}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
              ))}
            </div>

            {/* STEP 1: Tipo de Projeto */}
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <h3 className="text-lg font-bold text-white mb-2">
                  1. Qual é o tipo de solução que sua empresa precisa?
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  {projectTypes.map((pt) => (
                    <div
                      key={pt.key}
                      onClick={() => setEstimation({ ...estimation, projectType: pt.key as any })}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        estimation.projectType === pt.key
                          ? 'bg-cyan-950/40 border-cyan-500 shadow-md shadow-cyan-500/10'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          <span>{pt.label}</span>
                          {estimation.projectType === pt.key && (
                            <span className="w-2 h-2 rounded-full bg-cyan-400" />
                          )}
                        </div>
                        <p className="text-xs text-slate-400">{pt.desc}</p>
                      </div>

                      <div className="text-right font-mono shrink-0">
                        <span className="text-[10px] text-slate-400 block">A partir de</span>
                        <span className="text-sm font-bold text-cyan-300">
                          R$ {pt.basePrice.toLocaleString('pt-BR')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 flex items-center gap-2 cursor-pointer"
                  >
                    <span>Avançar para Funcionalidades</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Funcionalidades */}
            {step === 2 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <h3 className="text-lg font-bold text-white mb-2">
                  2. Selecione os recursos adicionais para enriquecer seu site:
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {availableFeatures.map((feat) => {
                    const isSelected = estimation.features.includes(feat.id);
                    const isMandatory = feat.id === 'whatsapp_direct' || feat.id === 'mobile_first';

                    return (
                      <div
                        key={feat.id}
                        onClick={() => toggleFeature(feat.id)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-cyan-950/40 border-cyan-500/60'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="space-y-1">
                          <span className="text-xs font-semibold text-slate-200 block">
                            {feat.name}
                          </span>
                          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
                            {feat.tag}
                          </span>
                        </div>

                        <div className="w-5 h-5 rounded-md border border-slate-700 flex items-center justify-center shrink-0">
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 cursor-pointer"
                  >
                    Voltar
                  </button>

                  <button
                    onClick={() => setStep(3)}
                    className="px-6 py-3 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 flex items-center gap-2 cursor-pointer"
                  >
                    <span>Avançar para Prazo & SEO</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Prazo & SEO */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                
                {/* Timeline Selection */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-white">Prazo de Entrega Desejado:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {timelineOptions.map((tl) => (
                      <div
                        key={tl.key}
                        onClick={() => setEstimation({ ...estimation, timeline: tl.key as any })}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer text-center space-y-1 ${
                          estimation.timeline === tl.key
                            ? 'bg-cyan-950/50 border-cyan-500 text-white'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <span className="text-xs font-semibold block">{tl.name}</span>
                        <span className="text-[10px] font-mono text-cyan-300">{tl.badge}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SEO Level */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-white">Nível de Otimização SEO Google:</h3>
                  <div className="grid grid-cols-1 gap-2.5">
                    {seoOptions.map((s) => (
                      <div
                        key={s.key}
                        onClick={() => setEstimation({ ...estimation, seoLevel: s.key as any })}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                          estimation.seoLevel === s.key
                            ? 'bg-cyan-950/50 border-cyan-500 text-white'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400'
                        }`}
                      >
                        <span>{s.name}</span>
                        <span className="font-mono text-cyan-300 font-bold">
                          {s.price === 0 ? 'Incluso' : `+ R$ ${s.price}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={() => setStep(2)}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 cursor-pointer"
                  >
                    Voltar
                  </button>

                  <button
                    onClick={handleSendProposalWhatsApp}
                    className="px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 shadow-xl shadow-emerald-500/20 flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Finalizar e Enviar Proposta no WhatsApp</span>
                  </button>
                </div>

              </div>
            )}

          </div>

          {/* Right Column: Live Summary Display Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-slate-900 via-[#0F1626] to-slate-900 border border-cyan-500/30 rounded-3xl p-6 shadow-2xl space-y-6 sticky top-28">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-mono uppercase text-cyan-400 font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Resumo da Estimativa
              </span>
              <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-mono">
                SLA ATIVO
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Projeto Selecionado:</span>
                <strong className="text-white text-sm block font-bold">{selectedTypeObj.label}</strong>
              </div>

              <div>
                <span className="text-slate-400 block text-[11px]">Prazo de Entrega Estimado:</span>
                <strong className="text-cyan-300 text-sm font-mono block flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  {minDays} a {maxDays} dias úteis
                </strong>
              </div>

              <div>
                <span className="text-slate-400 block text-[11px]">Recursos Selecionados ({estimation.features.length}):</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {estimation.features.map((fId) => {
                    const feat = availableFeatures.find((af) => af.id === fId);
                    return feat ? (
                      <span key={fId} className="text-[10px] bg-slate-950 text-slate-300 border border-slate-800 px-2 py-0.5 rounded">
                        {feat.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-1">
              <span className="text-xs text-slate-400 block">Investimento Estimado:</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-emerald-300 font-mono">
                R$ {finalMinPrice.toLocaleString('pt-BR')} ~ {finalMaxPrice.toLocaleString('pt-BR')}
              </div>
              <span className="text-[10px] text-slate-400 block">
                *Condições de pagamento: Entrada + Parcelamento no Cartão de Crédito.
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleSendProposalWhatsApp}
                className="w-full py-3.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-emerald-300 hover:from-cyan-300 hover:to-emerald-200 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Enviar no WhatsApp</span>
              </button>

              <a
                href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encodeURIComponent(`Olá Steven Xcorp! Fiz uma simulação de ${selectedTypeObj.label} no site e gostaria de conversar.`)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Falar com Atendimento Comercial</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
