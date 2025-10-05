'use client'

import { motion } from 'framer-motion'
import { Bot, Zap, Brain, Users, Mic } from 'lucide-react'

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  delay: number
  gradient: string
}

function ServiceCard({ icon, title, description, delay, gradient }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="relative group"
    >
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 h-full hover:border-purple-500/50 transition-all duration-300">
        {/* Animated background gradient */}
        <div className={`absolute inset-0 ${gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
        
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-purple-500/25 transition-all duration-300"
        >
          {icon}
        </motion.div>

        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-200 transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
          {description}
        </p>

        {/* Hover effect decoration */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1, opacity: 1 }}
          className="absolute -top-2 -right-2 w-4 h-4 bg-purple-500 rounded-full"
        />
      </div>
    </motion.div>
  )
}

export default function Services() {
  const services = [
    {
      icon: <Bot className="w-8 h-8 text-white" />,
      title: 'AI Applications',
      description: 'We design, code and deploy custom AI web applications',
      gradient: 'bg-gradient-to-br from-purple-500 to-pink-500',
    },
    {
      icon: <Zap className="w-8 h-8 text-white" />,
      title: 'AI Automation',
      description: 'Automate thousands of repetitive tasks such as order taking, customer care, technical support or admin',
      gradient: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    },
    {
      icon: <Brain className="w-8 h-8 text-white" />,
      title: 'AI Consultancy',
      description: 'We work with you and your team to provide world class machine learning solutions',
      gradient: 'bg-gradient-to-br from-green-500 to-teal-500',
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      title: 'AI Agents',
      description: 'Vector Labs can build and deploy AI agents throughout your organisation to complete tasks for you or to work in a hybrid fashion as an assistant',
      gradient: 'bg-gradient-to-br from-orange-500 to-red-500',
    },
    {
      icon: <Mic className="w-8 h-8 text-white" />,
      title: 'AI Voice Agents',
      description: 'Vector Labs designs and builds low latency AI Voice agents for medical applications and business',
      gradient: 'bg-gradient-to-br from-indigo-500 to-purple-500',
    },
  ]

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            What We Do
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive AI solutions tailored to transform your business operations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={index}
              gradient={service.gradient}
            />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
          >
            Explore Our Services
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
