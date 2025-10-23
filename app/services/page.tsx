'use client';

import { useState, useEffect } from 'react';
import FullPageSlider from '@/components/FullPageSlider';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Monitor, Users, Building2, Lightbulb, TrendingUp, Target, ArrowRight, Zap, BarChart3, CheckCircle, Award, Clock, Shield } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Digital Product Development',
    slug: 'digital-product-development',
    description: 'Custom digital products and applications that solve real business problems and drive growth for your organization.',
    features: ['Custom Software', 'Web Applications', 'Mobile Apps', 'Product Strategy'],
    benefits: ['Scalable Solutions', 'User-Centric Design', 'Agile Development', 'Continuous Support'],
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: Users,
    title: 'Business Consulting',
    slug: 'business-consulting',
    description: 'Strategic consulting services to help you identify problems, optimize processes, and implement effective solutions.',
    features: ['Process Optimization', 'Digital Transformation', 'Strategy Planning', 'Change Management'],
    benefits: ['Improved Efficiency', 'Cost Reduction', 'Better Decision Making', 'Competitive Advantage'],
    color: 'from-green-400 to-green-600',
  },
  {
    icon: Building2,
    title: 'IT Systems & Solutions',
    slug: 'it-systems-solutions',
    description: 'Comprehensive IT infrastructure and system solutions designed to streamline operations and improve efficiency.',
    features: ['System Integration', 'Infrastructure Setup', 'Network Solutions', 'IT Support'],
    benefits: ['Reliable Systems', 'Enhanced Security', 'Better Performance', '24/7 Support'],
    color: 'from-purple-400 to-purple-600',
  },
  {
    icon: Lightbulb,
    title: 'Business Ideas & Innovation',
    slug: 'business-ideas-innovation',
    description: 'Transform innovative business ideas into profitable ventures with our strategic guidance and technical expertise.',
    features: ['Idea Validation', 'Business Planning', 'Market Analysis', 'Investment Strategy'],
    benefits: ['Validated Concepts', 'Clear Roadmap', 'Risk Mitigation', 'Investor Ready'],
    color: 'from-orange-400 to-orange-600',
  },
  {
    icon: TrendingUp,
    title: 'Investor Solutions',
    slug: 'investor-solutions',
    description: 'Comprehensive solutions for investors looking to support and scale innovative business ventures and startups.',
    features: ['Due Diligence', 'Technical Assessment', 'Growth Strategy', 'Portfolio Management'],
    benefits: ['Informed Decisions', 'Risk Assessment', 'ROI Optimization', 'Expert Guidance'],
    color: 'from-cyan-400 to-cyan-600',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    slug: 'business-intelligence',
    description: 'Data-driven insights and analytics solutions that help businesses make informed decisions and drive growth.',
    features: ['Data Analytics', 'Business Dashboards', 'Performance Metrics', 'Strategic Insights'],
    benefits: ['Better Insights', 'Data-Driven Decisions', 'Performance Tracking', 'Predictive Analytics'],
    color: 'from-red-400 to-red-600',
  },
  {
    icon: Zap,
    title: 'Process Automation',
    slug: 'process-automation',
    description: 'Intelligent automation solutions that streamline business processes, reduce costs, and improve productivity.',
    features: ['Workflow Automation', 'System Integration', 'Process Optimization', 'Efficiency Solutions'],
    benefits: ['Time Savings', 'Cost Reduction', 'Error Minimization', 'Increased Productivity'],
    color: 'from-yellow-400 to-yellow-600',
  },
  {
    icon: Target,
    title: 'Problem Solving',
    slug: 'problem-solving',
    description: 'Expert problem-solving services that identify root causes and implement effective solutions for business challenges.',
    features: ['Root Cause Analysis', 'Solution Design', 'Implementation Support', 'Results Monitoring'],
    benefits: ['Faster Resolution', 'Long-term Solutions', 'Proven Methodologies', 'Measurable Results'],
    color: 'from-indigo-400 to-indigo-600',
  },
];

function ServicesHero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(30, 64, 175, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 64, 175, 0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            animation: 'gridMove 25s linear infinite',
          }}></div>
        </div>

        {/* Floating Service Icons */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-400 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '32px',
            }}
            animate={{
              y: [0, -40, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['💼', '💡', '⚡', '🎯', '📊'][i % 5]}
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(60px, 60px);
          }
        }
      `}</style>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">Our Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12">
            Comprehensive solutions for digital transformation and business growth
          </p>

          {/* Service Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { icon: Monitor, label: 'Digital Products', count: '50+ Delivered' },
              { icon: Users, label: 'Consulting', count: '200+ Projects' },
              { icon: Building2, label: 'IT Solutions', count: '100+ Systems' },
              { icon: TrendingUp, label: 'Innovation', count: '30+ Ventures' },
            ].map((category, index) => (
              <motion.div
                key={category.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card-hover p-6 rounded-2xl group cursor-pointer"
              >
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 mb-3 group-hover:scale-110 transition-transform">
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-sm font-bold text-gray-800 mb-1">{category.label}</h3>
                <p className="text-xs text-gray-500">{category.count}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 3;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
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
            <span className="gradient-text">What We Offer</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive services tailored to your business needs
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
            <motion.svg
              className="w-6 h-6 text-blue-600 group-hover:text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </motion.svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-600 hover:text-white transition-all duration-300 group"
            aria-label="Next slide"
          >
            <motion.svg
              className="w-6 h-6 text-blue-600 group-hover:text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </motion.svg>
          </button>

          {/* Cards Container */}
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
                  className="glass-card-hover p-8 rounded-2xl group cursor-pointer"
                >
                  <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${service.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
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
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center text-blue-600 font-semibold hover:gap-3 gap-2 transition-all text-sm"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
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
    </section>
  );
}

function WhyChooseOurServices() {
  const reasons = [
    {
      icon: Award,
      title: 'Proven Expertise',
      description: '200+ successful projects across multiple industries with measurable results.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Seasoned professionals with deep domain knowledge and technical skills.',
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'Agile methodology ensuring on-time delivery without compromising quality.',
    },
    {
      icon: Shield,
      title: 'Long-term Support',
      description: 'Comprehensive support and maintenance for sustained success.',
    },
  ];

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Wave Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0c16.569 0 30 13.431 30 30s-13.431 30-30 30S0 46.569 0 30 13.431 0 30 0z' fill='none' stroke='%231e40af' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
            animation: 'waveMove 25s linear infinite',
          }}></div>
        </div>

        {/* Floating Check Marks */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-green-400 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '24px',
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            ✓
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        @keyframes waveMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(60px, 60px);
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
            Why Choose <span className="gradient-text">Our Services</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            What sets our services apart from the competition
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-card-hover p-6 rounded-2xl text-center group"
            >
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 mb-4 group-hover:scale-110 transition-transform">
                <reason.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{reason.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesCTA() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        {/* Animated Hexagon Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%231e40af' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
            animation: 'hexMove 20s linear infinite',
          }}></div>
        </div>

        {/* Glowing Orbs */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${150 + i * 50}px`,
              height: `${150 + i * 50}px`,
              left: `${10 + i * 15}%`,
              top: `${20 + i * 10}%`,
              background: i % 2 === 0 
                ? 'radial-gradient(circle, rgba(30, 64, 175, 0.15) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes hexMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(60px, 60px);
          }
        }
      `}</style>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="glass-card p-12 md:p-16 rounded-3xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <CheckCircle className="w-16 h-16 text-blue-600 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Let's discuss how our services can help transform your business and drive sustainable growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(30, 64, 175, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-2xl flex items-center gap-2"
            >
              Request Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-card-hover px-8 py-4 rounded-full font-semibold text-lg text-gray-700"
            >
              View Case Studies
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  // Hide footer on slider pages
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (footer) {
      (footer as HTMLElement).style.display = 'none';
    }
    return () => {
      const footer = document.querySelector('footer');
      if (footer) {
        (footer as HTMLElement).style.display = '';
      }
    };
  }, []);

  const sections = [
    { id: 'hero', content: <ServicesHero /> },
    { id: 'overview', content: <ServicesOverview /> },
    { id: 'why-choose', content: <WhyChooseOurServices /> },
    { id: 'cta', content: <ServicesCTA /> },
  ];

  return <FullPageSlider sections={sections} />;
}
