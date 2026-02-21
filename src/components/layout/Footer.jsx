// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { BookOpen, MapPin, Phone, Mail, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-navy-dark via-[#07112a] to-black text-gray-200 pt-16 pb-8 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-6">

          {/* Brand & Socials */}
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center space-x-3 mb-4">
              <div className="bg-gold/10 p-2 rounded-md">
                <BookOpen className="h-8 w-8 text-gold" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-gold block">EXCELSIOR</span>
                <span className="text-sm text-gray-300">Academy</span>
              </div>
            </Link>
            <p className="text-sm text-gray-300 mb-4">Empowering minds and shaping futures through excellence in education from Nursery to 12th.</p>
            <p className="text-xs text-gold mb-4">Affiliated with CBSE / RBSE / ICSE</p>

            <div className="flex items-center space-x-3">
              <a href="#" aria-label="Twitter" className="bg-white/5 hover:bg-white/10 p-2 rounded-full text-gold transition">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Facebook" className="bg-white/5 hover:bg-white/10 p-2 rounded-full text-gold transition">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Instagram" className="bg-white/5 hover:bg-white/10 p-2 rounded-full text-gold transition">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="bg-white/5 hover:bg-white/10 p-2 rounded-full text-gold transition">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-gold transition">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-gold transition">Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-gold transition">Admissions</Link></li>
              <li><Link to="/facilities" className="hover:text-gold transition">Facilities</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-3">
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/gallery" className="hover:text-gold transition">Gallery</Link></li>
              <li><Link to="/admissions/process" className="hover:text-gold transition">Admission Process</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition">Contact</Link></li>
              <li><Link to="#" className="hover:text-gold transition">Parent Portal</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3">
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-gold mr-3 mt-0.5 flex-shrink-0" />
                <span>123 Education Boulevard, Knowledge Park,<br />City Name, State, 123456</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-gold mr-3 flex-shrink-0" />
                <span>+91 98765 43210 / 0141-2345678</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-gold mr-3 flex-shrink-0" />
                <span>admissions@excelsioracademy.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-xs">
          <p className="text-gray-400">&copy; {new Date().getFullYear()} Excelsior Academy. All rights reserved.</p>
          <div className="mt-3 md:mt-0 flex items-center space-x-4 text-gray-300">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
            <span className="text-gray-500">Designed for clarity & accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;