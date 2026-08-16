'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import Image from 'next/image';

const About: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="py-20 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-cyan-primary/30 glass h-96 flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-br from-dark-surface to-dark-surface-light flex flex-col items-center justify-center">
                <div className="relative w-40 h-40 mb-4">
                  <Image
                    src="/logo-ads.png"
                    alt="Afghan Design Solutions"
                    width={160}
                    height={160}
                    className="object-contain"
                  />
                </div>
                <p className="text-lg text-gray-text-muted">Afghan Design Team</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold">Building Digital Solutions for a Digital World</h2>
            <p className="text-lg text-gray-text-muted">
              Afghan Design & Digital Services helps businesses, entrepreneurs, organizations and startups establish a strong digital presence. We combine creative design, modern technology, and strategic thinking to deliver solutions that drive real business results.
            </p>

            {/* Mission, Vision, Values */}
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-dark-border glass hover:border-cyan-primary/50 transition-all">
                <h3 className="font-bold text-cyan-primary mb-2">Our Mission</h3>
                <p className="text-gray-text-muted text-sm">
                  To empower businesses with premium digital solutions that drive growth and success
                </p>
              </div>
              <div className="p-4 rounded-lg border border-dark-border glass hover:border-cyan-primary/50 transition-all">
                <h3 className="font-bold text-cyan-primary mb-2">Our Vision</h3>
                <p className="text-gray-text-muted text-sm">
                  To be the leading digital agency trusted by forward-thinking businesses across Afghanistan and beyond
                </p>
              </div>
              <div className="p-4 rounded-lg border border-dark-border glass hover:border-cyan-primary/50 transition-all">
                <h3 className="font-bold text-cyan-primary mb-2">Our Values</h3>
                <p className="text-gray-text-muted text-sm">
                  Excellence, Innovation, Integrity, Collaboration, and Customer Success
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-cyan-primary text-dark-bg font-semibold rounded-lg hover:bg-cyan-glow transition-all duration-300 hover:shadow-glow w-fit"
            >
              Work With Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
