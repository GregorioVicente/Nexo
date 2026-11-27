import { BriefcaseBusiness, CarFront, Dumbbell, HeartPulse, Stethoscope } from 'lucide-react'

export type Service = {
  number: string
  category: string
  title: string
  description: string
  formula: string[]
}

export const services: Service[] = [
  {
    number: '01',
    category: 'REDES SOCIAIS',
    title: 'Nexo Presença',
    description: 'Fortaleça sua marca nas redes sociais com uma gestão estratégica que conecta seu negócio ao público e gera mais engajamento.',
    formula: ['Estratégia', 'conteúdo', 'relacionamento'],
  },
  {
    number: '02',
    category: 'AUDIOVISUAL',
    title: 'Nexo Media Boost',
    description: 'Destaque sua marca com vídeos e fotos profissionais que valorizam seus produtos, contam sua história e despertam o interesse do público.',
    formula: ['Imagem', 'narrativa', 'impacto'],
  },
  {
    number: '03',
    category: 'TECNOLOGIA',
    title: 'Nexo IA e Sites',
    description: 'Transforme sua presença digital com sites e automações inteligentes que simplificam processos, melhoram o atendimento e criam oportunidades de negócio.',
    formula: ['Sites', 'inteligência', 'automação'],
  },
  {
    number: '04',
    category: 'TRÁFEGO PAGO',
    title: 'Nexo Leads',
    description: 'Alcance potenciais clientes com campanhas de tráfego pago focadas em atrair o público certo e gerar mais oportunidades de venda.',
    formula: ['Público certo', 'anúncios', 'conversão'],
  },
]

export const portfolios = [
  { icon: Dumbbell, name: 'Esporte', kind: 'Movimento', color: 'sport' },
  { icon: Stethoscope, name: 'Medicina', kind: 'Confiança', color: 'medical' },
  { icon: HeartPulse, name: 'Saúde', kind: 'Cuidado', color: 'health' },
  { icon: CarFront, name: 'Automotivo', kind: 'Precisão', color: 'auto' },
  { icon: BriefcaseBusiness, name: 'Empresarial', kind: 'Presença', color: 'business' },
]

export const questions = [
  {
    question: 'Qual é o principal desafio da sua marca hoje?',
    options: [
      ['Fortalecer minha presença', 'Ter mais consistência nas redes sociais'],
      ['Melhorar meu conteúdo', 'Valorizar minha marca com fotos e vídeos'],
      ['Automatizar meu negócio', 'Integrar site, atendimento e processos'],
      ['Atrair mais clientes', 'Gerar oportunidades com tráfego pago'],
    ],
  },
  {
    question: 'O que você quer transformar primeiro?',
    options: [
      ['Minha comunicação', 'Uma marca clara e fácil de reconhecer'],
      ['Meu atendimento', 'Um processo rápido e organizado'],
      ['Minhas vendas', 'Mais oportunidades para o time comercial'],
      ['Minha presença digital', 'Uma experiência que gera confiança'],
    ],
  },
  {
    question: 'Em que momento está o seu negócio?',
    options: [
      ['Estou começando', 'Quero construir uma base forte'],
      ['Quero crescer', 'Preciso alcançar novos públicos'],
      ['Quero me organizar', 'Busco processos mais simples'],
      ['Quero ir além', 'Tenho metas para o próximo nível'],
    ],
  },
]

export const timeline = [
  { number: '01', title: 'Kickoff e Onboarding', time: 'Mês 1', detail: 'Alinhar expectativas, produzir vídeo e configurar perfis' },
  { number: '02', title: 'Integrações e Customização', time: 'Mês 2 / 3', detail: 'Conectar sistemas, adaptar atendimento e gerir redes sociais' },
  { number: '03', title: 'Testes e Validação', time: 'Mês 4', detail: 'Garantir performance e estabilidade, gestão de tráfego' },
  { number: '04', title: 'Monitoramento e Otimização', time: 'Mês 5+', detail: 'Medir resultados e ajustar processos' },
]

export const partners = [
  'ALMA', 'vértice', 'NORTE®', 'ÓRBITA', 'CULT/', 'LUME', 'MODA+',
  'FORMA', 'MIRA.', 'ATLAS', 'pulso', 'VIVA', 'MONO®', 'BRAVA', 'NÚCLEO',
]



