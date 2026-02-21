import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, BookOpen, ChevronDown, Phone, Mail, MapPin } from 'lucide-react';
import Button from '../common/Button';
import Alumni from '../../pages/Alumni';
import Careers from '../../pages/Careers';
import Apply from '../../pages/Careers/Apply';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const location = useLocation();

  // Handle the shrink and glass effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setMobileDropdownOpen(false);
  }, [location.pathname]);

  const institutions = [
    { name: 'Pharmacy', path: '/institutions/pharmacy' },
    { name: 'Paramedical', path: '/institutions/paramedical' },
    { name: 'Nursing', path: '/institutions/nursing' },
    { name: 'Ayurveda', path: '/institutions/ayurveda' },
    { name: 'School', path: '/institutions/school' },
    { name: 'B.Sc. / D.El.Ed. (Girls College)', path: '/institutions/girls_college' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'top-0' : ''}`}>
      
      {/* 1. The Premium Top Bar (Light Gray) */}
      <div className={`bg-navy border-b border-gray-200 text-white text-xs py-2 transition-all duration-300 ${isScrolled ? 'hidden' : 'hidden md:block'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center hover:text-gold transition-colors cursor-pointer font-medium">
              <Phone className="w-3 h-3 mr-2 text-gold" /> +91 98765 43210
            </span>
            <span className="flex items-center hover:text-gold transition-colors cursor-pointer font-medium">
              <Mail className="w-3 h-3 mr-2 text-gold" /> admissions@stechgroup.edu
            </span>
          </div>
          <div className="flex space-x-4 font-medium">
            <Link to="#" className="flex items-center hover:text-gold transition-colors">
              <MapPin className="w-3 h-3 mr-1 text-gold" /> Campus Map
            </Link>
            <span className="text-gray-300">|</span>
            <Link to="/alumni" className="hover:text-gold transition-colors">Alumni</Link>
            <span className="text-gray-300">|</span>
            <Link to="/careers" className="hover:text-gold transition-colors">Careers</Link>
          </div>
        </div>
      </div>

      {/* 2. The Main Navigation Bar (White / Glassmorphism) */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2' 
          : 'bg-white py-4 shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group">
            {/* Inverted the logo colors for the white background */}
            <div className="p-2 bg-navy rounded-lg shadow-md group-hover:shadow-lg group-hover:shadow-navy/20 transition-all">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-widest text-navy leading-none">
                S.TECH <span className="text-gray-500 text-lg font-sans">GROUP</span>
              </span>
              <span className="text-[10px] text-gray-500 tracking-[0.2em] uppercase mt-1 font-semibold">Of Institutions</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-gold font-medium transition-colors">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-gold font-medium transition-colors">About</Link>
            
            {/* The Exclusive Dropdown */}
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-gold font-medium transition-colors py-2">
                Institutions <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-300" />
              </button>
              
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-0 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 pt-4">
                <div className="bg-white rounded-xl shadow-2xl border-t-4 border-gold overflow-hidden flex flex-col">
                  {institutions.map((inst, index) => (
                    <Link 
                      key={index} 
                      to={inst.path} 
                      className="px-6 py-3 text-gray-700 font-medium text-sm hover:bg-gray-50 hover:text-gold transition-colors border-b border-gray-100 last:border-0"
                    >
                      {inst.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/facilities" className="text-gray-700 hover:text-gold font-medium transition-colors">Facilities</Link>
            <Link to="/gallery" className="text-gray-700 hover:text-gold font-medium transition-colors">Gallery</Link>
            <Link to="/contact" className="text-gray-700 hover:text-gold font-medium transition-colors">Contact</Link>
            
            {/* Action Buttons */}
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
              <Link to="/student-login">
                <button className="text-navy font-bold hover:text-gold transition-colors">Login</button>
              </Link>
              <Link to="/careers/apply">
                <Button variant="gold" className="px-5 py-2 text-sm shadow-[0_4px_14px_0_rgba(212,175,55,0.39)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.23)] hover:-translate-y-0.5 transition-all">
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-navy hover:text-gold p-2 transition-colors">
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </nav>

      {/* 3. Mobile Navigation Menu (White Theme) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="px-4 py-6 space-y-2">
              <Link to="/" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gold rounded-lg font-medium transition-colors">Home</Link>
              <Link to="/about" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gold rounded-lg font-medium transition-colors">About</Link>
              
              {/* Mobile Dropdown */}
              <div>
                <button 
                  onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                  className="w-full flex justify-between items-center px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gold rounded-lg font-medium transition-colors"
                >
                  Our Institutions
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileDropdownOpen && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-gray-50 rounded-lg mt-1 overflow-hidden ml-4 border-l-2 border-gold"
                    >
                      {institutions.map((inst, index) => (
                        <Link 
                          key={index} 
                          to={inst.path} 
                          className="block px-6 py-3 text-gray-600 text-sm hover:text-gold hover:bg-white transition-colors"
                        >
                          {inst.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/facilities" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gold rounded-lg font-medium transition-colors">Facilities</Link>
              <Link to="/gallery" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gold rounded-lg font-medium transition-colors">Gallery</Link>
              <Link to="/contact" className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gold rounded-lg font-medium transition-colors">Contact</Link>
              
              <div className="pt-6 mt-4 border-t border-gray-100 flex flex-col space-y-4 px-4">
                <Link to="/student-login" className="w-full text-center text-navy font-bold border-2 border-navy py-3 rounded-lg hover:bg-navy hover:text-white transition-colors">
                  Student Portal Login
                </Link>
                <Link to="/admissions" className="w-full text-center bg-gold text-navy font-bold py-3 rounded-lg shadow-md hover:bg-yellow-400 transition-colors">
                  Apply for Admission
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;