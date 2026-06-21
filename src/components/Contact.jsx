import React, { useEffect, useRef, useState } from 'react'
import { content } from '../data/content'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Custom SVGs for Email, LinkedIn, GitHub
const EmailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Email icon">
    <title>Email icon</title>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const LinkedInIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="LinkedIn icon">
    <title>LinkedIn icon</title>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const GitHubIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="GitHub icon">
    <title>GitHub icon</title>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

export default function Contact() {
  const containerRef = useRef(null)
  const leftColRef = useRef(null)
  const rightColRef = useRef(null)

  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })

  // Field validation logic
  const validateField = (name, value) => {
    let error = ''
    if (name === 'name' && !value.trim()) {
      error = 'Name is required'
    } else if (name === 'email') {
      if (!value.trim()) {
        error = 'Email is required'
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        error = 'Invalid email format'
      }
    } else if (name === 'message' && !value.trim()) {
      error = 'Message is required'
    }
    setErrors(prev => ({ ...prev, [name]: error }))
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    validateField(name, value)
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    validateField(name, value)
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade-up transitions triggered when scrolled into view
      gsap.fromTo(leftColRef.current,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            toggleActions: "play none none none"
          }
        }
      )

      gsap.fromTo(rightColRef.current,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            toggleActions: "play none none none"
          }
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={containerRef} className="container" style={{ padding: '6rem 1.5rem 8rem 1.5rem' }}>
      <div className="contact-grid">
        {/* Left Column - Direct Links */}
        <div ref={leftColRef} className="contact-left">
          <span 
            style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent-primary)',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontSize: '0.9rem',
              display: 'inline-block',
              marginBottom: '0.5rem',
              transition: 'color var(--transition-normal)'
            }}
          >
            04 / INTERCOM
          </span>

          <h2 
            style={{ 
              fontSize: 'calc(2.2rem + 1vw)', 
              margin: '0 0 1rem 0',
              color: 'var(--text-primary)',
              transition: 'color var(--transition-normal)'
            }}
          >
            Send a Signal
          </h2>

          <p 
            style={{ 
              fontSize: '1.1rem', 
              lineHeight: '1.65', 
              color: 'var(--text-primary)', 
              opacity: 0.8,
              maxWidth: '480px',
              margin: '0 0 2rem 0'
            }}
          >
            Need a secure API built, systems threat-modeled, or just want to collaborate? Use the communicator node below or drop a secure message in the form receiver. I'll get back to you as soon as my Spidey-sense picks it up.
          </p>

          <div className="communicator-container">
            {/* Email link */}
            <div className="communicator-row">
              <a 
                href={`mailto:${content.personalInfo.email}`} 
                className="communicator-btn"
                title="Send Email"
                aria-label={`Send secure email to ${content.personalInfo.email}`}
              >
                <EmailIcon />
              </a>
              <div className="communicator-label">
                <span style={{ display: 'block', fontSize: '0.75rem', opacity: 0.65 }}>SECURE MAIL</span>
                <span style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>{content.personalInfo.email}</span>
              </div>
            </div>

            {/* LinkedIn link */}
            <div className="communicator-row">
              <a 
                href={content.personalInfo.socials.find(s => s.name === 'LinkedIn')?.url || 'https://linkedin.com'} 
                target="_blank" 
                rel="noreferrer" 
                className="communicator-btn"
                title="LinkedIn Profile"
                aria-label="View Kunal Sharma's LinkedIn Profile"
              >
                <LinkedInIcon />
              </a>
              <div className="communicator-label">
                <span style={{ display: 'block', fontSize: '0.75rem', opacity: 0.65 }}>LINKEDIN LINK</span>
                <span style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>kunal-sharma-api</span>
              </div>
            </div>

            {/* GitHub link */}
            <div className="communicator-row">
              <a 
                href={content.personalInfo.socials.find(s => s.name === 'GitHub')?.url || 'https://github.com'} 
                target="_blank" 
                rel="noreferrer" 
                className="communicator-btn"
                title="GitHub Repositories"
                aria-label="View Kunal Sharma's GitHub Profile"
              >
                <GitHubIcon />
              </a>
              <div className="communicator-label">
                <span style={{ display: 'block', fontSize: '0.75rem', opacity: 0.65 }}>GITHUB PROFILE</span>
                <span style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>SPIDEY777</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div ref={rightColRef}>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            {/* Name input */}
            <div className="form-group">
              <label className="form-label" htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                placeholder="Peter Parker"
                className={`form-input ${errors.name ? 'input-error' : ''}`}
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.name && <span className="form-error-msg">{errors.name}</span>}
            </div>

            {/* Email input */}
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="peter@parker.org"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.email && <span className="form-error-msg">{errors.email}</span>}
            </div>

            {/* Message textarea */}
            <div className="form-group">
              <label className="form-label" htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5"
                placeholder="Type your encrypted transmission here..."
                className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.message && <span className="form-error-msg">{errors.message}</span>}
            </div>

            {/* Submit wrapper with custom tooltip */}
            <div className="tooltip-wrapper" style={{ marginTop: 'var(--spacing-sm)' }}>
              <span className="tooltip-text">Coming soon</span>
              <button 
                type="button" 
                className="submit-btn"
                disabled
              >
                Send Transmission
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
