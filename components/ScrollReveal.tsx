'use client'

import { useEffect, useRef, useState } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  /** Reveal as soon as mounted instead of waiting for scroll (for above-the-fold content). */
  immediate?: boolean
}

export default function ScrollReveal({ children, delay = 0, className, immediate = false }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (immediate) {
      const t = setTimeout(() => setVisible(true), delay)
      return () => clearTimeout(t)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay, immediate])

  return (
    <div ref={ref} className={`reveal ${className ?? ''}`} data-visible={visible}>
      {children}
    </div>
  )
}
