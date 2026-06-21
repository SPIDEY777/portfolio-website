import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [universe, setUniverse] = useState('classic')
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    // Apply initial data-universe to documentElement
    document.documentElement.setAttribute('data-universe', universe)
  }, [universe])

  const switchUniverse = (newUniverse) => {
    if (newUniverse === universe || isGlitching) return

    setIsGlitching(true)

    // Wait for the 400ms glitch animation before changing the theme and removing the overlay
    setTimeout(() => {
      setUniverse(newUniverse)
      setIsGlitching(false)
    }, 400)
  }

  return (
    <ThemeContext.Provider value={{ universe, switchUniverse, isGlitching }}>
      {children}
      {isGlitching && <div className="glitch-overlay" />}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
