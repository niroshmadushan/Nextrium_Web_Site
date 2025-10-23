'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, Zap, Award } from 'lucide-react';

const results = [
  {
    icon: TrendingUp,
    metric: '85%',
    label: 'Business Growth',
    description: 'Average revenue increase achieved for our clients',
  },
  {
    icon: Users,
    metric: '150+',
    label: 'Projects Delivered',
    description: 'Successful business solutions and digital products',
  },
  {
    icon: Zap,
    metric: '60%',
    label: 'Cost Reduction',
    description: 'Average operational savings through our solutions',
  },
  {
    icon: Award,
    metric: '98%',
    label: 'Client Satisfaction',
    description: 'Clients who recommend our consulting services',
  },
];

const techStack = [
  'Business Strategy', 'Digital Transformation', 'Process Optimization', 'Data Analytics',
  'System Integration', 'Cloud Solutions', 'Mobile Apps', 'Web Development',
  'Automation', 'AI Solutions', 'Project Management', 'Change Management'
];

export default function ResultsSection() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-8">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(30, 64, 175, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 64, 175, 0.2) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            animation: 'gridPulse 15s ease-in-out infinite',
          }}></div>
        </div>

        {/* Floating Data Particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-sm opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `rgba(${30 + Math.random() * 100}, ${100 + Math.random() * 155}, 246, 0.4)`,
              rotate: `${Math.random() * 45}deg`,
            }}
            animate={{
              y: [0, -50, 0],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Tech Wave Lines */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`wave-${i}`}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-15"
            style={{
              top: `${25 + i * 20}%`,
            }}
            animate={{
              x: ['-50%', '50%'],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes gridPulse {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.02);
          }
        }
      `}</style>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Our Impact</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Transforming businesses through strategic solutions and digital innovation
          </p>
        </motion.div>

        {/* Two Column Layout - Left: Results, Right: Expertise */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Side - Results Cards (2x2 Grid) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-center lg:text-left gradient-text mb-6">
              Key Metrics
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {results.map((result, index) => (
                <motion.div
                  key={result.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card-hover p-4 rounded-xl text-center group"
                >
                  <div className="inline-flex p-2 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 mb-3 group-hover:scale-110 transition-transform">
                    <result.icon className="w-5 h-5 text-white" />
                  </div>

                  <div className="text-2xl font-bold gradient-text mb-1">
                    {result.metric}
                  </div>

                  <h4 className="text-base font-semibold text-gray-800 mb-1">
                    {result.label}
                  </h4>

                  <p className="text-xs text-gray-600">
                    {result.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Expertise Areas */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-center lg:text-left gradient-text mb-6">
              Our Expertise
            </h3>
            
            <div className="glass-card p-6 rounded-xl">
              <div className="grid grid-cols-2 gap-3">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg font-semibold text-blue-700 shadow-md hover:shadow-lg hover:from-blue-100 hover:to-cyan-100 transition-all cursor-pointer text-center text-sm"
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

