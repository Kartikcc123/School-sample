// src/pages/About/index.jsx
import PageBanner from '../../components/layout/PageBanner';
import PrincipalMessage from './PrincipalMessage';
import History from './History';
import MissionVision from './MissionVision';

const About = () => {
  return (
    <div className="min-h-screen">
      <PageBanner title="About Excelsior Academy" breadcrumb="About Us" />
      <PrincipalMessage />
      <History />
      <MissionVision />
    </div>
  );
};

export default About;