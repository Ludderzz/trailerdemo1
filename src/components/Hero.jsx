import { motion } from 'framer-motion'
import Logo from './Logo'

export default function Hero() {
  const scrollToTrailers = () => document.getElementById('trailers')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section style={{
      minHeight: '100vh', background: 'var(--black)', position: 'relative',
      display: 'flex', alignItems: 'center', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(rgba(245,209,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,209,0,0.04) 1px, transparent 1px)`,
        backgroundSize: '60px 60px', zIndex: 0,
      }} />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        style={{
          position: 'absolute', right: '-20%', top: '50%', transform: 'translateY(-50%)',
          width: 'min(700px, 100vw)', height: 'min(700px, 100vw)',
          background: 'radial-gradient(circle, rgba(245,209,0,0.1) 0%, transparent 70%)',
          borderRadius: '50%', zIndex: 0, pointerEvents: 'none',
        }}
      />
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.3 }}
        style={{
          position: 'absolute', left: '-10%', bottom: '-10%',
          width: 'min(500px, 80vw)', height: 'min(500px, 80vw)',
          background: 'radial-gradient(circle, rgba(42,95,111,0.2) 0%, transparent 70%)',
          borderRadius: '50%', zIndex: 0, pointerEvents: 'none',
        }}
      />

      <div style={{
        position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto',
        padding: '120px 24px 100px', width: '100%',
      }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'rgba(245,209,0,0.1)', border: '1px solid rgba(245,209,0,0.3)',
            padding: '8px 18px', borderRadius: 100, marginBottom: 28,
          }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--yellow)', display: 'block', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--yellow)' }}>
            Serving Your Local Area
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(52px, 13vw, 120px)',
            fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.02em',
            textTransform: 'uppercase', marginBottom: 28,
          }}>
          <span style={{ color: 'var(--white)' }}>Haul</span><br />
          <span style={{ color: 'var(--yellow)', WebkitTextStroke: '2px var(--yellow)', WebkitTextFillColor: 'transparent' }}>Anything.</span><br />
          <span style={{ color: 'var(--white)' }}>Anywhere.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{
            fontSize: 'clamp(15px, 4vw, 18px)', color: 'rgba(255,255,255,0.6)',
            maxWidth: 480, lineHeight: 1.7, marginBottom: 40,
          }}>
          Professional trailer hire made simple. From box trailers to car carriers — quality, well-kept gear available when you need it, at a price that makes sense.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button onClick={scrollToContact}
            style={{
              background: 'var(--yellow)', color: 'var(--black)', border: 'none',
              padding: 'clamp(14px, 3vw, 18px) clamp(24px, 5vw, 44px)',
              fontFamily: 'var(--font-display)', fontSize: 'clamp(15px, 4vw, 18px)',
              fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
              cursor: 'none', borderRadius: 4, transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(245,209,0,0.4)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
            Book a Trailer
          </button>
          <button onClick={scrollToTrailers}
            style={{
              background: 'transparent', color: 'var(--white)',
              border: '2px solid rgba(255,255,255,0.2)',
              padding: 'clamp(14px, 3vw, 18px) clamp(24px, 5vw, 44px)',
              fontFamily: 'var(--font-display)', fontSize: 'clamp(15px, 4vw, 18px)',
              fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
              cursor: 'none', borderRadius: 4, transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--yellow)'; e.currentTarget.style.color = 'var(--yellow)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'var(--white)' }}>
            View Fleet
          </button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          style={{
            marginTop: 80, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8,
          }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
            style={{ width: 2, height: 36, background: 'linear-gradient(to bottom, var(--yellow), transparent)' }} />
        </motion.div>
      </div>
    </section>
  )
}
