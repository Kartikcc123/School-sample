import ProgramCard from './ProgramCard';
import { FlaskConical, Activity, HeartPulse, Leaf, BookOpen, GraduationCap } from 'lucide-react';

const Institutions = () => {
  const programs = [
    {
      title: "Pharmacy",
      desc: "Pioneering education in pharmaceutical sciences, research, and modern drug development.",
      icon: FlaskConical,
      image: "https://images.unsplash.com/photo-1587854692152-cbe668df9731?q=80&w=1000",
      delay: 0.1,
      path: "/institutions/pharmacy" // Added Path
    },
    {
      title: "Paramedical",
      desc: "Advanced training for crucial healthcare support roles, combining theory with clinical practice.",
      icon: Activity,
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000",
      delay: 0.2,
      path: "/institutions/paramedical" // Added Path
    },
    {
      title: "Nursing",
      desc: "Fostering compassionate care alongside clinical excellence for the healthcare leaders of tomorrow.",
      icon: HeartPulse,
      image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=1000",
      delay: 0.3,
      path: "/institutions/nursing" // Added Path
    },
    {
      title: "Ayurveda",
      desc: "Bridging ancient traditional wisdom with modern medical science and holistic healing.",
      icon: Leaf,
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000",
      delay: 0.4,
      path: "/institutions/ayurveda" // Added Path
    },
    {
      title: "School Education",
      desc: "Nursery to 12th grade (Science, Commerce, Arts) building strong foundational knowledge.",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000",
      delay: 0.5,
      path: "/institutions/school" // Added Path
    },
    {
      title: "B.Sc. / D.El.Ed.",
      desc: "Dedicated Girls College empowering women through higher science education and teacher training.",
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000",
      delay: 0.6,
      path: "/institutions/girls_college" // Added Path
    }
  ];

  return (
    <div className="py-24 bg-navy relative overflow-hidden">
      {/* Immersive 3D Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold opacity-10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] -left-40 w-[500px] h-[500px] bg-white opacity-5 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h4 className="text-gold font-bold tracking-widest uppercase mb-2 drop-shadow-md">Our Institutions</h4>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Academic Programs</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded shadow-[0_0_10px_rgba(212,175,55,0.8)]"></div>
          <p className="mt-8 text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            From foundational schooling to advanced medical degrees, our group offers a diverse portfolio of elite educational pathways.
          </p>
        </div>

        {/* 3D Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, index) => (
            <ProgramCard 
              key={index} 
              title={prog.title} 
              desc={prog.desc} 
              icon={prog.icon} 
              image={prog.image} 
              delay={prog.delay}
              path={prog.path} // Pass the path to the card!
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Institutions;