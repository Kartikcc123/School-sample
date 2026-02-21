import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import useScrollTop from '../hooks/useScrollTop';

const MainLayout = () => {
  // Fire the hook to smoothly scroll to the top on every route change
  useScrollTop();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Persistent Navigation */}
      <Navbar />
      
      {/* Dynamic Page Content 
        FIX: Reduced padding to pt-20 (mobile) and pt-24 (desktop) to perfectly hug the navbar.
      */}
      <main className="flex-grow pt-20 md:pt-24 bg-gray-50">
        <Outlet />
      </main>
      
      {/* Persistent Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;