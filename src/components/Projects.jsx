import React, { useEffect, useRef, useState } from 'react'
import { content } from '../data/content'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Simplified tech icon map for the project card fronts
const TechIcon = ({ name }) => {
  const props = {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: { opacity: 0.8 }
  }

  switch (name.toLowerCase()) {
    case 'java':
      return (
        <svg {...props}>
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
          <path d="M6 2c0 2-2 3-2 5M10 2c0 2-2 3-2 5" />
        </svg>
      )
    case 'spring boot':
    case 'spring security':
      return (
        <svg {...props}>
          <path d="M2 22c5-5 15-5 18-18-13 3-13 13-18 18z" />
        </svg>
      )
    case 'postgresql':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      )
    case 'docker':
      return (
        <svg {...props}>
          <rect x="4" y="6" width="4" height="3" rx="1" />
          <rect x="10" y="6" width="4" height="3" rx="1" />
          <path d="M2 14c2 3 5 4 8 4h8c4 0 5-2 5-4v-1H1v1z" />
        </svg>
      )
    case 'python':
      return (
        <svg {...props}>
          <path d="M12 2c-3.3 0-4 1.5-4 4v2h8V6c0-2.5-.7-4-4-4z" />
          <path d="M12 22c3.3 0 4-1.5 4-4v-2H8v2c0 2.5.7 4 4 4z" />
        </svg>
      )
    case 'linux':
      return (
        <svg {...props}>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M4 14h16" />
        </svg>
      )
    case 'javascript':
    case 'react':
      return (
        <svg {...props}>
          <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
        </svg>
      )
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      )
  }
}

function ProjectCard({ project }) {
  const [isFlipped, setIsFlipped] = useState(false)

  // Toggle card flip on tap/click
  const handleToggleFlip = (e) => {
    // If user clicked the link, don't flip the card back
    if (e.target.closest('a')) return
    setIsFlipped(!isFlipped)
  }

  const isBuilding = project.status === 'In Progress'

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setIsFlipped(!isFlipped)
    }
  }

  return (
    <div 
      className={`project-card-container ${isFlipped ? 'flipped' : ''}`}
      onClick={handleToggleFlip}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${project.name} classified briefing card. Current status: ${project.status}. Click or press enter to read details.`}
      aria-expanded={isFlipped}
    >
      <div className="project-card-inner">
        {/* FRONT: Manila Folder Dossier */}
        <div className="project-card-front">
          {/* Status Badge in corner */}
          <div className="status-badge">
            <span className={`status-badge-dot ${isBuilding ? 'pulsing' : ''}`} />
            <span>{isBuilding ? 'Building' : 'Completed'}</span>
          </div>

          {/* Dossier classified header stamp */}
          <div className="classified-stamp">
            Classified Briefing
          </div>

          {/* Project Title */}
          <div style={{ margin: '2.5rem 0 1rem 0' }}>
            <h4 
              style={{ 
                margin: 0, 
                fontSize: '1.45rem', 
                fontFamily: 'var(--font-primary)',
                fontWeight: '800',
                color: 'var(--text-primary)',
                lineHeight: '1.25',
                letterSpacing: '-0.5px'
              }}
            >
              {project.name}
            </h4>
          </div>

          {/* Tech Stack Icons list on bottom of front */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              {project.stack.slice(0, 3).map((tech, idx) => (
                <span 
                  key={idx} 
                  style={{ 
                    display: 'inline-flex', 
                    color: 'var(--accent-primary)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '4px',
                    padding: '4px'
                  }} 
                  title={tech}
                >
                  <TechIcon name={tech} />
                </span>
              ))}
              {project.stack.length > 3 && (
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', opacity: 0.65 }}>
                  +{project.stack.length - 3}
                </span>
              )}
            </div>

            {/* Tap prompt for touch/accessibility */}
            <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', opacity: 0.65 }}>
              [ CLICK TO READ ]
            </span>
          </div>
        </div>

        {/* BACK: Briefing Details */}
        <div className="project-card-back">
          <div>
            <span 
              style={{ 
                fontFamily: 'var(--font-mono)', 
                fontSize: '0.75rem', 
                color: 'var(--accent-primary)',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                fontWeight: 'bold'
              }}
            >
              Mission Objective:
            </span>
            <p 
              style={{ 
                fontSize: '0.95rem', 
                lineHeight: '1.5', 
                color: 'var(--text-primary)', 
                opacity: 0.9,
                margin: '0.5rem 0 1.5rem 0'
              }}
            >
              {project.description}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Tech badges */}
            <div className="project-tech-row">
              {project.stack.map((tech, idx) => (
                <span key={idx} className="project-tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            {/* Repo Link */}
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer" 
              className="project-repo-link"
            >
              View Repository 
              <svg 
                width="14" 
                height="14" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger card entrance animation when scrolled into view
      gsap.fromTo(".project-card-container",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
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
    <section id="projects" ref={containerRef} className="container" style={{ padding: '6rem 1.5rem 8rem 1.5rem' }}>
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
        03 / ACTIVE OPERATIONS
      </span>

      <h2 
        style={{ 
          fontSize: 'calc(2.2rem + 1vw)', 
          marginBottom: '3.5rem',
          color: 'var(--text-primary)',
          transition: 'color var(--transition-normal)'
        }}
      >
        Mission Files
      </h2>

      <div className="projects-grid">
        {content.projectsData.map((project, idx) => (
          <ProjectCard key={idx} project={project} />
        ))}
      </div>
    </section>
  )
}
