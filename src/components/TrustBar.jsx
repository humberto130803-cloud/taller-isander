import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function TrustBar() {
  return (
    <section
      className="py-10 px-4"
      style={{ background: '#12131E', borderTop: '1px solid rgba(0,191,255,0.1)', borderBottom: '1px solid rgba(0,191,255,0.1)' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div
                className="text-3xl sm:text-4xl font-black mb-1"
                style={{
                  fontFamily: 'Orbitron, sans-serif',
                  background: 'linear-gradient(90deg, #00BFFF, #00FFD1)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-sm font-medium"
                style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
