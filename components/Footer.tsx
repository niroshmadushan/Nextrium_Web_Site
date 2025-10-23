'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ChevronUp, X } from 'lucide-react';

export default function Footer() {
  const [isExpanded, setIsExpanded] = useState(false);
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Products', href: '/products' },
    { name: 'Industries', href: '/industries' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Contact', href: '/contact' },
  ];

  const services = [
    { name: 'Digital Product Development', href: '/services/digital-product-development' },
    { name: 'Business Consulting', href: '/services/business-consulting' },
    { name: 'IT Systems & Solutions', href: '/services/it-systems-solutions' },
    { name: 'Business Intelligence', href: '/services/business-intelligence' },
    { name: 'Process Automation', href: '/services/process-automation' },
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/nextrium', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com/nextrium', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/company/nextrium', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/nextrium', label: 'Instagram' },
  ];

  return (
    <>
      {/* Floating Footer Toggle Button - Bottom Middle */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.1, y: -5 }}
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 ${
          isExpanded 
            ? 'bg-white/90 backdrop-blur-md text-blue-600' 
            : 'bg-blue-600/90 backdrop-blur-md text-white'
        } p-4 rounded-full shadow-2xl group`}
      >
        <svg 
          className="w-6 h-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <rect x="3" y="3" width="7" height="7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="14" y="3" width="7" height="7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="14" y="14" width="7" height="7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="3" y="14" width="7" height="7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.button>

      {/* Expandable Footer Overlay */}
      <AnimatePresence>
        {isExpanded && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={() => setIsExpanded(false)}
            />

            {/* Footer Content - Slides from Bottom with Rounded Top & Padding */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 z-50 max-h-[80vh] overflow-y-auto"
            >
              <div className="mx-6 mb-6 bg-gradient-to-br from-blue-600/95 via-blue-700/95 to-blue-800/95 backdrop-blur-xl text-white rounded-3xl shadow-2xl p-8">
                {/* Close Button */}
                <button
                  onClick={() => setIsExpanded(false)}
                  className="absolute top-8 right-8 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="max-w-7xl mx-auto">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                  {/* Company Info */}
                  <div>
                    <h3 className="text-3xl font-bold mb-4">
                      NEXTRIUM
                    </h3>
                    <p className="text-blue-100 mb-6 leading-relaxed text-sm">
                      Transforming Businesses Through Intelligent Innovation. Your trusted partner for digital transformation.
                    </p>
                    
                    {/* Social Links */}
                    <div className="flex gap-3">
                      {socialLinks.map((social) => (
                        <motion.a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                          aria-label={social.label}
                        >
                          <social.icon className="w-5 h-5" />
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div>
                    <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
                    <ul className="space-y-2">
                      {quickLinks.map((link) => (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            onClick={() => setIsExpanded(false)}
                            className="text-blue-100 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group"
                          >
                            <span className="w-1 h-1 rounded-full bg-blue-300 group-hover:w-2 transition-all"></span>
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Services */}
                  <div>
                    <h4 className="text-lg font-bold mb-4 text-white">Our Services</h4>
                    <ul className="space-y-2">
                      {services.map((service) => (
                        <li key={service.name}>
                          <Link
                            href={service.href}
                            onClick={() => setIsExpanded(false)}
                            className="text-blue-100 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group"
                          >
                            <span className="w-1 h-1 rounded-full bg-blue-300 group-hover:w-2 transition-all"></span>
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact Info */}
                  <div>
                    <h4 className="text-lg font-bold mb-4 text-white">Contact Us</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-blue-300 mt-0.5 flex-shrink-0" />
                        <span className="text-blue-100 text-sm">
                          123 Business Avenue,<br />Colombo 03, Sri Lanka
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-blue-300 flex-shrink-0" />
                        <a href="tel:+94112345678" className="text-blue-100 hover:text-white text-sm">
                          +94 11 234 5678
                        </a>
                      </li>
                      <li className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-blue-300 flex-shrink-0" />
                        <a href="mailto:info@nextrium.com" className="text-blue-100 hover:text-white text-sm">
                          info@nextrium.com
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Newsletter Subscription - Compact */}
                <div className="mb-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-center md:text-left">
                      <h4 className="text-lg font-bold mb-1">Stay Updated</h4>
                      <p className="text-blue-100 text-xs">Subscribe for exclusive insights</p>
                    </div>
                    <div className="flex gap-2 w-full md:w-auto md:min-w-[400px]">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-4 py-2 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white text-sm"
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-blue-600 px-5 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all text-sm"
                      >
                        Subscribe
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/20">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-blue-200 text-sm">
                      © {currentYear} NEXTRIUM (Pvt) Ltd. All rights reserved.
                    </p>
                    
                    <div className="flex gap-6 text-sm">
                      <Link href="/privacy" className="text-blue-200 hover:text-white transition-colors">
                        Privacy Policy
                      </Link>
                      <Link href="/terms" className="text-blue-200 hover:text-white transition-colors">
                        Terms of Service
                      </Link>
                      <Link href="/cookies" className="text-blue-200 hover:text-white transition-colors">
                        Cookie Policy
                      </Link>
                    </div>
                  </div>
                </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
