import React from 'react';
import { Sparkles, FileSearch, Compass, Layout, Code2, ShieldCheck, Rocket } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Briefing & Diagnóstico Estratégico',
      desc: 'Analisamos a fundo o seu modelo de negócios, concorrentes e público-alvo para definir os objetivos comerciais do site.',
      icon: FileSearch
    },
    {
      num: '02',
      title: 'Arquitetura de Informação & Conteúdo',
      desc: 'Estruturamos a jornada do visitante e redigimos conteúdos persuasivos focados em converter dúvidas em vendas.',
      icon: Compass
    },
    {
      num: '03',
      title: 'UI/UX Design Exclusivo',
      desc: 'Criamos a identidade e visual completo da sua empresa com design refinado, limpo, moderno e autoral.',
      icon: Layout
    },
    {
      num: '04',
      title: 'Desenvolvimento Web de Alta Velocidade',
      desc: 'Desenvolvemos em React + Node.js com código limpo, garantindo pontuação máxima de performance no Google PageSpeed.',
      icon: Code2
    },
    {
      num: '05',
      title: 'SEO Google & Validação de Segurança',
      desc: 'Configuração completa de meta tags, schema, responsividade mobile e certificado SSL.',
      icon: ShieldCheck
    },
    {
      num: '06',
      title: 'Lançamento & Suporte Contínuo',
      desc: 'Publicamos seu site nos servidores, aceleramos a indexação no Google e oferecemos suporte técnico.',
      icon: Rocket
    }
  ];

  return (
    <section id="processo" className="py-24 bg-[#070204] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#120306] border border-rose-500/30 text-rose-300 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Processo Transparente e Previsível</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Metodologia em 6 etapas para a{' '}
            <span className="bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              excelência do seu projeto.
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Acompanhe cada fase do seu desenvolvimento com clareza e prazos cumpridos rigorosamente.
          </p>
        </div>

        {/* Timeline Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group relative bg-[#120306]/90 border border-red-900/50 hover:border-rose-500/50 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-red-900/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#0A0204] border border-red-900/50 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-mono font-extrabold text-slate-700 group-hover:text-rose-400/80 transition-colors">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-rose-300 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-red-900/40 flex items-center gap-2 text-xs font-mono text-rose-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  <span>Etapa com garantia de aprovação</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

