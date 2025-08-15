import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Footer.css';

const TypewriterText = ({ text, speed = 100 }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, threshold: 0.5 });

  const randomChars = '!@#$%^&*()_+-=[]{}|;:,.<>?~`1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

  useEffect(() => {
    if (isInView && !hasCompleted) {
      setIsTyping(true);
      setDisplayText('');
      setCurrentIndex(0);
      setHasCompleted(false);
      
      let index = 0;
      let symbolCount = 0;
      const maxSymbols = 5;
      
      const interval = setInterval(() => {
        if (index < text.length) {
          if (symbolCount < maxSymbols) {
            // Show 4 random white symbols after completed text
            const randomChars = Array.from({length: 4}, () => 
              '!@#$%^&*()_+-=[]{}|;:,.<>?~`1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 70)]
            ).join('');
            setDisplayText(text.slice(0, index) + randomChars);
            symbolCount++;
          } else {
            // Show the correct character
            setDisplayText(text.slice(0, index + 1));
            setCurrentIndex(index + 1);
            index++;
            symbolCount = 0; // Reset symbol count for next character
          }
        } else {
          setIsTyping(false);
          setHasCompleted(true);
          clearInterval(interval);
        }
      }, speed);
      
      return () => clearInterval(interval);
    } else if (!isInView) {
      // Reset when out of view
      setDisplayText('');
      setCurrentIndex(0);
      setIsTyping(false);
      setHasCompleted(false);
    }
  }, [isInView, text, speed, hasCompleted, randomChars]);

  return (
    <span ref={ref} className={`typewriter-text ${isTyping ? 'typing' : ''}`}>
      {isTyping ? (
        <>
          <span className="static-text">{text.slice(0, currentIndex)}</span>
          <span className="random-symbol">{displayText.slice(currentIndex)}</span>
        </>
      ) : (
        displayText
      )}
      {isTyping && <span className="cursor">|</span>}
    </span>
  );
};

const Footer = () => {
  const navigationSections = [
    {
      title: "Learn",
      links: [
        { text: "Resources", href: "./featured" },
        { text: "Lessons", href: "../lessons/featured" },
        { text: "Blog", href: "../blog" }
      ]
    },
    {
      title: "Help",
      links: [
        { text: "Request", href: "../request" },
        { text: "Support", href: "../support" },
        { text: "FAQs", href: "../#faq" }
      ]
    },
    {
      title: "About",
      links: [
        { text: "Milestones", href: "../milestones" }
      ]
    },
    {
      title: "Tools",
      links: [
        { text: "Template trends", href: "../template-trends" }
      ]
    }
  ];

  const socialLinks = [
    { 
      name: "Twitter/X", 
      href: "https://x.com/learnframer", 
      icon: (
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M11.8206 2H13.8563L9.40893 7.08308L14.6409 14H10.5443L7.3357 9.80492L3.66431 14H1.62739L6.38431 8.56308L1.36523 2H5.56585L8.46616 5.83446L11.8206 2ZM11.1062 12.7815H12.2342L4.95293 3.15446H3.74247L11.1062 12.7815Z" fill="rgb(155, 161, 165)"/>
        </svg>
      )
    },
    { 
      name: "YouTube", 
      href: "https://youtube.com/@framer.university", 
      icon: (
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M13.4695 2.67152C14.0722 2.85809 14.5459 3.40584 14.7073 4.10284C14.9988 5.36491 15 7.99967 15 7.99967C15 7.99967 15 10.6344 14.7073 11.8965C14.5459 12.5935 14.0722 13.1413 13.4695 13.3278C12.3782 13.6663 7.99998 13.6663 7.99998 13.6663C7.99998 13.6663 3.62183 13.6663 2.53045 13.3278C1.92773 13.1413 1.45407 12.5935 1.29272 11.8965C1 10.6344 1 7.99967 1 7.99967C1 7.99967 1 5.36491 1.29272 4.10284C1.45407 3.40584 1.92773 2.85809 2.53045 2.67152C3.62183 2.33301 7.99998 2.33301 7.99998 2.33301C7.99998 2.33301 12.3782 2.33301 13.4695 2.67152ZM10.3422 7.99988L6.5319 10.1996V5.80011L10.3422 7.99988Z" fill="rgb(155, 161, 165)"/>
        </svg>
      )
    },
    { 
      name: "Instagram", 
      href: "https://instagram.com/framer.university", 
      icon: (
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M7.99935 2.80814C9.69035 2.80814 9.89071 2.81448 10.5586 2.84499C10.9601 2.84984 11.3578 2.92365 11.7343 3.0632C12.0094 3.16474 12.2583 3.32666 12.4626 3.53705C12.673 3.74137 12.8349 3.99025 12.9365 4.26539C13.076 4.64189 13.1498 5.03958 13.1547 5.44108C13.1852 6.10896 13.1915 6.30933 13.1915 8.00033C13.1915 9.69133 13.1852 9.89169 13.1547 10.5596C13.1498 10.9611 13.076 11.3588 12.9365 11.7353C12.8311 12.0085 12.6697 12.2566 12.4626 12.4636C12.2556 12.6707 12.0075 12.8321 11.7343 12.9374C11.3578 13.077 10.9601 13.1508 10.5586 13.1557C9.89071 13.1862 9.69035 13.1925 7.99935 13.1925C6.30835 13.1925 6.10799 13.1862 5.44011 13.1557C5.03841 13.1509 4.64052 13.0771 4.26383 12.9374C3.9889 12.8358 3.74023 12.6739 3.53608 12.4636C3.32568 12.2593 3.16376 12.0104 3.06223 11.7353C2.92268 11.3588 2.84886 10.9611 2.84402 10.5596C2.8135 9.89169 2.80717 9.69133 2.80717 8.00033C2.80717 6.30933 2.8135 6.10896 2.84402 5.44108C2.84886 5.03958 2.92268 4.64189 3.06223 4.26539C3.16376 3.99025 3.32568 3.74137 3.53608 3.53705C3.74039 3.32666 3.98927 3.16474 4.26441 3.0632C4.64091 2.92365 5.0386 2.84984 5.44011 2.84499C6.10799 2.81448 6.30835 2.80814 7.99935 2.80814ZM7.99935 1.66699C6.27956 1.66699 6.06365 1.67448 5.38829 1.70499C4.86292 1.71547 4.34313 1.81495 3.85102 1.9992C3.42822 2.15839 3.04526 2.40793 2.72886 2.73042C2.40666 3.0467 2.15732 3.42945 1.99823 3.85199C1.81417 4.34414 1.71489 4.86393 1.70459 5.38927C1.67292 6.06463 1.66602 6.28054 1.66602 8.00033C1.66602 9.72011 1.6735 9.93602 1.70402 10.6114C1.7145 11.1368 1.81398 11.6565 1.99823 12.1487C2.15741 12.5715 2.40696 12.9544 2.72944 13.2708C3.04572 13.593 3.42848 13.8424 3.85102 14.0014C4.34316 14.1855 4.86295 14.2848 5.38829 14.2951C6.06365 14.3268 6.27956 14.3337 7.99935 14.3337C9.71914 14.3337 9.93505 14.3262 10.6104 14.2957C11.1358 14.2852 11.6556 14.1857 12.1477 14.0014C12.5685 13.8387 12.9508 13.5899 13.2698 13.2708C13.5889 12.9517 13.8377 12.5695 14.0005 12.1487C14.1845 11.6565 14.2838 11.1367 14.2941 10.6114C14.3258 9.93602 14.3327 9.72011 14.3327 8.00033C14.3327 6.28054 14.3252 6.06463 14.2947 5.38927C14.2842 4.8639 14.1847 4.34411 14.0005 3.85199C13.8413 3.42919 13.5917 3.04623 13.2693 2.72984C12.953 2.40764 12.5702 2.15829 12.1477 1.9992C11.6555 1.81515 11.1357 1.71586 10.6104 1.70557C9.93505 1.6739 9.71914 1.66699 7.99935 1.66699Z" fill="rgb(155, 161, 165)"/>
          <path d="M6.8283 9.75581C7.1755 9.9878 7.5837 10.1116 8.00128 10.1116C8.56123 10.1116 9.09825 9.88918 9.49419 9.49324C9.89014 9.09729 10.1126 8.56027 10.1126 8.00032C10.1126 7.58275 9.98876 7.17455 9.75676 6.82734C9.52477 6.48014 9.19503 6.20953 8.80924 6.04973C8.42345 5.88993 7.99894 5.84812 7.58938 5.92959C7.17983 6.01105 6.80363 6.21213 6.50836 6.50741C6.21309 6.80268 6.01201 7.17887 5.93054 7.58843C5.84908 7.99798 5.89089 8.42249 6.05069 8.80828C6.21049 9.19407 6.4811 9.52381 6.8283 9.75581Z" fill="rgb(155, 161, 165)"/>
          <path d="M12.666 3.00033L10.666 2.33366H6.33268L3.99935 2.66699L2.99935 3.33366L2.66602 4.33366L2.33268 6.00033V11.667L2.99935 12.667L3.99935 13.3337L7.33268 13.667H10.9993L12.9993 13.3337L13.666 11.0003V5.66699L13.3327 4.00033L12.666 3.00033ZM10.9604 3.98756C11.0854 3.90405 11.2323 3.85948 11.3827 3.85948C11.5842 3.85948 11.7775 3.93955 11.9201 4.08208C12.0626 4.2246 12.1427 4.41791 12.1427 4.61948C12.1427 4.76979 12.0981 4.91673 12.0146 5.04171C11.9311 5.16669 11.8124 5.2641 11.6735 5.32163C11.5346 5.37915 11.3818 5.3942 11.2344 5.36487C11.087 5.33555 10.9515 5.26317 10.8453 5.15688C10.739 5.05059 10.6666 4.91517 10.6373 4.76775C10.6079 4.62032 10.623 4.46751 10.6805 4.32864C10.738 4.18977 10.8354 4.07107 10.9604 3.98756ZM6.19484 5.29601C6.7297 4.93862 7.35853 4.74787 8.00181 4.74787C8.86441 4.74787 9.69168 5.09054 10.3016 5.70049C10.9116 6.31045 11.2543 7.13772 11.2543 8.00033C11.2543 8.6436 11.0635 9.27243 10.7061 9.80729C10.3487 10.3422 9.84077 10.759 9.24647 11.0052C8.65216 11.2514 7.9982 11.3158 7.36728 11.1903C6.73637 11.0648 6.15684 10.755 5.70197 10.3002C5.24711 9.84529 4.93734 9.26576 4.81185 8.63485C4.68635 8.00393 4.75076 7.34997 4.99693 6.75566C5.2431 6.16136 5.65998 5.65339 6.19484 5.29601Z" fill="rgb(155, 161, 165)"/>
        </svg>
      )
    },
    { 
      name: "TikTok", 
      href: "https://tiktok.com/@framer.university", 
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M12.4282 2.516C13.4962 2.5 14.5562 2.508 15.6162 2.5C15.6812 3.711 16.1292 4.946 17.0432 5.801C17.9562 6.68 19.2442 7.084 20.5002 7.218V10.409C19.3252 10.369 18.1432 10.132 17.0752 9.641C16.6112 9.435 16.1782 9.174 15.7542 8.905C15.7462 11.216 15.7632 13.528 15.7382 15.832C15.6732 16.94 15.2982 18.04 14.6372 18.951C13.5692 20.471 11.7192 21.46 9.81918 21.492C8.65318 21.555 7.48718 21.247 6.49218 20.677C4.84618 19.735 3.68818 18.009 3.51718 16.156C3.50018 15.76 3.49218 15.365 3.50818 14.977C3.65518 13.473 4.42218 12.032 5.61218 11.05C6.96518 9.91 8.85718 9.364 10.6262 9.688C10.6422 10.86 10.5942 12.032 10.5942 13.203C9.78618 12.95 8.84118 13.021 8.13118 13.496C7.61818 13.821 7.22618 14.32 7.02218 14.882C6.85118 15.285 6.90018 15.729 6.90818 16.156C7.10418 17.455 8.39218 18.547 9.76218 18.428C10.6752 18.42 11.5472 17.906 12.0202 17.154C12.1752 16.892 12.3462 16.623 12.3552 16.315C12.4362 14.897 12.4032 13.488 12.4122 12.071C12.4202 8.881 12.4032 5.698 12.4282 2.516Z" fill="rgb(155, 161, 165)"/>
        </svg>
      )
    }
  ];

  return (
    <motion.footer 
      className="footer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="footer-content">
        <div className="footer-wrap">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="logo-section">
                <a href="../" className="logo-link" aria-label="Framer University logo">
                  <div className="logo-icon">
                    <svg viewBox="0 0 20 19.724" fill="none">
                      <path d="M 15 4.804 C 15 4.753 15.02 4.704 15.057 4.667 L 19.667 0.057 C 19.723 0.001 19.806 -0.015 19.879 0.015 C 19.952 0.045 20 0.115 20 0.194 L 20 9.644 C 20 9.695 19.98 9.744 19.943 9.781 L 15 14.724 Z M 5 14.724 L 5 5.194 C 5 5.02 4.79 4.934 4.668 5.056 L 0.057 9.667 C 0.02 9.704 0 9.753 0 9.805 L 0 19.529 C 0 19.637 0.087 19.724 0.195 19.724 L 9.919 19.724 C 9.971 19.724 10.02 19.704 10.057 19.667 L 15 14.724 Z" fill="rgb(255,255,255)"/>
                    </svg>
                  </div>
                </a>
              </div>
              <div className="copyright-text">
                <p><TypewriterText text="Copyright © 2025 Framer University." speed={33} /></p>
                <p><TypewriterText text="All rights reserved." speed={33} /></p>
              </div>
            </div>
            
            <div className="footer-navigation">
              <nav className="footer-nav">
                {navigationSections.map((section, index) => (
                  <div key={index} className="footer-section">
                    <div className="footer-title">{section.title}</div>
                    {section.links.map((link, linkIndex) => (
                      <div key={linkIndex} className="footer-link">
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.text}
                        </a>
                      </div>
                    ))}
                  </div>
                ))}
              </nav>
            </div>
          </div>
          
          <div className="footer-divider"></div>
          
          <div className="footer-bottom">
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <div key={index} className="social-link">
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                    <div className="social-icon">
                      {social.icon}
                    </div>
                  </a>
                </div>
              ))}
            </div>
            
            <div className="made-in-framer">
              <a href="https://framer.university/free-account" target="_blank" rel="noopener noreferrer" className="framer-button">
                <div className="button-content">
                  <div className="framer-icon">
                    <svg viewBox="0 0 16 16" fill="none">
                      <path d="M12.4436 1.33398V5.77843H7.99916L3.55471 1.33398H12.4436Z" fill="rgb(255, 255, 255)"/>
                      <path d="M3.55469 5.77843H7.99916L12.4436 10.2229H7.99913V14.6673L3.55469 10.2229V5.77843Z" fill="rgb(255, 255, 255)"/>
                    </svg>
                  </div>
                  <span>Made in Framer</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
