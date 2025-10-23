'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, ShoppingCart, GraduationCap, Heart, Factory, Plane, Car, Home, ChevronLeft, ChevronRight } from 'lucide-react';

const industries = [
  {
    icon: Building2,
    title: 'Financial Services',
    description: 'Banking, insurance, and fintech solutions for secure and efficient operations.',
    color: 'from-blue-400 to-blue-600',
    solutions: ['Digital Banking', 'Risk Management', 'Payment Systems', 'Compliance'],
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce & Retail',
    description: 'Online platforms and retail solutions to boost sales and customer experience.',
    color: 'from-green-400 to-green-600',
    solutions: ['Online Stores', 'Inventory Management', 'Customer Analytics', 'Mobile Apps'],
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Learning management systems and educational technology for modern institutions.',
    color: 'from-purple-400 to-purple-600',
    solutions: ['LMS Platforms', 'Student Portals', 'Assessment Tools', 'Virtual Learning'],
  },
  {
    icon: Heart,
    title: 'Healthcare',
    description: 'Medical software and healthcare solutions for better patient care.',
    color: 'from-red-400 to-red-600',
    solutions: ['Patient Management', 'Telemedicine', 'Medical Records', 'Health Analytics'],
  },
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'Industrial automation and manufacturing solutions for increased efficiency.',
    color: 'from-orange-400 to-orange-600',
    solutions: ['Process Automation', 'Quality Control', 'Supply Chain', 'IoT Integration'],
  },
  {
    icon: Plane,
    title: 'Travel & Hospitality',
    description: 'Booking systems and hospitality solutions for seamless guest experiences.',
    color: 'from-cyan-400 to-cyan-600',
    solutions: ['Booking Platforms', 'Guest Management', 'Revenue Optimization', 'Mobile Apps'],
  },
  {
    icon: Car,
    title: 'Transportation',
    description: 'Fleet management and logistics solutions for efficient transportation.',
    color: 'from-indigo-400 to-indigo-600',
    solutions: ['Fleet Tracking', 'Route Optimization', 'Driver Management', 'Analytics'],
  },
  {
    icon: Home,
    title: 'Real Estate',
    description: 'Property management and real estate platforms for modern transactions.',
    color: 'from-pink-400 to-pink-600',
    solutions: ['Property Listings', 'Virtual Tours', 'CRM Systems', 'Market Analytics'],
  },
];

export default function IndustriesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 4; // Show 4 cards at a time

  // Auto-slide effect - moves one card at a time
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000); // Auto-slide every 4 seconds

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % industries.length); // Move one card at a time
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + industries.length) % industries.length); // Move one card at a time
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
        {/* Animated Dot Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='15' cy='15' r='2' fill='%231e40af'/%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px',
            animation: 'dotMove 20s linear infinite',
          }}></div>
        </div>

        {/* Floating Geometric Shapes */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: '20px',
              height: '20px',
              background: i % 2 === 0 ? '#1e40af' : '#3b82f6',
              borderRadius: i % 3 === 0 ? '50%' : '0%',
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes dotMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(30px, 30px);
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
            <span className="gradient-text">Industries We Serve</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Tailored solutions for diverse industries and business sectors
          </p>
        </motion.div>

        {/* Industries Carousel */}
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
                  className="glass-card-hover p-6 rounded-2xl group cursor-pointer"
                >
                  <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${industry.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <industry.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-3">
                    {industry.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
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
