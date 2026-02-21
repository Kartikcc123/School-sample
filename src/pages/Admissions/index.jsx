// src/pages/Admissions/index.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import PageBanner from '../../components/layout/PageBanner';
import { Input, Select, Textarea } from '../../components/forms/FormFields';
import Button from '../../components/common/Button';

const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '', parentName: '', phone: '', email: '', classApplied: '', message: ''
  });

  const classOptions = [
    { value: 'nursery', label: 'Nursery / KG' },
    { value: 'primary', label: 'Primary (1st to 5th)' },
    { value: 'middle', label: 'Middle (6th to 8th)' },
    { value: 'secondary', label: 'Secondary (9th to 10th)' },
    { value: 'senior_science', label: 'Senior Sec. (11th-12th Science)' },
    { value: 'senior_commerce', label: 'Senior Sec. (11th-12th Commerce)' },
    { value: 'senior_arts', label: 'Senior Sec. (11th-12th Arts)' },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In the future, hook this up to your Express/Node backend service
    console.log("Form Submitted:", formData);
    alert("Enquiry submitted successfully! Our admissions team will contact you shortly.");
    setFormData({ studentName: '', parentName: '', phone: '', email: '', classApplied: '', message: '' });
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <PageBanner title="Admissions & Enquiry" breadcrumb="Admissions" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Information Side */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-serif font-bold text-navy mb-6">Join Excelsior Academy</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We welcome students from diverse backgrounds who demonstrate a passion for learning and personal growth. Our admissions process is designed to be transparent and supportive.
          </p>
          
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gold mb-8">
            <h3 className="text-xl font-bold text-navy mb-3">Admission Process</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Submit the online enquiry form.</li>
              <li>Schedule a campus tour and counseling session.</li>
              <li>Complete the registration and entrance assessment (if applicable).</li>
              <li>Document verification and fee submission.</li>
            </ol>
          </div>
        </motion.div>

        {/* Enquiry Form Side */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-navy"
        >
          <h3 className="text-2xl font-bold text-navy mb-6">Admissions Enquiry</h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Student's Name *" id="studentName" placeholder="Enter student's name" required value={formData.studentName} onChange={handleChange} />
              <Input label="Parent/Guardian Name *" id="parentName" placeholder="Enter parent's name" required value={formData.parentName} onChange={handleChange} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Phone Number *" id="phone" type="tel" placeholder="+91 XXXXXXXXXX" required value={formData.phone} onChange={handleChange} />
              <Input label="Email Address" id="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} />
            </div>

            <Select label="Class Applied For *" id="classApplied" options={classOptions} required value={formData.classApplied} onChange={handleChange} />
            
            <Textarea label="Additional Queries/Message" id="message" placeholder="How can we help you?" rows={3} value={formData.message} onChange={handleChange} />
            
            <Button type="submit" variant="primary" className="w-full mt-4 text-lg">
              Submit Enquiry
            </Button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default Admissions;