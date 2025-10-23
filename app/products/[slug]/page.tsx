'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import FullPageSlider from '@/components/FullPageSlider';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Workflow, Headphones, Building2, Users, ShoppingCart, CheckCircle, ArrowRight, Zap, BarChart3, Shield } from 'lucide-react';

const productsData: any = {
  'nextriflow': {
    icon: Workflow,
    title: 'NextriFlow',
    tagline: 'Workflow Automation Platform',
    description: 'Streamline your business processes with intelligent workflow automation. Reduce manual tasks, eliminate errors, and increase productivity across your organization.',
    color: 'from-blue-400 to-blue-600',
    features: [
      { title: 'Visual Workflow Builder', description: 'Drag-and-drop interface to design complex workflows without coding' },
      { title: 'Multi-Channel Integration', description: 'Connect with 100+ apps and services seamlessly' },
      { title: 'Real-time Analytics', description: 'Monitor workflow performance and identify bottlenecks' },
      { title: 'Custom Triggers & Actions', description: 'Create custom automation rules for your business' },
    ],
    benefits: [
      '70% reduction in manual tasks',
      '50% faster process completion',
      '90% decrease in human errors',
      'Real-time visibility and control',
    ],
    useCases: [
      { title: 'Invoice Processing', description: 'Automate invoice approval and payment workflows' },
      { title: 'Customer Onboarding', description: 'Streamline new customer registration processes' },
      { title: 'Order Fulfillment', description: 'Automate order processing from receipt to delivery' },
      { title: 'HR Workflows', description: 'Automate employee onboarding and offboarding' },
    ],
  },
  'nextrides<bk': {
    icon: Headphones,
    title: 'NextriDesk',
    tagline: 'Customer Support System',
    description: 'Deliver exceptional customer support with our comprehensive helpdesk solution. Manage tickets, track issues, and delight customers with superior service.',
    color: 'from-cyan-400 to-cyan-600',
    features: [
      { title: 'Ticket Management', description: 'Organize and prioritize customer inquiries efficiently' },
      { title: 'Knowledge Base', description: 'Self-service portal for common questions and issues' },
      { title: 'Live Chat', description: 'Real-time chat support with your customers' },
      { title: 'Performance Reports', description: 'Track team performance and customer satisfaction' },
    ],
    benefits: [
      '60% faster ticket resolution',
      '85% customer satisfaction rate',
      '40% reduction in support costs',
      'Multi-channel support unified',
    ],
    useCases: [
      { title: 'Technical Support', description: 'Handle technical issues and troubleshooting' },
      { title: 'Customer Inquiries', description: 'Manage general customer questions' },
      { title: 'Bug Tracking', description: 'Track and resolve product issues' },
      { title: 'Feature Requests', description: 'Collect and prioritize user feedback' },
    ],
  },
  'nextrierp': {
    icon: Building2,
    title: 'NextriERP',
    tagline: 'Modular ERP Solution',
    description: 'Complete enterprise resource planning system designed for growing businesses. Manage finance, inventory, sales, and operations from one unified platform.',
    color: 'from-purple-400 to-purple-600',
    features: [
      { title: 'Finance & Accounting', description: 'Complete financial management and reporting' },
      { title: 'Inventory Management', description: 'Real-time inventory tracking and control' },
      { title: 'Sales & CRM', description: 'Customer relationship and sales pipeline management' },
      { title: 'Supply Chain', description: 'End-to-end supply chain visibility and optimization' },
    ],
    benefits: [
      'Unified business operations',
      '40% operational cost savings',
      'Real-time business insights',
      'Scalable for business growth',
    ],
    useCases: [
      { title: 'Manufacturing', description: 'Production planning and inventory control' },
      { title: 'Distribution', description: 'Warehouse and logistics management' },
      { title: 'Retail', description: 'Multi-location retail operations' },
      { title: 'Services', description: 'Project-based service delivery' },
    ],
  },
  'nextrihrm': {
    icon: Users,
    title: 'NextriHRM',
    tagline: 'Human Resource Management',
    description: 'Modern HR solution to manage your workforce effectively. From recruitment to retirement, handle all HR processes in one comprehensive platform.',
    color: 'from-green-400 to-green-600',
    features: [
      { title: 'Employee Database', description: 'Centralized employee information management' },
      { title: 'Payroll Processing', description: 'Automated salary calculation and disbursement' },
      { title: 'Leave Management', description: 'Digital leave requests and approval workflows' },
      { title: 'Performance Reviews', description: 'Track and manage employee performance' },
    ],
    benefits: [
      'Streamlined HR processes',
      '50% time savings on admin tasks',
      'Improved employee satisfaction',
      'Compliance and audit ready',
    ],
    useCases: [
      { title: 'Recruitment', description: 'Job posting, applicant tracking, hiring' },
      { title: 'Onboarding', description: 'Digital employee onboarding process' },
      { title: 'Time & Attendance', description: 'Track working hours and attendance' },
      { title: 'Training', description: 'Manage employee training programs' },
    ],
  },
  'nextripos': {
    icon: ShoppingCart,
    title: 'NextriPOS',
    tagline: 'Point of Sale System',
    description: 'Fast, reliable, and feature-rich POS system for retail businesses. Process sales, manage inventory, and grow your business with actionable insights.',
    color: 'from-orange-400 to-orange-600',
    features: [
      { title: 'Quick Checkout', description: 'Lightning-fast sales processing' },
      { title: 'Inventory Sync', description: 'Real-time inventory updates across locations' },
      { title: 'Multiple Payment Methods', description: 'Cash, card, mobile payments, and more' },
      { title: 'Sales Analytics', description: 'Detailed sales reports and insights' },
    ],
    benefits: [
      'Faster checkout experience',
      'Reduced inventory discrepancies',
      'Increased sales revenue',
      'Better customer experience',
    ],
    useCases: [
      { title: 'Retail Stores', description: 'Multi-location retail management' },
      { title: 'Restaurants', description: 'Table management and kitchen orders' },
      { title: 'Supermarkets', description: 'High-volume transaction processing' },
      { title: 'Pharmacies', description: 'Prescription management and billing' },
    ],
  },
};

function ProductHero({ product }: { product: any }) {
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

        {/* Floating Tech Particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 3 === 0 ? 'rgba(30, 64, 175, 0.3)' : i % 3 === 1 ? 'rgba(59, 130, 246, 0.3)' : 'rgba(147, 197, 253, 0.3)',
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}

        {/* Animated Connection Lines */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-20"
            style={{
              width: '100%',
              top: `${15 + i * 12}%`,
            }}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}

        {/* Pulsing Tech Circles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute rounded-full border border-blue-400 opacity-10"
            style={{
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              left: `${5 + i * 18}%`,
              top: `${10 + i * 15}%`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.05, 0.2, 0.05],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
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
          <div className={`inline-flex p-6 rounded-3xl bg-gradient-to-br ${product.color} mb-6`}>
            <product.icon className="w-16 h-16 text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">{product.title}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
            {product.tagline}
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {product.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ProductFeatures({ product }: { product: any }) {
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

        {/* Floating Feature Icons */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-400 opacity-15"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '28px',
            }}
            animate={{
              y: [0, -35, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['⚡', '💡', '🎯', '✓'][i % 4]}
          </motion.div>
        ))}

        {/* Glowing Orbs */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${150 + i * 50}px`,
              height: `${150 + i * 50}px`,
              left: `${15 + i * 20}%`,
              top: `${20 + i * 15}%`,
              background: i % 2 === 0 
                ? 'radial-gradient(circle, rgba(30, 64, 175, 0.15) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
              x: [0, 25, 0],
              y: [0, -25, 0],
            }}
            transition={{
              duration: 7 + i,
              repeat: Infinity,
              delay: i * 0.5,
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
            <span className="gradient-text">Key Features</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {product.features.map((feature: any, index: number) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-card-hover p-8 rounded-2xl"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 glass-card p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Benefits</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.benefits.map((benefit: string) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductUseCases({ product }: { product: any }) {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Modern Tech Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Circuit Board Pattern */}
        <div className="absolute inset-0 opacity-8">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40h80M40 0v80M20 0v80M60 0v80M0 20h80M0 60h80' stroke='%231e40af' stroke-width='1' opacity='0.3'/%3E%3C/svg%3E")`,
            backgroundSize: '80px 80px',
            animation: 'circuitFlow 25s linear infinite',
          }}></div>
        </div>

        {/* Floating Use Case Icons */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-cyan-400 opacity-15"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '32px',
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['📊', '💼', '🎯', '✨'][i % 4]}
          </motion.div>
        ))}

        {/* Animated Data Flow Lines */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`flow-${i}`}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-20"
            style={{
              top: `${20 + i * 15}%`,
            }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}

        {/* Pulsing Dots */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.2, 0.6, 0.2],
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
        @keyframes circuitFlow {
          0% { transform: translate(0, 0); }
          100% { transform: translate(80px, 80px); }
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
            <span className="gradient-text">Use Cases</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Real-world applications and scenarios
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {product.useCases.map((useCase: any, index: number) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-card-hover p-8 rounded-2xl"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-3">{useCase.title}</h3>
              <p className="text-gray-600">{useCase.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(30, 64, 175, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
          >
            Request Demo
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = productsData[slug];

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

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products" className="text-blue-600 hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const sections = [
    { id: 'hero', content: <ProductHero product={product} /> },
    { id: 'features', content: <ProductFeatures product={product} /> },
    { id: 'usecases', content: <ProductUseCases product={product} /> },
  ];

  return <FullPageSlider sections={sections} />;
}

