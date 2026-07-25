import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/mockData';

interface LegalModalProps {
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#0F1420] border border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto text-slate-300 text-xs sm:text-sm space-y-4">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>{type === 'terms' ? 'Documento de Termos de Uso' : 'Política de Privacidade & LGPD'}</span>
        </div>

        <h3 className="text-2xl font-extrabold text-white">
          {type === 'terms' ? 'Termos de Serviço Steven Xcorp' : 'Privacidade e Proteção de Dados (LGPD)'}
        </h3>

        {type === 'terms' ? (
          <div className="space-y-3 leading-relaxed text-slate-300">
            <p>
              1. <strong>Visão Geral:</strong> Ao contratar ou navegar pelos serviços digitais da <strong>{COMPANY_DETAILS.name}</strong>, você concorda com os princípios de prestação de serviço, prazos contratuais e padrões de qualidade estipulados em proposta formal.
            </p>
            <p>
              2. <strong>Direitos Autorais & Propriedade Intelectual:</strong> Após a quitação integral do projeto, todo o código fonte, arquivos visuais e direitos de uso do website/aplicação são transferidos em definitivo para o contratante.
            </p>
            <p>
              3. <strong>Garantia de Desempenho e SLAs:</strong> Garantimos o cumprimento rigoroso do escopo acordado, otimização Core Web Vitals e correção sem custos adicionais de qualquer inconformidade identificada no período de garantia estipulado no contrato.
            </p>
            <p>
              4. <strong>Hospedagem & Manutenção:</strong> Oferecemos infraestrutura dedicada ou migração para o servidor do cliente, mantendo total soberania dos dados.
            </p>
          </div>
        ) : (
          <div className="space-y-3 leading-relaxed text-slate-300">
            <p>
              1. <strong>Compromisso LGPD:</strong> A <strong>{COMPANY_DETAILS.name}</strong> cumpre rigorosamente as normas da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
            </p>
            <p>
              2. <strong>Coleta de Informações:</strong> Coletamos estritamente os dados de contato necessários fornecidos voluntariamente através do atendimento direto via WhatsApp e e-mail exclusivamente para elaboração e execução de projetos digitais.
            </p>
            <p>
              3. <strong>Não Compartilhamento:</strong> Seus dados corporativos nunca serão vendidos, alugados ou compartilhados com terceiros sem sua prévia autorização.
            </p>
            <p>
              4. <strong>Segurança da Informação:</strong> Empregamos criptografia de ponta a ponta e protocolos SSL para proteger todas as trocas de mensagens e formulários.
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 cursor-pointer"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
};
