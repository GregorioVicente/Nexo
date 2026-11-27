import { useState } from 'react'
import { questions } from '../data'

export function useDiagnosis() {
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

  const goBack = () => {
    setStep((current) => Math.max(0, current - 1))
    setAnswer(null)
  }

  const restart = () => {
    setComplete(false)
    setStep(0)
    setAnswer(null)
  }

  return { step, answer, complete, choose, goBack, restart }
}
