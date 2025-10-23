'use client';

import { motion } from 'framer-motion';
import { Search, Lightbulb, Cog, CheckCircle, Users, Target } from 'lucide-react';

const processSteps = [
  {
    icon: Search,
    title: 'Discovery',
    description: 'We analyze your business challenges and identify opportunities for growth and improvement.',
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: Lightbulb,
    title: 'Strategy',
    description: 'Develop a comprehensive strategy tailored to your specific business needs and goals.',
    color: 'from-green-400 to-green-600',
  },
  {
    icon: Cog,
    title: 'Implementation',
    description: 'Execute the solution with precision, ensuring minimal disruption to your operations.',
    color: 'from-purple-400 to-purple-600',
  },
  {
    icon: CheckCircle,
    title: 'Optimization',
    description: 'Continuously monitor and optimize the solution for maximum efficiency and results.',
    color: 'from-orange-400 to-orange-600',
  },
];

const benefits = [
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Experienced professionals with deep industry knowledge',
  },
  {
    icon: Target,
    title: 'Proven Results',
    description: 'Track record of successful business transformations',
  },
];

export default function ProcessSection() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Circuit Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0l20 20-20 20L0 20z' fill='none' stroke='%231e40af' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '40px 40px',
            animation: 'circuitMove 30s linear infinite',
          }}></div>
        </div>

        {/* Floating Tech Elements */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes circuitMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(40px, 40px);
          }
        }
      `}</style>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Our Process</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            A proven methodology that delivers consistent results for your business
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-card-hover p-6 rounded-2xl text-center group relative"
            >
              {/* Step Number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>

              <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${step.color} mb-4 group-hover:scale-110 transition-transform`}>
                <step.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                {step.title}
              </h3>
              
              <p className="text-sm text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-center mb-8 gradient-text">
            Why Choose Us
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-1">
                    {benefit.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
