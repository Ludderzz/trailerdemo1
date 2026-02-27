import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'Mike R.',
    location: 'Local Resident',
    text: 'Used the car carrier to move my project car across town. Pickup was easy, Taylor was super helpful hitching it up. Will definitely use again!',
    rating: 5,
  },
  {
    name: 'Sarah K.',
    location: 'Business Owner',
    text: 'Hired the box trailer three times now for our store deliveries. Always clean, always ready. Brilliant service and really affordable.',
    rating: 5,
  },
  {
    name: 'Dave T.',
    location: 'DIY Renovator',
    text: 'Needed a trailer for a weekend skip run and garden cleanup. Booked via WhatsApp in 10 minutes — how easy is that? Top notch.',
    rating: 5,
  },
  {
    name: 'Jenny M.',
    location: 'Home Mover',
    text: 'Moving house is stressful enough — at least sorting the trailer wasn\'t. Great communication, fair price, and the trailer was spotless.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section style={{
      background: '#0D0D0D',
      padding: '100px 40px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: 64 }}
        >
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--yellow)',
            marginBottom: 16,
          }}>What People Say</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 6vw, 64px)',
            fontWeight: 900,
            textTransform: 'uppercase',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
          }}>
            Real Reviews From
            <br />
            <span style={{ color: 'var(--yellow)' }}>Real Customers</span>
          </h2>
        </motion.div>

        {/* Testimonial card */}
        <div style={{ position: 'relative', minHeight: 280 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              style={{
                background: '#161616',
                border: '1px solid rgba(245,209,0,0.15)',
                padding: '56px 64px',
                borderRadius: 8,
                position: 'relative',
              }}
            >
              {/* Quote mark */}
              <div style={{
                position: 'absolute',
                top: 24,
                left: 40,
                fontFamily: 'var(--font-display)',
                fontSize: 120,
                fontWeight: 900,
                color: 'rgba(245,209,0,0.08)',
                lineHeight: 1,
                userSelect: 'none',
              }}>"</div>

              {/* Stars */}
              <div style={{ marginBottom: 24, fontSize: 24 }}>
                {'★'.repeat(testimonials[current].rating)}
              </div>

              <p style={{
                fontSize: 20,
                lineHeight: 1.7,
                color: 'rgba(255,255,255,0.85)',
                marginBottom: 32,
                fontStyle: 'italic',
                position: 'relative',
                zIndex: 1,
              }}>
                "{testimonials[current].text}"
              </p>

              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 18,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--yellow)',
                }}>
                  {testimonials[current].name}
                </div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
                  {testimonials[current].location}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 32 }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? 32 : 10,
                height: 10,
                background: i === current ? 'var(--yellow)' : 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: 5,
                cursor: 'none',
                transition: 'all 0.3s',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
