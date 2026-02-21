import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import Button from '../../components/common/Button';

const HeroSlider = () => {
  // Animation variants to keep the JSX clean
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="relative bg-navy text-white overflow-hidden py-32 md:py-48 flex items-center min-h-[85vh]">
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070')] bg-cover bg-center mix-blend-overlay z-0"></div>
      
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <BookOpen className="h-20 w-20 text-gold mb-8 mx-auto drop-shadow-lg" />
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-2xl leading-tight">
          Empowering Minds, <br className="hidden md:block" />
          <span className="text-gold">Shaping Futures</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-200 max-w-3xl mb-12 drop-shadow-md font-medium">
          Affiliated with CBSE / RBSE / ICSE. Delivering a world-class educational experience from Nursery to 12th grade.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center">
          <Link to="/admissions" className="w-full sm:w-auto">
            <Button variant="gold" className="text-lg px-10 py-4 w-full">Apply Now</Button>
          </Link>
          <Link to="/about" className="w-full sm:w-auto">
            <Button variant="outline" className="text-lg px-10 py-4 w-full bg-navy/40 backdrop-blur-md border-gold text-gold hover:bg-gold hover:text-navy">
              Discover More
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroSlider;