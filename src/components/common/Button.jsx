// src/components/common/Button.jsx
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button', ...props }) => {
  const baseStyle = "px-6 py-3 rounded-md font-bold transition-all duration-300 shadow-md hover:shadow-lg inline-flex items-center justify-center";
  
  const variants = {
    primary: "bg-navy text-white hover:bg-navy-light",
    gold: "bg-gold text-navy hover:bg-gold-light",
    outline: "border-2 border-gold text-gold hover:bg-gold hover:text-navy bg-transparent"
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;