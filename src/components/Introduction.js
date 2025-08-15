import React from 'react';
import { motion } from 'framer-motion';
import Icon from './Icon';
import './Introduction.css';

const Introduction = ({ 
  date = "March 28, 2025",
  title = "Skeuomorphic Interactive Keys in Framer",
  description = "This is a Framer recreation of the interactive keys Rive demo originally created by Voicu Apostol. Feel free to remix the project and see how a skeuomorphic interaction like this can be built in Framer without any coding.",
  category = "Component",
  tags = ["UI", "Site", "Copy"],
  creators = [
    {
      name: "Nandi",
      image: "https://framerusercontent.com/images/dO1bkWusR06uEpnb8mrFFHrbY.jpg",
      link: "https://x.com/nandimuzsik"
    },
    {
      name: "Voicu",
      image: "https://framerusercontent.com/images/fz6rkNg921CIF5PXjd7mK533tE.jpg",
      link: "https://x.com/cerpow"
    }
  ],
  links = [
    { text: "Framer", url: "../free-account" },
    { text: "Voicu Apostol", url: "https://x.com/cerpow/status/1897902155429794118" }
  ]
}) => {

  // Process description with links
  const processDescription = (desc, linkData) => {
    let processedDesc = desc;
    linkData.forEach((link, index) => {
      const linkRegex = new RegExp(`\\b${link.text}\\b`, 'g');
      processedDesc = processedDesc.replace(
        linkRegex, 
        `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.text}</a>`
      );
    });
    return processedDesc;
  };

  return (
    <section className="introduction">
      <div className="date-info">
        <div className="date-container">
          <div className="date-text">{date}</div>
        </div>
        <div className="info-section">
          <div className="category">
            <div className="component-badge">
              <Icon 
                type="component" 
                size={16} 
                showPreview={true} 
                previewText="Component resource"
              />
              <div className="badge-text">{category}</div>
            </div>
          </div>
          <div className="tags">
            {tags.map((tag, index) => (
              <div key={index} className="tag">
                <Icon 
                  type={tag.toLowerCase()} 
                  size={24} 
                  showPreview={true} 
                  previewText={tag === "UI" ? "UI Element" : tag === "Site" ? "Site component" : tag === "Copy" ? "Copy and paste" : tag}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="heading-description">
        <motion.h1 
          className="title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {title}
        </motion.h1>
        <motion.div 
          className="description"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          dangerouslySetInnerHTML={{ __html: processDescription(description, links) }}
        />
      </div>
      
      <div className="posted-by">
        <div className="profiles">
          {creators.map((creator, index) => (
            <div key={index} className="profile-helper">
                              <a href={creator.link} target="_blank" rel="noopener noreferrer" className="profile-link">
                <div className="profile-image">
                  <img src={creator.image} alt={creator.name} />
                </div>
              </a>
            </div>
          ))}
        </div>
        <div className="creator-text">
          <p className="created-by">Created by</p>
          <div className="creators">
            {creators.map((creator, index) => (
              <React.Fragment key={index}>
                <div className="creator-name">
                  <a href={creator.link} target="_blank" rel="noopener noreferrer">{creator.name}</a>
                </div>
                {index < creators.length - 1 && (
                  <div className="creator-separator">and</div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
