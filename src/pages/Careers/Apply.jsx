import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, CheckCircle, ArrowLeft, Phone, Mail, MapPin } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import Button from '../../components/common/Button';

const Apply = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // This grabs the job title if they clicked a specific job on the previous page!
  const prefilledRole = location.state?.jobTitle || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: prefilledRole, 
    qualification: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // If the user navigates here directly, ensure the state updates if prefilledRole changes
  useEffect(() => {
    if (prefilledRole) {
      setFormData(prev => ({ ...prev, role: prefilledRole }));
    }
  }, [prefilledRole]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate sending email (Web3Forms goes here later)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        navigate('/careers'); // Send them back to careers after success
      }, 4000);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <PageBanner title="Submit Application" breadcrumb="Careers / Apply" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Back Button */}
        <Link to="/careers" className="inline-flex items-center text-gray-500 hover:text-navy font-medium mb-8 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Careers
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Contact Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-1">
            <div className="bg-navy text-white rounded-2xl p-8 shadow-2xl relative overflow-hidden h-full">
              <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-gold/20 rounded-full blur-3xl"></div>
              
              <h3 className="text-3xl font-serif font-bold mb-6 relative z-10">Join Our Team</h3>
              <p className="text-gray-300 mb-10 leading-relaxed relative z-10">
                Ready to shape the leaders of tomorrow? Fill out the application, and our HR team will review your profile and get back to you shortly.
              </p>
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-start"><Phone className="w-6 h-6 text-gold mr-4 mt-1" /><div><h4 className="font-bold">HR Department</h4><p className="text-gray-300 text-sm">+91 98765 43210</p></div></div>
                <div className="flex items-start"><Mail className="w-6 h-6 text-gold mr-4 mt-1" /><div><h4 className="font-bold">Email Resumes</h4><p className="text-gray-300 text-sm">careers@stechgroup.edu</p></div></div>
                <div className="flex items-start"><MapPin className="w-6 h-6 text-gold mr-4 mt-1" /><div><h4 className="font-bold">Campus Address</h4><p className="text-gray-300 text-sm">S.Tech Group of Institutions, City</p></div></div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: The Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100">
              {isSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                    <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-navy mb-4">Application Submitted!</h3>
                  <p className="text-gray-600 text-lg">Thank you for applying. We will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold text-navy mb-6 border-b border-gray-200 pb-4">Job Application Form</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-navy mb-2">Full Name *</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy outline-none bg-gray-50 focus:bg-white" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-navy mb-2">Email Address *</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy outline-none bg-gray-50 focus:bg-white" placeholder="john@example.com" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-navy mb-2">Phone Number *</label>
                      <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy outline-none bg-gray-50 focus:bg-white" placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-navy mb-2">Role Applying For *</label>
                      <select name="role" required value={formData.role} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy outline-none bg-gray-50 focus:bg-white">
                        <option value="">Select a role</option>
                        <option value="Associate Professor (Pharmacy)">Associate Professor (Pharmacy)</option>
                        <option value="Senior Nursing Instructor">Senior Nursing Instructor</option>
                        <option value="PGT Mathematics">PGT Mathematics</option>
                        <option value="Campus IT Administrator">Campus IT Administrator</option>
                        <option value="Other / General Application">Other / General Application</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-navy mb-2">Highest Qualification & Experience</label>
                    <input type="text" name="qualification" value={formData.qualification} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy outline-none bg-gray-50 focus:bg-white" placeholder="e.g., Ph.D. in Pharmacy, 5 Years Exp." />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-navy mb-2">Cover Letter / Message</label>
                    <textarea name="message" rows="4" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy outline-none bg-gray-50 focus:bg-white resize-none" placeholder="Tell us why you'd be a great fit..."></textarea>
                  </div>

                  <Button type="submit" variant="gold" className="w-full py-4 text-lg font-bold flex justify-center items-center shadow-lg" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : <><Send className="w-5 h-5 mr-2" /> Submit Application</>}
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

export default Apply;