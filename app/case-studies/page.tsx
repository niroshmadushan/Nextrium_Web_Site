'use client';

import { useState, useEffect } from 'react';
import FullPageSlider from '@/components/FullPageSlider';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Clock, Award, Target, Zap, CheckCircle, ArrowRight, Building2, ShoppingCart, Factory, Heart } from 'lucide-react';

const caseStudies = [
  {
    id: 'retailmax',
    client: 'RetailMax',
    industry: 'Retail & E-commerce',
    icon: ShoppingCart,
    problem: 'Manual order processing causing delays and errors',
    solution: 'Implemented automated workflow and inventory management system',
    results: [
      { icon: Clock, label: 'Faster Processing', value: '40%' },
      { icon: TrendingUp, label: 'Error Reduction', value: '85%' },
      { icon: Award, label: 'Customer Satisfaction', value: '95%' },
    ],
    color: 'from-pink-400 to-pink-600',
    bgColor: 'from-pink-50 to-pink-100',
    testimonial: '"The automation has transformed our operations completely. We can now handle 3x more orders with the same team."',
    testimonialAuthor: 'Sarah Johnson, Operations Director',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=600&fit=crop&auto=format',
  },
  {
    id: 'healthcare',
    client: 'HealthCare Plus',
    industry: 'Healthcare',
    icon: Heart,
    problem: 'Fragmented patient data across multiple systems',
    solution: 'Developed integrated patient management and EHR system',
    results: [
      { icon: Users, label: 'Patients Managed', value: '10K+' },
      { icon: Clock, label: 'Time Saved', value: '60%' },
      { icon: TrendingUp, label: 'Data Accuracy', value: '99%' },
    ],
    color: 'from-red-400 to-red-600',
    bgColor: 'from-red-50 to-red-100',
    testimonial: '"Patient care has improved dramatically with unified data access. Our staff can now focus on what matters most."',
    testimonialAuthor: 'Dr. Michael Chen, Chief Medical Officer',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&h=600&fit=crop&auto=format',
  },
  {
    id: 'manufacturing',
    client: 'ManufactureCo',
    industry: 'Manufacturing',
    icon: Factory,
    problem: 'Inefficient production planning and scheduling',
    solution: 'Implemented ERP system with custom production modules',
    results: [
      { icon: TrendingUp, label: 'Production Increase', value: '35%' },
      { icon: Clock, label: 'Downtime Reduction', value: '50%' },
      { icon: Award, label: 'Cost Savings', value: '$2M' },
    ],
    color: 'from-orange-400 to-orange-600',
    bgColor: 'from-orange-50 to-orange-100',
    testimonial: '"The ROI was incredible. We recovered our investment in just 8 months and continue to see improvements."',
    testimonialAuthor: 'David Thompson, CEO',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=600&fit=crop&auto=format',
  },
  {
    id: 'fintech',
    client: 'FinTech Solutions',
    industry: 'Financial Services',
    icon: Building2,
    problem: 'Legacy systems unable to scale with business growth',
    solution: 'Cloud-based digital banking platform with modern architecture',
    results: [
      { icon: Users, label: 'User Growth', value: '200%' },
      { icon: Zap, label: 'Transaction Speed', value: '10x' },
      { icon: Award, label: 'System Uptime', value: '99.9%' },
    ],
    color: 'from-blue-400 to-blue-600',
    bgColor: 'from-blue-50 to-blue-100',
    testimonial: '"Migrating to the new platform was seamless, and our customers love the improved performance and features."',
    testimonialAuthor: 'Emily Rodriguez, CTO',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=600&fit=crop&auto=format',
  },
];

function CaseStudiesHero() {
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

        {/* Floating Success Icons */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-400 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '24px',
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
            {i % 3 === 0 ? '✓' : i % 3 === 1 ? '⭐' : '🎯'}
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Success Stories</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-12">
              Real results from real clients across diverse industries
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '200+', label: 'Projects' },
                { value: '95%', label: 'Success' },
                { value: '50+', label: 'Industries' },
                { value: '$10M+', label: 'Savings' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="glass-card-hover p-5 rounded-2xl"
                >
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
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
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop&auto=format" 
                  alt="Team collaboration and success"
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
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">Growth</div>
                    <div className="text-xs text-gray-600">Focused</div>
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
                    <div className="text-xl font-bold gradient-text">Proven</div>
                    <div className="text-xs text-gray-600">Results</div>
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

function CaseStudyDetailSection({ study, index }: { study: typeof caseStudies[0], index: number }) {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${study.bgColor} opacity-30`}></div>
        
        {/* Floating Industry Icons */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <study.icon className="w-8 h-8 text-gray-400" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Side - Story (1/3) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${study.color}`}>
                <study.icon className="w-6 h-6 text-white" />
              </div>
              <span className={`px-4 py-1 rounded-full bg-gradient-to-r ${study.color} text-white font-semibold text-sm`}>
                {study.industry}
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">
              {study.client}
            </h2>

            <div className="space-y-4">
              <div className="glass-card p-5 rounded-xl">
                <div className="flex items-start gap-3 mb-2">
                  <Target className="w-5 h-5 text-blue-600 mt-1" />
                  <h3 className="text-lg font-bold text-gray-800">Challenge</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{study.problem}</p>
              </div>

              <div className="glass-card p-5 rounded-xl">
                <div className="flex items-start gap-3 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                  <h3 className="text-lg font-bold text-gray-800">Solution</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{study.solution}</p>
              </div>
            </div>

            {/* Testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="glass-card p-5 rounded-xl border-l-4 border-blue-500 mt-4"
            >
              <p className="text-sm text-gray-700 italic mb-2">
                {study.testimonial}
              </p>
              <p className="text-xs font-semibold text-gray-800">
                — {study.testimonialAuthor}
              </p>
            </motion.div>
          </motion.div>

          {/* Middle - Image (1/3) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 hidden lg:block"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                scale: [1, 1.02, 1],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              className="glass-card p-3 rounded-2xl overflow-hidden shadow-xl sticky top-24"
            >
              <img 
                src={study.image} 
                alt={study.client}
                className="w-full h-[500px] object-cover rounded-xl"
              />
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${study.color} opacity-10`}></div>
            </motion.div>
          </motion.div>

          {/* Right Side - Results (1/3) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-2">
              <Award className="w-7 h-7" />
              Results & Impact
            </h3>
            
            <div className="space-y-4">
              {study.results.map((result, idx) => (
                <motion.div
                  key={result.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card-hover p-5 rounded-xl flex items-center gap-4"
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${study.color}`}>
                    <result.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-3xl font-bold gradient-text">
                      {result.value}
                    </div>
                    <div className="text-sm text-gray-600">
                      {result.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CaseStudiesCTA() {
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
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <TrendingUp className="w-12 h-12 text-blue-600 mb-6 mx-auto lg:mx-0" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Join hundreds of satisfied clients who have transformed their businesses with our solutions.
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
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card-hover px-8 py-4 rounded-full font-semibold text-lg text-gray-700"
              >
                Schedule Consultation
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
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&auto=format" 
                  alt="Success team celebration"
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
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">200+</div>
                    <div className="text-xs text-gray-600">Success</div>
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
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">98%</div>
                    <div className="text-xs text-gray-600">Happy</div>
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

export default function CaseStudiesPage() {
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
      id: 'hero',
      content: <CaseStudiesHero />,
    },
    ...caseStudies.map((study, index) => ({
      id: study.id,
      content: <CaseStudyDetailSection study={study} index={index} />,
    })),
    {
      id: 'cta',
      content: <CaseStudiesCTA />,
    },
  ];

  return <FullPageSlider sections={sections} />;
}
