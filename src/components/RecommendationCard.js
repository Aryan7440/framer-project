import React from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import Icon from './Icon';
import './RecommendationCard.css';

const RecommendationCard = ({ recommendation }) => {
  return (
    <motion.div 
      className="recommendation-card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="card-image-container">
        <a className="card-link" href={recommendation.link} aria-label={`View ${recommendation.title}`}></a>
        <div className="hover-overlay"></div>
        <div className="quick-preview-container">
          <button className="quick-preview-btn" aria-label="quick preview button">
            <div className="preview-btn-bg">
              <Eye size={16} />
            </div>
            <div className="preview-text-container">
              <div className="preview-text">
                <span>Quick preview</span>
              </div>
            </div>
          </button>
        </div>
        <div className="card-media">
          <img 
            src={recommendation.image} 
            alt={recommendation.title}
            className="card-image"
          />
        </div>
      </div>
      
      <div className="card-content">
        <div className="card-title">
          <h3>{recommendation.title}</h3>
        </div>
        
        <div className="card-info">
          <div className="category-badge">
            <Icon 
              type="component" 
              size={16} 
              showPreview={true} 
              previewText="Component resource"
            />
            <span>{recommendation.category}</span>
          </div>
          
          <div className="card-tags">
            {recommendation.tags.map((tag, index) => (
              <div key={index} className="tag">
                <Icon 
                  type={tag.toLowerCase()} 
                  size={24} 
                  showPreview={true} 
                  previewText={tag === "UI" ? "UI Element" : tag === "Copy" ? "Copy and paste" : tag}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RecommendationCard;
