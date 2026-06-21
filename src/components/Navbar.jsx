import React, { useEffect, useState } from 'react'

const SpiderLogo = () => (
  <svg 
    width="22" 
    height="22" 
    viewBox="0 0 100 100" 
    fill="currentColor"
    style={{ transition: 'color var(--transition-normal)' }}
    role="img"
    aria-label="Spider Logo"
  >
    <title>Spider Logo</title>
    {/* Body / Head */}
    <circle cx="50" cy="40" r="6" />
    <circle cx="50" cy="54" r="9" />
    
    {/* Left Legs */}
    <path d="M46 38 C30 28, 24 40, 20 54" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M44 46 C26 40, 22 52, 18 66" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M44 54 C24 54, 20 66, 18 78" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M46 62 C30 70, 26 78, 24 86" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    
    {/* Right Legs */}
    <path d="M54 38 C70 28, 76 40, 80 54" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M56 46 C74 40, 78 52, 82 66" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M56 54 C76 54, 80 66, 82 78" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M54 62 C70 70, 76 78, 78 86" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
  </svg>
)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Track window scroll coordinates to apply blur/transparency
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Smooth scroll handler
  const handleNavClick = (e, id) => {
    e.preventDefault()
    const target = document.querySelector(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navItems = [
    { label: 'About', id: '#about' },
    { label: 'Powers', id: '#skills' },
    { label: 'Projects', id: '#projects' },
    { label: 'Contact', id: '#contact' }
  ]

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <nav style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center' }} aria-label="Main Navigation">
        <a href="#hero" className="nav-logo" onClick={(e) => handleNavClick(e, '#hero')} aria-label="Kunal Sharma Home">
          <SpiderLogo />
          <span>KUNAL SHARMA</span>
        </a>

        {/* Desktop Links */}
        <ul className="nav-links">
          {navItems.map((item, index) => (
            <li key={index}>
              <a 
                href={item.id} 
                className="nav-link"
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Button */}
        <button 
          className={`hamburger ${isMenuOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Mobile Drawer Overlay */}
        <div 
          className={`nav-mobile-overlay ${isMenuOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
        />

        {/* Mobile Sidebar Menu */}
        <div 
          className={`nav-mobile-menu ${isMenuOpen ? 'open' : ''}`}
          role="navigation" 
          aria-label="Mobile Navigation"
          aria-hidden={!isMenuOpen}
        >
          {navItems.map((item, index) => (
            <a 
              key={index} 
              href={item.id} 
              className="nav-link"
              style={{ fontSize: '1.2rem' }}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
