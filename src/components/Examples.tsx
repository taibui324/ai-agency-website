'use client'

import { motion } from 'framer-motion'
import { DollarSign, Clock, Zap, Rocket, Phone, Users, Search, Smartphone } from 'lucide-react'

interface ExampleCardProps {
  number: string
  title: string
  description: string
  icon: React.ReactNode
  delay: number
  gradient: string
}

function ExampleCard({ number, title, description, icon, delay, gradient }: ExampleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative"
    >
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 h-full hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden">
        {/* Background gradient on hover */}
        <div className={`absolute inset-0 ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
        
        {/* Number indicator */}
        <div className="flex items-center justify-between mb-6">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg group-hover:shadow-lg group-hover:shadow-purple-500/25 transition-all duration-300"
          >
            {number}
          </motion.div>
          
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center group-hover:bg-purple-500/20 transition-all duration-300"
          >
            {icon}
          </motion.div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-200 transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
          {description}
        </p>

        {/* Animated corner decoration */}
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          whileHover={{ scale: 1, rotate: 45 }}
          className="absolute top-4 right-4 w-2 h-2 bg-purple-500 rounded-sm"
        />
        
        {/* Bottom gradient line */}
        <motion.div
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500"
        />
      </div>
    </motion.div>
  )
}

export default function Examples() {
  const examples = [
    {
      number: '1',
      title: 'Significant Cost Savings',
      description: 'By leveraging the power of AI Voice Agents, Vector Labs AI is able to design and build low latency telephone voice agents that can be used to replace front line humans in customer service or medical environments. These agents are conversational and are able to triage enquiries and route to the most suitable human domain expert.',
      icon: <DollarSign className="w-5 h-5 text-purple-400" />,
      gradient: 'bg-gradient-to-br from-green-500 to-emerald-500',
    },
    {
      number: '2',
      title: 'Hundreds of Hours Saved',
      description: 'Vector Labs AI can deploy domain experts AI Assistants for humans to work with on their phones or laptops. Agents are trained on huge amounts of domain specific data, such as cyber security, and can then provide 24/7 support and assistance to those specialist humans.',
      icon: <Clock className="w-5 h-5 text-blue-400" />,
      gradient: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    },
    {
      number: '3',
      title: 'Get an Advantage',
      description: 'Curleys Custom Chassis, an SME, faced challenges with regular social media posting and generating fresh content ideas. Vector Labs AI developed a personalised social media assistant for the owner, delivering endless content ideas and tailored marketing advice.',
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      gradient: 'bg-gradient-to-br from-yellow-500 to-orange-500',
    },
    {
      number: '4',
      title: 'Embrace the Future',
      description: 'Canterlever maintains a comprehensive online knowledge base for their technical engineers. However, accessing it required engineers to locate a computer and spend valuable time searching for information. To streamline this process, Vector Labs implemented multiple personalised AI assistants—one for each engineer. These assistants are accessible directly from their smartphones, delivering instant, accurate answers to technical queries, anytime and anywhere.',
      icon: <Rocket className="w-5 h-5 text-purple-400" />,
      gradient: 'bg-gradient-to-br from-purple-500 to-pink-500',
    },
  ]

  const capabilities = [
    {
      title: 'AI AGENTS',
      description: 'Autonomous AI agents are able to perform repetitive tasks, such as replying to emails or scheduling meetings and much more, unlocking massive time savings.',
      icon: <Users className="w-6 h-6 text-purple-400" />,
    },
    {
      title: 'AI ASSISTANTS',
      description: 'AI Assistants are trained to work with you. Answering questions, summarising documents and writing reports. AI assistants can be trained on your tone and to match your personality.',
      icon: <Search className="w-6 h-6 text-blue-400" />,
    },
    {
      title: 'AI KNOWLEDGE BASE',
      description: 'Knowledge-base AI assistants consolidate all of an organization&apos;s data into a single, conversational interface. For example, medical AI agents let doctors query patient records using natural language',
      icon: <Phone className="w-6 h-6 text-green-400" />,
    },
    {
      title: 'PUBLIC FACING AI VOICE ASSISTANTS',
      description: 'AI voice assistants are now used in customer-facing services and medical triage, leveraging ultra-low-latency technology to sustain natural, conversational interactions.',
      icon: <Smartphone className="w-6 h-6 text-orange-400" />,
    },
  ]

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* AI Capabilities Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            How AI Can Benefit Your Organisation
          </h2>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <div className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:bg-gray-900/50">
                <div className="flex items-center space-x-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="flex-shrink-0"
                  >
                    {capability.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors duration-300">
                    {capability.title}
                  </h3>
                </div>
                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {capability.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Examples Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Examples of How Vector Labs Could Help Your Organisation
          </h2>
        </motion.div>

        {/* Examples Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {examples.map((example, index) => (
            <ExampleCard
              key={example.number}
              number={example.number}
              title={example.title}
              description={example.description}
              icon={example.icon}
              delay={index}
              gradient={example.gradient}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
