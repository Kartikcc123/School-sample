import { motion } from 'framer-motion';
import { Lightbulb, Users, Stethoscope, MonitorSmartphone } from 'lucide-react';

const Methodology = () => {
  const methods = [
    { title: "Experiential Learning", desc: "Moving beyond textbooks with hands-on labs, live clinical training, and real-world problem-solving from day one.", icon: Lightbulb },
    { title: "Tech-Integrated Classrooms", desc: "Smart boards, digital libraries, and advanced simulation software to build digital fluency across all disciplines.", icon: MonitorSmartphone },
    { title: "Practical & Clinical Exposure", desc: "Mandatory internships, hospital tie-ups, and industrial visits ensure our college students are industry-ready.", icon: Stethoscope },
    { title: "Collaborative Growth", desc: "Group projects, peer mentoring, and expert seminars to develop essential communication and leadership skills.", icon: Users },
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Pedagogy</h4>
          <h2 className="text-4xl font-serif font-bold text-navy mb-4">Our Teaching Methodology</h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {methods.map((method, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-gray-50 p-8 rounded-2xl shadow-lg border-b-4 border-transparent hover:border-gold hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-navy text-gold rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md">
                <method.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{method.title}</h3>
              <p className="text-gray-600 leading-relaxed">{method.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Methodology;