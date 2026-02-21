import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Added 'path' to the incoming props
const ProgramCard = ({ title, desc, icon: Icon, image, delay, path }) => {
  const navigate = useNavigate(); // Initialize the navigation hook
  
  // 1. Setup Motion Values for 3D Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // 2. Smooth the movement so it feels premium, not jerky
  const springConfig = { damping: 20, stiffness: 100 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Normalize coordinates from -0.5 to 0.5
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      style={{ perspective: 1200 }} 
      className="relative h-[420px] w-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => navigate(path)} // Make the whole card click to the new page
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full h-full rounded-2xl overflow-hidden shadow-2xl relative group cursor-pointer border border-white/10 bg-navy-dark"
      >
        {/* Background Image that slightly scales on hover */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
          style={{ backgroundImage: `url(${image})` }} 
        />
        
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/80 to-navy/10 opacity-90 group-hover:opacity-80 transition-opacity duration-300" />

        {/* Floating Content (Pushed out on the Z-axis) */}
        <div 
          className="absolute inset-0 p-8 flex flex-col justify-end" 
          style={{ transform: "translateZ(60px)" }} 
        >
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/20 shadow-[0_0_20px_rgba(212,175,55,0.2)] group-hover:border-gold/50 transition-colors duration-300">
            <Icon className="w-8 h-8 text-gold" />
          </div>
          
          <h3 className="text-3xl font-serif font-bold text-white mb-3 tracking-wide drop-shadow-lg">{title}</h3>
          <p className="text-gray-300 mb-6 leading-relaxed opacity-90">{desc}</p>

          <div className="flex items-center text-gold font-bold uppercase tracking-wider text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
            Explore Program <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProgramCard;