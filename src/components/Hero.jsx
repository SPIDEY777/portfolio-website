import React, { useState, useEffect } from 'react'

export default function Hero() {
  const name = "Kunal Sharma"
  const taglines = [
    "Backend Engineer",
    "Security Systems",
    "API Architect",
    "Your Friendly Neighbourhood Developer"
  ]

  // Typewriter effect state
  const [currentWordIdx, setCurrentWordIdx] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [speed, setSpeed] = useState(100)

  useEffect(() => {
    let timer
    const currentFullWord = taglines[currentWordIdx]

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        const nextText = currentFullWord.substring(0, currentText.length + 1)
        setCurrentText(nextText)
        setSpeed(100) // regular typing speed

        if (nextText === currentFullWord) {
          setSpeed(2000) // Pause at the end of word
          setIsDeleting(true)
        }
      } else {
        // Deleting
        const nextText = currentFullWord.substring(0, currentText.length - 1)
        setCurrentText(nextText)
        setSpeed(50) // faster delete speed

        if (nextText === "") {
          setIsDeleting(false)
          setCurrentWordIdx((prev) => (prev + 1) % taglines.length)
          setSpeed(500) // pause before typing the next word
        }
      }
    }

    timer = setTimeout(handleType, speed)
    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentWordIdx, speed])

  const handleScrollDown = (e) => {
    e.preventDefault()
    // Scroll past the hero section
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    })
  }

  return (
    <section className="hero-section">
      {/* Background Gradient Overlay for Readability */}
      <div className="hero-overlay" />

      {/* Hero Content */}
      <div className="hero-content">
        <h1 className="hero-name">
          {name}
        </h1>
        <div className="hero-tagline">
          <span>{currentText}</span>
          <span className="typewriter-cursor" />
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a href="#about" className="scroll-down-indicator" onClick={handleScrollDown}>
        <span>Explore</span>
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </a>
    </section>
  )
}
