import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-navy-dark">
      {/* Background Image with Parallax-style slow zoom */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541829070764-84a5d30cb273?q=80&w=2070')] bg-cover bg-center" />
      </motion.div>
      
      {/* Premium Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/70 to-gray-50 z-10"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center mt-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="text-gold font-bold tracking-widest uppercase mb-4 drop-shadow-lg">World-Class Infrastructure</h4>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-2xl">
            A Campus Built for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-300">Excellence.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md">
            From advanced pharmaceutical laboratories to premium residential hostels, every inch of the S.Tech Group campus is designed to foster growth, innovation, and comfort.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;