'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BLOG_POSTS } from '@/lib/constants';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';

const Blog: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} id="blog" className="py-20 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Insights</h2>
          <p className="text-lg text-gray-text-muted max-w-2xl mx-auto">
            Expert insights and tips about digital design, development, and business growth
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-lg overflow-hidden border border-dark-border glass hover:border-cyan-primary/50 transition-all duration-300 hover:shadow-glow flex flex-col"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Category and Date */}
                <div className="flex items-center justify-between mb-3 text-sm">
                  <span className="text-cyan-primary font-semibold">{post.category}</span>
                  <span className="text-gray-text-muted flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-primary transition-colors">
                  {post.title}
                </h3>

                {/* Description */}
                <p className="text-gray-text-muted text-sm mb-4 flex-grow">{post.description}</p>

                {/* Read More Link */}
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 text-cyan-primary font-semibold hover:gap-3 transition-all"
                >
                  Read Article <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
