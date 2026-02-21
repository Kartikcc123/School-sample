import { motion } from 'framer-motion';
import { Microscope, BookOpen, Home, MonitorPlay, Trophy } from 'lucide-react';

const CoreInfrastructure = () => {
  // The layout classes define the "Bento Box" mosaic look
  const facilities = [
    {
      title: "The Central Library",
      desc: "A massive repository of over 50,000 volumes, international medical journals, and high-speed digital archives providing a serene environment for deep research.",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000",
      icon: BookOpen,
      layout: "md:col-span-2 md:row-span-2 min-h-[400px]" // Takes up a huge 2x2 square
    },
    {
      title: "Advanced Laboratories",
      desc: "State-of-the-art pharmaceutics, chemistry, and biology labs equipped with industry-standard apparatus.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000",
      icon: Microscope,
      layout: "md:col-span-1 md:row-span-1 min-h-[250px]" // Standard square
    },
    {
      title: "Sports Complex",
      desc: "Expansive outdoor grounds and indoor arenas to foster physical fitness and competitive team spirit.",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1000",
      icon: Trophy,
      layout: "md:col-span-1 md:row-span-1 min-h-[250px]" // Standard square
    },
    {
      title: "Premium Hostels",
      desc: "Safe, secure AC & Non-AC residential facilities with 24/7 wardens, CCTV, and hygienic mess halls.",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000",
      icon: Home,
      layout: "md:col-span-2 md:row-span-1 min-h-[250px]" // Wide horizontal rectangle
    },
    {
      title: "Smart Classrooms",
      desc: "Digitally enabled, air-conditioned lecture halls with interactive flat panels and ergonomic seating.",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1000",
      icon: MonitorPlay,
      layout: "md:col-span-1 md:row-span-1 min-h-[250px]" // Standard square
    }
  ];

  return (
    <div className="py-20 bg-gray-50 relative -mt-10 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* The CSS Grid defining the mosaic */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-fr">
          {facilities.map((fac, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer shadow-lg border border-gray-200 ${fac.layout}`}
            >
              {/* Image that scales gently on hover */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${fac.image})` }}
              ></div>
              
              {/* Dark Gradient Overlay to make text readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
              
              {/* Content Box */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 border border-white/20 text-gold transform group-hover:-translate-y-2 transition-transform duration-300">
                  <fac.icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">{fac.title}</h3>
                
                {/* Description slides up and fades in on hover */}
                <div className="overflow-hidden">
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    {fac.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoreInfrastructure;