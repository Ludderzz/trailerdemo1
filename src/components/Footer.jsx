import { motion } from 'framer-motion'
import Logo from './Logo'

const WHATSAPP_NUMBER = '447895891446'

export default function Footer() {
  const year = new Date().getFullYear()
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const WAIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  )

  return (
    <footer style={{ background: '#080808', borderTop: '1px solid rgba(245,209,0,0.1)', padding: 'clamp(40px, 8vw, 64px) 24px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 'clamp(32px, 5vw, 60px)', marginBottom: 48, paddingBottom: 48, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 16 }}><Logo size="sm" /></div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8, maxWidth: 260, marginBottom: 20 }}>
              Local trailer hire made simple. Professional, reliable, and affordable — every time.
            </p>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                background: '#25D366', color: 'white', textDecoration: 'none',
                padding: '9px 18px', borderRadius: 50, fontFamily: 'var(--font-display)',
                fontSize: 13, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'none',
              }}>
              <WAIcon /> WhatsApp Us
            </a>
          </div>

          {/* Trailers */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 16 }}>Trailers</h4>
            {['Box Trailer','Car Carrier','Flat Bed','Cage Trailer','Boat Trailer'].map(t => (
              <div key={t} style={{ marginBottom: 9 }}>
                <button onClick={() => scrollTo('trailers')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.45)', fontSize: 13, cursor: 'none', fontFamily: 'var(--font-body)', transition: 'color 0.2s', padding: 0 }}
                  onMouseEnter={e => e.target.style.color = 'var(--white)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}>{t}</button>
              </div>
            ))}
          </div>

          {/* Info */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 16 }}>Info</h4>
            {[['How It Works','how-it-works'],['Why Choose Us','why-us'],['Contact','contact']].map(([t,id]) => (
              <div key={t} style={{ marginBottom: 9 }}>
                <button onClick={() => scrollTo(id)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.45)', fontSize: 13, cursor: 'none', fontFamily: 'var(--font-body)', transition: 'color 0.2s', padding: 0 }}
                  onMouseEnter={e => e.target.style.color = 'var(--white)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}>{t}</button>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: 16 }}>Hours</h4>
            {[['Mon – Fri','7am – 6pm'],['Saturday','8am – 4pm'],['Sunday','By Appt.']].map(([day,time]) => (
              <div key={day} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 1 }}>{day}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>{time}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>© {year} Taylor's Trailers. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy','Terms of Hire'].map(l => (
              <span key={l} style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)', cursor: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.5)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.2)'}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
