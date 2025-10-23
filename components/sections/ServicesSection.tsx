'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Users, Building2, Lightbulb, TrendingUp, BarChart3, Zap, Target, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: Monitor,
    title: 'Digital Product Development',
    description: 'Custom digital products and applications that solve real business problems and drive growth for your organization.',
    features: ['Custom Software', 'Web Applications', 'Mobile Apps', 'Product Strategy'],
    color: 'from-blue-400 to-blue-600',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Users,
    title: 'Business Consulting',
    description: 'Strategic consulting services to help you identify problems, optimize processes, and implement effective solutions.',
    features: ['Process Optimization', 'Digital Transformation', 'Strategy Planning', 'Change Management'],
    color: 'from-green-400 to-green-600',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Building2,
    title: 'IT Systems & Solutions',
    description: 'Comprehensive IT infrastructure and system solutions designed to streamline operations and improve efficiency.',
    features: ['System Integration', 'Infrastructure Setup', 'Network Solutions', 'IT Support'],
    color: 'from-purple-400 to-purple-600',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Lightbulb,
    title: 'Business Ideas & Innovation',
    description: 'Transform innovative business ideas into profitable ventures with our strategic guidance and technical expertise.',
    features: ['Idea Validation', 'Business Planning', 'Market Analysis', 'Investment Strategy'],
    color: 'from-orange-400 to-orange-600',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: TrendingUp,
    title: 'Investor Solutions',
    description: 'Comprehensive solutions for investors looking to support and scale innovative business ventures and startups.',
    features: ['Due Diligence', 'Technical Assessment', 'Growth Strategy', 'Portfolio Management'],
    color: 'from-cyan-400 to-cyan-600',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    description: 'Data-driven insights and analytics solutions that help businesses make informed decisions and drive growth.',
    features: ['Data Analytics', 'Business Dashboards', 'Performance Metrics', 'Strategic Insights'],
    color: 'from-red-400 to-red-600',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Zap,
    title: 'Process Automation',
    description: 'Intelligent automation solutions that streamline business processes, reduce costs, and improve productivity.',
    features: ['Workflow Automation', 'System Integration', 'Process Optimization', 'Efficiency Solutions'],
    color: 'from-yellow-400 to-yellow-600',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Target,
    title: 'Problem Solving',
    description: 'Expert problem-solving services that identify root causes and implement effective solutions for business challenges.',
    features: ['Root Cause Analysis', 'Solution Design', 'Implementation Support', 'Results Monitoring'],
    color: 'from-indigo-400 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop&auto=format',
  },
];

export default function ServicesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 3; // Show 3 cards at a time

  // Auto-slide effect - moves one card at a time
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000); // Auto-slide every 4 seconds

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length); // Move one card at a time
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length); // Move one card at a time
  };

  const getVisibleServices = () => {
    const visible = [];
    for (let i = 0; i < cardsToShow; i++) {
      visible.push(services[(currentIndex + i) % services.length]);
    }
    return visible;
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(30, 64, 175, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 64, 175, 0.3) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite',
          }}></div>
        </div>

        {/* Floating Circuit Dots */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Animated Lines */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-20"
            style={{
              width: '100%',
              top: `${20 + i * 15}%`,
            }}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}

        {/* Pulsing Circles */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute rounded-full border-2 border-blue-400 opacity-10"
            style={{
              width: '300px',
              height: '300px',
              left: `${10 + i * 30}%`,
              top: `${20 + i * 20}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">What We Do</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Digital products, business consulting, and innovative solutions that drive real results
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-600 hover:text-white transition-all duration-300 group"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-blue-600 group-hover:text-white" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-600 hover:text-white transition-all duration-300 group"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-blue-600 group-hover:text-white" />
          </button>

          {/* Cards Container - Shows 3 cards, scrolls one at a time */}
          <div className="overflow-hidden px-8 py-6">
            <motion.div
              key={currentIndex}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
              }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {getVisibleServices().map((service, index) => (
                <motion.div
                  key={`${service.title}-${currentIndex}-${index}`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass-card-hover rounded-2xl group cursor-pointer overflow-hidden"
                >
                  {/* Service Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                    {/* Icon Badge */}
                    <div className={`absolute top-4 right-4 p-3 rounded-xl bg-gradient-to-br ${service.color} shadow-lg`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {service.features.slice(0, 2).map((feature) => (
                        <span key={feature} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>

                    <Link 
                      href={`/services/${service.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                      className="inline-flex items-center text-blue-600 font-semibold hover:gap-3 gap-2 transition-all text-sm"
                    >
                      Learn More
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-blue-600'
                    : 'w-2 bg-gray-300 hover:bg-blue-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(50px);
          }
        }
      `}</style>
    </section>
  );
}

