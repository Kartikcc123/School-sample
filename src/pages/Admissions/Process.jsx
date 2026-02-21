import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const Process = () => {
  const steps = [
    "Submit the online admission enquiry form.",
    "Schedule a comprehensive campus tour and counseling session.",
    "Complete the registration and participate in the entrance assessment.",
    "Submit required documents and finalize fee submission."
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: -30 }} 
      animate={{ opacity: 1, x: 0 }} 
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6">Join Excelsior Academy</h2>
      <p className="text-gray-600 mb-8 leading-relaxed text-lg">
        We welcome students from diverse backgrounds who demonstrate a passion for learning, leadership, and personal growth. Our admissions process is designed to be transparent, supportive, and accessible.
      </p>
      
      <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-gold">
        <h3 className="text-2xl font-bold text-navy mb-6">Step-by-Step Process</h3>
        <ul className="space-y-4 text-gray-700">
          {steps.map((step, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle className="h-6 w-6 text-gold mr-3 flex-shrink-0 mt-0.5" />
              <span className="text-lg">{step}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 p-6 bg-navy-light text-white rounded-xl">
        <h4 className="font-bold text-gold mb-2">Need Assistance?</h4>
        <p className="text-sm">Call our admissions desk at +91 98765 43210 or email admissions@excelsioracademy.edu</p>
      </div>
    </motion.div>
  );
};

export default Process;