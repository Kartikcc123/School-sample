import Hero from './Hero';
import QuickStats from './QuickStats';
import Welcome from './Welcome';
import ImmersiveAcademics from './ImmersiveAcademics';
import SchoolActivities from './SchoolActivities';
import HostelFacility from './HostelFacility';
import CollegeFunctions from './CollegeFunctions';
import MomentsOfPride from './MomentsOfPride';
import NewsSection from './NewsSection';
import CTA from './CTA';

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <Hero />
      
      <div className="relative z-30 -mt-16 mb-12">
        <QuickStats />
      </div>

      <Welcome />
      
      <ImmersiveAcademics />

      {/* NEW INTEGRATIONS */}
      <SchoolActivities />
      
      <HostelFacility />
      
      <CollegeFunctions />
      
      <MomentsOfPride />
      
      {/* Existing Sections */}
      <NewsSection />
      
      <CTA />
    </div>
  );
};

export default Home;