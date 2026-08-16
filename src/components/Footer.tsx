'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Linkedin, Youtube, Music, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Footer: React.FC = () => {
  const { isRTL } = useLanguage();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-surface border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image
                  src="/logo-ads.png"
                  alt="Afghan Design Solutions"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-bold">Afghan Design</h3>
            </div>
            <p className="text-gray-text-muted text-sm mb-4">
              Building premium digital experiences that help businesses grow and succeed in the digital economy.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors text-cyan-primary hover:text-cyan-light"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors text-cyan-primary hover:text-cyan-light"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors text-cyan-primary hover:text-cyan-light"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors text-cyan-primary hover:text-cyan-light"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a
                href="#"
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors text-cyan-primary hover:text-cyan-light"
                aria-label="TikTok"
              >
                <Music size={20} />
              </a>
              <a
                href="#"
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors text-cyan-primary hover:text-cyan-light"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Branding
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Mobile Apps
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:hello@afghanedesign.com"
                  className="text-gray-text-muted hover:text-cyan-primary transition-colors"
                >
                  hello@afghanedesign.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+93701234567"
                  className="text-gray-text-muted hover:text-cyan-primary transition-colors"
                >
                  +93 70 123 4567
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/93701234567"
                  className="text-gray-text-muted hover:text-cyan-primary transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="text-gray-text-muted">Kabul, Afghanistan</li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-dark-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-text-muted">
            <p>© {currentYear} Afghan Design & Digital Services. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-cyan-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-cyan-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
