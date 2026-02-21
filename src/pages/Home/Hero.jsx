import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, ArrowRight } from 'lucide-react';
import Button from '../../components/common/Button';

const Hero = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Slow zoom background */}
      <motion.div 
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070')] bg-cover bg-center z-0"
      />
      
      {/* Advanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-transparent z-10"></div>
      <div className="absolute inset-0 bg-black/30 z-10"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {/* Glassmorphism Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold font-medium mb-6 shadow-lg"
          >
            <Award className="w-5 h-5 mr-2" />
            Admissions Open for 2026-27
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6 drop-shadow-xl">
            Inspiring Excellence, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">
              Building Character.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed drop-shadow-md max-w-2xl border-l-4 border-gold pl-4">
            A premier educational institution offering a transformative learning experience from Nursery to Class 12. Empowering the innovators of tomorrow.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/admissions">
              <Button variant="gold" className="px-8 py-4 text-lg w-full sm:w-auto shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]">
                Begin Your Journey
              </Button>
            </Link>
            <Link to="/about" className="group flex items-center text-white font-bold hover:text-gold transition-colors px-6 py-4">
              Explore Campus 
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;