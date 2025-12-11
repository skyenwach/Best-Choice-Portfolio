'use client'

import { useEffect, useRef } from 'react'

export default function AnimatedCounters() {
  const countersRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gsap && (window as any).ScrollTrigger) {
      const gsap = (window as any).gsap
      const ScrollTrigger = (window as any).ScrollTrigger
      
      gsap.registerPlugin(ScrollTrigger)

      const counters = [
        { element: '.counter-accounts', target: 9, suffix: '' },
        { element: '.counter-reach', target: 47, suffix: '%' },
        { element: '.counter-roas', target: 3.2, suffix: '×', decimals: 1 },
        { element: '.counter-launches', target: 0, suffix: '', prefix: '0 ' }
      ]

      const ctx = gsap.context(() => {
        counters.forEach(counter => {
          const element = document.querySelector(counter.element)
          if (element) {
            gsap.fromTo(element, 
              { innerHTML: 0 },
              {
                innerHTML: counter.target,
                duration: 2,
                ease: "power2.out",
                snap: counter.decimals ? { innerHTML: 0.1 } : { innerHTML: 1 },
                scrollTrigger: {
                  trigger: countersRef.current,
                  start: "top 80%",
                  toggleActions: "play none none none"
                },
                onUpdate: function() {
                  const value = this.targets()[0].innerHTML
                  const numValue = parseFloat(value)
                  if (!isNaN(numValue)) {
                    const prefix = counter.prefix || ''
                    const suffix = counter.suffix || ''
                    const decimals = counter.decimals || 0
                    this.targets()[0].innerHTML = prefix + numValue.toFixed(decimals) + suffix
                  }
                }
              }
            )
          }
        })
      }, countersRef)

      return () => ctx.revert()
    }
  }, [])

  return (
    <div ref={countersRef} className="grid md:grid-cols-4 gap-8 text-center">
      <div className="glass-card p-8 rounded-lg">
        <div className="counter-accounts text-4xl font-bold text-accent mb-2">0</div>
        <p className="text-gray-600 dark:text-gray-300">active accounts managed end-to-end</p>
      </div>
      <div className="glass-card p-8 rounded-lg">
        <div className="counter-reach text-4xl font-bold text-accent mb-2">0%</div>
        <p className="text-gray-600 dark:text-gray-300">average increase in qualified reach (last 6 mo)</p>
      </div>
      <div className="glass-card p-8 rounded-lg">
        <div className="counter-roas text-4xl font-bold text-accent mb-2">0×</div>
        <p className="text-gray-600 dark:text-gray-300">ROAS across paid campaigns</p>
      </div>
      <div className="glass-card p-8 rounded-lg">
        <div className="counter-launches text-4xl font-bold text-accent mb-2">0 missed</div>
        <p className="text-gray-600 dark:text-gray-300">launch days in 24 months</p>
      </div>
    </div>
  )
}