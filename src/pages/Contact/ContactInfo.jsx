import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactInfo = () => {
  return (
    <div className="bg-navy p-8 rounded-xl shadow-xl text-white h-full relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-gold rounded-full opacity-20 blur-2xl"></div>
      
      <h3 className="text-2xl font-serif font-bold text-gold mb-6 relative z-10">Get in Touch</h3>
      <p className="text-gray-300 mb-8 relative z-10">We are here to answer any questions you may have about our school, admissions, or curriculum.</p>
      
      <div className="space-y-6 relative z-10">
        <div className="flex items-start">
          <MapPin className="h-6 w-6 text-gold mr-4 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold mb-1">Campus Address</h4>
            <p className="text-gray-300 text-sm">123 Education Boulevard, Knowledge Park,<br />City Name, State, 123456</p>
          </div>
        </div>
        
        <div className="flex items-start">
          <Phone className="h-6 w-6 text-gold mr-4 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold mb-1">Phone Numbers</h4>
            <p className="text-gray-300 text-sm">Reception: +91 98765 43210<br />Admissions: 0141-2345678</p>
          </div>
        </div>
        
        <div className="flex items-start">
          <Mail className="h-6 w-6 text-gold mr-4 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold mb-1">Email</h4>
            <p className="text-gray-300 text-sm">info@excelsioracademy.edu<br />admissions@excelsioracademy.edu</p>
          </div>
        </div>

        <div className="flex items-start">
          <Clock className="h-6 w-6 text-gold mr-4 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold mb-1">Office Hours</h4>
            <p className="text-gray-300 text-sm">Mon - Sat: 8:00 AM - 4:00 PM<br />Sunday: Closed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;