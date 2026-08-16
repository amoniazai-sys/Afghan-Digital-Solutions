'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PRICING_PLANS } from '@/lib/constants';
import { Check } from 'lucide-react';
import Link from 'next/link';

const Pricing: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [billingType, setBillingType] = useState<'monthly' | 'project'>('project');

  return (
    <section ref={ref} id="pricing" className="py-20 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose the Right Solution</h2>
          <p className="text-lg text-gray-text-muted mb-8">Final pricing depends on project requirements</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 p-2 bg-dark-surface rounded-lg border border-dark-border">
            <button
              onClick={() => setBillingType('monthly')}
              className={`px-6 py-2 rounded-lg transition-all ${
                billingType === 'monthly'
                  ? 'bg-cyan-primary text-dark-bg'
                  : 'text-gray-text-muted hover:text-gray-text'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingType('project')}
              className={`px-6 py-2 rounded-lg transition-all ${
                billingType === 'project'
                  ? 'bg-cyan-primary text-dark-bg'
                  : 'text-gray-text-muted hover:text-gray-text'
              }`}
            >
              Project-Based
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative p-8 rounded-lg border transition-all duration-300 ${
                plan.highlighted
                  ? 'border-cyan-primary bg-dark-surface-light/50 shadow-glow scale-105'
                  : 'border-dark-border glass hover:border-cyan-primary/50'
              }`}
            >
              {/* Most Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-cyan-primary text-dark-bg text-sm font-bold rounded-full">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-text-muted text-sm mb-4">{plan.description}</p>
              <div className="mb-6">
                <p className="text-4xl font-bold gradient-text">{plan.price}</p>
                <p className="text-gray-text-muted text-sm mt-2">per {billingType}</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="text-cyan-primary flex-shrink-0 mt-1" size={18} />
                    <span className="text-gray-text text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="/contact"
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-cyan-primary text-dark-bg hover:bg-cyan-glow'
                    : 'border border-cyan-primary text-cyan-primary hover:bg-cyan-primary/10'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
