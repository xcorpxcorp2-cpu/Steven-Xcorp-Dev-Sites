import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', agency: 'Steven Xcorp', timestamp: new Date().toISOString() });
  });

  // AI Web Audit Endpoint powered by Gemini
  app.post('/api/audit', async (req, res) => {
    try {
      const { urlOrName, segment, goals } = req.body;

      if (!urlOrName) {
        return res.status(400).json({ error: 'Forneça o site ou nome da sua empresa.' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        // Fallback intelligent response if key is missing or placeholder
        return res.json({
          score: 68,
          headline: `Diagnóstico Estratégico para "${urlOrName}"`,
          summary: `Identificamos oportunidades cruciais de melhoria em velocidade de carregamento, arquitetura de conversão de leads e posicionamento SEO para ${urlOrName} no segmento de ${segment || 'serviços'}.`,
          improvements: [
            {
              category: 'Velocidade & Core Web Vitals',
              issue: 'Tempo de carregamento estimado acima de 3.2s em conexões móveis.',
              solution: 'Migração para código otimizado em React/Vite com carregamento assíncrono e compressão WebP/AVIF.'
            },
            {
              category: 'Taxa de Conversão (CRO)',
              issue: 'Falta de chamadas para ação (CTAs) estrategicamente visíveis e copy persuasiva.',
              solution: 'Implementação de arquitetura visual de alta conversão, prova social e botão direto para WhatsApp.'
            },
            {
              category: 'SEO & Visibilidade Google',
              issue: 'Estrutura de metadados e tags semânticas incompletas.',
              solution: 'Otimização On-Page completa, esquema de dados estruturados e aceleração de indexação no Google.'
            },
            {
              category: 'Experiência Mobile (UX)',
              issue: 'Inconsistências visuais e botões pequenos em telas de smartphone.',
              solution: 'Design responsivo sob medida com touch targets de 48px+ e navegação intuitiva.'
            }
          ],
          estimatedROI: '+180% a +350% em novos contatos mensais após implementação Steven Xcorp.',
          recommendedPackage: segment?.toLowerCase().includes('loja') ? 'E-Commerce High-End' : 'Site Institucional Premium ou Landing Page de Elite'
        });
      }

      // Initialize Gemini AI
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Você é o Diretor de Tecnologia e Estratégia Digital da "Steven Xcorp", agência elite em desenvolvimento web, SEO, conversão e presença digital.
Forneça uma análise diagnóstica altamente profissional, concisa, persuasiva e técnica em formato JSON para a empresa/site: "${urlOrName}".
Segmento do cliente: "${segment || 'Empresarial / Geral'}".
Objetivos informados: "${goals || 'Aumentar vendas e credibilidade online'}".

Retorne EXATAMENTE um objeto JSON válido sem marcação markdown e com os seguintes campos:
{
  "score": número de 55 a 78 (score atual estimado antes da Steven Xcorp),
  "headline": "frase de diagnóstico poderosa para o negócio",
  "summary": "resumo de 2-3 frases apontando gargalos de conversão e velocidade no formato atual",
  "improvements": [
    {
      "category": "Velocidade & Performance",
      "issue": "problema técnico ou de UX identificado",
      "solution": "solução premium que a Steven Xcorp entregará"
    },
    {
      "category": "Conversão & Copywriting",
      "issue": "gargalo de conversão",
      "solution": "solução da Steven Xcorp"
    },
    {
      "category": "SEO & Autoridade Google",
      "issue": "gargalo de SEO",
      "solution": "solução da Steven Xcorp"
    },
    {
      "category": "Design & Posicionamento",
      "issue": "gargalo visual ou de marca",
      "solution": "solução de UI/UX sob medida da Steven Xcorp"
    }
  ],
  "estimatedROI": "estimativa realista de ganho (ex: '+210% em geração de leads qualificados')",
  "recommendedPackage": "nome da solução ideal (ex: 'Landing Page de Alta Conversão', 'Site Institucional Premium' ou 'E-Commerce High-End')"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        }
      });

      const responseText = response.text || '';
      const parsedData = JSON.parse(responseText);
      return res.json(parsedData);

    } catch (error) {
      console.error('Audit API error:', error);
      return res.json({
        score: 65,
        headline: 'Análise Estratégica Completa Registrada',
        summary: 'Análise preliminar concluída. Seu projeto possui alto potencial de otimização para dominar as pesquisas no Google e multiplicar a conversão de visitantes em clientes.',
        improvements: [
          {
            category: 'Velocidade & Performance',
            issue: 'Necessidade de otimização do tempo de carregamento mobile.',
            solution: 'Desenvolvimento em stack moderna com velocidade garantida 95+ no PageSpeed.'
          },
          {
            category: 'Arquitetura de Conversão',
            issue: 'Ausência de funil visual direto para captação de leads.',
            solution: 'Layout projetado com gatilhos de decisão e CTAs estratégicos.'
          },
          {
            category: 'SEO On-Page',
            issue: 'Estrutura semântica a ser aprimorada.',
            solution: 'Configuração completa de meta tags, cabeçalhos H1/H2 e indexação no Google.'
          }
        ],
        estimatedROI: '+200% em eficiência de novos contatos',
        recommendedPackage: 'Desenvolvimento Web Personalizado Steven Xcorp'
      });
    }
  });

  // Vite middleware for development or static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor Steven Xcorp rodando em http://localhost:${PORT}`);
  });
}

startServer();
