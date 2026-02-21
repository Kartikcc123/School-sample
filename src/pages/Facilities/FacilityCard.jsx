import { motion } from 'framer-motion';

const FacilityCard = ({ title, description, image, icon: Icon }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden border-b-4 border-navy group"
    >
      <div className="h-56 w-full overflow-hidden relative">
        <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="p-6 relative">
        <div className="absolute -top-10 right-6 bg-gold p-3 rounded-full shadow-lg z-20">
          <Icon className="h-6 w-6 text-navy" />
        </div>
        <h3 className="text-xl font-serif font-bold text-navy mb-3 mt-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

export default FacilityCard;