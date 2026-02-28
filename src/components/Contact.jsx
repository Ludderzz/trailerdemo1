import { useState } from 'react'
import { motion } from 'framer-motion'

const WHATSAPP_NUMBER = '447895891446'

const inputStyle = {
  width: '100%', background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4,
  padding: '13px 16px', color: 'var(--white)', fontSize: 15,
  fontFamily: 'var(--font-body)', outline: 'none', transition: 'border-color 0.2s', cursor: 'none',
}

const trailerOptions = ['Box Trailer (6x4)','Car Carrier (20ft)','Flat Bed (9x5)','Cage Trailer (8x5)','Enclosed Van (10x6)','Boat Trailer','Not Sure — Need Advice']

export default function Contact() {
  const [form, setForm] = useState({ name: '', trailer: '', date: '', duration: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    const text = encodeURIComponent(
      `Hi Taylor's Trailers! I'd like to book a trailer.\n\n*Name:* ${form.name}\n*Trailer:* ${form.trailer}\n*Start Date:* ${form.date}\n*Duration:* ${form.duration}\n*Details:* ${form.message}`
    )
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const WAIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )

  return (
    <section id="contact" style={{ background: 'var(--black)', padding: 'clamp(64px, 10vw, 100px) 24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'var(--yellow)' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px, 8vw, 80px)', alignItems: 'start' }}>

          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 12 }}>Get In Touch</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 8vw, 64px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: 24 }}>
              Ready To<br /><span style={{ color: 'var(--yellow)' }}>Book?</span>
            </h2>
            <p style={{ fontSize: 'clamp(14px, 3vw, 16px)', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: 40 }}>
              Fill in the form and we'll send your enquiry directly to WhatsApp. We typically reply within minutes. No call centres, no hold music — just real people ready to help.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
              {[
                { icon: '💬', label: 'WhatsApp', value: 'Message Us Instantly' },
                { icon: '📍', label: 'Location', value: 'Your Local Area' },
                { icon: '🕐', label: 'Hours', value: 'Mon–Sat: 7am–6pm' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{
                    width: 48, height: 48, background: 'rgba(245,209,0,0.1)',
                    border: '1px solid rgba(245,209,0,0.2)', borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 22, flexShrink: 0,
                  }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'd like to hire a trailer from Taylor's Trailers.")}`}
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.03, boxShadow: '0 12px 36px rgba(37,211,102,0.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: '#25D366', color: 'var(--white)', textDecoration: 'none',
                padding: 'clamp(13px, 3vw, 16px) clamp(20px, 5vw, 32px)',
                borderRadius: 50, fontFamily: 'var(--font-display)',
                fontSize: 'clamp(14px, 3vw, 17px)', fontWeight: 800,
                letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'none',
              }}>
              <WAIcon /> Chat on WhatsApp
            </motion.a>
          </motion.div>

          {/* Right: Form */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <form onSubmit={handleSubmit} style={{
              background: '#111', border: '1px solid rgba(245,209,0,0.12)',
              padding: 'clamp(24px, 6vw, 48px)', borderRadius: 8,
              display: 'flex', flexDirection: 'column', gap: 20,
            }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 5vw, 26px)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.02em', marginBottom: 6 }}>Quick Booking Enquiry</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Sends directly to our WhatsApp — fast response guaranteed.</p>
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 7 }}>Your Name *</label>
                <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="John Smith"
                  style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--yellow)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 7 }}>Trailer Type *</label>
                <select name="trailer" required value={form.trailer} onChange={handleChange}
                  style={{ ...inputStyle, color: form.trailer ? 'var(--white)' : 'rgba(255,255,255,0.35)' }}
                  onFocus={e => e.target.style.borderColor = 'var(--yellow)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}>
                  <option value="" disabled>Select a trailer...</option>
                  {trailerOptions.map(o => <option key={o} value={o} style={{ background: '#111', color: 'white' }}>{o}</option>)}
                </select>
              </div>

              <div className="dates-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 7 }}>Start Date *</label>
                  <input type="date" name="date" required value={form.date} onChange={handleChange}
                    style={{ ...inputStyle, colorScheme: 'dark' }}
                    onFocus={e => e.target.style.borderColor = 'var(--yellow)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 7 }}>Duration *</label>
                  <select name="duration" required value={form.duration} onChange={handleChange}
                    style={{ ...inputStyle, color: form.duration ? 'var(--white)' : 'rgba(255,255,255,0.35)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--yellow)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}>
                    <option value="" disabled>Select...</option>
                    {['Half Day','Full Day','2 Days','Weekend','1 Week','Longer'].map(o => <option key={o} value={o} style={{ background: '#111' }}>{o}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 7 }}>Additional Info</label>
                <textarea name="message" value={form.message} onChange={handleChange}
                  placeholder="What are you hauling? Any special requirements?" rows={3}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 90 }}
                  onFocus={e => e.target.style.borderColor = 'var(--yellow)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
              </div>

              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                style={{
                  background: submitted ? '#1a7a3a' : '#25D366', color: 'var(--white)',
                  border: 'none', padding: 'clamp(14px, 3vw, 18px)', borderRadius: 4,
                  fontFamily: 'var(--font-display)', fontSize: 'clamp(15px, 3vw, 18px)',
                  fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase',
                  cursor: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 10, transition: 'background 0.3s', width: '100%',
                }}>
                <WAIcon /> {submitted ? '✓ Opening WhatsApp...' : 'Send via WhatsApp'}
              </motion.button>

              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', textAlign: 'center', marginTop: -8 }}>
                This will open WhatsApp with your details pre-filled.
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 420px) {
          .dates-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
