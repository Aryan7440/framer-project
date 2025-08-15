import React from 'react';
import { motion } from 'framer-motion';
import './DemoImageContainer.css';

const DemoImageContainer = ({ 
  imageUrl = "https://framerusercontent.com/images/wBoHh0ar0OaHvAHUjsrjdLnZ2ow.jpg?scale-down-to=2048",
  altText = "Skeuomorphic Interactive Keys Demo"
}) => {
  return (
    <motion.div
      className="demo-image-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <img
        src={imageUrl}
        alt={altText}
        className="demo-image"
      />
    </motion.div>
  );
};

export default DemoImageContainer;
