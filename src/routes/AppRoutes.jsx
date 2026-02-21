import { Routes, Route } from 'react-router-dom';

// Import Layouts
import MainLayout from '../layouts/MainLayout';

// Import Pages
import Home from '../pages/Home';
import About from '../pages/About';
import Academics from '../pages/Academics';
import InstitutionDetail from '../pages/InstitutionDetail'; // Your new dynamic page!
import Facilities from '../pages/Facilities';
import Gallery from '../pages/Gallery';
import Contact from '../pages/Contact';
import Alumni from '../pages/Alumni';
import Careers from '../pages/Careers';
import Apply from '../pages/Careers/Apply'; // Dedicated Apply page for careers
import Admissions from '../pages/Admissions';
import Process from '../pages/Admissions/Process';
import EnquiryForm from '../pages/Admissions/EnquiryForm';

// Import Auth Pages
import StudentLogin from '../pages/Auth/StudentLogin';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes wrapped in MainLayout (Includes Navbar & Footer) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admissions" element={<Admissions />} />
        
        {/* The dynamic route for the 6 specific institutions */}
        <Route path="/institutions/:id" element={<InstitutionDetail />} />
        
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/alumni" element={<Alumni />} />  
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/apply" element={<Apply />} /> {/* This will render the Apply form on the same page for simplicity */}
        <Route path="/admissions/process" element={<Process />} /> {/* You can create a separate component for the detailed admission process if needed */}
        <Route path="/admissions/enquiry-form" element={<EnquiryForm />} /> {/* You can create a separate component for the detailed admission process if needed */}
      </Route>

      {/* Authentication Route (Usually doesn't need the main Navbar/Footer) */}
      <Route path="/student-login" element={<StudentLogin />} />
      
      {/* 404 Catch-All Route */}
      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-gray-50 text-navy font-bold text-2xl">
          404 - Page Not Found
        </div>
      } />
    </Routes>
  );
};

export default AppRoutes;