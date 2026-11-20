import { useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CarFront,
  Check,
  ChevronDown,
  Dumbbell,
  HeartPulse,
  Instagram,
  Menu,
  Play,
  Stethoscope,
  X,
} from 'lucide-react'

type Service = {
  number: string
  category: string
  title: string
  description: string
  formula: string[]
}

const services: Service[] = [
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

const portfolios = [
  { icon: Dumbbell, name: 'Esporte', kind: 'Movimento', color: 'sport' },
  { icon: Stethoscope, name: 'Medicina', kind: 'Confiança', color: 'medical' },
  { icon: HeartPulse, name: 'Saúde', kind: 'Cuidado', color: 'health' },
  { icon: CarFront, name: 'Automotivo', kind: 'Precisão', color: 'auto' },
  { icon: BriefcaseBusiness, name: 'Empresarial', kind: 'Presença', color: 'business' },
]

const questions = [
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

const timeline = [
  { number: '01', title: 'Kickoff e Onboarding', time: 'Mês 1', detail: 'Alinhar expectativas, produzir vídeo e configurar perfis' },
  { number: '02', title: 'Integrações e Customização', time: 'Mês 2 / 3', detail: 'Conectar sistemas, adaptar atendimento e gerir redes sociais' },
  { number: '03', title: 'Testes e Validação', time: 'Mês 4', detail: 'Garantir performance e estabilidade, gestão de tráfego' },
  { number: '04', title: 'Monitoramento e Otimização', time: 'Mês 5+', detail: 'Medir resultados e ajustar processos' },
]

const partners = [
  'ALMA', 'vértice', 'NORTE®', 'ÓRBITA', 'CULT/', 'LUME', 'MODA+',
  'FORMA', 'MIRA.', 'ATLAS', 'pulso', 'VIVA', 'MONO®', 'BRAVA', 'NÚCLEO',
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow">{children}</span>
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label="Nexo, início">NEXO</a>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
        <a onClick={() => setOpen(false)} href="#solucoes">Soluções</a>
        <a onClick={() => setOpen(false)} href="#portfolio">Portfólio</a>
        <a onClick={() => setOpen(false)} href="#sobre">Sobre</a>
      </nav>
      <a className="top-cta" href="#diagnostico"><span className="partner-mark">agro<span>nexo</span></span> Entrar em contato <span className="circle-arrow"><ArrowUpRight size={15} /></span></a>
      <button className="mobile-menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero section-shell" id="inicio">
      <Header />
      <div className="hero-glow" />
      <div className="hero-mark" aria-label="Nexo"><span>NEXO</span><p>SEU NEGÓCIO CRESCENDO COM ESTRATÉGIA</p></div>
      <div className="hero-corner hero-corner-left" />
      <div className="hero-corner hero-corner-right" />
      <div className="scroll-prompt"><span>seu negócio tem valor.</span><i /><span>Vamos mostrar isso</span><i /><a href="#numeros" aria-label="Rolar para a próxima seção"><ArrowDown size={18} /></a></div>
    </section>
  )
}

function Metrics() {
  const items = [
    ['CLIENTES', '40', 'CLIENTES ATIVOS'],
    ['PROJETOS', '+195', 'PROJETOS ENTREGUES'],
    ['SETORES', '+14', 'SETORES ATENDIDOS'],
    ['SISTEMA', '+3', 'SISTEMAS PRÓPRIOS PARA IMPLEMENTAÇÃO'],
  ]
  return <section className="metrics section-shell" id="numeros">
    <p className="section-intro">Conectamos estratégia, conteúdo e sistema para transformar<br className="desktop-only" /> visibilidade em oportunidades reais de negócio.</p>
    <div className="metrics-grid">{items.map(([label, number, caption]) => <article className="metric-card" key={label}><span>{label}</span><strong>{number}</strong><small>{caption}</small></article>)}</div>
    <div className="roll-cue"><i /><ArrowDown size={14} /><span>ROLE PARA CONTINUAR</span><i /></div>
  </section>
}

function Services() {
  return <section className="services section-shell" id="solucoes">
    {services.map((service) => <article className="service-row" key={service.number}>
      <div className="service-copy"><SectionLabel>{service.number} / {service.category}</SectionLabel><h2>{service.title}</h2><p>{service.description}</p></div>
      <div className="formula" aria-label={service.formula.join(' mais ')}>{service.formula.map((word, i) => <span key={word}>{i > 0 && <b>+</b>}{word}</span>)}</div>
    </article>)}
  </section>
}

function Portfolio() {
  return <section className="portfolio section-shell" id="portfolio">
    <div className="portfolio-heading"><div><SectionLabel>NOSSO PORTFÓLIO</SectionLabel><h2>Conheça alguns dos nossos trabalhos.</h2><p>Conteúdo, estratégia e execução para marcas de diferentes segmentos.</p></div><div className="portfolio-actions"><a href="#contato" className="outline-button">Acessar portfólio completo <ArrowUpRight size={16} /></a><button aria-label="Trabalhos anteriores"><ArrowLeft size={16} /></button><button aria-label="Próximos trabalhos"><ArrowRight size={16} /></button></div></div>
    <div className="portfolio-grid">{portfolios.map(({ icon: Icon, name, color }) => <a className={`portfolio-card ${color}`} href="#diagnostico" key={name}>
      <div className="card-topline"><span>NEXO</span><span className="media-control"><Play size={12} fill="currentColor" /></span></div>
      <div className="portfolio-art"><Icon strokeWidth={1.2} /></div>
      <div className="portfolio-caption"><span><small>NICHO</small>{name}</span><ArrowUpRight size={17} /></div>
    </a>)}</div>
  </section>
}

function Partners() {
  return <section className="partners section-shell"><div className="partner-heading"><SectionLabel>MARCAS QUE JÁ CONFIARAM NA NEXO</SectionLabel><span>PARCERIAS QUE MOVEM <ArrowRight size={12} /></span></div><div className="partner-board">{partners.map((partner) => <span key={partner}>{partner}</span>)}</div></section>
}

function Diagnosis() {
  const [step, setStep] = useState(0)
  const [answer, setAnswer] = useState<number | null>(null)
  const [complete, setComplete] = useState(false)

  const choose = (index: number) => {
    setAnswer(index)
    if (step === questions.length - 1) {
      setComplete(true)
      return
    }
    window.setTimeout(() => {
      setStep((current) => current + 1)
      setAnswer(null)
    }, 220)
  }

  return <section className="diagnosis section-shell" id="diagnostico">
    <div className="diagnosis-pitch"><SectionLabel>DIAGNÓSTICO NEXO</SectionLabel><h2>O que sua<br />marca precisa<br /><em>agora?</em></h2><p>Responda 3 perguntas rápidas e descubra quais soluções fazem sentido para o momento do seu negócio.</p><div className="progress-track"><i style={{ width: complete ? '100%' : `${((step + (answer !== null ? 0.4 : 0)) / questions.length) * 100}%` }} /></div><small>{complete ? 'Diagnóstico concluído' : 'Leva cerca de 30 segundos'}</small></div>
    <div className="diagnosis-form" aria-live="polite">
      {complete ? <div className="diagnosis-result"><span className="result-check"><Check /></span><SectionLabel>SEU PRÓXIMO PASSO</SectionLabel><h3>Vamos conectar sua marca ao próximo nível.</h3><p>Seu diagnóstico está pronto. Converse com a equipe Nexo para encontrar o melhor caminho para o seu negócio.</p><a href="#contato" className="light-button">Conversar com a Nexo <ArrowUpRight size={16} /></a><button className="restart-button" onClick={() => { setComplete(false); setStep(0); setAnswer(null) }}>Refazer diagnóstico</button></div> : <>
        <div className="question-meta"><SectionLabel>PERGUNTA {step + 1} DE 3</SectionLabel><span className="step-count">0{step + 1}<i> / 03</i></span></div>
        <h3>{questions[step].question}</h3>
        <div className="answer-list">{questions[step].options.map(([title, detail], index) => <button className={answer === index ? 'answer-option selected' : 'answer-option'} onClick={() => choose(index)} key={title}><b>{String.fromCharCode(65 + index)}</b><span>{title}<small>{detail}</small></span><ArrowUpRight className="answer-arrow" size={19} /></button>)}</div>
        {step > 0 && <button className="back-button" onClick={() => { setStep((current) => current - 1); setAnswer(null) }}><ArrowLeft size={14} /> Voltar à pergunta anterior</button>}
      </>}
    </div>
  </section>
}

function Process() {
  return <section className="process section-shell"><SectionLabel>CICLO DE EXECUÇÃO</SectionLabel><h2>Da Estratégia à <em>Otimização</em></h2><div className="timeline">{timeline.map((item) => <article className="timeline-item" key={item.number}><div className="timeline-heading"><span>{item.number}</span><p>{item.title}</p></div><div className="timeline-track"><i /><small>{item.time}</small></div><div className="timeline-card"><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div></section>
}

function Story() {
  return <section className="story section-shell" id="sobre"><div className="story-copy"><SectionLabel>NOSSA HISTÓRIA</SectionLabel><h2>A história<br /><em>da Nexo</em></h2><p>A Nexo nasceu da paixão por contar histórias que geram resultado. Mais do que produzir conteúdo, unimos estratégia, criatividade e tecnologia para transformar marcas em referência no digital.</p><div className="story-numbers"><span><b>40</b> clientes</span><span><b>+195</b> projetos entregues</span><span><b>+14</b> setores atendidos</span></div><a className="light-button" href="#processo">Conheça nosso processo <span className="circle-arrow"><ArrowUpRight size={15} /></span></a></div><div className="founder-card"><div className="founder-glow" /><div className="founder-avatar"><div className="avatar-head" /><div className="avatar-body" /></div><div className="founder-tag"><strong>Arthur Davidson</strong><small>Fundador da Nexo</small></div></div></section>
}

function Footer() {
  return <footer className="site-footer section-shell" id="contato"><a className="wordmark" href="#inicio">NEXO</a><span>© 2026 NEXO. TODOS OS DIREITOS RESERVADOS.</span><div><a href="#contato"><Instagram size={13} /> INSTAGRAM</a><a href="#contato">BEHANCE ↗</a><a href="#contato">LINKEDIN ↗</a></div></footer>
}

export default function App() {
  return <main className="relative isolate min-h-screen overflow-clip bg-[#100b0b] text-[#f5f1ef]">
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#100b0b]" aria-hidden="true">
      <div className="absolute -left-[22vw] top-[14vh] h-[66vw] w-[66vw] rounded-full bg-orange-950/40 blur-[110px] animate-orb-drift" />
      <div className="absolute -right-[25vw] top-[28vh] h-[72vw] w-[72vw] rounded-full bg-orange-700/20 blur-[130px] animate-orb-drift-reverse" />
      <div className="absolute -left-[8vw] top-[118vh] h-[62vw] w-[62vw] rounded-full bg-red-950/35 blur-[120px] animate-orb-drift-reverse" />
      <div className="absolute -right-[18vw] top-[172vh] h-[78vw] w-[78vw] rounded-full bg-orange-800/20 blur-[140px] animate-orb-drift" />
      <div className="absolute left-[25vw] top-[258vh] h-[66vw] w-[66vw] rounded-full bg-orange-950/35 blur-[130px] animate-orb-drift" />
      <div className="absolute -right-[18vw] top-[340vh] h-[76vw] w-[76vw] rounded-full bg-orange-700/20 blur-[135px] animate-orb-drift-reverse" />
      <div className="absolute -left-[20vw] top-[440vh] h-[74vw] w-[74vw] rounded-full bg-red-950/40 blur-[130px] animate-orb-drift" />
      <div className="absolute -right-[20vw] top-[535vh] h-[76vw] w-[76vw] rounded-full bg-orange-800/20 blur-[140px] animate-orb-drift-reverse" />
      <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(180deg,rgba(12,8,8,.32),transparent_26%,rgba(10,7,7,.2)_58%,rgba(8,6,6,.76))]" />
    </div>
    <Hero /><Metrics /><Services /><Portfolio /><Partners /><Diagnosis /><div id="processo"><Process /></div><Story /><Footer /><a className="floating-contact" href="#diagnostico" aria-label="Ir para o diagnóstico Nexo"><ChevronDown size={17} /></a><span className="sr-only"><ArrowDownRight /></span>
  </main>
}
