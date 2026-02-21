import { motion } from 'framer-motion';
import PageBanner from '../../components/layout/PageBanner';
import Methodology from './Methodology';
import Institutions from './Institutions'; // The 3D cards component
import AcademicFacilities from './AcademicFacilities';
import Affiliations from './Affiliations';

const Academics = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <PageBanner title="Academics & Courses" breadcrumb="Academics" />
      
      {/* 1. Grand Intro Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <h4 className="text-gold font-bold tracking-widest uppercase mb-4">Our Vision</h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy mb-8 leading-tight">
            A Legacy of <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-500">Multi-Disciplinary</span> Excellence
          </h2>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-medium mb-6">
            We believe in providing holistic, end-to-end education. The journey of learning never stops, and neither do we.
          </p>
          <p className="text-gray-500 text-lg leading-relaxed">
            Whether a student is taking their first steps in Nursery, pursuing a demanding career in Nursing and Pharmacy, or mastering traditional Ayurvedic sciences, our group provides world-class infrastructure, deeply researched curricula, and expert faculty at every single stage of their academic life.
          </p>
        </motion.div>
      </div>

      {/* 2. How We Teach */}
      <Methodology />

      {/* 3. The 6 Core Institutions (The Interactive 3D Cards) */}
      <Institutions />
      
      {/* 4. Deep Dive into Infrastructure */}
      <AcademicFacilities />

      {/* 5. Trust & Accreditations */}
      <Affiliations />
      
    </div>
  );
};

export default Academics;