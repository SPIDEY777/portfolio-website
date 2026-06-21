import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const { universe } = useTheme()
  const cursorRef = useRef(null)
  const [isTouchDevice, setIsTouchDevice] = useState(true)

  useEffect(() => {
    // Detect if pointer device is touch-based (coarse)
    const touchCheck = window.matchMedia('(pointer: coarse)').matches
    setIsTouchDevice(touchCheck)

    if (touchCheck) return

    const cursor = cursorRef.current
    let lastTrailTime = 0
    const trailThrottle = 30 // ms between spawning trail elements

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
      const { clientX, clientY } = e
      
      // Instantly position the primary cursor using GSAP
      gsap.to(cursor, {
        x: clientX,
        y: clientY,
        duration: 0.08,
        ease: 'power2.out'
      })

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
        cursor.classList.add('hovering')
      } else {
        cursor.classList.remove('hovering')
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseover', onMouseOver)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
    }
  }, [universe])

  if (isTouchDevice) return null

  return (
    <div 
      className="custom-cursor" 
      ref={cursorRef} 
    />
  )
}
