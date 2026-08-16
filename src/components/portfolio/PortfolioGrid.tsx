'use client';

import React, { useState } from 'react';
import { PROJECTS } from '@/lib/constants';
import { motion } from 'framer-motion';

const PortfolioGrid: React.FC = () => {
  const categories = ['All', 'Websites', 'Apps', 'Branding', 'UI/UX', 'Marketing', 'Video', 'E-Commerce'];
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(activeCategory));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Our Portfolio</h1>
        <p className="text-lg text-gray-text-muted">Explore our latest work and case studies</p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeCategory === category
                ? 'bg-cyan-primary text-dark-bg shadow-glow'
                : 'border border-dark-border text-gray-text hover:border-cyan-primary/50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-xl border border-dark-border hover:border-cyan-primary/50 transition-all glass h-80">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <p className="text-sm text-cyan-primary mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-text-muted text-sm mb-4">{project.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioGrid;
