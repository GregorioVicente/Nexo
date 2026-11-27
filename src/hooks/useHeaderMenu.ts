import { useState } from 'react'

export function useHeaderMenu() {
  const [open, setOpen] = useState(false)

  return {
    open,
    toggle: () => setOpen((current) => !current),
    close: () => setOpen(false),
  }
}
