'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Clock, DollarSign, TrendingUp, Shield } from 'lucide-react'

interface BenefitCardProps {
  icon: React.ReactNode
  title: string
  description: string
  delay: number
}

function BenefitCard({ icon, title, description, delay }: BenefitCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: delay * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      className="group cursor-pointer"
    >
      <div className="flex items-start space-x-4 p-6 rounded-2xl bg-gray-900/30 backdrop-blur-sm border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:bg-gray-900/50">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-purple-500/25 transition-all duration-300"
        >
          {icon}
        </motion.div>
        
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-200 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
            {description}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="flex-shrink-0"
        >
          <ArrowRight className="w-5 h-5 text-purple-400" />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Benefits() {
  const benefits = [
    {
      icon: <Clock className="w-6 h-6 text-white" />,
      title: 'Save Valuable Time',
      description: 'Automate repetitive tasks and streamline workflows to free up your team for strategic work that drives growth.',
    },
    {
      icon: <DollarSign className="w-6 h-6 text-white" />,
      title: 'Reduce Operational Costs',
      description: 'Cut expenses through intelligent automation and optimized processes that eliminate inefficiencies.',
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      title: 'Boost Efficiency',
      description: 'Enhance productivity with AI-powered solutions that work 24/7 to optimize your business operations.',
    },
    {
      icon: <Shield className="w-6 h-6 text-white" />,
      title: 'Stay Competitive',
      description: 'Future-proof your business with cutting-edge AI technology that keeps you ahead of the competition.',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl transform -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl transform -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Unlock Efficiency, Cut Costs and Stay Ahead
              </h2>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Partnering with Vector Lab means transforming the way you do business. Our AI-driven solutions 
                streamline operations, automate tedious tasks, and optimise decision-making processes, giving you 
                back valuable time to focus on growth.
              </p>
              
              <p className="text-lg text-gray-400 mb-8">
                Beyond efficiency, our expertise positions you to stay ahead in a competitive market, ensuring 
                that your business is not just keeping up but leading the way with innovative, future-ready strategies.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
              >
                Transform Your Business
              </motion.button>
            </motion.div>
          </div>

          {/* Right side - Benefits */}
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <BenefitCard
                key={benefit.title}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                delay={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
