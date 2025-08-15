import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const scrollTimeoutRef = useRef(null);

  const { scrollY } = useScroll();
  const navbarY = useTransform(scrollY, [0, 100], [0, -100]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrolled = currentScrollY > 10;
      
      setScrolled(isScrolled);
      
      // Clear any existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      // Hide navbar when scrolling down, show immediately when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 30) {
        // Small delay for scroll down to prevent flickering
        scrollTimeoutRef.current = setTimeout(() => {
          setIsVisible(false);
        }, 50);
      } else if (currentScrollY < lastScrollY) {
        // Show immediately when scrolling up
        setIsVisible(true);
      } else if (currentScrollY <= 30) {
        // Always show when near top
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [lastScrollY]);

  const navItems = [
    { name: 'Lessons', href: '../lessons/featured' },
    { name: 'Resources', href: './featured' },
    { name: 'Blog', href: '../blog' },
    { name: 'Live support', href: '../support' },
    { name: 'Milestones', href: '../milestones' }
  ];

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ 
        y: isVisible ? 0 : -100, 
        opacity: isVisible ? 1 : 0 
      }}
      transition={{ 
        duration: 0.25, 
        ease: "easeInOut",
        type: "spring",
        stiffness: 150,
        damping: 15
      }}
      style={{ y: navbarY }}
    >
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Logo + Mobile Buttons */}
          <div className="logo-section">
            <div className="logo-wrap">
              <a href="/" className="logo-link" aria-label="Framer University logo">
                <div className="logo-svg">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 19.724" overflow="visible">
                    <path d="M 15 4.804 C 15 4.753 15.02 4.704 15.057 4.667 L 19.667 0.057 C 19.723 0.001 19.806 -0.015 19.879 0.015 C 19.952 0.045 20 0.115 20 0.194 L 20 9.644 C 20 9.695 19.98 9.744 19.943 9.781 L 15 14.724 Z M 5 14.724 L 5 5.194 C 5 5.02 4.79 4.934 4.668 5.056 L 0.057 9.667 C 0.02 9.704 0 9.753 0 9.805 L 0 19.529 C 0 19.637 0.087 19.724 0.195 19.724 L 9.919 19.724 C 9.971 19.724 10.02 19.704 10.057 19.667 L 15 14.724 Z" fill="rgb(255,255,255)"></path>
                  </svg>
                </div>
              </a>
            </div>
            <div className="mobile-actions">
              {/* Mobile menu button would go here */}
            </div>
          </div>

          {/* Links + Buttons */}
          <div className="nav-section">
            <ul className="nav-links">
              {navItems.map((item, index) => (
                <motion.li 
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                >
                  <a href={item.href} className="nav-link">
                    <span className="nav-text">{item.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="nav-buttons">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.3 }}
              >
                <a href="../waitlist" className="join-waitlist-btn">
                  <span>Join waitlist</span>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.35 }}
                className="search-container"
              >
                <button className="search-btn" aria-label="Search">
                  <Search size={20} />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
