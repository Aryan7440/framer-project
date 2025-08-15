import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './BreadcrumbBar.css';

const BreadcrumbBar = () => {

  const [lastScrollY, setLastScrollY] = useState(0);

  const { scrollY } = useScroll();
  // Follow navbar's transform exactly - when navbar moves up, breadcrumb moves up with it
  const breadcrumbY = useTransform(scrollY, [0, 100], [0, -100]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleCopyComponent = () => {
    // Copy functionality would go here
    console.log('Copy component clicked');
  };

  return (
    <motion.div 
      className="breadcrumb-wrapper"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      style={{ y: breadcrumbY }}
    >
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
    </motion.div>
  );
};

export default BreadcrumbBar;
