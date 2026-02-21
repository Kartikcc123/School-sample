import { motion } from 'framer-motion';
import { Home, Wind, ShieldCheck, BookOpen } from 'lucide-react';
// Updated to .png
import hostelImg from '../../assets/images/hostel.png';

const HostelFacility = () => {
  return (
    <div className="py-20 bg-navy text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h4 className="text-gold font-bold tracking-widest uppercase mb-2">A Home Away From Home</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Premium Hostel Facilities</h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              We provide a safe, nurturing, and disciplined environment for our boarders. Our residential facilities are designed to foster focused studying and comfortable living.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-center"><Wind className="w-10 h-10 text-gold mr-4 flex-shrink-0" /><div><h4 className="font-bold text-lg">AC & Non-AC</h4><p className="text-sm text-gray-400">Rooms available</p></div></div>
              <div className="flex items-center"><ShieldCheck className="w-10 h-10 text-gold mr-4 flex-shrink-0" /><div><h4 className="font-bold text-lg">24/7 Security</h4><p className="text-sm text-gray-400">CCTV & Wardens</p></div></div>
              <div className="flex items-center"><Home className="w-10 h-10 text-gold mr-4 flex-shrink-0" /><div><h4 className="font-bold text-lg">Nutritious Meals</h4><p className="text-sm text-gray-400">Hygienic Mess</p></div></div>
              <div className="flex items-center"><BookOpen className="w-10 h-10 text-gold mr-4 flex-shrink-0" /><div><h4 className="font-bold text-lg">Study Rooms</h4><p className="text-sm text-gray-400">Quiet environment</p></div></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="absolute inset-0 bg-gold rounded-2xl transform translate-x-4 translate-y-4"></div>
            <img 
              src={hostelImg} 
              alt="Hostel Room" 
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover border-4 border-navy-dark" 
            />
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default HostelFacility;