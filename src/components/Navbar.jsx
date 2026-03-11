import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

const navLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: '¿Por qué elegirnos?' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-xl border-b'
          : 'bg-transparent'
      }`}
      style={scrolled ? {
        background: 'rgba(10,10,15,0.85)',
        borderColor: 'rgba(0,191,255,0.15)',
      } : {}}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{
                background: 'linear-gradient(135deg, #00BFFF, #00FFD1)',
                fontFamily: 'Orbitron, sans-serif',
                color: '#0A0A0F',
              }}
            >
              TI
            </div>
            <span
              className="text-base font-bold tracking-wide hidden sm:block"
              style={{ fontFamily: 'Orbitron, sans-serif', color: '#F0F0F0' }}
            >
              Taller<span style={{ color: '#00BFFF' }}>Isander</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
                onMouseEnter={(e) => (e.target.style.color = '#00BFFF')}
                onMouseLeave={(e) => (e.target.style.color = '#A0A0B0')}
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #00BFFF, #00FFD1)',
                color: '#0A0A0F',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg"
            style={{ color: '#00BFFF' }}
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className="block h-0.5 transition-all"
                style={{ background: '#00BFFF', transform: open ? 'translateY(7px) rotate(45deg)' : 'none' }}
              />
              <span
                className="block h-0.5 transition-all"
                style={{ background: '#00BFFF', opacity: open ? 0 : 1 }}
              />
              <span
                className="block h-0.5 transition-all"
                style={{ background: '#00BFFF', transform: open ? 'translateY(-9px) rotate(-45deg)' : 'none' }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(10,10,15,0.97)', borderTop: '1px solid rgba(0,191,255,0.15)' }}
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium"
                  style={{ color: '#A0A0B0', fontFamily: 'Space Grotesk, sans-serif' }}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-sm font-semibold text-center"
                style={{
                  background: 'linear-gradient(135deg, #00BFFF, #00FFD1)',
                  color: '#0A0A0F',
                }}
              >
                Contactar por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
