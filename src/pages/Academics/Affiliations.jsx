import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const Affiliations = () => {
  const boards = [
    { name: "Pharmacy Council of India (PCI)", desc: "Approved programs for D.Pharm and B.Pharm." },
    { name: "Indian Nursing Council (INC)", desc: "Recognized courses for GNM and B.Sc Nursing." },
    { name: "NCISM / AYUSH Ministry", desc: "Accredited for traditional Ayurvedic medical sciences." },
    { name: "CBSE / RBSE Board", desc: "Affiliated schooling from foundational to senior secondary." },
  ];

  return (
    <div className="py-20 bg-navy text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold opacity-5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <ShieldCheck className="w-16 h-16 text-gold mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Recognized & Accredited</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">Our institutions hold the highest level of accreditations from national and state regulatory bodies, ensuring your degree holds global value.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {boards.map((board, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-navy-dark border border-white/10 p-6 rounded-xl text-center hover:border-gold/50 transition-colors shadow-lg"
            >
              <h3 className="text-xl font-bold text-gold mb-2">{board.name}</h3>
              <p className="text-sm text-gray-400">{board.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Affiliations;