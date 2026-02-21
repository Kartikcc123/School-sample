import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { Heart, Zap, Globe, BookOpen, ChevronRight, Briefcase } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';

const Careers = () => {
  const navigate = useNavigate(); // Initialize navigate

  const perks = [
    { icon: Heart, title: "Health & Wellness", desc: "Comprehensive medical insurance and on-campus healthcare facilities for you and your family." },
    { icon: Zap, title: "Innovation Driven", desc: "Work with the latest smart-board technologies, advanced labs, and digital infrastructure." },
    { icon: BookOpen, title: "Continuous Learning", desc: "Sponsored workshops, Ph.D. support, and regular faculty development programs." },
    { icon: Globe, title: "Global Environment", desc: "A diverse, inclusive campus culture that respects and celebrates all backgrounds." }
  ];

  const jobs = [
    { id: 1, title: "Associate Professor (Pharmacy)", dept: "Higher Education", type: "Full-Time", exp: "5+ Years" },
    { id: 2, title: "Senior Nursing Instructor", dept: "Medical Sciences", type: "Full-Time", exp: "3+ Years" },
    { id: 3, title: "PGT Mathematics", dept: "School Education", type: "Full-Time", exp: "2+ Years" },
    { id: 4, title: "Campus IT Administrator", dept: "Administration", type: "Full-Time", exp: "3+ Years" }
  ];

  // Function to handle navigating to the dedicated Apply page and passing the job title
  const handleApplyClick = (jobTitle) => {
    navigate('/careers/apply', { state: { jobTitle } });
  };

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <PageBanner title="Careers" breadcrumb="Join Our Team" />
      
      {/* 3D Floating Perks Section */}
      <div className="py-24 bg-white overflow-hidden perspective-[1000px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:w-1/3">
              <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Why Join Us?</h4>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">Shape the Leaders of Tomorrow.</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                At S.Tech Group, we don't just hire employees; we partner with visionaries. We provide an ecosystem where educators, doctors, and administrators can achieve their highest potential.
              </p>
              
              {/* Navigate to empty form for spontaneous applications */}
              <button 
                onClick={() => navigate('/careers/apply')}
                className="inline-block bg-navy text-white px-8 py-4 rounded-lg font-bold hover:bg-gold hover:text-navy transition-colors shadow-lg"
              >
                Apply Spontaneously
              </button>
            </motion.div>

            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 relative" style={{ transformStyle: "preserve-3d", transform: "rotateY(-10deg) rotateX(5deg)" }}>
              {perks.map((perk, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, z: -100 }}
                  whileInView={{ opacity: 1, z: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 hover:-translate-y-4 hover:shadow-gold/20 transition-all duration-300"
                  style={{ transform: `translateZ(${index % 2 === 0 ? '30px' : '60px'})` }}
                >
                  <div className="w-14 h-14 bg-navy text-gold rounded-xl flex items-center justify-center mb-6 shadow-md">
                    <perk.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3">{perk.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{perk.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sleek Job Board */}
      <div className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-navy mb-4">Current Openings</h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded"></div>
          </div>

          <div className="space-y-4">
            {jobs.map((job, index) => (
              <motion.div 
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleApplyClick(job.title)} // Trigger the navigation here!
                className="group block bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between cursor-pointer border-l-4 border-transparent hover:border-l-gold"
              >
                <div className="mb-4 md:mb-0">
                  <h3 className="text-2xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 font-medium">
                    <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1" /> {job.dept}</span>
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-navy">{job.type}</span>
                    <span className="bg-gold/10 px-3 py-1 rounded-full text-gold-dark">{job.exp}</span>
                  </div>
                </div>
                <div className="flex items-center text-navy font-bold group-hover:translate-x-2 transition-transform">
                  Apply Now <ChevronRight className="w-5 h-5 ml-1 text-gold" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;