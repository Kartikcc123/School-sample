import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const NewsSection = () => {
  const news = [
    { date: "Oct 15", title: "Annual Science Exhibition 2026", desc: "Join us as our senior students showcase their innovative projects in robotics and green energy." },
    { date: "Nov 02", title: "Admissions Open for 2026-27", desc: "Registration for Nursery to Class 11 is now live. Secure your child's future with Excelsior." },
    { date: "Nov 20", title: "Inter-School Sports Meet", desc: "Cheer for our athletes as we host the district-level sports championship at our campus ground." }
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b-2 border-gray-100 pb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-2">Latest News & Events</h2>
            <div className="w-20 h-1 bg-gold rounded"></div>
          </div>
          <Link to="/about" className="text-gold font-bold hover:text-navy transition-colors flex items-center mt-4 md:mt-0">
            View All Updates <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-gray-50 rounded-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-transparent hover:border-gold group"
            >
              <div className="flex items-center text-gold font-bold mb-4">
                <Calendar className="h-5 w-5 mr-2" />
                {item.date}
              </div>
              <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-gold transition-colors">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsSection;