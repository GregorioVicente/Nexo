import { useDiagnosis } from '../hooks/useDiagnosis'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { questions } from '../data'
import { SectionLabel } from './Sections'

export function Diagnosis() {
  const { step, answer, complete, choose, goBack, restart } = useDiagnosis()

  return <section className="diagnosis section-shell" id="diagnostico">
    <div className="diagnosis-pitch"><SectionLabel>DIAGNÓSTICO NEXO</SectionLabel><h2>O que sua<br />marca precisa<br /><em>agora?</em></h2><p>Responda 3 perguntas rápidas e descubra quais soluções fazem sentido para o momento do seu negócio.</p><div className="progress-track"><i style={{ width: complete ? '100%' : `${((step + (answer !== null ? 0.4 : 0)) / questions.length) * 100}%` }} /></div><small>{complete ? 'Diagnóstico concluído' : 'Leva cerca de 30 segundos'}</small></div>
    <div className="diagnosis-form" aria-live="polite">
      {complete ? <div className="diagnosis-result"><span className="result-check"><Check /></span><SectionLabel>SEU PRÓXIMO PASSO</SectionLabel><h3>Vamos conectar sua marca ao próximo nível.</h3><p>Seu diagnóstico está pronto. Converse com a equipe Nexo para encontrar o melhor caminho para o seu negócio.</p><a href="#contato" className="light-button">Conversar com a Nexo <ArrowUpRight size={16} /></a><button className="restart-button" onClick={restart}>Refazer diagnóstico</button></div> : <>
        <div className="question-meta"><SectionLabel>PERGUNTA {step + 1} DE 3</SectionLabel><span className="step-count">0{step + 1}<i> / 03</i></span></div>
        <h3>{questions[step].question}</h3>
        <div className="answer-list">{questions[step].options.map(([title, detail], index) => <button className={answer === index ? 'answer-option selected' : 'answer-option'} onClick={() => choose(index)} key={title}><b>{String.fromCharCode(65 + index)}</b><span>{title}<small>{detail}</small></span><ArrowUpRight className="answer-arrow" size={19} /></button>)}</div>
        {step > 0 && <button className="back-button" onClick={goBack}><ArrowLeft size={14} /> Voltar à pergunta anterior</button>}
      </>}
    </div>
  </section>
}



