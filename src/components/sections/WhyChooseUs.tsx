'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { WHY_CHOOSE_US } from '@/lib/constants';
import {
  Star,
  Target,
  Zap,
  MessageCircle,
  DollarSign,
  Handshake,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  'Star': <Star size={32} />,
  'Target': <Target size={32} />,
  'Zap': <Zap size={32} />,
  'MessageCircle': <MessageCircle size={32} />,
  'DollarSign': <DollarSign size={32} />,
  'HandshakeIcon': <Handshake size={32} />,
};

const WhyChooseUs: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="py-20 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Businesses Choose Afghan Design</h2>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="p-8 rounded-lg border border-dark-border hover:border-cyan-primary/50 glass group hover:bg-dark-surface-light/50 transition-all duration-300"
            >
              <div className="text-cyan-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                {iconMap[benefit.icon]}
              </div>
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-gray-text-muted text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
