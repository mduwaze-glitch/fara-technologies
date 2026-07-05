import { motion } from 'framer-motion'
import { automationServices, automationPricing } from '../data/content'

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

function PricingCard({ service, features, timeline, price, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: i * 0.1 }}
      className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm"
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-bold text-navy-800">{service}</h4>
        <span className="text-lg font-black bg-gradient-to-r from-primary-700 to-accent-500 bg-clip-text text-transparent whitespace-nowrap">
          {price}
        </span>
      </div>
      <p className="text-xs text-gray-400 mb-3">
        Timeline: {timeline}
      </p>
      <p className="text-sm text-gray-500 leading-relaxed">{features}</p>
    </motion.div>
  )
}

export default function ServicesAutomation() {
  return (
    <section className="py-20 sm:py-28 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-accent-500 uppercase tracking-widest mb-4 block">
            Automation & AI
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-800 tracking-tight mb-6">
            Business Automation & AI Solutions
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Intelligent systems that work around the clock to streamline operations, reduce costs, and unlock new growth opportunities.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {automationServices.map((service, i) => (
            <ServiceCard key={service.title} {...service} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-700 to-primary-500 text-white font-semibold text-sm rounded-full shadow-lg">
            Reduce operational costs by up to 60% with intelligent automation
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-navy-800 text-center mb-8">Investment</h3>
          <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {automationPricing.map((item, i) => (
              <PricingCard key={item.service} {...item} i={i} />
            ))}
          </div>
          <p className="text-center text-sm text-gray-400 mt-6">
            Includes 30-day post-launch support.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
