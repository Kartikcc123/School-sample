import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MapPin, Briefcase, GraduationCap, Award, ArrowRight } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';

// Reusable 3D Tilt Card for Alumni Profiles
const AlumniCard = ({ name, batch, role, company, image, delay }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 100 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      style={{ perspective: 1200 }}
      className="relative h-[450px] w-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full h-full rounded-2xl overflow-hidden shadow-2xl relative group bg-white border border-gray-100 cursor-pointer"
      >
        <div className="absolute top-0 left-0 w-full h-48 bg-navy-dark overflow-hidden">
          <div className="absolute inset-0 bg-gold opacity-20 transform -skew-y-6 scale-125 origin-top-left transition-transform duration-700 group-hover:skew-y-0"></div>
        </div>
        
        <div className="relative h-full flex flex-col items-center pt-24 px-6 pb-6" style={{ transform: "translateZ(50px)" }}>
          <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200 mb-4 z-10 transform group-hover:scale-110 transition-transform duration-500">
            <img src={image} alt={name} className="w-full h-full object-cover" />
          </div>
          
          <h3 className="text-2xl font-serif font-bold text-navy mb-1">{name}</h3>
          <p className="text-gold font-bold text-sm uppercase tracking-widest mb-4">Batch of {batch}</p>
          
          <div className="w-full space-y-3 mt-auto">
            <div className="flex items-center text-gray-600 bg-gray-50 p-2 rounded-lg border border-gray-100">
              <Briefcase className="w-4 h-4 mr-3 text-navy" />
              <span className="text-sm font-medium">{role}</span>
            </div>
            <div className="flex items-center text-gray-600 bg-gray-50 p-2 rounded-lg border border-gray-100">
              <MapPin className="w-4 h-4 mr-3 text-navy" />
              <span className="text-sm font-medium">{company}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Alumni = () => {
  const alumniList = [
    { name: "Dr. Ayesha Khan", batch: "2018", role: "Senior Pharmacologist", company: "Sun Pharma, Mumbai", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800", delay: 0.1 },
    { name: "Rahul Verma", batch: "2020", role: "Lead Developer", company: "TCS, Pune", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800", delay: 0.2 },
    { name: "Priya Sharma", batch: "2019", role: "Head Nurse (ICU)", company: "Apollo Hospitals, Delhi", image: "https://images.unsplash.com/photo-1594824416173-19cb90740924?q=80&w=800", delay: 0.3 },
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <PageBanner title="Alumni Network" breadcrumb="Alumni" />
      
      {/* 3D Floating Hero */}
      <div className="relative py-24 bg-navy overflow-hidden">
        <motion.div 
          animate={{ rotate: 360 }} transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[50%] -right-[20%] w-[1000px] h-[1000px] opacity-10 border-[1px] border-dashed border-gold rounded-full pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <GraduationCap className="w-16 h-16 text-gold mx-auto mb-6 drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Our Global Legacy</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            S.Tech Group graduates are leading innovations in healthcare, technology, and business across the globe. You don't just graduate; you join an elite lifelong brotherhood.
          </p>
        </div>
      </div>

      {/* Interactive 3D Alumni Grid */}
      <div className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Featured Graduates</h4>
            <h2 className="text-4xl font-serif font-bold text-navy mb-4">Making Us Proud</h2>
            <div className="w-20 h-1 bg-gold mx-auto rounded"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {alumniList.map((alumni, index) => (
              <AlumniCard key={index} {...alumni} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alumni;