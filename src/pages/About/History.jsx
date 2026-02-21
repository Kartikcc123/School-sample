import { motion } from 'framer-motion';
import { Building, BookOpen, Award, GraduationCap } from 'lucide-react';

const History = () => {
  const milestones = [
    {
      year: "1998",
      title: "The Foundation",
      description: "Excelsior Academy was established with a vision to provide quality education, starting in a modest building with just 50 students and 5 dedicated teachers.",
      icon: Building
    },
    {
      year: "2005",
      title: "Middle School Expansion",
      description: "Recognized by the state board, the campus expanded to include a new academic block, science laboratories, and a sprawling sports ground.",
      icon: BookOpen
    },
    {
      year: "2012",
      title: "Senior Secondary Upgradation",
      description: "Achieved affiliation for Senior Secondary classes (11th & 12th) offering specialized Science, Commerce, and Arts streams.",
      icon: GraduationCap
    },
    {
      year: "2024",
      title: "Silver Jubilee & Innovation",
      description: "Celebrated 25 years of excellence. Inaugurated state-of-the-art smart classrooms, a robotics lab, and achieved a 100% board passing rate.",
      icon: Award
    }
  ];

  return (
    <div className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">Our Legacy</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            Over two decades of dedication to academic excellence and holistic development.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gold/30"></div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={milestone.year} className="relative flex flex-col md:flex-row items-center">
                  
                  {/* Timeline Dot (Icon) */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 bg-navy text-gold rounded-full border-4 border-white shadow-md z-10">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Content Card */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className={`ml-16 md:ml-0 w-full md:w-5/12 ${isEven ? 'md:pr-12 md:text-right md:mr-auto' : 'md:pl-12 md:ml-auto'}`}
                  >
                    <div className="bg-gray-50 p-6 rounded-xl shadow-lg border-b-4 border-gold hover:shadow-xl transition-shadow">
                      <span className="text-gold font-bold text-xl mb-2 block font-serif">{milestone.year}</span>
                      <h3 className="text-2xl font-bold text-navy mb-3">{milestone.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </motion.div>
                  
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;