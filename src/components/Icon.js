import React from 'react';
import './Icon.css';

const Icon = ({ type, size = 24, showPreview = false, previewText = "" }) => {
  const getIconSvg = () => {
    switch (type) {
      case 'component':
        return (
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'ui':
        return (
          <svg viewBox="0 0 14 14" fill="none">
            <path d="M 5.25 1.75 L 1.75 1.75 L 1.75 5.25 L 2.917 5.25 L 2.917 8.75 L 1.75 8.75 L 1.75 12.25 L 5.25 12.25 L 5.25 11.083 L 8.75 11.083 L 8.75 12.25 L 12.25 12.25 L 12.25 8.75 L 11.083 8.75 L 11.083 5.25 L 12.25 5.25 L 12.25 1.75 L 8.75 1.75 L 8.75 2.917 L 5.25 2.917 Z M 4.083 8.75 L 4.083 5.25 L 5.25 5.25 L 5.25 4.083 L 8.75 4.083 L 8.75 5.25 L 9.917 5.25 L 9.917 8.75 L 8.75 8.75 L 8.75 9.917 L 5.25 9.917 L 5.25 8.75 Z" fill="rgb(156,161,164)"/>
          </svg>
        );
      case 'copy':
        return (
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M16 4H18C19.1046 4 20 4.89543 20 6V18C20 19.1046 19.1046 20 18 20H8C6.89543 20 6 19.1046 6 18V16M16 4V2C16 0.895431 15.1046 0 14 0H4C2.89543 0 2 0.895431 2 2V14C2 15.1046 2.89543 16 4 16H16C17.1046 16 18 15.1046 18 14V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'site':
        return (
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="rgb(156,161,164)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="rgb(156,161,164)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="rgb(156,161,164)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="icon-container">
      <div 
        className="icon-wrapper"
        style={{ width: size, height: size }}
      >
        {getIconSvg()}
      </div>
      {showPreview && previewText && (
        <div className="icon-preview">
          <span>{previewText}</span>
        </div>
      )}
    </div>
  );
};

export default Icon;
