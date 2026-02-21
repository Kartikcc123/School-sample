import { motion } from 'framer-motion';
import func1 from '../../assets/images/function1.png';
import func2 from '../../assets/images/function2.png';

const CollegeFunctions = () => {
  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div className="mb-6 md:mb-0">
            <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Cultural Vibrancy</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy">Annual Functions & Events</h2>
          </div>
          <div className="w-full md:w-1/3 text-gray-600 border-l-4 border-gold pl-4">
            Celebrating talent, building confidence, and creating unforgettable memories on stage.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.img initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} src={func1} alt="College Function Stage" className="rounded-xl shadow-xl w-full h-80 object-cover" />
          <motion.img initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} src={func2} alt="Awards and Fresher Party" className="rounded-xl shadow-xl w-full h-80 object-cover" />
        </div>
      </div>
    </div>
  );
};

export default CollegeFunctions;