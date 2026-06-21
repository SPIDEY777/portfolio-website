import { useEffect } from 'react'
import { content } from './data/content'
import { gsap } from 'gsap'
import Particles from 'react-tsparticles'
import { loadFull } from 'tsparticles'
import { useTheme } from './hooks/useTheme'
import UniverseSwitcher from './components/UniverseSwitcher'

function App() {
  const { universe, isGlitching } = useTheme()

  // Initialize tsParticles
  const particlesInit = async (main) => {
    await loadFull(main)
  }

  // Get particle options based on the active universe
  const getParticlesOptions = () => {
    let particleColor = '#C1121F' // Classic red
    let lineColor = '#1D3557'     // Classic blue

    if (universe === 'symbiote') {
      particleColor = '#39FF14'   // Toxic green
      lineColor = '#ffffff'       // White
    } else if (universe === 'miles') {
      particleColor = '#FF2D55'   // Neon Pink
      lineColor = '#00D4FF'       // Electric Cyan
    }

    return {
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
          onHover: {
            enable: true,
            mode: "grab",
          },
          resize: true,
        },
        modes: {
          push: {
            quantity: 4,
          },
          grab: {
            distance: 140,
            links: {
              opacity: 0.4
            }
          },
        },
      },
      particles: {
        color: {
          value: particleColor,
        },
        links: {
          color: lineColor,
          distance: 125,
          enable: true,
          opacity: 0.25,
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: false,
          speed: universe === 'symbiote' ? 2.5 : 1.2, // Symbiote particles move faster/more erratic
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: universe === 'symbiote' ? 80 : 50, // Symbiote has denser particles
        },
        opacity: {
          value: 0.5,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 3 },
        },
      },
      detectRetina: true,
    }
  }

  // Trigger GSAP entry/switch animations
  useEffect(() => {
    if (!isGlitching) {
      gsap.fromTo(".welcome-title", 
        { opacity: 0, y: 40, skewY: 5 }, 
        { opacity: 1, y: 0, skewY: 0, duration: 1, ease: "power4.out" }
      )
      gsap.fromTo(".welcome-subtitle", 
        { opacity: 0, x: -30 }, 
        { opacity: 1, x: 0, duration: 0.8, delay: 0.2, ease: "power3.out" }
      )
      gsap.fromTo(".welcome-bio", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: "power3.out" }
      )
      gsap.fromTo(".skill-tag", 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, stagger: 0.05, delay: 0.6, ease: "back.out(1.7)" }
      )
    }
  }, [universe, isGlitching])

  return (
    <div className="portfolio-app" style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Dynamic Background Particles (re-rendered on universe change to load new theme settings) */}
      <Particles 
        key={universe}
        id="tsparticles" 
        init={particlesInit} 
        options={getParticlesOptions()} 
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
      />

      {/* Header */}
      <header className="container" style={{ padding: '2rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          margin: 0, 
          color: 'var(--accent-primary)',
          textShadow: '0 0 10px rgba(255, 255, 255, 0.1)',
          transition: 'color var(--transition-normal)'
        }}>
          {content.personalInfo.alias}
        </h1>
        <div style={{ fontSize: '0.9rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', opacity: 0.8 }}>
          CURRENT UNIVERSE: {universe.toUpperCase()}
        </div>
      </header>

      {/* Hero Content Section */}
      <main className="container" style={{ padding: '3rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '3rem', minHeight: '80vh', justifyContent: 'center' }}>
        <div style={{ maxWidth: '800px' }}>
          <span className="welcome-subtitle" style={{ 
            fontFamily: 'var(--font-mono)', 
            color: 'var(--accent-primary)', 
            letterSpacing: '3px',
            textTransform: 'uppercase',
            display: 'inline-block',
            marginBottom: '1rem',
            fontSize: '1rem',
            transition: 'color var(--transition-normal)'
          }}>
            {content.personalInfo.name}
          </span>
          <h2 className="welcome-title" style={{ 
            fontSize: 'calc(2.5rem + 2vw)', 
            lineHeight: '1.05', 
            marginBottom: '1.5rem',
            color: 'var(--text-primary)',
            transition: 'color var(--transition-normal)'
          }}>
            {content.personalInfo.title}
          </h2>
          <p className="welcome-bio" style={{ 
            fontSize: '1.25rem', 
            lineHeight: '1.7', 
            color: 'var(--text-primary)', 
            opacity: 0.85, 
            marginBottom: '2rem' 
          }}>
            {content.personalInfo.bio}
          </p>

          {/* Spidey Powers & Skills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '3rem' }}>
            {content.skills.flatMap(cat => cat.items).map((item, idx) => (
              <span 
                key={idx} 
                className="skill-tag"
                style={{
                  padding: '0.5rem 1rem',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-mono)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--accent-primary)',
                  borderRadius: '2rem',
                  color: 'var(--text-primary)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                  transition: 'border var(--transition-normal), color var(--transition-normal)'
                }}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', gap: '2rem' }}>
            {content.personalInfo.socials.map((social) => (
              <a 
                key={social.name} 
                href={social.url} 
                target="_blank" 
                rel="noreferrer"
                style={{ 
                  color: 'var(--accent-primary)', 
                  fontWeight: 'bold', 
                  fontSize: '1.1rem',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  borderBottom: '2px solid transparent',
                  paddingBottom: '0.2rem',
                  transition: 'color var(--transition-normal)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = 'var(--accent-secondary)'
                  e.currentTarget.style.borderBottomColor = 'var(--accent-secondary)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = 'var(--accent-primary)'
                  e.currentTarget.style.borderBottomColor = 'transparent'
                }}
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </main>

      {/* Universe switcher controls */}
      <UniverseSwitcher />
    </div>
  )
}

export default App
