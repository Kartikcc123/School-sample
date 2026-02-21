import { motion } from 'framer-motion';
import { Microscope, Calculator, Palette, CheckCircle2 } from 'lucide-react';

const Streams = () => {
  const streams = [
    {
      id: "science",
      title: "Science Stream",
      icon: Microscope,
      description: "Rigorous preparation for Engineering, Medical, and Tech fields.",
      subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "Computer Science"]
    },
    {
      id: "commerce",
      title: "Commerce Stream",
      icon: Calculator,
      description: "Building the financial analysts and entrepreneurs of tomorrow.",
      subjects: ["Accountancy", "Business Studies", "Economics", "Applied Math", "Informatics"]
    },
    {
      id: "arts",
      title: "Humanities",
      icon: Palette,
      description: "Developing critical thinkers, writers, and future policymakers.",
      subjects: ["History", "Political Science", "Geography", "Psychology", "Sociology"]
    }
  ];

  // Animation variants for the subjects list to make them cascade in
  const listVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <div className="py-24 bg-navy-dark relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[400px] bg-gold opacity-5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Senior Secondary</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Choose Your Specialization</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">Classes 11th & 12th offer focused pathways equipped with expert faculty and advanced laboratories.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {streams.map((stream, index) => (
            <motion.div 
              key={stream.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 group shadow-2xl relative overflow-hidden"
            >
              {/* Animated Top Border on Hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="flex items-center mb-6">
                <div className="p-4 bg-navy rounded-xl border border-gold/30 shadow-inner group-hover:border-gold transition-colors">
                  <stream.icon className="h-8 w-8 text-gold" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white ml-4">{stream.title}</h3>
              </div>
              
              <p className="text-gray-300 text-lg mb-8 leading-relaxed h-14">
                {stream.description}
              </p>
              
              <h4 className="font-bold text-gold mb-4 uppercase tracking-wider text-sm">Core Subjects</h4>
              
              <motion.ul 
                variants={listVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-3"
              >
                {stream.subjects.map((subject, i) => (
                  <motion.li key={i} variants={itemVariants} className="flex items-center text-gray-200">
                    <CheckCircle2 className="h-5 w-5 mr-3 text-gold/70" />
                    <span className="font-medium">{subject}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Streams;