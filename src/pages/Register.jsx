import React, { useState, useRef } from 'react';
import { Mail, Lock, UserPlus, Eye, EyeOff, ArrowRight, Phone } from 'lucide-react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Aurora from '@/components/reactbits/AuroraBackground';
import {authApi} from '../api/AxiosInstance'; // Import your API instance
import { useNavigate } from 'react-router-dom'; // Import for navigation

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Create refs for each input field
  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const passwordRef = useRef(null);
  
  const navigate = useNavigate(); // Initialize navigate function

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleTogglePassword = () => setShowPassword(!showPassword);

  // Handle Enter key press to move to next field
  const handleKeyPress = (e, nextFieldRef) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent form submission
      if (nextFieldRef && nextFieldRef.current) {
        nextFieldRef.current.focus(); // Move focus to next field
      }
    }
  };

  const registerUser = async (userData) => {
    try {
      const response = await authApi.post("/api/signup/", userData);
              console.log("FULL RESPONSE:", response);

      if (response.status === 201 || response.data?.success) {
        toast.success("Registered Successfully!");
        return true;
      } else {
        toast.error("⚠ Registration failed.");
        return false;
      }
    } catch (error) {
      console.error("Signup Error:", error);
      
      // More specific error handling
      if (error.response?.status === 409) {
        toast.error("❌ An account with this email already exists.");
      } else if (error.response?.data?.message) {
        toast.error(`❌ ${error.response.data.message}`);
      } else {
        toast.error("❌ Something went wrong during signup.");
      }
      
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.username || !formData.email || !formData.password || !formData.phone) {
      toast.error('Please fill in all fields');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[+]?[0-9]{10,15}$/;
    if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setLoading(true);

    try {
      const success = await registerUser(formData);
      
      if (success) {
        setFormData({ username: '', email: '', password: '', phone: '' });
        // Redirect to login page after successful registration
        setTimeout(() => { 
          navigate('/login'); 
        }, 1500);
      }
    } catch (err) {
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };
return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative overflow-hidden">
      {/* Aurora Background Component */}
      <div className="absolute inset-0">
        <Aurora
          colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>
      
      {/* Glassmorphism Authentication Box - Made smaller */}
      <div className="relative w-full max-w-sm z-10">
        {/* Glassmorphism container with enhanced effects - ONLY OUTER BOX */}
        <div 
          className="relative px-6 py-8 rounded-3xl shadow-2xl overflow-hidden border border-white/20"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          {/* Gradient Overlay for outer container */}
          <div 
            className="absolute inset-0 rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.05) 100%)'
            }}
          />
          
          {/* Content - All inner elements unchanged */}
          <div className="relative z-10">
            <div className="text-purple-300 flex items-center gap-2 mb-4 text-lg font-semibold">
              <UserPlus size={22} />
              <span>Create Account</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">Sign Up</h2>
            <p className="text-gray-300 mb-6">Join us to explore ORIEN AI</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username */}
              <div className="relative">
                <UserPlus className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300 z-10" size={18} />
                <input
                  ref={usernameRef}
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  onKeyPress={(e) => handleKeyPress(e, emailRef)}
                  required
                  placeholder="Username"
                  autoComplete="username"
                  className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl text-white placeholder-purple-200 focus:outline-none transition-all duration-300 disabled:opacity-50 bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg focus:border-purple-400/50 focus:shadow-purple-400/25 focus:shadow-lg"
                  disabled={loading}
                  autoFocus
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300 z-10" size={18} />
                <input
                  ref={emailRef}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onKeyPress={(e) => handleKeyPress(e, phoneRef)}
                  required
                  placeholder="Email"
                  autoComplete="email"
                  className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl text-white placeholder-purple-200 focus:outline-none transition-all duration-300 disabled:opacity-50 bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg focus:border-purple-400/50 focus:shadow-purple-400/25 focus:shadow-lg"
                  disabled={loading}
                />
              </div>

              {/* Phone Number */}
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300 z-10" size={18} />
                <input
                  ref={phoneRef}
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onKeyPress={(e) => handleKeyPress(e, passwordRef)}
                  required
                  placeholder="Phone Number"
                  autoComplete="tel"
                  className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl text-white placeholder-purple-200 focus:outline-none transition-all duration-300 disabled:opacity-50 bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg focus:border-purple-400/50 focus:shadow-purple-400/25 focus:shadow-lg"
                  disabled={loading}
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300 z-10" size={18} />
                <input
                  ref={passwordRef}
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault(); // Prevent default form submission
                      handleSubmit(e); // Manually trigger form submission
                    }
                  }}
                  required
                  placeholder="Password"
                  autoComplete="new-password"
                  className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl text-white placeholder-purple-200 focus:outline-none transition-all duration-300 disabled:opacity-50 bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg focus:border-purple-400/50 focus:shadow-purple-400/25 focus:shadow-lg"
                  disabled={loading}
                />
                <div
                  onClick={handleTogglePassword}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-300 cursor-pointer hover:text-purple-200 transition-colors z-10"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl text-white font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transform bg-gradient-to-r from-black-600/80 to-black-700/90 backdrop-blur-sm border border-purple-400/30 shadow-lg hover:shadow-purple-400/30 hover:shadow-xl text-sm"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Account...
                  </>
                ) : (
                  <>Register <ArrowRight size={18} /></>
                )}
              </button>
            </form>

            <p className="mt-4 text-xs text-center text-gray-300">
              Already have an account?{' '}
              <a href="/login" className="text-purple-300 hover:text-purple-200 hover:underline transition-colors">
                Sign In
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;