'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, isRTL } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-dark-bg/80 backdrop-blur-md border-b border-dark-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="relative w-12 h-12 flex-shrink-0">
            <Image
              src="/logo-ads.png"
              alt="Afghan Design Solutions"
              width={48}
              height={48}
              className="object-contain"
              priority
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-bold text-lg leading-none">ADS</span>
            <span className="text-xs text-cyan-primary">Afghan Design</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-gray-text-muted hover:text-cyan-primary transition-colors text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="flex items-center gap-2 border border-dark-border rounded-lg px-3 py-2">
            <button
              onClick={() => setLanguage('en')}
              className={`text-xs font-medium transition-colors ${
                language === 'en' ? 'text-cyan-primary' : 'text-gray-text-muted hover:text-gray-text'
              }`}
            >
              EN
            </button>
            <span className="text-dark-border">|</span>
            <button
              onClick={() => setLanguage('da')}
              className={`text-xs font-medium transition-colors ${
                language === 'da' ? 'text-cyan-primary' : 'text-gray-text-muted hover:text-gray-text'
              }`}
            >
              دری
            </button>
            <span className="text-dark-border">|</span>
            <button
              onClick={() => setLanguage('ps')}
              className={`text-xs font-medium transition-colors ${
                language === 'ps' ? 'text-cyan-primary' : 'text-gray-text-muted hover:text-gray-text'
              }`}
            >
              پشتو
            </button>
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="hidden sm:block px-6 py-2 border border-cyan-primary text-cyan-primary rounded-lg hover:bg-cyan-primary/10 transition-all duration-300 hover:glow text-sm"
          >
            Let's Talk
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-dark-surface rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-dark-bg/95 backdrop-blur-md border-b border-dark-border">
          <div className="px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-gray-text hover:text-cyan-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block px-6 py-2 border border-cyan-primary text-cyan-primary rounded-lg hover:bg-cyan-primary/10 transition-all text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Let's Talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
