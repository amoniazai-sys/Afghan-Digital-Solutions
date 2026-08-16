'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { useLanguage } from '@/context/LanguageContext';

const Statistics: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const { t } = useLanguage();

  const stats = [
    { number: 150, label: t('stats.projects'), suffix: '+' },
    { number: 80, label: t('stats.clients'), suffix: '+' },
    { number: 8, label: t('stats.services'), suffix: '+' },
    { number: 5, label: t('stats.years'), suffix: '+' },
  ];

  return (
    <section ref={ref} className="py-20 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center gap-2 p-6 rounded-lg border border-dark-border hover:border-cyan-primary/50 transition-all"
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text">
                {inView ? (
                  <>
                    <CountUp end={stat.number} duration={2.5} />
                    {stat.suffix}
                  </>
                ) : (
                  `0${stat.suffix}`
                )}
              </div>
              <p className="text-gray-text-muted text-center">{stat.label}</p>
              {index < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 h-12 w-px bg-gradient-to-b from-transparent via-cyan-primary/30 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
