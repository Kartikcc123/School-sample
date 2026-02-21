import { motion } from 'framer-motion';
import pride1 from '../../assets/images/pride1.png';
import pride2 from '../../assets/images/pride2.png';
import pride3 from '../../assets/images/pride3.png';

const MomentsOfPride = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Excellence Recognized</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">Moments of Pride</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded mb-8"></div>
          <p className="text-xl text-gray-600 font-serif italic max-w-3xl mx-auto mb-16">
            "Great People, Glorious Moments, Gleaming Pride, Blessed Blessings."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="bg-gray-50 p-4 rounded-xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-navy">
            <img src={pride1} alt="Great People Glorious Moments" className="w-full h-64 object-contain rounded-lg mb-4 bg-white" />
            <h3 className="font-bold text-navy text-lg">Distinguished Guests & Blessings</h3>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-gray-50 p-4 rounded-xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-gold">
            <img src={pride2} alt="Moments of Pride" className="w-full h-64 object-contain rounded-lg mb-4 bg-white" />
            <h3 className="font-bold text-navy text-lg">Honoring Excellence</h3>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="bg-gray-50 p-4 rounded-xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-navy">
            <img src={pride3} alt="Deputy Prime Minister Visit" className="w-full h-64 object-contain rounded-lg mb-4 bg-white" />
            <h3 className="font-bold text-navy text-lg">Global Dignitaries & Toppers</h3>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MomentsOfPride;