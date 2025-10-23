'use client';

import { useState, useEffect } from 'react';
import FullPageSlider from '@/components/FullPageSlider';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Globe, Linkedin, Twitter, Facebook, Instagram, Youtube, CheckCircle } from 'lucide-react';

function ContactHeroSection() {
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

        {/* Floating Contact Icons */}
        {[...Array(15)].map((_, i) => (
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
            {['📧', '📱', '📍', '💬', '🌐'][i % 5]}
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
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12">
              Ready to transform your business? Let's start a conversation.
            </p>

            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: Mail, label: 'Email', value: 'info@nextrium.com', href: 'mailto:info@nextrium.com' },
                { icon: Phone, label: 'Call', value: '+94 11 234 5678', href: 'tel:+94112345678' },
                { icon: MessageCircle, label: 'WhatsApp', value: '+94 77 123 4567', href: 'https://wa.me/94771234567' },
              ].map((contact, index) => (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-card-hover p-5 rounded-2xl text-center group cursor-pointer"
                >
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 mb-3 group-hover:scale-110 transition-transform">
                    <contact.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-gray-800 mb-1">{contact.label}</h3>
                  <p className="text-xs text-gray-600">{contact.value}</p>
                </motion.a>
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
                  src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=600&h=400&fit=crop&auto=format" 
                  alt="Contact us - Customer support team"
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
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">24/7</div>
                    <div className="text-xs text-gray-600">Available</div>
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
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xl font-bold gradient-text">Fast</div>
                    <div className="text-xs text-gray-600">Reply</div>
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

function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Thank you! We will contact you soon.');
    setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Send us a <span className="gradient-text">Message</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Fill out the form below and we'll get back to you within 24 hours
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 rounded-3xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Message Box */}
            <div className="flex flex-col">
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                className="flex-1 px-4 py-3 rounded-xl bg-white/60 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                placeholder="Tell us about your project or inquiry..."
                style={{ minHeight: '100%' }}
              />
            </div>

            {/* Right Side - Form Fields */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="+94 77 123 4567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                  Service of Interest
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/60 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                >
                  <option value="">Select a service</option>
                  <option value="business-consulting">Business Consulting</option>
                  <option value="digital-products">Digital Products</option>
                  <option value="it-systems">IT Systems & Solutions</option>
                  <option value="investor-solutions">Investor Solutions</option>
                  <option value="process-automation">Process Automation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function ContactInfoSection() {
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
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Contact <span className="gradient-text">Information</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Multiple ways to reach us - choose what works best for you
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 rounded-3xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Contact Cards */}
            <div className="glass-card-hover p-5 rounded-xl flex items-start gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex-shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">Email</h3>
                <p className="text-gray-600 text-xs">info@nextrium.com</p>
                <p className="text-gray-600 text-xs">support@nextrium.com</p>
              </div>
            </div>

            <div className="glass-card-hover p-5 rounded-xl flex items-start gap-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-green-700 rounded-lg flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">Phone</h3>
                <p className="text-gray-600 text-xs">Main: +94 11 234 5678</p>
                <p className="text-gray-600 text-xs">Mobile: +94 77 123 4567</p>
              </div>
            </div>

            <div className="glass-card-hover p-5 rounded-xl flex items-start gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">WhatsApp</h3>
                <p className="text-gray-600 text-xs">+94 77 123 4567</p>
                <p className="text-gray-500 text-xs">9 AM - 6 PM</p>
              </div>
            </div>

            <div className="glass-card-hover p-5 rounded-xl flex items-start gap-3">
              <div className="p-2 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">Address</h3>
                <p className="text-gray-600 text-xs">123 Business Avenue</p>
                <p className="text-gray-600 text-xs">Colombo 03, Sri Lanka</p>
              </div>
            </div>

            <div className="glass-card-hover p-5 rounded-xl flex items-start gap-3">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex-shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">Office Hours</h3>
                <p className="text-gray-600 text-xs">Mon-Fri: 9 AM - 6 PM</p>
                <p className="text-gray-600 text-xs">Sat: 9 AM - 1 PM</p>
              </div>
            </div>

            <div className="glass-card-hover p-5 rounded-xl flex items-start gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-lg flex-shrink-0">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">Website</h3>
                <p className="text-gray-600 text-xs">www.nextrium.com</p>
                <p className="text-gray-500 text-xs">Visit us online</p>
              </div>
            </div>
          </div>

          {/* Quick Response Banner */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Email: 4 hours</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Phone: Immediate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>WhatsApp: 30 min</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-500" />
                <span>24/7 Emergency Support</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialMediaSection() {
  const socialLinks = [
    {
      icon: Linkedin,
      name: 'LinkedIn',
      handle: '@nextrium',
      url: 'https://linkedin.com/company/nextrium',
      color: 'from-blue-600 to-blue-700',
      followers: '5K+ Followers',
    },
    {
      icon: Twitter,
      name: 'Twitter',
      handle: '@nextrium',
      url: 'https://twitter.com/nextrium',
      color: 'from-sky-500 to-sky-600',
      followers: '3K+ Followers',
    },
    {
      icon: Facebook,
      name: 'Facebook',
      handle: '@nextrium',
      url: 'https://facebook.com/nextrium',
      color: 'from-blue-500 to-blue-600',
      followers: '8K+ Followers',
    },
    {
      icon: Instagram,
      name: 'Instagram',
      handle: '@nextrium',
      url: 'https://instagram.com/nextrium',
      color: 'from-pink-500 to-purple-600',
      followers: '4K+ Followers',
    },
    {
      icon: Youtube,
      name: 'YouTube',
      handle: '@nextrium',
      url: 'https://youtube.com/@nextrium',
      color: 'from-red-600 to-red-700',
      followers: '2K+ Subscribers',
    },
    {
      icon: Globe,
      name: 'Website',
      handle: 'nextrium.com',
      url: 'https://nextrium.com',
      color: 'from-green-600 to-green-700',
      followers: 'Visit Us',
    },
  ];

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Animated Social Network */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='15' fill='none' stroke='%231e40af' stroke-width='1'/%3E%3Ccircle cx='80' cy='20' r='15' fill='none' stroke='%231e40af' stroke-width='1'/%3E%3Ccircle cx='20' cy='80' r='15' fill='none' stroke='%231e40af' stroke-width='1'/%3E%3Ccircle cx='80' cy='80' r='15' fill='none' stroke='%231e40af' stroke-width='1'/%3E%3Cline x1='20' y1='20' x2='80' y2='20' stroke='%231e40af' stroke-width='1'/%3E%3Cline x1='20' y1='20' x2='20' y2='80' stroke='%231e40af' stroke-width='1'/%3E%3Cline x1='80' y1='20' x2='80' y2='80' stroke='%231e40af' stroke-width='1'/%3E%3Cline x1='20' y1='80' x2='80' y2='80' stroke='%231e40af' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px',
            animation: 'networkPulse 15s ease-in-out infinite',
          }}></div>
        </div>

        {/* Floating Social Icons */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-400 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '24px',
            }}
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['💬', '👍', '❤️', '🔗'][i % 4]}
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        @keyframes networkPulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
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
            Connect on <span className="gradient-text">Social Media</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Follow us for the latest updates, insights, and success stories
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 rounded-3xl"
        >
          {/* Social Media Links - Compact Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card-hover p-4 rounded-xl group cursor-pointer text-center"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${social.color} mb-3 group-hover:scale-110 transition-transform`}>
                  <social.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-sm font-bold text-gray-800 mb-1">{social.name}</h3>
                <p className="text-xs text-gray-500">{social.followers}</p>
              </motion.a>
            ))}
          </div>

          {/* Newsletter Signup - Compact */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <h3 className="text-lg font-bold text-gray-800 mb-1">Stay Updated</h3>
                <p className="text-xs text-gray-600">Subscribe for exclusive insights</p>
              </div>
              <div className="flex gap-2 w-full md:w-auto md:min-w-[400px]">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-xl bg-white/60 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all text-sm"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function ContactPage() {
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
    { id: 'hero', content: <ContactHeroSection /> },
    { id: 'form', content: <ContactFormSection /> },
    { id: 'info', content: <ContactInfoSection /> },
    { id: 'social', content: <SocialMediaSection /> },
  ];

  return <FullPageSlider sections={sections} />;
}
