'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import AnimatedBadge from '@/components/AnimatedBadge';
import FadeIn from '@/components/FadeIn';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="min-h-screen bg-dark-bg pt-20 pb-20 flex items-center overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8"
          >
            {/* Logo & Badge */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <Image
                  src="/logo-ads.png"
                  alt="Afghan Design Solutions"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <AnimatedBadge text={t('hero.badge')} />
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                {t('hero.title')}
                <br />
                <span className="gradient-text">{t('hero.highlight')}</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-lg text-gray-text-muted max-w-lg">
              {t('hero.description')}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-cyan-primary text-dark-bg font-semibold rounded-lg hover:bg-cyan-glow transition-all duration-300 hover:shadow-glow"
              >
                {t('hero.cta1')}
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-cyan-primary/50 text-cyan-primary rounded-lg hover:bg-cyan-primary/10 transition-all duration-300"
              >
                {t('hero.cta2')}
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:flex justify-center items-center relative"
          >
            <div className="relative w-full aspect-square">
              {/* Main Image Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-cyan-primary/30 glass">
                <div className="w-full h-full bg-gradient-to-br from-dark-surface to-dark-surface-light flex items-center justify-center">
                  {/* Placeholder for hero image */}
                  <div className="text-center">
                    <div className="relative w-32 h-32 mx-auto mb-4">
                      <Image
                        src="/logo-ads.png"
                        alt="Afghan Design Solutions"
                        width={128}
                        height={128}
                        className="object-contain"
                      />
                    </div>
                    <p className="text-lg text-gray-text-muted">Premium Design Studio</p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-8 -left-8 w-32 h-32 bg-dark-surface border border-cyan-primary/30 rounded-xl glass p-4 flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">✨</div>
                  <p className="text-xs text-gray-text-muted">UI/UX Design</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.2 }}
                className="absolute -bottom-8 -right-8 w-32 h-32 bg-dark-surface border border-cyan-primary/30 rounded-xl glass p-4 flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">⚡</div>
                  <p className="text-xs text-gray-text-muted">Web Development</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
