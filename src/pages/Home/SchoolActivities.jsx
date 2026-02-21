import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Tent, Trophy } from 'lucide-react';

import act1 from '../../assets/images/activity1.png'; 
import act2 from '../../assets/images/activity2.png';
import act3 from '../../assets/images/activity3.png';

const SchoolActivities = () => {
  const [activeTab, setActiveTab] = useState(0);

  const activities = [
    { 
      id: 0,
      title: "Adventure & NCC", 
      icon: Compass, 
      img: act1,
      desc: "Building resilience, leadership, and teamwork through thrilling outdoor adventures and rigorous NCC training."
    },
    { 
      id: 1,
      title: "Scouts & Guides", 
      icon: Tent, 
      img: act2,
      desc: "Instilling discipline, community service, and essential survival skills for holistic student development."
    },
    { 
      id: 2,
      title: "Sports & Athletics", 
      icon: Trophy, 
      img: act3,
      desc: "Fostering physical fitness, sportsmanship, and a strong competitive spirit across various disciplines."
    },
  ];

  return (
    <div className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-gold opacity-10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-navy opacity-5 rounded-full blur-[100px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h4 className="text-gold font-bold tracking-widest uppercase mb-2">Beyond the Classroom</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Vibrant School Life</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded"></div>
        </div>

        {/* Interactive UI Container */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Left Side: Navigation Tabs */}
          <div className="w-full lg:w-1/3 space-y-4">
            {activities.map((act, index) => {
              const Icon = act.icon;
              const isActive = activeTab === index;
              
              return (
                <button
                  key={act.id}
                  onClick={() => setActiveTab(index)}
                  className={`w-full text-left p-6 rounded-2xl transition-all duration-300 flex items-start border-2 ${
                    isActive 
                      ? 'bg-gold/10 border-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]' 
                      : 'bg-white/5 border-transparent hover:bg-white/10'
                  }`}
                >
                  <div className={`p-3 rounded-lg mr-4 ${isActive ? 'bg-gold text-navy' : 'bg-navy-light text-navy'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold mb-2 ${isActive ? 'text-gold' : 'text-gold'}`}>
                      {act.title}
                    </h3>
                    {isActive && (
                      <motion.p 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-navy text-sm leading-relaxed"
                      >
                        {act.desc}
                      </motion.p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Image Showcase */}
          <div className="w-full lg:w-2/3">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-gold/30 bg-navy-dark aspect-auto min-h-[400px] flex items-center justify-center p-2">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab}
                  initial={{ opacity: 0, x: 50, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -50, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  src={activities[activeTab].img}
                  alt={activities[activeTab].title}
                  className="w-full h-auto object-contain rounded-xl"
                />
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SchoolActivities;