import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const { universe } = useTheme()
  const cursorRef = useRef(null)
  const [isTouchDevice] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(pointer: coarse)').matches
  })

  useEffect(() => {
    if (isTouchDevice) return

    let lastTrailTime = 0
    const trailThrottle = 30 // ms between spawning trail elements

    // Track coordinates for directional rotation
    let lastX = 0
    let lastY = 0

    const colors = ["#FF2D55", "#00D4FF", "#FFD700", "#9B5DE5", "#F15BB5"]

    // Symbiote trailing smear creator
    const spawnSymbioteTrail = (x, y) => {
      const dot = document.createElement('div')
      dot.className = 'symbiote-trail-dot'
      dot.style.left = `${x}px`
      dot.style.top = `${y}px`
      document.body.appendChild(dot)

      gsap.to(dot, {
        scale: 0.1,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: () => dot.remove()
      })
    }

    // Miles paint-splatter trailing dot creator
    const spawnMilesTrail = (x, y) => {
      const dot = document.createElement('div')
      dot.className = 'miles-trail-dot'
      dot.style.left = `${x}px`
      dot.style.top = `${y}px`
      
      const randomColor = colors[Math.floor(Math.random() * colors.length)]
      dot.style.backgroundColor = randomColor
      dot.style.boxShadow = `0 0 8px ${randomColor}`

      document.body.appendChild(dot)

      gsap.to(dot, {
        scale: 0,
        rotation: Math.random() * 360,
        opacity: 0,
        duration: 0.55,
        ease: 'power1.out',
        onComplete: () => dot.remove()
      })
    }

    // Track mouse coordinates
    const onMouseMove = (e) => {
      if (!cursorRef.current) return
      const { clientX, clientY } = e

      // Compute vector for directional rotation
      const deltaX = clientX - lastX
      const deltaY = clientY - lastY

      // Avoid huge initial jump/rotation on mount
      const isFirstMove = lastX === 0 && lastY === 0
      lastX = clientX
      lastY = clientY

      // Instantly position the primary cursor using GSAP with centering translations
      gsap.to(cursorRef.current, {
        x: clientX,
        y: clientY,
        xPercent: -50,
        yPercent: -50,
        duration: 0.08,
        ease: 'power2.out'
      })

      // Rotate spider icon if in classic theme
      if (universe === 'classic' && !isFirstMove) {
        const svg = cursorRef.current.querySelector('.cursor-spider-svg')
        if (svg) {
          const distance = Math.hypot(deltaX, deltaY)
          if (distance > 1.5) {
            // Compute angle in degrees. Adding 90 degrees since SVG spider points UP
            const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90
            gsap.to(svg, {
              rotation: angle,
              duration: 0.18,
              ease: 'power1.out'
            })
          }
        }
      }

      // Generate trail elements if throttled limit reached
      const now = Date.now()
      if (now - lastTrailTime > trailThrottle) {
        if (universe === 'symbiote') {
          spawnSymbioteTrail(clientX, clientY)
          lastTrailTime = now
        } else if (universe === 'miles') {
          spawnMilesTrail(clientX, clientY)
          lastTrailTime = now
        }
      }
    }

    // Interactive hovering adjustments
    const onMouseOver = (e) => {
      if (!cursorRef.current) return
      const target = e.target
      if (
        target.closest('a') || 
        target.closest('button') || 
        target.closest('input') || 
        target.closest('textarea') || 
        target.closest('select') || 
        target.closest('.project-card-container') ||
        target.closest('[role="button"]')
      ) {
        cursorRef.current.classList.add('hovering')
      } else {
        cursorRef.current.classList.remove('hovering')
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseover', onMouseOver)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
    }
  }, [universe, isTouchDevice])

  if (isTouchDevice) return null

  return (
    <div 
      className={`custom-cursor theme-${universe}`} 
      ref={cursorRef} 
    >
      {universe === 'classic' && (
        <svg 
          viewBox="0 0 100 100" 
          fill="none"
          className="cursor-spider-svg"
        >
          {/* Body / Head */}
          <circle cx="50" cy="40" r="7" fill="var(--accent-primary)" />
          <circle cx="50" cy="56" r="11" fill="var(--accent-primary)" />
          
          {/* Left Legs */}
          <path d="M46 38 C28 26, 20 40, 16 54" stroke="var(--accent-primary)" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <path d="M44 47 C24 40, 18 52, 14 66" stroke="var(--accent-primary)" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <path d="M44 56 C22 56, 16 68, 14 80" stroke="var(--accent-primary)" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <path d="M46 65 C28 73, 22 82, 20 90" stroke="var(--accent-primary)" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          
          {/* Right Legs */}
          <path d="M54 38 C72 26, 80 40, 84 54" stroke="var(--accent-primary)" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <path d="M56 47 C76 40, 82 52, 86 66" stroke="var(--accent-primary)" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <path d="M56 56 C78 56, 84 68, 86 80" stroke="var(--accent-primary)" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <path d="M54 65 C72 73, 78 82, 80 90" stroke="var(--accent-primary)" strokeWidth="5.5" fill="none" strokeLinecap="round" />
        </svg>
      )}
    </div>
  )
}
