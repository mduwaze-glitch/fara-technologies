import { motion } from 'framer-motion'
import { webServices, webPricing } from '../data/content'

function ServiceCard({ icon: Icon, title, description, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      whileHover={{ scale: 1.03, boxShadow: '0 10px 40px -10px rgba(37, 99, 235, 0.15)' }}
      className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-50 to-accent-50 mb-4">
        <Icon size={22} className="text-primary-600" />
      </div>
      <h3 className="text-lg font-bold text-navy-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </motion.div>
  )
}

function PricingCard({ service, price, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: i * 0.1 }}
      className="flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 shadow-sm"
    >
      <span className="font-semibold text-navy-800 text-sm sm:text-base">{service}</span>
      <span className="text-lg font-black bg-gradient-to-r from-primary-700 to-accent-500 bg-clip-text text-transparent">
        {price}
      </span>
    </motion.div>
  )
}

export default function ServicesWeb() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-accent-500 uppercase tracking-widest mb-4 block">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-800 tracking-tight mb-6">
            Web Development & Digital Growth
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            From high-converting landing pages to full-scale e-commerce platforms — we build digital experiences that drive results.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {webServices.map((service, i) => (
            <ServiceCard key={service.title} {...service} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-6 py-3 bg-primary-50 text-primary-700 font-semibold text-sm rounded-full border border-primary-100">
            Mobile-first. SEO-optimized. Performance-driven.
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-navy-800 text-center mb-8">Pricing</h3>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {webPricing.map((item, i) => (
              <PricingCard key={item.service} {...item} i={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
