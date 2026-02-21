import { useState } from 'react';
import PageBanner from '../../components/layout/PageBanner';
import ContactInfo from './ContactInfo';
import { Input, Textarea } from '../../components/forms/FormFields';
import Button from '../../components/common/Button';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Message Sent:", formData);
    alert("Message sent successfully!");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <PageBanner title="Contact Us" breadcrumb="Contact" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <ContactInfo />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2 bg-white p-8 rounded-xl shadow-lg border-t-4 border-gold">
            <h3 className="text-2xl font-bold text-navy mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Full Name *" id="name" required value={formData.name} onChange={handleChange} />
                <Input label="Email Address *" type="email" id="email" required value={formData.email} onChange={handleChange} />
              </div>
              <Input label="Subject *" id="subject" required value={formData.subject} onChange={handleChange} />
              <Textarea label="Message *" id="message" rows={5} required value={formData.message} onChange={handleChange} />
              <Button type="submit" variant="primary" className="mt-4 px-8 py-3">Send Message</Button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;