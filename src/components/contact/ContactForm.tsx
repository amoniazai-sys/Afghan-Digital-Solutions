'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, Send } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with backend email service
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        budget: '',
        message: '',
      });
    }, 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold mb-4">Let's Talk About Your Project</h1>
        <p className="text-xl text-gray-text-muted">Fill out the form below and we'll get back to you within 24 hours</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-dark-surface border border-dark-border focus:border-cyan-primary transition-colors outline-none"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-dark-surface border border-dark-border focus:border-cyan-primary transition-colors outline-none"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold mb-2">Phone / WhatsApp</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-dark-surface border border-dark-border focus:border-cyan-primary transition-colors outline-none"
                  placeholder="+93 70 123 4567"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-semibold mb-2">Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-dark-surface border border-dark-border focus:border-cyan-primary transition-colors outline-none"
                  placeholder="Your company"
                />
              </div>
            </div>

            {/* Service Required */}
            <div>
              <label className="block text-sm font-semibold mb-2">Service Required *</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-dark-surface border border-dark-border focus:border-cyan-primary transition-colors outline-none"
              >
                <option value="">Select a service...</option>
                <option value="website">Website Development</option>
                <option value="ecommerce">E-Commerce</option>
                <option value="app">Mobile App</option>
                <option value="software">Software Development</option>
                <option value="branding">Branding</option>
                <option value="design">Graphic Design</option>
                <option value="marketing">Digital Marketing</option>
                <option value="social">Social Media</option>
                <option value="video">Video Production</option>
                <option value="ai">AI Solutions</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-semibold mb-2">Budget Range</label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-dark-surface border border-dark-border focus:border-cyan-primary transition-colors outline-none"
              >
                <option value="">Select budget...</option>
                <option value="<1k">Less than $1,000</option>
                <option value="1k-5k">$1,000 - $5,000</option>
                <option value="5k-10k">$5,000 - $10,000</option>
                <option value="10k+">$10,000+</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold mb-2">Project Details *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg bg-dark-surface border border-dark-border focus:border-cyan-primary transition-colors outline-none resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-cyan-primary text-dark-bg font-bold rounded-lg hover:bg-cyan-glow transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send Project Request
            </motion.button>

            {/* Success Message */}
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400"
              >
                ✓ Thank you! We'll be in touch soon.
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-lg border border-dark-border glass">
            <div className="flex items-start gap-4">
              <Mail className="text-cyan-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <a href="mailto:hello@afghanedesign.com" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  hello@afghanedesign.com
                </a>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-dark-border glass">
            <div className="flex items-start gap-4">
              <Phone className="text-cyan-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold mb-1">Phone</h3>
                <a href="tel:+93701234567" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  +93 70 123 4567
                </a>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-dark-border glass">
            <div className="flex items-start gap-4">
              <MessageCircle className="text-cyan-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold mb-1">WhatsApp</h3>
                <a href="https://wa.me/93701234567" className="text-gray-text-muted hover:text-cyan-primary transition-colors">
                  Message us on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-dark-border glass">
            <h3 className="font-bold mb-2">Location</h3>
            <p className="text-gray-text-muted">Kabul, Afghanistan</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactForm;
