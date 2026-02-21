import { motion } from 'framer-motion';
import { Microscope, Calculator, Palette, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ImmersiveAcademics = () => {
  const streams = [
    { 
      title: "Science & Technology", 
      desc: "Advanced labs for physics, chemistry, biology, and computer science. Pre-engineering and Pre-medical tracks.", 
      icon: Microscope,
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000"
    },
    { 
      title: "Commerce & Finance", 
      desc: "Comprehensive business studies, accountancy, and economics to build tomorrow's industry leaders.", 
      icon: Calculator,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000"
    },
    { 
      title: "Arts & Humanities", 
      desc: "Fostering critical thinking, literature, psychology, and creative expression for a holistic worldview.", 
      icon: Palette,
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1000"
    },
  ];

  return (
    <div className="py-24 bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Our Curriculum</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Discover Your Path</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {streams.map((stream, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }}
              className="relative group h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${stream.image})` }}
              ></div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content Box */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <stream.icon className="w-12 h-12 text-gold mb-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500" />
                <h3 className="text-2xl font-serif font-bold text-white mb-2 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">{stream.title}</h3>
                
                <div className="overflow-hidden">
                  <p className="text-gray-300 mb-6 transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    {stream.desc}
                  </p>
                </div>
                
                <Link to="/academics" className="flex items-center text-gold font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImmersiveAcademics;