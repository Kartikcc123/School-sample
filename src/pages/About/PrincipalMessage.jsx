import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const PrincipalMessage = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gold rounded-lg transform translate-x-4 translate-y-4"></div>
            {/* Placeholder for Principal's Photo */}
            <div className="relative bg-gray-200 rounded-lg overflow-hidden shadow-xl h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976" 
                alt="Principal" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Quote className="h-12 w-12 text-gold opacity-50 mb-4" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-2">Message from the Principal</h2>
            <div className="w-20 h-1 bg-gold mb-6"></div>
            
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              "At Excelsior Academy, we believe that education is not just about academic excellence, but about character building. Our mission is to nurture young minds to become global citizens who are compassionate, innovative, and resilient."
            </p>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              We provide an environment where every student is encouraged to discover their unique potential. With our state-of-the-art facilities, dedicated faculty, and a curriculum aligned with global standards, we ensure that our students are well-prepared for the challenges of tomorrow.
            </p>
            
            <div>
              <h4 className="font-serif font-bold text-xl text-navy">Dr. Sarah Jenkins</h4>
              <p className="text-gold font-medium">Principal, Excelsior Academy</p>
              <p className="text-sm text-gray-500">Ph.D. in Education Leadership</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PrincipalMessage;