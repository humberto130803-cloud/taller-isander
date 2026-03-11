import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const BG_IMAGE = 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1920&q=80'

const ICONS = {
  MdSpeed: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" />
      <path d="M12 6v4l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  MdVerified: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  MdAttachMoney: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path d="M12 1v22M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  MdSupportAgent: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
      <path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
}

export default function WhyUs() {
  return (
    <section
      id="nosotros"
      className="relative py-20 px-4 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(10,10,15,0.97) 0%, rgba(18,19,30,0.92) 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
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
            style={{ color: '#00FFD1', background: 'rgba(0,255,209,0.1)', border: '1px solid rgba(0,255,209,0.2)' }}
          >
            ¿Por qué elegirnos?
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4"
            style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0' }}
          >
            Tu confianza, nuestra{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00FFD1, #00BFFF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              prioridad
            </span>
          </h2>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto"
            style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.7 }}
          >
            No somos una empresa anónima. Somos el técnico de confianza de muchos hogares
            panameños. Conocemos cada marca, cada modelo, cada falla.
          </p>
        </motion.div>

        {/* 2x2 grid */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {siteConfig.whyUs.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5 p-6 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(0,255,209,0.12)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <div
                className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(0,255,209,0.1)',
                  border: '1px solid rgba(0,255,209,0.25)',
                  color: '#00FFD1',
                }}
              >
                {ICONS[item.icon]}
              </div>
              <div>
                <h3
                  className="font-bold mb-2 text-sm"
                  style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0', fontSize: '0.85rem' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
