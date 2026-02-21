import { motion } from 'framer-motion';
import { Microscope, BookOpen, HeartPulse } from 'lucide-react';

const AcademicFacilities = () => {
  const features = [
    {
      title: "Advanced Laboratories & Research",
      desc: "Our Pharmacy and Science departments boast state-of-the-art laboratories. From pharmaceutical chemistry to advanced biology, students train on the exact modern equipment used in global industries today.",
      icon: Microscope,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000"
    },
    {
      title: "Clinical Training & Hospital Tie-ups",
      desc: "Nursing and Paramedical students receive rigorous hands-on training. Through exclusive tie-ups with multi-specialty hospitals, our students bridge the gap between classroom theory and life-saving practical application.",
      icon: HeartPulse,
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000",
      reverse: true
    },
    {
      title: "Extensive Central Library",
      desc: "A treasure trove of knowledge featuring thousands of volumes, international medical journals, and digital archives. It provides a serene, focused environment for deep academic research.",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000"
    }
  ];

  return (
    <div className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Infrastructure</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-4">Empowering the Learning Experience</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded"></div>
        </div>

        <div className="space-y-24">
          {features.map((feature, index) => (
            <div key={index} className={`flex flex-col lg:flex-row gap-12 items-center ${feature.reverse ? 'lg:flex-row-reverse' : ''}`}>
              
              {/* Image Side */}
              <motion.div 
                initial={{ opacity: 0, x: feature.reverse ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="w-full lg:w-1/2 relative"
              >
                <div className={`absolute inset-0 bg-gold rounded-2xl transform ${feature.reverse ? '-translate-x-4' : 'translate-x-4'} translate-y-4`}></div>
                <img src={feature.image} alt={feature.title} className="relative rounded-2xl shadow-xl w-full h-[350px] object-cover border-4 border-white" />
              </motion.div>

              {/* Text Side */}
              <motion.div 
                initial={{ opacity: 0, x: feature.reverse ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full lg:w-1/2"
              >
                <feature.icon className="w-12 h-12 text-gold mb-6" />
                <h3 className="text-3xl font-serif font-bold text-navy mb-4">{feature.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{feature.desc}</p>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AcademicFacilities;