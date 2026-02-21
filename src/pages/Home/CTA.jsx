import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

const CTA = () => {
  return (
    <div className="relative py-20 bg-gold overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6"
        >
          Ready to Shape Your Child's Future?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="text-xl text-navy/80 mb-10 font-medium"
        >
          Join a community dedicated to academic brilliance and holistic growth. Applications for the upcoming academic year are filling fast.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to="/admissions">
            <Button variant="primary" className="px-10 py-4 text-lg w-full sm:w-auto shadow-xl hover:-translate-y-1 transition-transform">
              Apply for Admission
            </Button>
          </Link>
          <Link to="/contact">
            <Button className="px-10 py-4 text-lg w-full sm:w-auto bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white shadow-xl hover:-translate-y-1 transition-transform">
              Book a Campus Tour
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default CTA;