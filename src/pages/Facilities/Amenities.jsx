import { motion } from 'framer-motion';
import { Bus, Utensils, Wifi, ShieldPlus } from 'lucide-react';

const Amenities = () => {
  const amenities = [
    { title: "Transport Fleet", desc: "A massive fleet of GPS-enabled buses providing safe and punctual pick-up and drop-off across the city and surrounding areas.", icon: Bus },
    { title: "Hygienic Cafeteria", desc: "A spacious, multi-cuisine food court maintaining the highest standards of hygiene and nutrition for our students and staff.", icon: Utensils },
    { title: "Campus Wi-Fi", desc: "Seamless, high-speed internet connectivity across the entire campus, ensuring students have uninterrupted access to digital resources.", icon: Wifi },
    { title: "24/7 Medical Care", desc: "An on-campus infirmary staffed by qualified medical professionals, backed by immediate access to our affiliated hospital networks.", icon: ShieldPlus },
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Everyday Excellence</h4>
          <h2 className="text-4xl font-serif font-bold text-navy mb-4">Student Amenities</h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-gray-50 border border-gray-100 p-8 rounded-2xl hover:shadow-xl hover:border-gold/50 transition-all duration-300 group text-center"
            >
              <div className="w-20 h-20 mx-auto bg-navy text-gold rounded-full flex items-center justify-center mb-6 shadow-md group-hover:scale-110 group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                <item.icon className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Amenities;