export function SectionLabel({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>
}

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Instagram, Play } from 'lucide-react'
import type { ReactNode } from 'react'
import { partners, portfolios, services, timeline } from '../data'

export function Metrics() {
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

export function Services() {
  return <section className="services section-shell" id="solucoes">
    {services.map((service) => <article className="service-row" key={service.number}>
      <div className="service-copy"><SectionLabel>{service.number} / {service.category}</SectionLabel><h2>{service.title}</h2><p>{service.description}</p></div>
      <div className="formula" aria-label={service.formula.join(' mais ')}>{service.formula.map((word, i) => <span key={word}>{i > 0 && <b>+</b>}{word}</span>)}</div>
    </article>)}
  </section>
}

export function Portfolio() {
  return <section className="portfolio section-shell" id="portfolio">
    <div className="portfolio-heading"><div><SectionLabel>NOSSO PORTFÓLIO</SectionLabel><h2>Conheça alguns dos nossos trabalhos.</h2><p>Conteúdo, estratégia e execução para marcas de diferentes segmentos.</p></div><div className="portfolio-actions"><a href="#contato" className="outline-button">Acessar portfólio completo <ArrowUpRight size={16} /></a><button aria-label="Trabalhos anteriores"><ArrowLeft size={16} /></button><button aria-label="Próximos trabalhos"><ArrowRight size={16} /></button></div></div>
    <div className="portfolio-grid">{portfolios.map(({ icon: Icon, name, color }) => <a className={`portfolio-card ${color}`} href="#diagnostico" key={name}>
      <div className="card-topline"><span>NEXO</span><span className="media-control"><Play size={12} fill="currentColor" /></span></div>
      <div className="portfolio-art"><Icon strokeWidth={1.2} /></div>
      <div className="portfolio-caption"><span><small>NICHO</small>{name}</span><ArrowUpRight size={17} /></div>
    </a>)}</div>
  </section>
}

export function Partners() {
  return <section className="partners section-shell"><div className="partner-heading"><SectionLabel>MARCAS QUE JÁ CONFIARAM NA NEXO</SectionLabel><span>PARCERIAS QUE MOVEM <ArrowRight size={12} /></span></div><div className="partner-board">{partners.map((partner) => <span key={partner}>{partner}</span>)}</div></section>
}

export function Process() {
  return <section className="process section-shell"><SectionLabel>CICLO DE EXECUÇÃO</SectionLabel><h2>Da Estratégia à <em>Otimização</em></h2><div className="timeline">{timeline.map((item) => <article className="timeline-item" key={item.number}><div className="timeline-heading"><span>{item.number}</span><p>{item.title}</p></div><div className="timeline-track"><i /><small>{item.time}</small></div><div className="timeline-card"><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div></section>
}

export function Story() {
  return <section className="story section-shell" id="sobre"><div className="story-copy"><SectionLabel>NOSSA HISTÓRIA</SectionLabel><h2>A história<br /><em>da Nexo</em></h2><p>A Nexo nasceu da paixão por contar histórias que geram resultado. Mais do que produzir conteúdo, unimos estratégia, criatividade e tecnologia para transformar marcas em referência no digital.</p><div className="story-numbers"><span><b>40</b> clientes</span><span><b>+195</b> projetos entregues</span><span><b>+14</b> setores atendidos</span></div><a className="light-button" href="#processo">Conheça nosso processo <span className="circle-arrow"><ArrowUpRight size={15} /></span></a></div><div className="founder-card"><div className="founder-glow" /><div className="founder-avatar"><div className="avatar-head" /><div className="avatar-body" /></div><div className="founder-tag"><strong>Arthur Davidson</strong><small>Fundador da Nexo</small></div></div></section>
}

export function Footer() {
  return <footer className="site-footer section-shell" id="contato"><a className="wordmark" href="#inicio">NEXO</a><span>© 2026 NEXO. TODOS OS DIREITOS RESERVADOS.</span><div><a href="#contato"><Instagram size={13} /> INSTAGRAM</a><a href="#contato">BEHANCE ↗</a><a href="#contato">LINKEDIN ↗</a></div></footer>
}





