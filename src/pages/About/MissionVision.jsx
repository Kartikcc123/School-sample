import { motion } from 'framer-motion';
import { Target, Eye, Shield } from 'lucide-react';
import Card from '../../components/common/Card';

const MissionVision = () => {
  const items = [
    {
      title: "Our Mission",
      desc: "To provide a dynamic educational environment that fosters intellectual, social, and emotional growth, empowering students to reach their highest potential.",
      icon: Target
    },
    {
      title: "Our Vision",
      desc: "To be a premier educational institution recognized globally for excellence, innovation, and the holistic development of future leaders.",
      icon: Eye
    },
    {
      title: "Core Values",
      desc: "Integrity, Excellence, Respect, and Empathy. We build character alongside academics to shape well-rounded individuals.",
      icon: Shield
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card title={item.title} description={item.desc} icon={item.icon} className="h-full bg-white" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MissionVision;