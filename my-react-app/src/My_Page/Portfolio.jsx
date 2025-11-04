import React from "react";
import { motion } from "framer-motion";


const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <div className="gif">
        <div className="overlay">
          <motion.h1
            className="name-title"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: -5 }}
            transition={{ duration: 1 }}
          >
             Hi, I'm <span>Anjani Yadav</span>
          </motion.h1>

          <motion.p
            className="subtitle"
            initial={{ opacity: 0    }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 2 }}
          >
            Frontend Developer | React Enthusiast | Creative Coder
          </motion.p>

          <motion.a
            href="https://github.com/Anjani63939/anjani_14_07_2025"
            className="btn-glow"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work 
          </motion.a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
