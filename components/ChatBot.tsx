'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles, Bot, User, ExternalLink } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  links?: Array<{ text: string; url: string }>;
  timestamp: Date;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCookieAccepted, setIsCookieAccepted] = useState(false);
  const [showCookieConsent, setShowCookieConsent] = useState(false);
  const [userName, setUserName] = useState('');
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [tempName, setTempName] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check cookies and user name on mount
  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent');
    const storedName = localStorage.getItem('userName');

    if (cookieConsent === 'accepted') {
      setIsCookieAccepted(true);
      if (storedName) {
        setUserName(storedName);
      } else {
        setUserName('Guest');
      }
    } else {
      // Show cookie consent after 2 seconds
      setTimeout(() => setShowCookieConsent(true), 2000);
    }
  }, []);

  // Get time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Handle cookie acceptance
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsCookieAccepted(true);
    setShowCookieConsent(false);
    setShowNamePrompt(true);
  };

  // Handle name submission
  const submitName = () => {
    const name = tempName.trim() || 'Guest';
    setUserName(name);
    localStorage.setItem('userName', name);
    setShowNamePrompt(false);
    
    // Send welcome message
    const welcomeMsg: Message = {
      id: Date.now().toString(),
      text: `${getGreeting()}, ${name}! 👋 I'm NEXTRIUM AI Assistant. I can help you with information about our services, products, industries, and more. How can I assist you today?`,
      isBot: true,
      timestamp: new Date(),
    };
    setMessages([welcomeMsg]);
  };

  // Open chat and show name prompt if needed
  const openChat = () => {
    setIsOpen(true);
    if (isCookieAccepted && userName === '' && messages.length === 0) {
      setShowNamePrompt(true);
    } else if (messages.length === 0 && userName) {
      const welcomeMsg: Message = {
        id: Date.now().toString(),
        text: `${getGreeting()}, ${userName}! 👋 I'm NEXTRIUM AI Assistant. How can I help you today?`,
        isBot: true,
        timestamp: new Date(),
      };
      setMessages([welcomeMsg]);
    }
  };

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Bot responses with links
  const getBotResponse = (userMessage: string): Message => {
    const msg = userMessage.toLowerCase();
    
    const responses: { [key: string]: { text: string; links?: Array<{ text: string; url: string }> } } = {
      services: {
        text: "We offer 8 comprehensive services including Digital Product Development, Business Consulting, IT Systems & Solutions, and more!",
        links: [
          { text: 'View All Services', url: '/services' },
          { text: 'Business Consulting', url: '/services/business-consulting' },
        ]
      },
      products: {
        text: "We have 5 powerful products: NextriFlow (Workflow Automation), NextriDesk (Customer Support), NextriERP, NextriHRM, and NextriPOS.",
        links: [
          { text: 'View All Products', url: '/products' },
          { text: 'NextriFlow', url: '/products/nextriflow' },
        ]
      },
      industries: {
        text: "We serve 8+ industries including Financial Services, E-commerce, Healthcare, Manufacturing, Education, and more!",
        links: [
          { text: 'View All Industries', url: '/industries' },
        ]
      },
      contact: {
        text: "You can reach us via Email (info@nextrium.com), Phone (+94 11 234 5678), or WhatsApp (+94 77 123 4567). We respond within 4 hours!",
        links: [
          { text: 'Contact Us', url: '/contact' },
        ]
      },
      about: {
        text: "NEXTRIUM is a leading business consulting and digital transformation partner. We help businesses solve complex challenges through innovative technology and strategic guidance.",
        links: [
          { text: 'Learn More About Us', url: '/about' },
        ]
      },
      case: {
        text: "Check out our success stories! We've delivered 200+ projects with a 95% success rate, saving clients over $10M.",
        links: [
          { text: 'View Case Studies', url: '/case-studies' },
        ]
      },
      price: {
        text: "Our pricing is customized based on your specific needs. Let's discuss your requirements and provide a tailored quote.",
        links: [
          { text: 'Request Consultation', url: '/contact' },
        ]
      },
      help: {
        text: "I can help you with:\n• Services & Solutions\n• Products Information\n• Industries We Serve\n• Contact Details\n• Case Studies\n• Company Information\n\nJust ask me anything!",
      }
    };

    // Match keywords
    if (msg.includes('service') || msg.includes('what do you do') || msg.includes('solutions')) {
      return { id: Date.now().toString(), ...responses.services, isBot: true, timestamp: new Date() };
    }
    if (msg.includes('product') || msg.includes('nextri')) {
      return { id: Date.now().toString(), ...responses.products, isBot: true, timestamp: new Date() };
    }
    if (msg.includes('industry') || msg.includes('industries') || msg.includes('sector')) {
      return { id: Date.now().toString(), ...responses.industries, isBot: true, timestamp: new Date() };
    }
    if (msg.includes('contact') || msg.includes('email') || msg.includes('phone') || msg.includes('reach')) {
      return { id: Date.now().toString(), ...responses.contact, isBot: true, timestamp: new Date() };
    }
    if (msg.includes('about') || msg.includes('who are you') || msg.includes('company')) {
      return { id: Date.now().toString(), ...responses.about, isBot: true, timestamp: new Date() };
    }
    if (msg.includes('case') || msg.includes('success') || msg.includes('portfolio')) {
      return { id: Date.now().toString(), ...responses.case, isBot: true, timestamp: new Date() };
    }
    if (msg.includes('price') || msg.includes('cost') || msg.includes('pricing')) {
      return { id: Date.now().toString(), ...responses.price, isBot: true, timestamp: new Date() };
    }
    if (msg.includes('help') || msg.includes('hello') || msg.includes('hi')) {
      return { id: Date.now().toString(), ...responses.help, isBot: true, timestamp: new Date() };
    }

    // Default response
    return {
      id: Date.now().toString(),
      text: "I'm here to help! You can ask me about our services, products, industries we serve, contact information, or anything else about NEXTRIUM. What would you like to know?",
      isBot: true,
      timestamp: new Date(),
    };
  };

  // Send message
  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot typing and response
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <>
      {/* Cookie Consent - Bottom Right */}
      <AnimatePresence>
        {showCookieConsent && !isCookieAccepted && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed bottom-6 right-6 z-50 glass-card p-6 rounded-2xl shadow-2xl max-w-sm"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-1">Cookie Consent</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We use cookies to enhance your experience and provide personalized assistance. Accept to continue.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={acceptCookies}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-semibold text-sm shadow-lg"
              >
                Accept
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCookieConsent(false)}
                className="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 font-semibold text-sm"
              >
                Decline
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Button - Bottom Right */}
      <motion.button
        onClick={openChat}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-2xl"
      >
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <MessageCircle className="w-7 h-7" />
        </motion.div>
        {/* Notification Badge */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
        />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed bottom-24 right-6 z-50 w-[420px] h-[600px] glass-card rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="p-2 bg-white/20 rounded-full"
                >
                  <Bot className="w-6 h-6" />
                </motion.div>
                <div>
                  <h3 className="font-bold text-lg">NEXTRIUM AI</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-blue-100">Online • Ready to help</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Name Prompt Overlay */}
            <AnimatePresence>
              {showNamePrompt && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex items-center justify-center p-6"
                >
                  <div className="text-center max-w-sm">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.5, repeat: 3 }}
                      className="inline-flex p-4 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 mb-4"
                    >
                      <User className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Welcome!</h3>
                    <p className="text-sm text-gray-600 mb-6">What should I call you?</p>
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && submitName()}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 rounded-xl border-2 border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none mb-4"
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={submitName}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                      >
                        Continue
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setUserName('Guest');
                          localStorage.setItem('userName', 'Guest');
                          setShowNamePrompt(false);
                          const welcomeMsg: Message = {
                            id: Date.now().toString(),
                            text: `${getGreeting()}, Guest! 👋 I'm NEXTRIUM AI Assistant. How can I help you?`,
                            isBot: true,
                            timestamp: new Date(),
                          };
                          setMessages([welcomeMsg]);
                        }}
                        className="px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-100"
                      >
                        Guest
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-blue-50/50 to-white/50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[80%] ${message.isBot ? 'order-2' : 'order-1'}`}>
                    <div className={`flex items-start gap-2 ${message.isBot ? '' : 'flex-row-reverse'}`}>
                      {/* Avatar */}
                      <div className={`p-2 rounded-full ${
                        message.isBot 
                          ? 'bg-gradient-to-br from-blue-500 to-blue-700' 
                          : 'bg-gradient-to-br from-gray-600 to-gray-800'
                      }`}>
                        {message.isBot ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
                      </div>
                      
                      {/* Message Bubble */}
                      <div>
                        <div className={`px-4 py-3 rounded-2xl ${
                          message.isBot 
                            ? 'bg-white border border-blue-100' 
                            : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                        }`}>
                          <p className={`text-sm leading-relaxed whitespace-pre-line ${
                            message.isBot ? 'text-gray-700' : 'text-white'
                          }`}>
                            {message.text}
                          </p>
                        </div>
                        
                        {/* Links */}
                        {message.links && message.links.length > 0 && (
                          <div className="mt-2 space-y-2">
                            {message.links.map((link, idx) => (
                              <a
                                key={idx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-xs text-blue-600 hover:text-blue-700 font-semibold hover:gap-3 transition-all"
                              >
                                <ExternalLink className="w-3 h-3" />
                                {link.text}
                              </a>
                            ))}
                          </div>
                        )}
                        
                        <p className="text-xs text-gray-400 mt-1">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-gradient-to-br from-blue-500 to-blue-700">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white border border-blue-100 px-4 py-3 rounded-2xl">
                      <div className="flex gap-1">
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                          className="w-2 h-2 bg-blue-600 rounded-full"
                        />
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                          className="w-2 h-2 bg-blue-600 rounded-full"
                        />
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                          className="w-2 h-2 bg-blue-600 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 rounded-xl bg-gray-100 focus:bg-white border-2 border-transparent focus:border-blue-500 outline-none transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={sendMessage}
                  disabled={!inputMessage.trim()}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Powered by NEXTRIUM AI • {userName}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

