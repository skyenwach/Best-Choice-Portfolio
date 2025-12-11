'use client'

import { useEffect, useState, useRef } from 'react'
import DarkModeToggle from './components/DarkModeToggle'
import AnimatedCounters from './components/AnimatedCounters'
import RotatingTestimonial from './components/RotatingTestimonial'
import ContactForm from './components/ContactForm'

export default function Home() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-primary">Olukoju BestChoice</div>
            <DarkModeToggle />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/hero.webp" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay"></div>
        </div>
        
        {/* Floating Shapes */}
        <div className="absolute inset-0 pointer-events-none">
          <img src="/images/shapes/shape1.webp" alt="" className="absolute top-20 left-10 w-32 h-32 floating-shape opacity-30" />
          <img src="/images/shapes/shape2.webp" alt="" className="absolute top-40 right-20 w-24 h-24 floating-shape opacity-25" style={{animationDelay: '-2s'}} />
          <img src="/images/shapes/shape3.webp" alt="" className="absolute bottom-40 left-1/4 w-40 h-40 floating-shape opacity-20" style={{animationDelay: '-4s'}} />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            I turn scrolls into sales.
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Olukoju BestChoice | Social Media Strategist | Mass-Comm BSc
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="bg-accent text-primary px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-colors inline-block"
            >
              Let's talk growth →
            </a>
            <a 
              href="https://drive.google.com/file/d/1ZU6VhNzuEutGrdsEnox_J-uP146i8pM_/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border-2 border-accent text-accent px-8 py-4 rounded-lg font-semibold hover:bg-accent hover:text-primary transition-colors inline-block"
            >
              Download CV ↓
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-primary">
              Clarity, creativity, consistency—on every feed.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              I build social machines that run while you sleep: data-driven strategies, thumb-stopping creatives, and community conversations that convert. From beauty counters to real-estate listings, food platters to podcast mics, I've helped founders reclaim their time and amplify their voice without sounding like everyone else. Your page grows, your inbox dings, and you stay focused on the bigger picture.
            </p>
          </div>
          <div className="relative">
            <div className="glass-card p-6 max-w-md mx-auto">
              <img 
                src="/images/profile.webp" 
                alt="Olukoju BestChoice" 
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Competencies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary">Core Competencies</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Paid Social & Campaign Management", image: "/images/competencies/paid-social.webp" },
            { title: "Content Strategy & Editorial Planning", image: "/images/competencies/content-strategy.webp" },
            { title: "Brand Messaging & Audience Engagement", image: "/images/competencies/brand-messaging.webp" },
            { title: "Creative Copywriting + Visual Storytelling", image: "/images/competencies/copywriting.webp" },
            { title: "Analytics & Performance Optimisation", image: "/images/competencies/analytics.webp" }
          ].map((competency, index) => (
            <div key={index} className="relative group overflow-hidden rounded-lg h-64">
              <img 
                src={competency.image} 
                alt={competency.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 competency-overlay"></div>
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <h3 className="text-xl font-bold text-white text-center">{competency.title}</h3>
              </div>
              <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 group-hover:gold-glow transition-all duration-300 rounded-lg"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Results */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary">Selected Results</h2>
        <AnimatedCounters />
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <RotatingTestimonial />
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary">Services</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Done-For-You Management",
              icon: "🎯",
              bullets: ["Content creation & scheduling", "Community management", "Performance tracking", "Monthly reporting"]
            },
            {
              title: "Launch Campaigns",
              icon: "🚀",
              bullets: ["Campaign strategy", "Creative development", "Ad optimization", "Launch support"]
            },
            {
              title: "Content Sprints",
              icon: "⚡",
              bullets: ["30-day content calendar", "Visual asset creation", "Copywriting", "Hashtag research"]
            },
            {
              title: "Ad Audit & Optimisation",
              icon: "📊",
              bullets: ["Performance analysis", "Audience insights", "Creative recommendations", "ROI optimization"]
            }
          ].map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <span className="text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">{service.title}</h3>
              <ul className="space-y-2">
                {service.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span className="text-gray-600 dark:text-gray-300">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary">Process</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              step: "1", 
              title: "Discover", 
              desc: "audit, benchmarks, voice workshop",
              week: "Week 1"
            },
            { 
              step: "2", 
              title: "Deploy", 
              desc: "calendar, creatives, automations live",
              week: "Week 2"
            },
            { 
              step: "3", 
              title: "Dominate", 
              desc: "weekly data loops, A/B tests, scaling",
              week: "Ongoing"
            }
          ].map((process, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-accent text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {process.step}
              </div>
              <h3 className="text-2xl font-bold mb-2 text-primary">{process.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">{process.desc}</p>
              <span className="text-sm text-accent font-semibold">{process.week}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-primary">Ready to hand over the hashtags?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Book a free 20-minute strategy call… even if we never work together.
          </p>
        </div>
        <ContactForm />
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg mb-4">Clarity-driven socials for beauty, food, real-estate & personal brands.</p>
          <p className="mb-4">
            +234 811 775 6100 | sunshinesocialss@gmail.com | @thesunshinesocials_
          </p>
          <a 
            href="https://drive.google.com/file/d/1ZU6VhNzuEutGrdsEnox_J-uP146i8pM_/view?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-accent hover:text-accent/80 transition-colors inline-block mb-4"
          >
            Download CV
          </a>
          <p className="text-sm text-gray-400">
            © 2025 Olukoju BestChoice. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}