import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const trailers = [
  { id: 1, name: 'Box Trailer', size: '6x4', icon: '📦', price: 'From $55/day', capacity: '600kg', description: 'Perfect for household moves, garden waste, and general transport. Enclosed sides keep your load secure.', features: ['Enclosed sides', 'Rear tailgate', 'Tie-down points', 'Spare tyre included'], tag: 'Most Popular' },
  { id: 2, name: 'Car Carrier', size: '20ft', icon: '🚗', price: 'From $110/day', capacity: '2500kg', description: 'Transport vehicles safely with our heavy-duty car carrier. Low loading ramps for easy drive-on access.', features: ['Drive-on ramps', 'Wheel chocks', 'Safety chains', 'LED lighting'], tag: 'Premium' },
  { id: 3, name: 'Flat Bed', size: '9x5', icon: '🛻', price: 'From $75/day', capacity: '1500kg', description: 'Versatile flat bed for machinery, furniture, and oversized loads. Easy side access for forklifts.', features: ['Flat deck design', 'Forklift friendly', 'Heavy duty rails', 'Multiple tie points'], tag: 'Versatile' },
  { id: 4, name: 'Cage Trailer', size: '8x5', icon: '🗑️', price: 'From $65/day', capacity: '1000kg', description: 'High-sided cage trailer ideal for green waste, rubbish removal, and bulk material transport.', features: ['High mesh sides', 'Rear drop door', 'Easy tip access', 'Rustproof coating'], tag: 'Garden Ready' },
  { id: 5, name: 'Enclosed Van', size: '10x6', icon: '🚐', price: 'From $95/day', capacity: '1200kg', description: 'Fully enclosed trailer for weather-sensitive loads. Lockable for overnight security.', features: ['Fully enclosed', 'Lockable doors', 'Internal lighting', 'Ventilation system'], tag: 'Secure' },
  { id: 6, name: 'Boat Trailer', size: 'Custom', icon: '⛵', price: 'From $85/day', capacity: '2000kg', description: 'Launch and retrieve your boat with ease. Adjustable bunks fit most recreational vessels.', features: ['Adjustable bunks', 'Winch included', 'Galvanised steel', 'Submersible lights'], tag: 'Water Ready' },
]

export default function Trailers() {
  const [active, setActive] = useState(null)
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="trailers" style={{ background: '#0D0D0D', padding: 'clamp(64px, 10vw, 100px) 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 48 }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 12 }}>Our Fleet</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 8vw, 72px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.95, letterSpacing: '-0.02em' }}>
            The Right Trailer<br /><span style={{ color: 'var(--yellow)' }}>For Every Job</span>
          </h2>
        </motion.div>

        <div className="trailer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
          {trailers.map((trailer, i) => (
            <motion.div key={trailer.id}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
              onClick={() => setActive(active === trailer.id ? null : trailer.id)}
              style={{
                background: active === trailer.id ? 'var(--teal-dark)' : '#161616',
                border: active === trailer.id ? '1px solid var(--yellow)' : '1px solid rgba(255,255,255,0.05)',
                padding: 'clamp(20px, 4vw, 32px)', cursor: 'none',
                transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden',
              }}>
              <div style={{
                position: 'absolute', top: 14, right: 14, background: 'var(--yellow)',
                color: 'var(--black)', fontFamily: 'var(--font-display)', fontSize: 10,
                fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
                padding: '3px 8px', borderRadius: 2,
              }}>{trailer.tag}</div>

              <div style={{ fontSize: 'clamp(32px, 6vw, 44px)', marginBottom: 14 }}>{trailer.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px, 4vw, 26px)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.02em', marginBottom: 4 }}>{trailer.name}</h3>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 12, fontFamily: 'var(--font-display)', letterSpacing: '0.08em' }}>{trailer.size} · {trailer.capacity}</p>
              <p style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, marginBottom: 20 }}>{trailer.description}</p>

              <AnimatePresence>
                {active === trailer.id && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }} style={{ marginBottom: 16, overflow: 'hidden' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                      {trailer.features.map(f => (
                        <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
                          <span style={{ color: 'var(--yellow)', fontWeight: 700, flexShrink: 0 }}>✓</span>{f}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(16px, 3vw, 20px)', fontWeight: 800, color: 'var(--yellow)' }}>{trailer.price}</span>
                <button onClick={e => { e.stopPropagation(); scrollToContact() }}
                  style={{
                    background: 'var(--yellow)', color: 'var(--black)', border: 'none',
                    padding: '9px 18px', fontFamily: 'var(--font-display)', fontSize: 12,
                    fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
                    cursor: 'none', borderRadius: 3,
                  }}>
                  Book
                </button>
              </div>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', marginTop: 8, textAlign: 'center' }}>
                {active === trailer.id ? '▲ Less' : '▼ More info'}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .trailer-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 540px) { .trailer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
