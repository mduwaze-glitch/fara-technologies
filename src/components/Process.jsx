import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { processSteps } from '../data/content'

function StepCard({ step, title, description, index, isLast }) {
  const isLeft = index % 2 === 0

  return (
    <div className={`flex items-start gap-6 sm:gap-10 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}
      >
        <div className={`inline-block p-6 bg-white rounded-2xl border border-gray-100 shadow-sm ${isLeft ? 'md:ml-auto' : ''}`}>
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest mb-2 block">
            Step {step}
          </span>
          <h3 className="text-xl font-bold text-navy-800 mb-2">{title}</h3>
          <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
        </div>
      </motion.div>

      <div className="hidden md:flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-700 to-accent-500 flex items-center justify-center text-white font-bold text-sm shadow-lg z-10"
        >
          {step}
        </motion.div>
        {!isLast && <div className="w-0.5 h-full bg-gradient-to-b from-primary-200 to-accent-200 min-h-[80px]" />}
      </div>

      <div className="hidden md:block flex-1" />
    </div>
  )
}

export default function Process() {
  const containerRef = useRef(null)

  return (
    <section id="process" className="py-20 sm:py-28 bg-[#f8fafc]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-accent-500 uppercase tracking-widest mb-4 block">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-800 tracking-tight mb-6">
            A Complete Product Delivery Process
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            From discovery to deployment, our structured approach ensures quality at every milestone.
          </p>
        </motion.div>

        <div ref={containerRef} className="space-y-12 md:space-y-0">
          {processSteps.map((step, i) => (
            <StepCard
              key={step.step}
              {...step}
              index={i}
              isLast={i === processSteps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
