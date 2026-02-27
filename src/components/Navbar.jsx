import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = ['Trailers', 'How It Works', 'Why Us', 'Contact']

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase().replace(/ /g, '-'))?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '10px 24px' : '18px 24px',
          background: scrolled || menuOpen ? 'rgba(10,10,10,0.97)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(245,209,0,0.12)' : 'none',
          transition: 'all 0.4s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: 'none', border: 'none', cursor: 'none', padding: 0 }}>
          <Logo size="sm" />
        </button>

        <div className="desktop-nav" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {links.map((link) => (
            <button key={link} onClick={() => scrollTo(link)} style={{
              background: 'none', border: 'none', color: 'var(--white)',
              fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600,
              letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'none',
              opacity: 0.8, transition: 'opacity 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.target.style.opacity = 1; e.target.style.color = 'var(--yellow)' }}
            onMouseLeave={e => { e.target.style.opacity = 0.8; e.target.style.color = 'var(--white)' }}>
              {link}
            </button>
          ))}
          <button onClick={() => scrollTo('Contact')} style={{
            background: 'var(--yellow)', color: 'var(--black)', border: 'none',
            padding: '10px 24px', fontFamily: 'var(--font-display)', fontSize: 15,
            fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
            cursor: 'none', borderRadius: 4, transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(245,209,0,0.4)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
            Book Now
          </button>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn"
          aria-label="Toggle menu" style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'none', flexDirection: 'column', gap: 5, padding: '8px', zIndex: 1001,
          }}>
          {[0,1,2].map(i => (
            <motion.span key={i}
              animate={{
                rotate: menuOpen && i===0 ? 45 : menuOpen && i===2 ? -45 : 0,
                y: menuOpen && i===0 ? 7 : menuOpen && i===2 ? -7 : 0,
                opacity: menuOpen && i===1 ? 0 : 1,
              }}
              transition={{ duration: 0.22 }}
              style={{ display: 'block', width: 26, height: 2, background: 'var(--yellow)', borderRadius: 2, transformOrigin: 'center' }}
            />
          ))}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 999, background: 'var(--black)',
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
              padding: '80px 32px 40px',
            }}
          >
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 200, height: 200,
              background: 'radial-gradient(circle, rgba(245,209,0,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginBottom: 48 }}>
              {links.map((link, i) => (
                <motion.button key={link}
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                  onClick={() => scrollTo(link)}
                  style={{
                    background: 'none', border: 'none',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    color: 'var(--white)', fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(32px, 10vw, 48px)', fontWeight: 900,
                    textTransform: 'uppercase', letterSpacing: '0.02em',
                    cursor: 'pointer', textAlign: 'left', padding: '14px 0', lineHeight: 1,
                  }}>
                  {link}
                </motion.button>
              ))}
            </div>

            <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }} onClick={() => scrollTo('Contact')}
              style={{
                background: 'var(--yellow)', color: 'var(--black)', border: 'none',
                padding: '16px 32px', fontFamily: 'var(--font-display)', fontSize: 18,
                fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
                cursor: 'pointer', borderRadius: 4, alignSelf: 'flex-start',
              }}>
              Book a Trailer →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
