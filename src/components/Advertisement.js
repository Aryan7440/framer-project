import React from 'react';
import { motion } from 'framer-motion';
import './Advertisement.css';

const Advertisement = () => {
  return (
    <section className="advertisement">
      <div className="ad-content">
        <motion.div 
          className="ad-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="ad-left">
            <div className="ad-content-wrapper">
              <div className="framer-navigator">
                <div className="navigator-icon">
                  <svg overflow="visible" width="100%" height="100%" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_628_1391)">
                      <path strokeLinejoin="miter" fill="rgb(255, 255, 255)" d="M1.52884 8.63367L20.1641 1.9043L13.4347 20.5395L9.81118 12.2572L1.52884 8.63367Z"></path>
                    </g>
                    <defs>
                      <clipPath id="clip0_628_1391">
                        <rect width="20" height="20" fill="white" transform="translate(0 0.375)"></rect>
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <p className="navigator-text">Framer Navigator</p>
              </div>
              
              <div className="ad-text">
                <h2 className="ad-heading">Learn the fundamentals of Framer for free.</h2>
                <p className="ad-description">Build your ideas with ease by learning the basics of website building with Framer.</p>
              </div>
              
              <div className="ad-button-container">
                <a href="../waitlist" className="ad-button">
                  <span>Join waitlist</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="ad-image">
            <div className="ad-background">
              <img 
                src="https://framerusercontent.com/images/Cd4OR4jri6wgPJBXQvVFZSaahI.png"
                alt="Nandi portrait's background"
                className="background-image"
              />
            </div>
            <div className="ad-portrait">
              <div className="portrait-image">
                <img 
                  src="https://framerusercontent.com/images/oOv142Ea5dLLeXmmv3t5HnwGY1A.png"
                  alt="Nandi's portrait"
                  className="portrait-img"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Advertisement;
