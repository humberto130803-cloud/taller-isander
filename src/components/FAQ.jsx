import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-200"
      style={{
        background: isOpen ? 'rgba(0,191,255,0.06)' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${isOpen ? 'rgba(0,191,255,0.3)' : 'rgba(0,191,255,0.1)'}`,
      }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        onClick={onToggle}
      >
        <span
          className="text-sm font-semibold"
          style={{ color: '#F0F0F0', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.5 }}
        >
          {q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
          style={{
            background: isOpen ? 'rgba(0,191,255,0.2)' : 'rgba(255,255,255,0.06)',
            border: `1px solid ${isOpen ? 'rgba(0,191,255,0.4)' : 'rgba(255,255,255,0.1)'}`,
          }}
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke={isOpen ? '#00BFFF' : '#A0A0B0'}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 5v14M5 12h14" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p
              className="px-5 pb-5 text-sm leading-relaxed"
              style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.7 }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section
      id="faq"
      className="py-20 px-4"
      style={{ background: '#12131E' }}
    >
      <div className="max-w-3xl mx-auto">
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
            style={{ color: '#00BFFF', background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.2)' }}
          >
            Preguntas Frecuentes
          </span>
          <h2
            className="text-3xl sm:text-4xl font-black mb-4"
            style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0' }}
          >
            ¿Tienes{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00BFFF, #00FFD1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              dudas?
            </span>
          </h2>
          <p
            className="text-base"
            style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Aquí respondemos las preguntas más comunes de nuestros clientes.
          </p>
        </motion.div>

        {/* FAQ items */}
        <div className="flex flex-col gap-3">
          {siteConfig.faq.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <FAQItem
                q={item.q}
                a={item.a}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-center p-6 rounded-2xl"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(0,191,255,0.1)',
          }}
        >
          <p
            className="text-sm mb-3"
            style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
          >
            ¿No encontraste tu respuesta?
          </p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color: '#00BFFF', fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Pregúntanos por WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
