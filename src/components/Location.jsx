import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section
      id="ubicacion"
      className="py-20 px-4"
      style={{ background: '#0A0A0F' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
            style={{ color: '#00FFD1', background: 'rgba(0,255,209,0.1)', border: '1px solid rgba(0,255,209,0.2)' }}
          >
            Contacto y Ubicación
          </span>
          <h2
            className="text-3xl sm:text-4xl font-black mb-4"
            style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0' }}
          >
            Estamos en{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00FFD1, #00BFFF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Panamá
            </span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Atendemos en toda la Provincia de Panamá. Escríbenos para coordinar tu visita técnica.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            {/* WhatsApp */}
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl transition-all duration-300 group"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(0,191,255,0.12)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = '1px solid rgba(0,191,255,0.3)'
                e.currentTarget.style.background = 'rgba(0,191,255,0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = '1px solid rgba(0,191,255,0.12)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(37,211,102,0.15)', border: '1px solid rgba(37,211,102,0.3)' }}
              >
                <svg className="w-6 h-6" fill="#25D366" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <div
                  className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                  style={{ color: '#25D366', fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  WhatsApp
                </div>
                <div
                  className="text-base font-semibold"
                  style={{ color: '#F0F0F0', fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Escríbenos ahora
                </div>
              </div>
              <svg
                className="ml-auto w-4 h-4"
                fill="none"
                stroke="#A0A0B0"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* Phone */}
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="flex items-center gap-4 p-5 rounded-2xl transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(0,191,255,0.12)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = '1px solid rgba(0,191,255,0.3)'
                e.currentTarget.style.background = 'rgba(0,191,255,0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = '1px solid rgba(0,191,255,0.12)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.25)' }}
              >
                <svg className="w-6 h-6" fill="none" stroke="#00BFFF" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
              </div>
              <div>
                <div
                  className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                  style={{ color: '#00BFFF', fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Teléfono
                </div>
                <div
                  className="text-base font-semibold"
                  style={{ color: '#F0F0F0', fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {siteConfig.business.phone}
                </div>
              </div>
              <svg
                className="ml-auto w-4 h-4"
                fill="none"
                stroke="#A0A0B0"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* Address */}
            <div
              className="flex items-center gap-4 p-5 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(0,191,255,0.12)',
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(0,255,209,0.1)', border: '1px solid rgba(0,255,209,0.25)' }}
              >
                <svg className="w-6 h-6" fill="none" stroke="#00FFD1" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <div
                  className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                  style={{ color: '#00FFD1', fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Ubicación
                </div>
                <div
                  className="text-base font-semibold"
                  style={{ color: '#F0F0F0', fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {siteConfig.business.address}
                </div>
              </div>
            </div>

            {/* Schedule note */}
            <div
              className="p-5 rounded-2xl"
              style={{
                background: 'rgba(255,200,0,0.05)',
                border: '1px solid rgba(255,200,0,0.15)',
              }}
            >
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="#FFC800" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p
                  className="text-sm"
                  style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.6 }}
                >
                  <span style={{ color: '#FFC800', fontWeight: 600 }}>Horarios:</span>{' '}
                  Contáctanos por WhatsApp para confirmar disponibilidad y coordinar tu visita técnica.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map embed / Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative h-80 lg:h-full min-h-72 rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(0,191,255,0.15)' }}
          >
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
              alt="Taller de reparación"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{ background: 'rgba(10,10,15,0.65)', backdropFilter: 'blur(2px)' }}
            >
              <div
                className="text-center p-6"
                style={{
                  background: 'rgba(10,10,15,0.8)',
                  border: '1px solid rgba(0,191,255,0.2)',
                  borderRadius: '1rem',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <div
                  className="text-2xl font-black mb-1"
                  style={{ fontFamily: 'Orbitron, sans-serif', color: '#00BFFF' }}
                >
                  Taller Isander
                </div>
                <div
                  className="text-sm mb-3"
                  style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Panamá, Provincia de Panamá
                </div>
                <a
                  href="https://www.google.com/maps/search/Taller+Isander+Panama"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold"
                  style={{
                    background: 'linear-gradient(90deg, #00BFFF, #00FFD1)',
                    color: '#0A0A0F',
                    fontFamily: 'Space Grotesk, sans-serif',
                  }}
                >
                  Ver en Google Maps
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
