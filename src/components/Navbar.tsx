
import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView, useScroll, useTransform } from 'framer-motion';
import { CONTENT_DATA } from '@/constants';

// Mock images - replace with actual images
const heroImage = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop";
const portfolioImage1 = "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop";
const portfolioImage2 = "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop";
const portfolioImage3 = "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop";

// Navbar Component
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-effect shadow-medium' : 'bg-transparent'
      } px-4 sm:px-6 py-3 sm:py-4`}
    >
      <div className="w-11/12 mx-auto flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-xl sm:text-2xl font-heading font-bold text-foreground"
        >
          <img 
            src={CONTENT_DATA.LOGO_URL}
            alt="Logo"
            className="h-10 w-10"
          />
        </motion.div>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {['Home', 'About', 'Our Work', 'Services', 'Connect'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              whileHover={{ scale: 1.05 }}
              className="font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-foreground transform origin-center transition-transform"
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-full h-0.5 bg-foreground transition-opacity"
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-foreground transform origin-center transition-transform"
            />
          </div>
        </button>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={isMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: '100%' }}
          className="lg:hidden fixed top-full left-0 right-0 glass-effect border-t border-border/50 p-6"
        >
          <div className="flex flex-col space-y-4">
            {['Home', 'About', 'Our Work', 'Services', 'Connect'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;