import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (1800 / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])
  return <span ref={ref}>{count}{suffix}</span>
}

const stats = [
  { value: 500, suffix: '+', label: 'Happy Customers' },
  { value: 12, suffix: '+', label: 'Trailer Types' },
  { value: 5, suffix: '★', label: 'Average Rating' },
  { value: 24, suffix: '/7', label: 'Support' },
]

export default function Stats() {
  return (
    <section style={{ background: 'var(--yellow)', padding: 'clamp(40px, 8vw, 64px) 24px' }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 'clamp(24px, 5vw, 40px)',
      }} className="stats-grid">
        {stats.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
            style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 10vw, 72px)',
              fontWeight: 900, color: 'var(--black)', lineHeight: 1, marginBottom: 6,
            }}>
              <CountUp target={s.value} suffix={s.suffix} />
            </div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(12px, 3vw, 15px)',
              fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              color: 'rgba(0,0,0,0.55)',
            }}>
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
      <style>{`
        @media (min-width: 640px) { .stats-grid { grid-template-columns: repeat(4, 1fr) !important; } }
      `}</style>
    </section>
  )
}
