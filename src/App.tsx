import { BackgroundGrid } from './components/BackgroundParticles'
import { ArrowDownRight, ChevronDown } from 'lucide-react'
import { Diagnosis } from './components/Diagnosis'
import { Hero } from './components/HeaderHero'
import { Footer, Metrics, Partners, Portfolio, Process, Services, Story } from './components/Sections'

export default function App() {
  return <main className="relative isolate min-h-screen overflow-clip bg-[#100b0b] text-[#f5f1ef]">
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#100b0b]" aria-hidden="true">
      <BackgroundGrid />
      <div className="absolute -left-[22vw] top-[14vh] h-[66vw] w-[66vw] rounded-full bg-orange-950/40 blur-[110px] animate-orb-drift" />
      <div className="absolute -right-[25vw] top-[28vh] h-[72vw] w-[72vw] rounded-full bg-orange-700/20 blur-[130px] animate-orb-drift-reverse" />
      <div className="absolute -left-[8vw] top-[118vh] h-[62vw] w-[62vw] rounded-full bg-red-950/35 blur-[120px] animate-orb-drift-reverse" />
      <div className="absolute -right-[18vw] top-[172vh] h-[78vw] w-[78vw] rounded-full bg-orange-800/20 blur-[140px] animate-orb-drift" />
      <div className="absolute left-[25vw] top-[258vh] h-[66vw] w-[66vw] rounded-full bg-orange-950/35 blur-[130px] animate-orb-drift" />
      <div className="absolute -right-[18vw] top-[340vh] h-[76vw] w-[76vw] rounded-full bg-orange-700/20 blur-[135px] animate-orb-drift-reverse" />
      <div className="absolute -left-[20vw] top-[440vh] h-[74vw] w-[74vw] rounded-full bg-red-950/40 blur-[130px] animate-orb-drift" />
      <div className="absolute -right-[20vw] top-[535vh] h-[76vw] w-[76vw] rounded-full bg-orange-800/20 blur-[140px] animate-orb-drift-reverse" />
      <div className="background-veil absolute left-0 top-0 h-full w-full bg-[linear-gradient(180deg,rgba(12,8,8,.32),transparent_26%,rgba(10,7,7,.2)_58%,rgba(8,6,6,.76))]" />
    </div>
    <Hero /><Metrics /><Services /><Portfolio /><Partners /><Diagnosis /><div id="processo"><Process /></div><Story /><Footer /><a className="floating-contact" href="#diagnostico" aria-label="Ir para o diagnóstico Nexo"><ChevronDown size={17} /></a><span className="sr-only"><ArrowDownRight /></span>
  </main>
}






