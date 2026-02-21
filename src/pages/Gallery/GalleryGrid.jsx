import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

// Using your actual assets (add more as needed)
import act1 from '../../assets/images/activity1.png'; 
import func1 from '../../assets/images/function1.png';
import pride1 from '../../assets/images/pride1.png';
import hostel from '../../assets/images/hostel.png';

const GalleryGrid = () => {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'campus', name: 'Campus & Facilities' },
    { id: 'events', name: 'Events & Functions' },
    { id: 'sports', name: 'Sports & NCC' },
    { id: 'pride', name: 'Moments of Pride' },
  ];

  const images = [
    { id: 1, src: act1, category: 'sports', title: 'NCC Training & Adventure' },
    { id: 2, src: func1, category: 'events', title: 'Annual Cultural Fest' },
    { id: 3, src: pride1, category: 'pride', title: 'Dignitaries Visit' },
    { id: 4, src: hostel, category: 'campus', title: 'Premium Hostels' },
    // Adding premium placeholders to make the gallery look massive
    { id: 5, src: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000', category: 'campus', title: 'University Campus' },
    { id: 6, src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000', category: 'events', title: 'Convocation Ceremony' },
    { id: 7, src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000', category: 'campus', title: 'Advanced Laboratories' },
    { id: 8, src: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1000', category: 'sports', title: 'Inter-College Sports' },
    { id: 9, src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000', category: 'campus', title: 'Ayurveda Herb Garden' },
  ];

  // Filter logic
  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-navy text-gold shadow-lg transform -translate-y-1 border-2 border-navy'
                  : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-gold hover:text-navy'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* The Animated Masonry Grid */}
        <motion.div 
          layout // This single prop creates smooth sorting animations!
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                key={img.id}
                className="relative group rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl border border-gray-200 aspect-square md:aspect-auto md:h-80 bg-white"
                onClick={() => setSelectedImage(img)}
              >
                <img 
                  src={img.src} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 bg-gold text-navy rounded-full flex items-center justify-center mb-3 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <ZoomIn className="w-6 h-6" />
                  </div>
                  <h3 className="text-white font-bold text-lg text-center px-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {img.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Cinematic Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)} // Close when clicking background
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-gold transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation(); // Prevents click from bubbling to background
                setSelectedImage(null);
              }}
            >
              <X className="w-10 h-10" />
            </button>

            {/* Enlarged Image */}
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()} // Prevent close when clicking the image itself
            >
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title} 
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl border border-white/10" 
              />
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-serif font-bold text-white tracking-wide">{selectedImage.title}</h3>
                <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded"></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryGrid;