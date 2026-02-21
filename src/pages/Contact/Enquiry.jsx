import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import Button from '../../components/common/Button';

const Enquiry = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    interest: 'General Enquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Logic for email integration (e.g., Web3Forms) would go here
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
      setFormData({ name: '', email: '', phone: '', subject: '', interest: 'General Enquiry', message: '' });
    }, 2000);
  };

  return (
    <div className="bg-white min-h-screen">
      <PageBanner title="General Enquiry" breadcrumb="Contact / Enquiry" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Left Column: Quick Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1 space-y-8"
          >
            <div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Have a question about our institutions, facilities, or programs? Our dedicated support team is here to help you.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Phone, title: "Call Us", content: "+91 98765 43210", color: "text-blue-600" },
                { icon: Mail, title: "Email Us", content: "info@stechgroup.edu", color: "text-red-500" },
                { icon: Clock, title: "Office Hours", content: "Mon - Sat: 9:00 AM - 5:00 PM", color: "text-green-600" },
                { icon: MapPin, title: "Location", content: "S.Tech Campus, Education Hub, Bhilwara", color: "text-gold" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start p-4 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-md transition-shadow">
                  <item.icon className={`w-6 h-6 ${item.color} mr-4 mt-1`} />
                  <div>
                    <h4 className="font-bold text-navy">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 relative">
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold text-navy mb-2">Message Sent!</h3>
                  <p className="text-gray-600">We have received your enquiry and will respond within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy ml-1">Full Name</label>
                      <input 
                        type="text" name="name" required value={formData.name} onChange={handleChange}
                        className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all bg-gray-50"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy ml-1">Email Address</label>
                      <input 
                        type="email" name="email" required value={formData.email} onChange={handleChange}
                        className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all bg-gray-50"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy ml-1">Phone Number</label>
                      <input 
                        type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                        className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all bg-gray-50"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-navy ml-1">Area of Interest</label>
                      <select 
                        name="interest" value={formData.interest} onChange={handleChange}
                        className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all bg-gray-50"
                      >
                        <option>General Enquiry</option>
                        <option>Admission Process</option>
                        <option>Campus Visit</option>
                        <option>Partnership/Tie-ups</option>
                        <option>Verification Request</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-navy ml-1">Message</label>
                    <textarea 
                      name="message" rows="5" required value={formData.message} onChange={handleChange}
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-gold focus:ring-4 focus:ring-gold/10 outline-none transition-all bg-gray-50 resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>

                  <Button 
                    type="submit" 
                    variant="gold" 
                    className="w-full py-4 rounded-xl text-lg font-bold shadow-lg shadow-gold/20 flex items-center justify-center space-x-3"
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    {!isSubmitting && <Send className="w-5 h-5" />}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Enquiry;