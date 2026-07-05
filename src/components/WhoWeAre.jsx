import { motion } from 'framer-motion'
import { expertiseServices } from '../data/content'

export default function WhoWeAre() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-accent-500 uppercase tracking-widest mb-4 block">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-800 tracking-tight mb-6">
            A Full-Service Digital Transformation Agency
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            FARA Technologies is a full-service digital transformation agency delivering branding, web, automation, AI, and enterprise IT solutions tailored to your specific needs.
          </p>
        </motion.div>

        <div className="mb-12">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xl font-bold text-navy-800 text-center mb-8"
          >
            Expertise Services in:
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {expertiseServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ scale: 1.03, boxShadow: '0 10px 40px -10px rgba(37, 99, 235, 0.15)' }}
                className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm cursor-default"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-50 to-accent-50">
                  <service.icon size={22} className="text-primary-600" />
                </div>
                <span className="font-semibold text-navy-800 text-sm sm:text-base">{service.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
