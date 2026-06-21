import React from 'react'
import { useTheme } from '../hooks/useTheme'

const SpiderIcon = ({ color, size = 20, label }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    style={{ transition: 'stroke 0.3s ease-in-out' }}
    role="img"
    aria-label={label}
  >
    <title>{label}</title>
    {/* Body */}
    <circle cx="12" cy="12" r="2.5" fill={color} style={{ transition: 'fill 0.3s ease-in-out' }} />
    <circle cx="12" cy="7.5" r="1.5" fill={color} style={{ transition: 'fill 0.3s ease-in-out' }} />
    
    {/* Left Legs */}
    <path d="M9.5 11C7 10 5 8 5 5" />
    <path d="M9.5 12C6.5 12.5 4.5 11.5 4.5 9" />
    <path d="M9.5 13C6.5 14.5 5 15.5 5 18" />
    <path d="M9.5 13.5C7.5 16.5 6 18.5 6 20.5" />
    
    {/* Right Legs */}
    <path d="M14.5 11C17 10 19 8 19 5" />
    <path d="M14.5 12C17.5 12.5 19.5 11.5 19.5 9" />
    <path d="M14.5 13C17.5 14.5 19 15.5 19 18" />
    <path d="M14.5 13.5C17.5 16.5 18 18.5 18 20.5" />
  </svg>
)

export default function UniverseSwitcher() {
  const { universe, switchUniverse } = useTheme()

  const switchers = [
    { id: 'classic', name: 'Classic', accent: '#C1121F', tooltip: 'Classic Earth-616 (Peter Parker)' },
    { id: 'symbiote', name: 'Symbiote', accent: '#39FF14', tooltip: 'Symbiote Suit (Venom)' },
    { id: 'miles', name: 'Miles', accent: '#FF2D55', tooltip: 'Spider-Verse Earth-1610 (Miles Morales)' }
  ]

  return (
    <div 
      className="universe-switcher"
      role="region"
      aria-label="Universe switcher"
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 9000,
        display: 'flex',
        gap: '0.75rem',
        background: 'rgba(0, 0, 0, 0.4)',
        padding: '0.5rem',
        borderRadius: '2rem',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
      }}
    >
      {switchers.map((sw) => {
        const isActive = universe === sw.id
        return (
          <button
            key={sw.id}
            onClick={() => switchUniverse(sw.id)}
            title={sw.tooltip}
            aria-label={`Switch to ${sw.name} universe theme`}
            aria-pressed={isActive}
            className="universe-btn"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
              border: isActive ? `2px solid ${sw.accent}` : '2px solid transparent',
              cursor: 'pointer',
              outline: 'none',
              transition: 'all 0.25s ease-in-out',
              boxShadow: isActive ? `0 0 12px ${sw.accent}` : 'none'
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.border = `2px solid rgba(255, 255, 255, 0.3)`
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.border = '2px solid transparent'
                e.currentTarget.style.background = 'transparent'
              }
            }}
          >
            <SpiderIcon color={sw.accent} label={`${sw.name} spider icon`} />
          </button>
        )
      })}
    </div>
  )
}
