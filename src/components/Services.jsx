import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const ICONS = {
  MdOutlineLocalLaundryService: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <circle cx="12" cy="13" r="4" />
      <path d="M6 7h2" strokeLinecap="round" />
    </svg>
  ),
  MdDryCleaning: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <circle cx="12" cy="13" r="4" />
      <path d="M18 7h2" strokeLinecap="round" />
      <path d="M16 5h2" strokeLinecap="round" />
    </svg>
  ),
  MdBuildCircle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
      <circle cx="12" cy="12" r="9" />
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l.5-.5a2 2 0 11-2.8-2.8l-.5.5zM9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  MdShield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
      <path d="M12 2l7 4v6c0 4.4-3 8.5-7 9.5C8 20.5 5 16.4 5 12V6l7-4z" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  MdHome: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <path d="M9 22V12h6v10" />
    </svg>
  ),
  MdVerified: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
}

export default function Services() {
  return (
    <section id="servicios" className="py-20 px-4" style={{ background: '#0A0A0F' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
            style={{ color: '#00BFFF', background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.2)' }}
          >
            Nuestros Servicios
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4"
            style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0' }}
          >
            ¿Qué{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00BFFF, #00FFD1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              reparamos?
            </span>
          </h2>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto"
            style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.7 }}
          >
            Servicio técnico especializado para lavadoras y secadoras de todas las marcas.
            Reparamos rápido para que tu hogar no se detenga.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-6 rounded-2xl transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(0,191,255,0.12)',
                backdropFilter: 'blur(8px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = '1px solid rgba(0,191,255,0.35)'
                e.currentTarget.style.background = 'rgba(0,191,255,0.06)'
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0,191,255,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = '1px solid rgba(0,191,255,0.12)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: 'rgba(0,191,255,0.1)',
                  border: '1px solid rgba(0,191,255,0.2)',
                  color: '#00BFFF',
                }}
              >
                {ICONS[service.icon]}
              </div>
              <h3
                className="text-base font-bold mb-2"
                style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0', fontSize: '0.9rem' }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
            style={{
              background: 'rgba(0,191,255,0.1)',
              border: '1px solid rgba(0,191,255,0.3)',
              color: '#00BFFF',
              fontFamily: 'Space Grotesk, sans-serif',
            }}
          >
            ¿Tu equipo no está en la lista? Contáctanos →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
