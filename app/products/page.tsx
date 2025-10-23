'use client';

import { useState, useEffect } from 'react';
import FullPageSlider from '@/components/FullPageSlider';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Workflow, Headphones, Building2, Users, ShoppingCart, ArrowRight, CheckCircle, Zap, Shield, Award } from 'lucide-react';

const products = [
  {
    icon: Workflow,
    name: 'NextriFlow',
    slug: 'nextriflow',
    tagline: 'Workflow Automation Platform',
    description: 'Streamline your business processes with intelligent workflow automation. Reduce manual tasks and increase productivity.',
    features: ['Visual Workflow Builder', 'Multi-Channel Integration', 'Real-time Analytics', 'Custom Triggers'],
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: Headphones,
    name: 'NextriDesk',
    slug: 'nextrides<bk',
    tagline: 'Customer Support System',
    description: 'Deliver exceptional customer support with our comprehensive helpdesk solution. Manage tickets and delight customers.',
    features: ['Ticket Management', 'Knowledge Base', 'Live Chat', 'Performance Reports'],
    color: 'from-cyan-400 to-cyan-600',
  },
  {
    icon: Building2,
    name: 'NextriERP',
    slug: 'nextrierp',
    tagline: 'Modular ERP Solution',
    description: 'Complete enterprise resource planning system designed for growing businesses. Manage everything from one platform.',
    features: ['Finance & Accounting', 'Inventory Management', 'Sales & CRM', 'Supply Chain'],
    color: 'from-purple-400 to-purple-600',
  },
  {
    icon: Users,
    name: 'NextriHRM',
    slug: 'nextrihrm',
    tagline: 'Human Resource Management',
    description: 'Modern HR solution to manage your workforce effectively. From recruitment to retirement, all in one place.',
    features: ['Employee Database', 'Payroll Processing', 'Leave Management', 'Performance Reviews'],
    color: 'from-green-400 to-green-600',
  },
  {
    icon: ShoppingCart,
    name: 'NextriPOS',
    slug: 'nextripos',
    tagline: 'Point of Sale System',
    description: 'Fast, reliable, and feature-rich POS system for retail businesses. Process sales and grow your business.',
    features: ['Quick Checkout', 'Inventory Sync', 'Multiple Payments', 'Sales Analytics'],
    color: 'from-orange-400 to-orange-600',
  },
];

function ProductsHero() {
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

        {/* Floating Product Icons */}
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
            {['💼', '🛠️', '📊', '⚙️', '🚀'][i % 5]}
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }
      `}</style>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Products</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12">
            Powerful, productized solutions designed to solve real business challenges
          </p>

          {/* Product Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { value: '5', label: 'Products' },
              { value: '1000+', label: 'Active Users' },
              { value: '99.9%', label: 'Uptime' },
              { value: '24/7', label: 'Support' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card-hover p-6 rounded-2xl"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProductsOverview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 3;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < cardsToShow; i++) {
      visible.push(products[(currentIndex + i) % products.length]);
    }
    return visible;
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Hexagon Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%231e40af' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
            animation: 'hexMove 20s linear infinite',
          }}></div>
        </div>

        {/* Floating Product Icons */}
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
        @keyframes hexMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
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
            <span className="gradient-text">Our Product Suite</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Enterprise-grade solutions for modern businesses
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
              {getVisibleProducts().map((product, index) => (
                <motion.div
                  key={`${product.name}-${currentIndex}-${index}`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass-card-hover p-8 rounded-2xl group cursor-pointer"
                >
                  <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${product.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <product.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-blue-600 font-semibold mb-3">
                    {product.tagline}
                  </p>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.slice(0, 2).map((feature) => (
                      <span key={feature} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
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
            {products.map((_, index) => (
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

function WhyChooseProducts() {
  const reasons = [
    {
      icon: Zap,
      title: 'Quick Deployment',
      description: 'Get up and running in days, not months. Our products are designed for rapid implementation.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Built with security, scalability, and reliability at the core. Trust your business to our solutions.',
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: '1000+ businesses trust our products. Join successful companies across multiple industries.',
    },
    {
      icon: CheckCircle,
      title: 'Customizable',
      description: 'Adapt our solutions to your unique business needs with extensive customization options.',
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
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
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
            Why Choose <span className="gradient-text">Our Products</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Built for performance, security, and scalability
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

function ProductsCTA() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">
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
        {[...Array(15)].map((_, i) => (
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
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Request a demo and see how our products can revolutionize your operations.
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
                Request Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card-hover px-8 py-4 rounded-full font-semibold text-lg text-gray-700"
              >
                Contact Sales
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
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop&auto=format" 
                  alt="Modern product dashboard"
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
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">Fast</div>
                    <div className="text-xs text-gray-600">Deploy</div>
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
                    <div className="text-xl font-bold gradient-text">Top</div>
                    <div className="text-xs text-gray-600">Rated</div>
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

export default function ProductsPage() {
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
    { id: 'hero', content: <ProductsHero /> },
    { id: 'overview', content: <ProductsOverview /> },
    { id: 'why-choose', content: <WhyChooseProducts /> },
    { id: 'cta', content: <ProductsCTA /> },
  ];

  return <FullPageSlider sections={sections} />;
}
