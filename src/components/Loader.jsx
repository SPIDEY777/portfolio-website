import React, { useEffect, useState } from 'react'

export default function Loader() {
  const [visible, setVisible] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Start fading out after the draw animation is complete (1.4 seconds)
    const fadeTimer = setTimeout(() => {
      setFadeOut(true)
    }, 1500)

    // Complete the unmounting once the 500ms fade transition finishes
    const unmountTimer = setTimeout(() => {
      setVisible(false)
    }, 2000)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(unmountTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`loader-overlay ${fadeOut ? 'fade-out' : ''}`}>
      <svg 
        width="140" 
        height="140" 
        viewBox="0 0 100 100" 
        fill="none" 
        stroke="var(--accent-primary)" 
        strokeWidth="2.5" 
        strokeLinecap="round"
        style={{ filter: 'drop-shadow(0 0 8px var(--accent-primary))' }}
      >
        {/* Body & Head */}
        <circle cx="50" cy="40" r="5" className="draw-path" />
        <circle cx="50" cy="54" r="8" className="draw-path" />
        
        {/* Left Legs */}
        <path d="M47 38 C32 30, 26 42, 22 56" className="draw-path" />
        <path d="M45 46 C28 42, 24 54, 20 68" className="draw-path" />
        <path d="M45 54 C26 56, 22 68, 20 80" className="draw-path" />
        <path d="M47 62 C32 72, 28 80, 26 88" className="draw-path" />
        
        {/* Right Legs */}
        <path d="M53 38 C68 30, 74 42, 78 56" className="draw-path" />
        <path d="M55 46 C72 42, 76 54, 80 68" className="draw-path" />
        <path d="M55 54 C74 56, 78 68, 80 80" className="draw-path" />
        <path d="M53 62 C68 72, 72 80, 74 88" className="draw-path" />
      </svg>
    </div>
  )
}
