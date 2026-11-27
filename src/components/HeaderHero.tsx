import { useHeaderMenu } from '../hooks/useHeaderMenu'
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'

export function Header() {
  const { open, toggle, close } = useHeaderMenu()
  return (
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label="Nexo, início">NEXO</a>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
        <a onClick={() => close()} href="#solucoes">Soluções</a>
        <a onClick={() => close()} href="#portfolio">Portfólio</a>
        <a onClick={() => close()} href="#sobre">Sobre</a>
      </nav>
      <div className="header-actions"><a className="partner-mark" href="#inicio" aria-label="AgroNexo, voltar ao início">agro<span>nexo</span></a><a className="top-cta" href="#diagnostico" aria-label="Entrar em contato"><span>Entrar em contato</span><span className="circle-arrow"><ArrowUpRight size={15} /></span></a></div>
      <button className="mobile-menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => toggle()}>{open ? <X /> : <Menu />}</button>
    </header>
  )
}

export function Hero() {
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





