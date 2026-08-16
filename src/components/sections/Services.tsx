'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SERVICES } from '@/lib/constants';
import {
  Palette,
  Globe,
  Code,
  Smartphone,
  Sparkles,
  ImageIcon,
  BarChart3,
  Share2,
  Film,
  ShoppingCart,
  Zap,
  Layers,
} from 'lucide-react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  'Palette': <Palette size={32} />,
  'Globe': <Globe size={32} />,
  'Code': <Code size={32} />,
  'Smartphone': <Smartphone size={32} />,
  'Sparkles': <Sparkles size={32} />,
  'ImageIcon': <ImageIcon size={32} />,
  'BarChart3': <BarChart3 size={32} />,
  'Share2': <Share2 size={32} />,
  'Film': <Film size={32} />,
  'ShoppingCart': <ShoppingCart size={32} />,
  'Zap': <Zap size={32} />,
  'Layers': <Layers size={32} />,
};

const Services: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} id="services" className="py-20 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Services We Provide</h2>
          <p className="text-lg text-gray-text-muted max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="group p-6 rounded-lg border border-dark-border hover:border-cyan-primary/50 glass hover:bg-dark-surface-light/50 transition-all duration-300 hover:shadow-glow"
            >
              <div className="text-cyan-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                {iconMap[service.icon]}
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-gray-text-muted text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <button className="inline-flex items-center gap-2 px-8 py-3 border border-cyan-primary text-cyan-primary rounded-lg hover:bg-cyan-primary/10 transition-all duration-300">
            View All Services <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
