import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

// Web-like bullet SVG
const WebBulletIcon = () => (
  <svg 
    width="18" 
    height="18" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className="checklist-bullet"
  >
    {/* Radiating strands */}
    <path d="M12 2v20" />
    <path d="M2 12h20" />
    <path d="M4.93 4.93l14.14 14.14" />
    <path d="M19.07 4.93L4.93 19.07" />
    
    {/* Inner ring */}
    <path d="M12 8a4 4 0 0 1 2.83 1.17A4 4 0 0 1 16 12a4 4 0 0 1-1.17 2.83A4 4 0 0 1 12 16a4 4 0 0 1-2.83-1.17A4 4 0 0 1 8 12a4 4 0 0 1 1.17-2.83A4 4 0 0 1 12 8" />
    
    {/* Middle ring */}
    <path d="M12 5a7 7 0 0 1 4.95 2.05A7 7 0 0 1 19 12a7 7 0 0 1-2.05 4.95A7 7 0 0 1 12 19a7 7 0 0 1-4.95-2.05A7 7 0 0 1 5 12a7 7 0 0 1 2.05-4.95A7 7 0 0 1 12 5" />
  </svg>
)

export default function About() {
  const sectionRef = useRef(null)
  const leftColRef = useRef(null)
  const rightColRef = useRef(null)

  const bioText = "Backend Engineer with deep expertise in Java and Spring Boot, focused on building secure, scalable, production-ready API-driven systems. Specializes in building modern containerized microservices and hardening APIs against complex vulnerabilities. Driven by the mission of engineering systems that are secure by design and robust by default."

  const focusAreas = [
    "High-Performance REST & gRPC API Design",
    "Secure Microservices & Cloud-Native Architecture",
    "Threat Modeling, Cryptography & Authentication (OAuth2, JWT)",
    "Enterprise Systems Engineering (Java, Spring Boot, SQL/NoSQL)",
    "Real-time Threat Intelligence & Security Automation"
  ]

  const openToBadges = [
    "Backend Engineering",
    "Java Developer Roles",
    "Cybersecurity Engineering",
    "Internships"
  ]

  useEffect(() => {
    // Scope the animation timeline using GSAP context
    const ctx = gsap.context(() => {
      // Fade-up transitions triggered when scrolled into view
      gsap.fromTo(leftColRef.current,
        { opacity: 0, y: 55 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%", // starts animation when the top of the section hits 78% of the viewport height
            toggleActions: "play none none none"
          }
        }
      )

      gsap.fromTo(rightColRef.current,
        { opacity: 0, y: 55 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.25, // offset slightly for staggered aesthetic
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play none none none"
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert() // clean up ScrollTrigger bindings on unmount
  }, [])

  return (
    <section id="about" ref={sectionRef} className="container" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
      <div className="about-grid" style={{ width: '100%' }}>
        {/* Left Column - Text Details */}
        <div ref={leftColRef} className="about-left">
          <span 
            style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent-primary)',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontSize: '0.9rem',
              display: 'inline-block',
              transition: 'color var(--transition-normal)'
            }}
          >
            01 / WHO I AM
          </span>
          <h2 
            style={{ 
              fontSize: 'calc(2.2rem + 1vw)', 
              margin: 0,
              color: 'var(--text-primary)',
              transition: 'color var(--transition-normal)'
            }}
          >
            Behind the Mask
          </h2>
          <p 
            style={{ 
              fontSize: '1.1rem', 
              lineHeight: '1.7', 
              color: 'var(--text-primary)', 
              opacity: 0.85,
              margin: 'var(--spacing-sm) 0'
            }}
          >
            {bioText}
          </p>

          {/* Focus Areas Checklist */}
          <div>
            <h3 
              style={{ 
                fontFamily: 'var(--font-mono)', 
                fontSize: '0.95rem', 
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: 'var(--accent-primary)',
                transition: 'color var(--transition-normal)',
                marginBottom: 'var(--spacing-sm)'
              }}
            >
              Focus Areas
            </h3>
            <ul className="focus-checklist">
              {focusAreas.map((area, idx) => (
                <li key={idx} className="focus-checklist-item">
                  <WebBulletIcon />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Open To Badges */}
          <div className="badges-container">
            <span className="badges-title">Open To Opportunities</span>
            <div className="badges-row">
              {openToBadges.map((badge, idx) => (
                <span key={idx} className="badge-pill">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Visual Spidey Logo & Glow */}
        <div ref={rightColRef} className="about-right">
          {/* Faint radial glow background (universe responsive) */}
          <div className="glow-backdrop" />

          {/* Pulsing SVG spider silhouette */}
          <svg 
            width="220" 
            height="220" 
            viewBox="0 0 100 100" 
            className="pulsing-spider"
          >
            {/* Head and body */}
            <circle cx="50" cy="40" r="5" fill="currentColor" />
            <circle cx="50" cy="54" r="8" fill="currentColor" />
            
            {/* Left Legs */}
            <path d="M47 38 C32 30, 26 42, 22 56" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M45 46 C28 42, 24 54, 20 68" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M45 54 C26 56, 22 68, 20 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M47 62 C32 72, 28 80, 26 88" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            
            {/* Right Legs */}
            <path d="M53 38 C68 30, 74 42, 78 56" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M55 46 C72 42, 76 54, 80 68" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M55 54 C74 56, 78 68, 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M53 62 C68 72, 72 80, 74 88" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

            {/* Pinchers / Mandibles */}
            <path d="M48 34 C47 31, 45 29, 45 27" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M52 34 C53 31, 55 29, 55 27" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}
