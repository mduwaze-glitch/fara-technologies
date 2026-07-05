import { motion } from 'framer-motion'
import { Phone, Mail, Globe, MapPin, ArrowRight } from 'lucide-react'
import { navLinks } from '../data/content'

const socialLinks = [
  { name: 'LinkedIn', href: '#' },
  { name: 'Twitter', href: '#' },
  { name: 'Instagram', href: '#' },
  { name: 'Facebook', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-white pt-20 sm:pt-28 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-primary-300 to-accent-400 bg-clip-text text-transparent">
                FARA
              </span>
              <p className="text-sm text-white/50 mt-2 tracking-widest uppercase">
                Technologies
              </p>
              <p className="text-white/60 mt-4 max-w-sm leading-relaxed text-sm">
                Strategy. Design. Technology. Results. Your full-stack digital growth partner.
              </p>
              <div className="flex gap-3 mt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 hover:text-white transition-colors text-xs font-medium"
                  >
                    {social.name[0]}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {['About', 'Case Studies', 'Process', 'FAQ', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {['Web Development', 'Automation & AI', 'Enterprise IT'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-sm text-white/50 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-bold text-white mt-8 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-white/50">
                <Phone size={14} className="text-accent-400" />
                9361310085
              </li>
              <li className="flex items-center gap-2 text-sm text-white/50">
                <Mail size={14} className="text-accent-400" />
                faratech.in@gmail.com
              </li>
              <li className="flex items-center gap-2 text-sm text-white/50">
                <Globe size={14} className="text-accent-400" />
                faratech.in
              </li>
              <li className="flex items-center gap-2 text-sm text-white/50">
                <MapPin size={14} className="text-accent-400" />
                Chennai, Tamil Nadu
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} FARA Technologies. All rights reserved.
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            Book a Strategy Call
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  )
}
