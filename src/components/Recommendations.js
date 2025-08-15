import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import RecommendationCard from './RecommendationCard';
import './Recommendations.css';

const Recommendations = () => {
  const recommendations = [
    {
      id: 1,
      title: "Button Hover Effect",
      image: "https://framerusercontent.com/images/2bnpTwfoTY85ucerhnRBw0pZPrU.webp",
      category: "Component",
      tags: ["UI", "Copy"],
      link: "./button-hover-effect"
    },
    {
      id: 2,
      title: "Image Gallery Component",
      image: "https://framerusercontent.com/images/GSbNL4Bb1RKtCvDMFO6KNgUKrVo.webp",
      category: "Component",
      tags: ["UI", "Copy"],
      link: "./image-gallery-component"
    }
  ];

  return (
    <motion.section 
      className="recommendations"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="recommendations-content">
        <div className="recommendations-header">
          <div className="recommendations-title">
            <h2>More resources</h2>
          </div>
          <div className="view-all-link">
            <a href="../resources">
              <span>View all</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        
        <ul className="recommendations-list">
          {recommendations.map((recommendation) => (
            <li key={recommendation.id}>
              <RecommendationCard recommendation={recommendation} />
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
};

export default Recommendations;
