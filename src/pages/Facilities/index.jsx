import Hero from './Hero';
import CoreInfrastructure from './CoreInfrastructure';
import Amenities from './Amenities';

const Facilities = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Hero />
      <CoreInfrastructure />
      <Amenities />
    </div>
  );
};

export default Facilities;