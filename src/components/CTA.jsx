import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const BG_IMAGE = 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=1920&q=80'

export default function CTA() {
  return (
    <section
      className="relative py-24 px-4 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(10,10,15,0.97) 0%, rgba(0,10,25,0.93) 100%)',
        }}
      />
      {/* Glow effects */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(0,191,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(0,255,209,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{
              background: 'rgba(0,191,255,0.1)',
              border: '1px solid rgba(0,191,255,0.3)',
              color: '#00BFFF',
              fontFamily: 'Space Grotesk, sans-serif',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#00FFD1' }} />
            Disponible ahora
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black mb-5"
            style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0', lineHeight: 1.2 }}
          >
            ¿Tu lavadora está{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00BFFF, #00FFD1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              dañada?
            </span>
          </h2>
          <p
            className="text-base sm:text-lg mb-10"
            style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.7 }}
          >
            No esperes más. Escríbenos ahora y recibe atención personalizada de nuestro técnico.
            Respuesta rápida, diagnóstico honesto, trabajo garantizado.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base"
              style={{
                background: 'linear-gradient(135deg, #00BFFF, #00FFD1)',
                color: '#0A0A0F',
                fontFamily: 'Space Grotesk, sans-serif',
                boxShadow: '0 0 30px rgba(0,191,255,0.4)',
              }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Escribir por WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-base"
              style={{
                background: 'rgba(0,191,255,0.08)',
                border: '1px solid rgba(0,191,255,0.3)',
                color: '#00BFFF',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
              </svg>
              Llamar ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
