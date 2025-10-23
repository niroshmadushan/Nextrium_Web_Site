'use client';

import { useState, useEffect } from 'react';
import FullPageSlider from '@/components/FullPageSlider';
import { motion } from 'framer-motion';
import { Building2, ShoppingCart, GraduationCap, Heart, Factory, Plane, Car, Home, TrendingUp, Users, Award, Zap, Target, Lightbulb, CheckCircle } from 'lucide-react';

const industries = [
  {
    icon: Building2,
    title: 'Financial Services',
    description: 'Banking, insurance, and fintech solutions for secure and efficient operations.',
    solutions: ['Digital Banking', 'Risk Management', 'Payment Systems', 'Compliance'],
    color: 'from-blue-400 to-blue-600',
    challenges: ['Regulatory Compliance', 'Security Concerns', 'Digital Transformation'],
    results: ['40% Cost Reduction', '99.9% Uptime', '50% Faster Processing'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce & Retail',
    description: 'Online platforms and retail solutions to boost sales and customer experience.',
    solutions: ['Online Stores', 'Inventory Management', 'Customer Analytics', 'Mobile Apps'],
    color: 'from-green-400 to-green-600',
    challenges: ['Inventory Management', 'Customer Experience', 'Omnichannel Integration'],
    results: ['60% Sales Increase', '35% Customer Retention', '25% Cost Savings'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Learning management systems and educational technology for modern institutions.',
    solutions: ['LMS Platforms', 'Student Portals', 'Assessment Tools', 'Virtual Learning'],
    color: 'from-purple-400 to-purple-600',
    challenges: ['Remote Learning', 'Student Engagement', 'Administrative Efficiency'],
    results: ['80% Student Satisfaction', '45% Admin Efficiency', '30% Cost Reduction'],
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Heart,
    title: 'Healthcare',
    description: 'Medical software and healthcare solutions for better patient care.',
    solutions: ['Patient Management', 'Telemedicine', 'Medical Records', 'Health Analytics'],
    color: 'from-red-400 to-red-600',
    challenges: ['Patient Data Security', 'Interoperability', 'Regulatory Compliance'],
    results: ['50% Faster Diagnosis', '90% Patient Satisfaction', '35% Cost Reduction'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'Industrial automation and manufacturing solutions for increased efficiency.',
    solutions: ['Process Automation', 'Quality Control', 'Supply Chain', 'IoT Integration'],
    color: 'from-orange-400 to-orange-600',
    challenges: ['Production Efficiency', 'Quality Control', 'Supply Chain Management'],
    results: ['55% Productivity Increase', '40% Quality Improvement', '30% Cost Reduction'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Plane,
    title: 'Travel & Hospitality',
    description: 'Booking systems and hospitality solutions for seamless guest experiences.',
    solutions: ['Booking Platforms', 'Guest Management', 'Revenue Optimization', 'Mobile Apps'],
    color: 'from-cyan-400 to-cyan-600',
    challenges: ['Guest Experience', 'Revenue Management', 'Operational Efficiency'],
    results: ['70% Guest Satisfaction', '45% Revenue Increase', '25% Operational Savings'],
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Car,
    title: 'Transportation',
    description: 'Fleet management and logistics solutions for efficient transportation.',
    solutions: ['Fleet Tracking', 'Route Optimization', 'Driver Management', 'Analytics'],
    color: 'from-indigo-400 to-indigo-600',
    challenges: ['Fleet Optimization', 'Route Efficiency', 'Driver Safety'],
    results: ['40% Fuel Savings', '60% Route Efficiency', '50% Safety Improvement'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=250&fit=crop&auto=format',
  },
  {
    icon: Home,
    title: 'Real Estate',
    description: 'Property management and real estate platforms for modern transactions.',
    solutions: ['Property Listings', 'Virtual Tours', 'CRM Systems', 'Market Analytics'],
    color: 'from-pink-400 to-pink-600',
    challenges: ['Property Management', 'Client Experience', 'Market Analysis'],
    results: ['65% Sales Increase', '80% Client Satisfaction', '35% Time Savings'],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop&auto=format',
  },
];

function IndustriesOverview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 4; // Show 4 cards at a time

  // Auto-slide effect - moves one card at a time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % industries.length);
    }, 4000); // Auto-slide every 4 seconds

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % industries.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + industries.length) % industries.length);
  };

  const getVisibleIndustries = () => {
    const visible = [];
    for (let i = 0; i < cardsToShow; i++) {
      visible.push(industries[(currentIndex + i) % industries.length]);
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

        {/* Floating Tech Elements */}
        {[...Array(15)].map((_, i) => (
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
        @keyframes gridMove {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(50px);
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
            <span className="gradient-text">Industries We Transform</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Strategic consulting, digital products, and IT solutions across diverse sectors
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

          {/* Cards Container - Shows 4 cards, scrolls one at a time */}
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
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {getVisibleIndustries().map((industry, index) => (
                <motion.div
                  key={`${industry.title}-${currentIndex}-${index}`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass-card-hover rounded-2xl group cursor-pointer overflow-hidden"
                >
                  {/* Industry Image */}
                  <div className="relative h-32 overflow-hidden">
                    <img 
                      src={industry.image} 
                      alt={industry.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${industry.color} opacity-30 group-hover:opacity-40 transition-opacity`}></div>
                    {/* Icon Badge */}
                    <div className={`absolute top-3 right-3 p-2 rounded-lg bg-gradient-to-br ${industry.color} shadow-lg`}>
                      <industry.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {industry.title}
                    </h3>
                    
                    <p className="text-xs text-gray-600 leading-relaxed mb-3 line-clamp-2">
                      {industry.description}
                    </p>

                    <div className="space-y-2">
                      {industry.solutions.slice(0, 2).map((solution) => (
                        <div key={solution} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-center">
                          {solution}
                        </div>
                      ))}
                      {industry.solutions.length > 2 && (
                        <div className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-center">
                          +{industry.solutions.length - 2} more
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {industries.map((_, index) => (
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

function IndustrySolutions() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const solutions = [
    {
      icon: Target,
      title: 'Business Consulting',
      description: 'Strategic analysis and process optimization for industry-specific challenges.',
      industries: ['Financial Services', 'Manufacturing', 'Healthcare', 'Education'],
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: Lightbulb,
      title: 'Digital Products',
      description: 'Custom software and applications tailored to industry requirements.',
      industries: ['E-commerce', 'Real Estate', 'Travel', 'Transportation'],
      color: 'from-green-400 to-green-600',
    },
    {
      icon: Zap,
      title: 'IT Systems & Solutions',
      description: 'Infrastructure and system integration for operational efficiency.',
      industries: ['Manufacturing', 'Healthcare', 'Financial', 'Education'],
      color: 'from-purple-400 to-purple-600',
    },
    {
      icon: TrendingUp,
      title: 'Investor Solutions',
      description: 'Due diligence and technical assessment for investment decisions.',
      industries: ['All Sectors', 'Startups', 'Scale-ups', 'M&A'],
      color: 'from-orange-400 to-orange-600',
    },
  ];

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % solutions.length);
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(timer);
  }, [solutions.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % solutions.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + solutions.length) % solutions.length);
  };

  const getVisibleSolutions = () => {
    const visible = [];
    for (let i = 0; i < 2; i++) {
      visible.push(solutions[(currentIndex + i) % solutions.length]);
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
            <span className="gradient-text">Our Solutions</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive services tailored to industry-specific needs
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

          {/* Cards Container - Shows 2 cards, scrolls one at a time */}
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
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {getVisibleSolutions().map((solution, index) => (
                <motion.div
                  key={`${solution.title}-${currentIndex}-${index}`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass-card-hover p-8 rounded-2xl group cursor-pointer"
                >
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${solution.color} mb-6 group-hover:scale-110 transition-transform`}>
                    <solution.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {solution.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {solution.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Industries:</h4>
                    <div className="flex flex-wrap gap-2">
                      {solution.industries.map((industry) => (
                        <span key={industry} className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                          {industry}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {solutions.map((_, index) => (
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

function IndustryResults() {
  const results = [
    {
      icon: TrendingUp,
      metric: '85%',
      label: 'Business Growth',
      description: 'Average revenue increase across all industries',
    },
    {
      icon: Users,
      metric: '200+',
      label: 'Projects Delivered',
      description: 'Successful implementations across sectors',
    },
    {
      icon: Award,
      metric: '98%',
      label: 'Client Satisfaction',
      description: 'Industries recommend our services',
    },
    {
      icon: Zap,
      metric: '60%',
      label: 'Efficiency Gain',
      description: 'Average operational improvement',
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

        {/* Floating Stars */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-400 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '20px',
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            ⭐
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
            <span className="gradient-text">Industry Impact</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Measurable results across diverse industry sectors
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((result, index) => (
            <motion.div
              key={result.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-card-hover p-6 rounded-2xl text-center group"
            >
              <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 mb-4 group-hover:scale-110 transition-transform">
                <result.icon className="w-6 h-6 text-white" />
              </div>

              <div className="text-4xl font-bold gradient-text mb-2">
                {result.metric}
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {result.label}
              </h3>

              <p className="text-sm text-gray-600">
                {result.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustryCTA() {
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

        {/* Sparkle Effect */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: Math.random() * 3,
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
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <CheckCircle className="w-12 h-12 text-blue-600 mb-6 mx-auto lg:mx-0" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Industry?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Let's discuss how our strategic consulting, digital products, and IT solutions can drive growth in your sector.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(30, 64, 175, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-2xl flex items-center gap-2"
              >
                Schedule Industry Consultation
                <CheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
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

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  scale: [1, 1.02, 1],
                }}
                transition={{ duration: 6, repeat: Infinity }}
                className="glass-card p-3 rounded-3xl overflow-hidden shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&auto=format" 
                  alt="Modern city skyline representing diverse industries"
                  className="w-full h-96 object-cover rounded-2xl"
                />
              </motion.div>

              {/* Floating Badge - Top Right */}
              <motion.div
                animate={{ 
                  y: [0, -12, 0],
                  rotate: [0, 3, 0],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 glass-card p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">50+</div>
                    <div className="text-xs text-gray-600">Industries</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge - Bottom Left */}
              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -3, 0],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 glass-card p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-green-700">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">Leader</div>
                    <div className="text-xs text-gray-600">Position</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function IndustriesPage() {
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
    {
      id: 'overview',
      content: <IndustriesOverview />,
    },
    {
      id: 'solutions',
      content: <IndustrySolutions />,
    },
    {
      id: 'results',
      content: <IndustryResults />,
    },
    {
      id: 'cta',
      content: <IndustryCTA />,
    },
  ];

  return <FullPageSlider sections={sections} />;
}