import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { institutionsData } from '../data/institutionsData';
import Button from '../components/common/Button';

const InstitutionDetail = () => {
  // Get the 'id' from the URL (e.g., 'pharmacy', 'nursing')
  const { id } = useParams();
  
  // Find the matching data
  const data = institutionsData[id];

  // If the user types a fake URL, send them back to Academics
  if (!data) {
    return <Navigate to="/academics" />;
  }

  return (
    <div className="bg-white min-h-screen flex flex-col">
      
      {/* Dynamic Hero Section */}
      <div className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-navy-dark">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 scale-105"
          style={{ backgroundImage: `url(${data.image})` }}
        ></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 drop-shadow-lg"
          >
            {data.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gold font-medium drop-shadow-md max-w-3xl mx-auto"
          >
            {data.subtitle}
          </motion.p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Back Button */}
        <Link to="/academics" className="inline-flex items-center text-gray-500 hover:text-navy font-medium mb-12 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to All Programs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6">About the Program</h2>
            <div className="w-20 h-1 bg-gold rounded mb-8"></div>
            <p className="text-gray-600 text-lg leading-relaxed">{data.about}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-gray-50 p-8 rounded-2xl shadow-lg border-t-4 border-navy">
            <h3 className="text-2xl font-bold text-navy mb-8">Key Features</h3>
            <div className="space-y-8">
              {data.features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-white p-3 rounded-xl shadow-md mr-4 text-gold shrink-0">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-lg">{feature.title}</h4>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <div className="bg-navy rounded-2xl p-10 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl"></div>
          <h2 className="text-3xl font-serif font-bold mb-4 relative z-10">Ready to Enroll?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">Take the first step towards a rewarding career. Admissions for the upcoming academic session are currently open.</p>
          <Link to="/admissions" className="relative z-10">
            <Button variant="gold" className="px-10 py-4">Apply for Admission</Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default InstitutionDetail;