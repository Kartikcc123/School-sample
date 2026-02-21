import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Welcome = () => {
  const highlights = ["100% Board Results", "State-of-the-art Infrastructure", "Global Curriculum Standards"];

  return (
    <div className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Overlapping Images Grid */}
          <div className="relative">
            <div className="absolute top-0 left-0 w-32 h-32 bg-gold/20 rounded-tl-3xl -translate-x-6 -translate-y-6 z-0"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-navy/10 rounded-br-3xl translate-x-6 translate-y-6 z-0"></div>
            
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <motion.img 
                initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000" 
                alt="Campus" 
                className="rounded-2xl shadow-xl w-full h-64 object-cover mt-12"
              />
              <motion.img 
                initial={{ opacity: 0, y: -50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000" 
                alt="Students" 
                className="rounded-2xl shadow-xl w-full h-80 object-cover"
              />
            </div>
            
            {/* Floating Experience Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-navy text-white p-6 rounded-full shadow-2xl border-4 border-white z-20 flex flex-col items-center justify-center w-36 h-36"
            >
              <span className="text-3xl font-bold text-gold">25+</span>
              <span className="text-xs text-center font-medium mt-1">Years of<br/>Excellence</span>
            </motion.div>
          </div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Welcome to Excelsior</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6 leading-tight">
              Where Tradition Meets <br/>Modern Education.
            </h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              For over two decades, Excelsior Academy has been a beacon of knowledge, fostering a community of lifelong learners. We don't just teach syllabus; we sculpt character, nurture creativity, and build the leaders of tomorrow.
            </p>
            
            <ul className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-center text-navy font-medium text-lg">
                  <CheckCircle2 className="w-6 h-6 text-gold mr-3" />
                  {item}
                </li>
              ))}
            </ul>

            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Signature_of_John_Hancock.svg" alt="Signature" className="h-12 opacity-40 mb-2" />
            <p className="font-serif font-bold text-navy">Dr. Sarah Jenkins</p>
            <p className="text-sm text-gray-500">Principal</p>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Welcome;