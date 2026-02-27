import { motion } from 'framer-motion'

const steps = [
  { num: '01', title: 'Choose Your Trailer', desc: "Browse our fleet and find the perfect trailer. Need advice? Just ask — we'll match you to the right one.", icon: '🔍' },
  { num: '02', title: 'Book via WhatsApp', desc: "Send us a quick message with your dates and requirements. Fast, easy, no complicated forms.", icon: '💬' },
  { num: '03', title: 'Pick Up & Go', desc: "Collect your trailer from our depot. We'll hitch it up, check it over, and get you on the road safely.", icon: '🚛' },
  { num: '04', title: 'Return & Done', desc: "Drop the trailer back when you're finished. Clean return, no drama. It's that simple.", icon: '✅' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: 'var(--black)', padding: 'clamp(64px, 10vw, 100px) 24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, var(--yellow), transparent)' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} style={{ marginBottom: 'clamp(48px, 8vw, 80px)', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 12 }}>Simple Process</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 8vw, 72px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.95, letterSpacing: '-0.02em' }}>
            How It <span style={{ color: 'var(--yellow)' }}>Works</span>
          </h2>
        </motion.div>

        <div className="steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {steps.map((step, i) => (
            <motion.div key={step.num}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.5 }}
              style={{ textAlign: 'center', padding: '0 8px' }}>
              <motion.div whileHover={{ scale: 1.08 }}
                style={{
                  width: 'clamp(80px, 14vw, 100px)', height: 'clamp(80px, 14vw, 100px)',
                  background: '#161616', border: '2px solid var(--yellow)', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 'clamp(28px, 5vw, 36px)', margin: '0 auto 24px',
                  transition: 'all 0.3s',
                }}>
                {step.icon}
              </motion.div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: 'var(--yellow)', marginBottom: 10 }}>STEP {step.num}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(16px, 3vw, 22px)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.02em', marginBottom: 10 }}>{step.title}</h3>
              <p style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) { .steps-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 32px !important; } }
        @media (max-width: 400px) { .steps-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
