import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, User, Lock, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../../components/forms/FormFields';
import Button from '../../components/common/Button';

const StudentLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ studentId: '', password: '' });

  const handleChange = (e) => setCredentials({ ...credentials, [e.target.id]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();
    // Connect to your Node/Express authentication route here
    console.log("Authenticating:", credentials);
    alert("Login logic triggered!");
  };

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background styling elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-gold opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative z-10"
      >
        <div className="bg-navy-dark p-8 text-center border-b-4 border-gold relative">
          <button 
            onClick={() => navigate('/')} 
            className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <BookOpen className="h-12 w-12 text-gold mx-auto mb-3" />
          <h2 className="text-2xl font-serif font-bold text-white tracking-wider">STUDENT PORTAL</h2>
          <p className="text-gray-400 text-sm mt-1">Excelsior Academy</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-navy mb-1 flex items-center">
                <User className="h-4 w-4 mr-2 text-gold" /> Student ID / Email
              </label>
              <Input 
                id="studentId" 
                placeholder="Enter your ID or Email" 
                required 
                value={credentials.studentId} 
                onChange={handleChange} 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy mb-1 flex items-center justify-between">
                <span className="flex items-center"><Lock className="h-4 w-4 mr-2 text-gold" /> Password</span>
                <Link to="#" className="text-xs text-navy-light hover:text-gold font-medium">Forgot Password?</Link>
              </label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                required 
                value={credentials.password} 
                onChange={handleChange} 
              />
            </div>

            <Button type="submit" variant="primary" className="w-full py-3 text-lg mt-6">
              Sign In
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            <p>Facing trouble logging in?</p>
            <p>Contact the IT Helpdesk or your Class Teacher.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StudentLogin;