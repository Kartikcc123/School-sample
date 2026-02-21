import { motion } from 'framer-motion';

const QuickStats = () => {
  const stats = [
    { number: "25+", label: "Years of Excellence" },
    { number: "100%", label: "Board Results" },
    { number: "50+", label: "Expert Faculty" },
    { number: "2000+", label: "Happy Students" }
  ];

  return (
    <div className="bg-gold text-navy py-16 relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-xl shadow-2xl">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x-2 divide-navy/20">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="flex flex-col items-center justify-center p-4"
            >
              <span className="text-4xl md:text-5xl font-serif font-bold mb-2">{stat.number}</span>
              <span className="text-sm md:text-base font-bold uppercase tracking-wider opacity-80">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickStats;