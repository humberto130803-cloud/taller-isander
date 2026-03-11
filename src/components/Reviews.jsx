import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4"
          fill={i < rating ? '#FFD700' : 'none'}
          stroke="#FFD700"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      ))}
    </div>
  )
}

function Avatar({ name }) {
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2)
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
      style={{
        background: 'linear-gradient(135deg, #00BFFF, #00FFD1)',
        color: '#0A0A0F',
        fontFamily: 'Orbitron, sans-serif',
      }}
    >
      {initials}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="testimonios"
      className="py-20 px-4"
      style={{ background: '#12131E' }}
    >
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
            Testimonios
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4"
            style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0' }}
          >
            Lo que dicen{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00BFFF, #00FFD1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              nuestros clientes
            </span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
          >
            La satisfacción de cada cliente es nuestra mejor referencia.
          </p>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl flex flex-col gap-4"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(0,191,255,0.1)',
                backdropFilter: 'blur(8px)',
              }}
            >
              {/* Quote icon */}
              <svg
                className="w-7 h-7 opacity-30"
                fill="#00BFFF"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p
                className="text-sm leading-relaxed flex-1"
                style={{ color: '#C0C0D0', fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {review.text}
              </p>
              <div className="flex items-center gap-3">
                <Avatar name={review.name} />
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: '#F0F0F0', fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {review.name}
                  </div>
                  <StarRating rating={review.rating} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google review CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p
            className="text-sm"
            style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
          >
            ¿Ya trabajamos contigo? Déjanos una reseña en Google →{' '}
            <a
              href="https://www.google.com/maps/search/Taller+Isander+Panama"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#00BFFF' }}
            >
              Reseñar ahora
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
