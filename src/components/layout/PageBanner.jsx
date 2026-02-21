// src/components/layout/PageBanner.jsx
import { motion } from 'framer-motion';

const PageBanner = ({ title, breadcrumb }) => {
  return (
    <div className="bg-navy py-16 px-4 relative overflow-hidden">
      {/* Subtle background pattern could go here */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
        >
          {title}
        </motion.h1>
        {breadcrumb && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gold font-medium"
          >
            Home / {breadcrumb}
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default PageBanner;