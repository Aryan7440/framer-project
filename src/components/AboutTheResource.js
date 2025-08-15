import React from 'react';
import { motion } from 'framer-motion';
import './AboutTheResource.css';

const AboutTheResource = () => {
  return (
    <section className="about-the-resource">
      <div className="about-container">
        <div className="text-section">
          <motion.div 
            className="text-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 id="about-the-resource">
              <a href="#about-the-resource">About the resource</a>
            </h2>
            <p>
              To create something like this in Framer, we have to utilize a bunch of gradients and drop/inner shadows. 
              They help us mimic the realistic look of elements in our design.
            </p>
            <p>
              If we also want to add some interactivity to the design, utilizing components is the right play.
            </p>
            <p>
              For example, I created components for the keys with <code>Default</code> and <code>Pressed In</code> variants, 
              so I could connect between these two with a click interaction, and Framer smartly animates between them.
            </p>
          </motion.div>
        </div>

        <div className="media-section">
          <motion.div 
            className="media-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <figure className="figure-container">
              <div className="image-border">
                <img 
                  src="https://framerusercontent.com/images/MV6WYhNyJrBWyZ0ArfHZgwjn9E.jpg"
                  alt="Interactive skeuomorphic button design showing default and pressed-in states with glowing blue navigation icon, smooth transition, and dark UI background in a component flow"
                  className="component-image"
                />
              </div>
              <figcaption className="image-caption">
                <p>The two variants of the key component.</p>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        <div className="text-section">
          <motion.div 
            className="text-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <p>
              If you wanna dive deeper and see how you can build these interactive skeuomorphic illustrations in Framer, 
              I highly recommend <a href="https://framer.university/lessons/skeuomorphic-tutorial" rel="noopener">watching this tutorial</a>.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutTheResource;
