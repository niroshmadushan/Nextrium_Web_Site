'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import FullPageSlider from '@/components/FullPageSlider';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Monitor, Users, Building2, Lightbulb, TrendingUp, Target, Zap, BarChart3, CheckCircle, ArrowRight } from 'lucide-react';

const servicesData: any = {
  'digital-product-development': {
    icon: Monitor,
    title: 'Digital Product Development',
    tagline: 'Transform Your Ideas into Powerful Digital Solutions',
    description: 'We build custom digital products and applications that solve real business problems and drive sustainable growth for your organization.',
    color: 'from-blue-400 to-blue-600',
    features: [
      { title: 'Custom Software', description: 'Tailored solutions built to your exact specifications' },
      { title: 'Web Applications', description: 'Scalable web apps with modern technologies' },
      { title: 'Mobile Apps', description: 'Native and cross-platform mobile solutions' },
      { title: 'Product Strategy', description: 'Roadmap and strategic planning for success' },
    ],
    benefits: [
      'Scalable & future-proof architecture',
      'User-centric design approach',
      'Agile development methodology',
      'Continuous support & maintenance',
    ],
    process: [
      { step: '01', title: 'Discovery', description: 'Understanding your business needs and objectives' },
      { step: '02', title: 'Design', description: 'Creating user-friendly interfaces and experiences' },
      { step: '03', title: 'Development', description: 'Building robust and scalable solutions' },
      { step: '04', title: 'Launch', description: 'Deployment and ongoing support' },
    ],
  },
  'business-consulting': {
    icon: Users,
    title: 'Business Consulting',
    tagline: 'Strategic Guidance for Business Excellence',
    description: 'Our expert consultants help you identify challenges, optimize processes, and implement effective solutions that drive measurable business outcomes.',
    color: 'from-green-400 to-green-600',
    features: [
      { title: 'Process Optimization', description: 'Streamline operations for maximum efficiency' },
      { title: 'Digital Transformation', description: 'Navigate digital change successfully' },
      { title: 'Strategy Planning', description: 'Develop winning business strategies' },
      { title: 'Change Management', description: 'Lead organizational transformation' },
    ],
    benefits: [
      'Improved operational efficiency',
      'Cost reduction & savings',
      'Better decision making',
      'Competitive market advantage',
    ],
    process: [
      { step: '01', title: 'Assessment', description: 'Analyzing current state and challenges' },
      { step: '02', title: 'Strategy', description: 'Developing tailored action plans' },
      { step: '03', title: 'Implementation', description: 'Executing transformation initiatives' },
      { step: '04', title: 'Optimization', description: 'Continuous improvement and support' },
    ],
  },
  'it-systems-solutions': {
    icon: Building2,
    title: 'IT Systems & Solutions',
    tagline: 'Enterprise-Grade IT Infrastructure',
    description: 'Comprehensive IT infrastructure and system solutions designed to streamline your operations and improve overall business efficiency.',
    color: 'from-purple-400 to-purple-600',
    features: [
      { title: 'System Integration', description: 'Seamless integration of enterprise systems' },
      { title: 'Infrastructure Setup', description: 'Robust IT infrastructure design' },
      { title: 'Network Solutions', description: 'Secure and reliable networking' },
      { title: 'IT Support', description: '24/7 technical support and maintenance' },
    ],
    benefits: [
      'Reliable and secure systems',
      'Enhanced data security',
      'Better system performance',
      'Round-the-clock support',
    ],
    process: [
      { step: '01', title: 'Analysis', description: 'Evaluating current IT infrastructure' },
      { step: '02', title: 'Design', description: 'Planning optimal system architecture' },
      { step: '03', title: 'Deployment', description: 'Implementing IT solutions' },
      { step: '04', title: 'Management', description: 'Ongoing monitoring and support' },
    ],
  },
  'business-ideas-innovation': {
    icon: Lightbulb,
    title: 'Business Ideas & Innovation',
    tagline: 'Turn Ideas into Profitable Ventures',
    description: 'We transform innovative business ideas into profitable ventures with strategic guidance, market validation, and technical expertise.',
    color: 'from-orange-400 to-orange-600',
    features: [
      { title: 'Idea Validation', description: 'Market research and feasibility analysis' },
      { title: 'Business Planning', description: 'Comprehensive business model development' },
      { title: 'Market Analysis', description: 'In-depth competitive research' },
      { title: 'Investment Strategy', description: 'Funding and growth strategies' },
    ],
    benefits: [
      'Validated business concepts',
      'Clear execution roadmap',
      'Risk mitigation strategies',
      'Investor-ready planning',
    ],
    process: [
      { step: '01', title: 'Validation', description: 'Testing idea viability and market fit' },
      { step: '02', title: 'Planning', description: 'Creating detailed business plans' },
      { step: '03', title: 'Development', description: 'Building MVP and prototypes' },
      { step: '04', title: 'Growth', description: 'Scaling and market expansion' },
    ],
  },
  'investor-solutions': {
    icon: TrendingUp,
    title: 'Investor Solutions',
    tagline: 'Smart Investment Decisions',
    description: 'Comprehensive solutions for investors looking to support and scale innovative business ventures, startups, and growth companies.',
    color: 'from-cyan-400 to-cyan-600',
    features: [
      { title: 'Due Diligence', description: 'Thorough technical and business assessment' },
      { title: 'Technical Assessment', description: 'Expert evaluation of technology stack' },
      { title: 'Growth Strategy', description: 'Scaling and expansion planning' },
      { title: 'Portfolio Management', description: 'Ongoing portfolio company support' },
    ],
    benefits: [
      'Informed investment decisions',
      'Comprehensive risk assessment',
      'ROI optimization strategies',
      'Expert technical guidance',
    ],
    process: [
      { step: '01', title: 'Evaluation', description: 'Assessing investment opportunities' },
      { step: '02', title: 'Analysis', description: 'Technical and financial review' },
      { step: '03', title: 'Strategy', description: 'Growth and scaling planning' },
      { step: '04', title: 'Support', description: 'Ongoing advisory services' },
    ],
  },
  'business-intelligence': {
    icon: BarChart3,
    title: 'Business Intelligence',
    tagline: 'Data-Driven Decision Making',
    description: 'Leverage data analytics and business intelligence solutions to make informed decisions and drive sustainable business growth.',
    color: 'from-red-400 to-red-600',
    features: [
      { title: 'Data Analytics', description: 'Advanced analytics and insights' },
      { title: 'Business Dashboards', description: 'Real-time performance monitoring' },
      { title: 'Performance Metrics', description: 'KPI tracking and reporting' },
      { title: 'Strategic Insights', description: 'Actionable business intelligence' },
    ],
    benefits: [
      'Better business insights',
      'Data-driven decision making',
      'Real-time performance tracking',
      'Predictive analytics capabilities',
    ],
    process: [
      { step: '01', title: 'Data Collection', description: 'Gathering relevant business data' },
      { step: '02', title: 'Analysis', description: 'Processing and analyzing data' },
      { step: '03', title: 'Visualization', description: 'Creating insightful dashboards' },
      { step: '04', title: 'Action', description: 'Implementing data-driven strategies' },
    ],
  },
  'process-automation': {
    icon: Zap,
    title: 'Process Automation',
    tagline: 'Streamline Your Operations',
    description: 'Intelligent automation solutions that streamline business processes, reduce operational costs, and dramatically improve productivity.',
    color: 'from-yellow-400 to-yellow-600',
    features: [
      { title: 'Workflow Automation', description: 'Automated business workflows' },
      { title: 'System Integration', description: 'Connected enterprise systems' },
      { title: 'Process Optimization', description: 'Efficient process design' },
      { title: 'Efficiency Solutions', description: 'Productivity enhancement tools' },
    ],
    benefits: [
      'Significant time savings',
      'Reduced operational costs',
      'Minimized human errors',
      'Increased team productivity',
    ],
    process: [
      { step: '01', title: 'Identification', description: 'Finding automation opportunities' },
      { step: '02', title: 'Design', description: 'Planning automated workflows' },
      { step: '03', title: 'Implementation', description: 'Deploying automation solutions' },
      { step: '04', title: 'Optimization', description: 'Continuous improvement' },
    ],
  },
  'problem-solving': {
    icon: Target,
    title: 'Problem Solving',
    tagline: 'Expert Solutions for Complex Challenges',
    description: 'Expert problem-solving services that identify root causes, design effective solutions, and implement strategies for business challenges.',
    color: 'from-indigo-400 to-indigo-600',
    features: [
      { title: 'Root Cause Analysis', description: 'Identifying core issues' },
      { title: 'Solution Design', description: 'Creating effective strategies' },
      { title: 'Implementation Support', description: 'Executing solutions' },
      { title: 'Results Monitoring', description: 'Tracking outcomes' },
    ],
    benefits: [
      'Faster problem resolution',
      'Long-term sustainable solutions',
      'Proven methodologies',
      'Measurable business results',
    ],
    process: [
      { step: '01', title: 'Analysis', description: 'Understanding the problem' },
      { step: '02', title: 'Design', description: 'Developing solutions' },
      { step: '03', title: 'Execute', description: 'Implementing fixes' },
      { step: '04', title: 'Monitor', description: 'Ensuring success' },
    ],
  },
};

function ServiceHero({ service }: { service: any }) {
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
          <div className={`inline-flex p-6 rounded-3xl bg-gradient-to-br ${service.color} mb-6`}>
            <service.icon className="w-16 h-16 text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="gradient-text">{service.title}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
            {service.tagline}
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {service.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceFeatures({ service }: { service: any }) {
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
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }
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
          {service.features.map((feature: any, index: number) => (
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

        <div className="mt-12 glass-card p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Benefits</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.benefits.map((benefit: string) => (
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

function ServiceProcess({ service }: { service: any }) {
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

        {/* Floating Process Numbers */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute font-bold text-blue-400 opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: '48px',
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.05, 0.15, 0.05],
              rotate: [0, 15, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['01', '02', '03', '04'][i % 4]}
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

        {/* Pulsing Process Dots */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-20"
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
            <span className="gradient-text">Our Process</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.process.map((step: any, index: number) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-hover p-6 rounded-2xl text-center"
            >
              <div className="text-5xl font-bold text-gray-200 mb-4">{step.step}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-sm text-gray-600">{step.description}</p>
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
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  const service = servicesData[slug];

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

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services" className="text-blue-600 hover:underline">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const sections = [
    { id: 'hero', content: <ServiceHero service={service} /> },
    { id: 'features', content: <ServiceFeatures service={service} /> },
    { id: 'process', content: <ServiceProcess service={service} /> },
  ];

  return <FullPageSlider sections={sections} />;
}

