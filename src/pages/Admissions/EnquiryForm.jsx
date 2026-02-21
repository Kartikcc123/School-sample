import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input, Select, Textarea } from '../../components/forms/FormFields';
import Button from '../../components/common/Button';

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    studentName: '', parentName: '', phone: '', email: '', classApplied: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    setIsSubmitting(true);
    
    // Simulate API call delay
    setTimeout(() => {
      console.log("Form Submitted to API:", formData);
      alert("Enquiry submitted successfully! Our admissions team will contact you shortly.");
      setFormData({ studentName: '', parentName: '', phone: '', email: '', classApplied: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 30 }} 
      animate={{ opacity: 1, x: 0 }} 
      transition={{ duration: 0.6 }}
      className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-navy"
    >
      <h3 className="text-2xl font-bold text-navy mb-6">Admissions Enquiry</h3>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <Input label="Student's Name *" id="studentName" required value={formData.studentName} onChange={handleChange} />
          <Input label="Parent/Guardian Name *" id="parentName" required value={formData.parentName} onChange={handleChange} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <Input label="Phone Number *" id="phone" type="tel" required value={formData.phone} onChange={handleChange} />
          <Input label="Email Address" id="email" type="email" value={formData.email} onChange={handleChange} />
        </div>

        <Select label="Class Applied For *" id="classApplied" options={classOptions} required value={formData.classApplied} onChange={handleChange} />
        
        <Textarea label="Additional Queries/Message" id="message" rows={4} value={formData.message} onChange={handleChange} />
        
        <Button type="submit" variant="primary" className="w-full mt-4 text-lg py-4" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
        </Button>
      </form>
    </motion.div>
  );
};

export default EnquiryForm;