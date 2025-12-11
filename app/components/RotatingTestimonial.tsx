'use client'

import { useEffect, useState } from 'react'

export default function RotatingTestimonial() {
  const testimonial = {
    text: "BestChoice absolutely crushed it. I didn't lift a finger—my profiles just grew. Friends, family and clients started noticing. Set it and forget it? More like set it and watch it soar.",
    author: "Adedoyin Omotara",
    role: "Founder & Coach"
  }

  const [currentText, setCurrentText] = useState('')
  const [currentAuthor, setCurrentAuthor] = useState('')
  const [currentRole, setCurrentRole] = useState('')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        setCurrentText(testimonial.text)
        setCurrentAuthor(testimonial.author)
        setCurrentRole(testimonial.role)
        setIsVisible(true)
      }, 300)
    }, 7000)

    // Initial load
    setCurrentText(testimonial.text)
    setCurrentAuthor(testimonial.author)
    setCurrentRole(testimonial.role)
    setIsVisible(true)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="glass-card p-8 rounded-lg text-center">
      <div className={`transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <p className="text-lg italic mb-6 text-gray-700 dark:text-gray-300">
          "{currentText}"
        </p>
        <div className="text-accent font-semibold">{currentAuthor}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{currentRole}</div>
      </div>
    </div>
  )
}