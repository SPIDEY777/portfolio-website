import React, { useEffect, useRef } from 'react'
import { content } from '../data/content'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Custom Brand SVG Icons Component
const SkillIcon = ({ name }) => {
  const baseSvgProps = {
    width: "28",
    height: "28",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }

  switch (name) {
    case 'Java':
      return (
        <svg {...baseSvgProps}>
          {/* Coffee cup silhouette with steam */}
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
          <path d="M6 2c0 2-2 3-2 5M10 2c0 2-2 3-2 5M14 2c0 2-2 3-2 5" />
        </svg>
      )
    case 'Python':
      return (
        <svg {...baseSvgProps} viewBox="0 0 24 24" fill="currentColor" stroke="none">
          {/* Two interlocking snakes shape */}
          <path d="M12.016 0c-2.738 0-2.57 1.188-2.57 1.188l.006 1.229h2.613v.373H8.384S6.29 2.584 6.29 5.378c0 2.793 1.83 2.684 1.83 2.684h1.092V6.52c0-1.258 1.077-2.392 2.336-2.392h2.607V1.52C14.156.262 12.873 0 12.016 0zm-2.128 1.127a.493.493 0 1 1 0 .986.493.493 0 0 1 0-.986zM8.17 8.358c-1.259 0-2.393 1.078-2.393 2.337v2.607h2.61v-2.61h2.612v.373H8.386s-2.094-.207-2.094 2.587c0 2.794 1.83 2.685 1.83 2.685h1.092v-1.542c0-1.26 1.077-2.393 2.336-2.393h2.607v2.61h-2.61v.373h2.61s2.094-.207 2.094 2.587c0 2.794-1.83 2.685-1.83 2.685h-1.092V22.48c0 1.258-1.077 2.392-2.336 2.392h-2.607V20.15h2.61c1.259 0 2.393-1.078 2.393-2.337v-2.607h-2.61v2.61H9.878v-.373h2.613s2.094.207 2.094-2.587c0-2.794-1.83-2.685-1.83-2.685H11.66V13.72c0 1.259-1.077 2.393-2.336 2.393H6.717V13.5h2.61v-.373H6.717s-2.094.207-2.094-2.587c0-2.794 1.83-2.685 1.83-2.685h1.717V8.358zm3.96 13.388a.493.493 0 1 1 0-.986.493.493 0 0 1 0 .986z"/>
        </svg>
      )
    case 'C':
      return (
        <svg {...baseSvgProps}>
          {/* A big C block icon */}
          <path d="M18 16a6 6 0 1 1 0-8" />
          <path d="M12 12h8" />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg {...baseSvgProps}>
          {/* JS square */}
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M15 15h2a1 1 0 0 0 1-1V9M10 15h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-2a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h2" />
        </svg>
      )
    case 'SpringBoot':
      return (
        <svg {...baseSvgProps}>
          {/* Leaf with central stem */}
          <path d="M2 22c5-5 15-5 18-18-13 3-13 13-18 18z" />
          <path d="M9 15c3-3 6-3 9-6" />
        </svg>
      )
    case 'SpringSecurity':
      return (
        <svg {...baseSvgProps}>
          {/* Shield protecting leaf */}
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8a2.5 2.5 0 0 1 2.5 2.5c0 1.5-1.5 2.5-2.5 3.5-1-1-2.5-2-2.5-3.5A2.5 2.5 0 0 1 12 8z" />
        </svg>
      )
    case 'Jwt':
      return (
        <svg {...baseSvgProps}>
          {/* Token key badge */}
          <circle cx="12" cy="12" r="10" />
          <path d="M12 7v5l3 3" />
          <path d="M8 12h8" />
        </svg>
      )
    case 'Hibernate':
      return (
        <svg {...baseSvgProps}>
          {/* Layered database network */}
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      )
    case 'Postgresql':
      return (
        <svg {...baseSvgProps}>
          {/* Elephant outline head/database */}
          <path d="M12 2a9 9 0 0 0-9 9c0 4.14 2.8 7.62 6.6 8.65L12 22l2.4-2.35C18.2 18.62 21 15.14 21 11a9 9 0 0 0-9-9z" />
          <path d="M8 10h8" />
          <path d="M9 13h6" />
        </svg>
      )
    case 'Maven':
      return (
        <svg {...baseSvgProps}>
          {/* Feather/Wings shape */}
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5l6.74-6.76z" />
          <path d="M16 8L8 16" />
          <path d="M17 12H9" />
        </svg>
      )
    case 'Docker':
      return (
        <svg {...baseSvgProps}>
          {/* Whale container ship shape */}
          <rect x="4" y="6" width="4" height="3" rx="1" />
          <rect x="10" y="6" width="4" height="3" rx="1" />
          <rect x="16" y="6" width="4" height="3" rx="1" />
          <path d="M2 14c2 3 5 4 8 4h8c4 0 5-2 5-4v-1H1v1z" />
        </svg>
      )
    case 'Git':
      return (
        <svg {...baseSvgProps}>
          {/* Branch node layout */}
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 15V9a4 4 0 0 0-4-4H9" />
          <path d="M6 9v6" />
        </svg>
      )
    case 'Github':
      return (
        <svg {...baseSvgProps}>
          {/* Octocat outline */}
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      )
    case 'Linux':
      return (
        <svg {...baseSvgProps}>
          {/* Penguin shape or computer server */}
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M12 18h.01" />
          <path d="M4 14h16" />
          <path d="M8 6h8" />
        </svg>
      )
    case 'Postman':
      return (
        <svg {...baseSvgProps}>
          {/* Flying rocket ship */}
          <path d="M4.5 16.5c-1.5 1.5-2.5 3.5-2.5 5.5C4 22 6 21 7.5 19.5" />
          <path d="M12 2C6.5 2 2 6.5 2 12c0 1.5.5 3 1.5 4.5L9 9l7.5 7.5c1.5 1 3 1.5 4.5 1.5 5.5 0 10-4.5 10-10 0-3-1.5-5.5-3.5-7.5L12 2z" />
        </svg>
      )
    case 'Intellij':
      return (
        <svg {...baseSvgProps}>
          {/* Styled IJ brackets logo */}
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M8 8v8M12 8h4M14 12v4" />
        </svg>
      )
    default:
      return (
        <svg {...baseSvgProps}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      )
  }
}

// Paint Splatter Decal SVG for Miles Theme
const PaintSplatterDecal = () => (
  <svg 
    viewBox="0 0 100 100" 
    fill="currentColor"
    className="paint-splatter-decal"
  >
    <path d="M50 20 C45 35 25 30 20 45 C15 60 35 55 40 70 C45 85 65 75 70 60 C75 45 60 35 50 20 Z" />
    <circle cx="20" cy="20" r="5" />
    <circle cx="80" cy="70" r="4" />
    <circle cx="35" cy="75" r="3" />
    <circle cx="65" cy="25" r="3" />
  </svg>
)

export default function Skills() {
  const containerRef = useRef(null)

  useEffect(() => {
    // Scope the animation timeline using GSAP context
    const ctx = gsap.context(() => {
      // Stagger card entries as the section triggers ScrollTrigger
      gsap.fromTo(".skill-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08, // 80ms stagger delay between cards
          ease: "power2.out",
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
    <section id="skills" ref={containerRef} className="container" style={{ padding: '6rem 1.5rem' }}>
      {/* Turbulence liquid filter for Symbiote suit melting effect */}
      <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}>
        <defs>
          <filter id="symbiote-melt">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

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
        02 / SKILL MATRIX
      </span>
      
      <h2 
        style={{ 
          fontSize: 'calc(2.2rem + 1vw)', 
          marginBottom: '4rem',
          color: 'var(--text-primary)',
          transition: 'color var(--transition-normal)'
        }}
      >
        Powers & Abilities
      </h2>

      {/* Render grouped skills */}
      {content.skillsData.map((categoryGroup, groupIdx) => (
        <div key={groupIdx} className="skills-category-group">
          <h3 className="skills-category-title">
            {categoryGroup.category}
          </h3>

          <div className="skills-grid">
            {categoryGroup.items.map((skill, skillIdx) => (
              <div key={skillIdx} className="skill-card">
                {/* Paint Splatter (Active only in Miles hover) */}
                <PaintSplatterDecal />

                <div className="skill-card-header">
                  <span className="skill-card-icon">
                    <SkillIcon name={skill.icon} />
                  </span>
                  <h4 className="skill-card-name">{skill.name}</h4>
                </div>

                {/* Proficiency Visual Bar */}
                <div className="skill-proficiency-wrapper">
                  <div 
                    className="skill-proficiency-fill"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
