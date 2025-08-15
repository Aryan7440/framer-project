import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import './Header.css';

const Header = ({ onSearchClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);



  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrolled = currentScrollY > 10;
      
      setScrolled(isScrolled);
      
      // Determine scroll direction and update visibility
      if (currentScrollY > lastScrollY) {
        // Scrolling down - hide navbar (but not at the very top)
        if (currentScrollY > 50) {
          setIsVisible(false);
        }
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up - always show navbar
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { name: 'Lessons', href: '../lessons/featured' },
    { name: 'Resources', href: './featured' },
    { name: 'Blog', href: '../blog' },
    { name: 'Live support', href: '../support' },
    { name: 'Milestones', href: '../milestones' }
  ];

  const handleCopyComponent = () => {
    console.log('Copy component clicked');
  };

  const handleSearchClick = () => {
    if (onSearchClick) {
      onSearchClick();
    }
  };

  return (
    <motion.header 
      className={`main-header ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ 
        y: isVisible ? 0 : -72, // Only hide navbar part, keep breadcrumb visible
        opacity: isVisible ? 1 : 0.95 // Slight fade for breadcrumb
      }}
      transition={{ 
        duration: 0.25, 
        ease: "easeInOut",
        type: "spring",
        stiffness: 150,
        damping: 15
      }}

    >
      {/* Navbar Section */}
      <div className="navbar">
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
                  <button className="search-btn" aria-label="Search" onClick={handleSearchClick}>
                    <Search size={20} />
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb Section */}
      <div className="breadcrumb-bar">
        <div className="breadcrumb-container">
          <div className="breadcrumb-content">
            {/* Breadcrumb Section */}
            <div className="breadcrumb-section">
              <div className="breadcrumb-item">
                <a href="../resources" className="breadcrumb-link">
                  Resources
                </a>
              </div>
              <div className="breadcrumb-separator">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinejoin="miter" stroke="rgb(81, 86, 90)" strokeLinecap="butt" d="M10 16L14 12L10 8" strokeWidth="2"></path>
                </svg>
              </div>
              <div className="breadcrumb-item current">
                <span className="breadcrumb-text">Skeuomorphic Interactive Keys in Framer</span>
              </div>
            </div>

            {/* Actions Section */}
            <div className="actions-section">
              {/* View Demo Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <a 
                  href="https://skeu-key.learnframer.site" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="action-btn view-demo-btn"
                  aria-label="View demo"
                >
                  <div className="btn-bg">
                    <div className="btn-icon">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M 1.333 8 L 0.741 7.693 L 0.582 8 L 0.741 8.307 Z M 14.666 8 L 15.258 8.307 L 15.417 8 L 15.258 7.693 L 14.667 8 Z M 1.925 8.307 C 3.443 5.369 5.768 4 8 4 C 10.231 4 12.556 5.37 14.075 8.307 L 15.259 7.693 C 13.558 4.407 10.825 2.667 8 2.667 C 5.173 2.667 2.44 4.407 0.74 7.693 L 1.924 8.307 Z M 0.741 8.307 C 2.44 11.592 5.173 13.333 7.999 13.333 C 10.826 13.333 13.558 11.593 15.258 8.307 L 14.074 7.693 C 12.555 10.63 10.231 12 7.999 12 C 5.768 12 3.443 10.63 1.925 7.693 Z M 9.333 8 C 9.333 8.736 8.736 9.333 7.999 9.333 L 7.999 10.667 C 9.472 10.667 10.666 9.473 10.666 8 Z M 7.999 9.333 C 7.263 9.333 6.666 8.736 6.666 8 L 5.333 8 C 5.333 9.473 6.527 10.667 7.999 10.667 Z M 6.666 8 C 6.666 7.264 7.263 6.667 7.999 6.667 L 7.999 5.333 C 6.527 5.333 5.333 6.527 5.333 8 Z M 7.999 6.667 C 8.736 6.667 9.333 7.264 9.333 8 L 10.666 8 C 10.666 6.527 9.472 5.333 7.999 5.333 Z" fill="rgb(255,255,255)"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="btn-text">
                    <span>View demo</span>
                  </div>
                </a>
              </motion.div>

              {/* Copy Component Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button 
                  className="action-btn copy-btn"
                  onClick={handleCopyComponent}
                >
                  <div className="btn-bg">
                    <div className="btn-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path strokeLinejoin="miter" fill="rgb(255, 255, 255)" fillRule="evenodd" clipRule="evenodd" d="M21 3H7V7H3V21H17V17H21V3ZM17 15H19V5H9V7H17V15Z"></path>
                      </svg>
                    </div>
                  </div>
                  <span className="btn-text">Copy component</span>
                </button>
              </motion.div>

              {/* Remix Project Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <a 
                  href="https://framer.link/Z4GvqAI" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="action-btn remix-btn"
                >
                  <div className="btn-bg">
                    <div className="btn-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path strokeLinejoin="miter" fill="rgb(255, 255, 255)" fillRule="evenodd" clipRule="evenodd" d="M13 0.585938L17.4142 5.00015L13 9.41436L11.5858 8.00015L13.5858 6.00015H5V14.0002H3V4.00015H13.5858L11.5858 2.00015L13 0.585938ZM21 10.0002V20.0002H10.4142L12.4142 22.0002L11 23.4144L6.58579 19.0002L11 14.5859L12.4142 16.0002L10.4142 18.0002H19V10.0002H21Z"></path>
                      </svg>
                    </div>
                  </div>
                  <span className="btn-text">Remix project</span>
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
    </motion.header>
  );
};

export default Header;
