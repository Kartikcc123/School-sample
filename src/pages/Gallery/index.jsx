import { motion } from 'framer-motion';
import PageBanner from '../../components/layout/PageBanner';
import GalleryGrid from './GalleryGrid';

const Gallery = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <PageBanner title="Campus Gallery" breadcrumb="Gallery" />
      
      {/* Intro Text */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-6">
            Life at <span className="text-gold">S.Tech Group</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed font-medium">
            Take a visual tour of our sprawling campus, state-of-the-art infrastructure, vibrant student life, and the prestigious moments that define our legacy of excellence.
          </p>
        </motion.div>
      </div>

      {/* The Filterable Engine */}
      <GalleryGrid />
      
    </div>
  );
};

export default Gallery;