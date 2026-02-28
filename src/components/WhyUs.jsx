import { motion } from 'framer-motion'

const reasons = [
  { icon: '⚡', title: 'Instant Booking', desc: 'Book via WhatsApp in minutes. No waiting, no complicated forms. We respond fast.' },
  { icon: '🛡️', title: 'Quality Equipment', desc: 'Our trailers are thoroughly checked and well looked-after — solid, reliable gear that does the job without letting you down.' },
  { icon: '💰', title: 'Fair Rates', desc: 'Transparent pricing with no hidden fees. What you see is what you pay.' },
  { icon: '🤝', title: 'Local & Reliable', desc: "We're a local business that cares. Real people, real service, real reliability." },
  { icon: '🔧', title: 'Full Gear', desc: 'Ratchet straps, ramps, and safety chains provided. We set you up for success.' },
  { icon: '📍', title: 'Easy Pickup', desc: "Convenient depot location. We'll help you hitch up and make sure you're safe to go." },
]

export default function WhyUs() {
  return (
    <section id="why-us" style={{ background: 'var(--teal-dark)', padding: 'clamp(64px, 10vw, 100px) 24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(245,209,0,0.06) 1px, transparent 0)`,
        backgroundSize: '40px 40px', zIndex: 0,
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="whyus-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px, 8vw, 80px)', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 12 }}>Why Choose Us</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 7vw, 64px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: 24 }}>
              The Smarter Way<br />To <span style={{ color: 'var(--yellow)' }}>Move Stuff</span>
            </h2>
            <p style={{ fontSize: 'clamp(14px, 3vw, 16px)', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: 32 }}>
              We've been helping locals move, shift, and haul for years. Our trailers might not be fresh off the showroom floor, but they're solid, well cared-for, and ready for work — backed by fair prices and genuine service. When you hire from Taylor's, you get the job done without the hassle.
            </p>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'var(--yellow)', color: 'var(--black)', border: 'none',
                padding: 'clamp(13px, 3vw, 16px) clamp(24px, 5vw, 40px)',
                fontFamily: 'var(--font-display)', fontSize: 'clamp(14px, 3vw, 17px)',
                fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
                cursor: 'none', borderRadius: 4, transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(245,209,0,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
              Get in Touch
            </button>
          </motion.div>

          <div className="reasons-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            {reasons.map((r, i) => (
              <motion.div key={r.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ background: 'rgba(245,209,0,0.08)' }}
                style={{ background: 'rgba(255,255,255,0.04)', padding: 'clamp(18px, 4vw, 28px)', transition: 'background 0.3s' }}>
                <div style={{ fontSize: 'clamp(24px, 5vw, 30px)', marginBottom: 10 }}>{r.icon}</div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(14px, 3vw, 18px)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.02em', marginBottom: 6 }}>{r.title}</h4>
                <p style={{ fontSize: 'clamp(11px, 2.5vw, 13px)', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .whyus-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 400px) {
          .reasons-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
