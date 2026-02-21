// src/components/common/Card.jsx
import { motion } from 'framer-motion';

const Card = ({ title, description, image, icon: Icon, className = '' }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`bg-white rounded-lg shadow-lg overflow-hidden border-b-4 border-gold ${className}`}
    >
      {image && (
        <div className="h-48 w-full overflow-hidden bg-gray-200">
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
        </div>
      )}
      <div className="p-6">
        {Icon && <Icon className="h-10 w-10 text-gold mb-4" />}
        <h3 className="text-xl font-serif font-bold text-navy mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

export default Card;