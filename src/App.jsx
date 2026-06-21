import { useEffect, useState, lazy, Suspense } from 'react'
import { content } from './data/content'
import { gsap } from 'gsap'
import { loadFull } from 'tsparticles'

const LazyParticles = lazy(() => import('react-tsparticles'))
import { useTheme } from './hooks/useTheme'
import UniverseSwitcher from './components/UniverseSwitcher'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'

function App() {
  const { universe, isGlitching } = useTheme()
  const [isMobile, setIsMobile] = useState(false)

  // Track viewport size for mobile performance optimization
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Initialize tsParticles
  const particlesInit = async (main) => {
    await loadFull(main)
  }

  // Get particle options based on the active universe
  const getParticlesOptions = () => {
    if (universe === 'classic') {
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
            value: "#ffffff",
          },
          links: {
            color: "#ffffff",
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
            speed: 1.2,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: isMobile ? 30 : 60,
          },
          opacity: {
            value: 0.4,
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
    } else if (universe === 'symbiote') {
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
              mode: "bubble",
            },
            resize: true,
          },
          modes: {
            push: {
              quantity: 2,
            },
            bubble: {
              distance: 180,
              size: 24,
              duration: 2,
              opacity: 0.8,
            },
          },
        },
        particles: {
          color: {
            value: "#0a0a0a",
          },
          stroke: {
            width: 2,
            color: ["#39FF14", "#ffffff"],
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "out",
            },
            random: true,
            speed: 0.6,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: isMobile ? 12 : 24,
          },
          opacity: {
            value: { min: 0.6, max: 0.95 },
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 8, max: 18 },
          },
        },
        detectRetina: true,
      }
    } else {
      // Miles theme: paint-splatter confetti style (triangles)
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
              mode: "repel",
            },
            resize: true,
          },
          modes: {
            push: {
              quantity: 4,
            },
            repel: {
              distance: 100,
              duration: 0.4,
            },
          },
        },
        particles: {
          color: {
            value: ["#FF2D55", "#00D4FF", "#FFD700", "#9B5DE5", "#F15BB5"],
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "out",
            },
            random: true,
            speed: 2.0,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: isMobile ? 35 : 70,
          },
          opacity: {
            value: 0.85,
          },
          shape: {
            type: "triangle",
          },
          size: {
            value: { min: 3, max: 7 },
          },
          rotate: {
            value: { min: 0, max: 360 },
            direction: "random",
            animation: {
              enable: true,
              speed: 5,
            },
          },
        },
        detectRetina: true,
      }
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
      {/* Page Loader overlay */}
      <Loader />

      {/* Custom trailing cursor (desktop-only) */}
      <CustomCursor />

      {/* Sticky/Blurred Navigation Bar */}
      <Navbar />

      {/* Dynamic Background Particles (re-rendered on universe change to load new theme settings) */}
      <Suspense fallback={null}>
        <LazyParticles 
          key={universe}
          id="tsparticles" 
          init={particlesInit} 
          options={getParticlesOptions()} 
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
        />
      </Suspense>

      {/* Main content wrapper */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About/Details Section (Scroll Target) */}
        <About />

        {/* Skills Section */}
        <Skills />

        {/* Projects Section */}
        <Projects />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <footer style={{ 
        padding: '3.5rem 1.5rem', 
        textAlign: 'center', 
        borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
        background: 'rgba(0, 0, 0, 0.25)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.8rem',
        color: 'var(--text-primary)',
        opacity: 0.7
      }}>
        <p style={{ margin: 0 }}>
          &copy; {new Date().getFullYear()} Kunal Sharma. All Rights Reserved. Alternate-universe telemetry active.
        </p>
      </footer>

      {/* Universe switcher controls */}
      <UniverseSwitcher />
    </div>
  )
}

export default App
