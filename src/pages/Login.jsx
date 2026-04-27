import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, LogIn } from 'lucide-react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Aurora from '@/components/reactbits/AuroraBackground';
import {authApi} from '../api/AxiosInstance'; // Import your API instance

const Login = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleTogglePassword = () => setShowPassword(!showPassword);

 const loginUser = async (userData) => {
  try {
    const response = await authApi.post("/api/login/", userData);
    console.log("Login Response:", response.data);

    if (response.status === 200) {
      toast.success("✅ Login successful!");

      // ✅ Save tokens in localStorage (adjust keys as per backend response)
      if (response.data.meta?.access) {
        localStorage.setItem("access_token", response.data.meta.access);
      }
      if (response.data.meta?.refresh) {
        localStorage.setItem("refresh_token", response.data.meta.refresh);
      }

      // ✅ Save user data if present
      if (response.data.user) {
        localStorage.setItem("userData", JSON.stringify(response.data.user));
      }

      // ✅ Redirect to homepage
      window.location.href = "/";

      return true;
    } else {
      toast.error("⚠ Login failed. Please check your credentials.");
      return false;
    }
  } catch (error) {
    console.error("Login Error:", error);

    if (error.response?.status === 401) {
      toast.error("❌ Invalid email or password.");
    } else if (error.response?.status === 404) {
      toast.error("❌ User not found.");
    } else if (error.response?.data?.message) {
      toast.error(`❌ ${error.response.data.message}`);
    } else {
      toast.error("❌ Something went wrong during login.");
    }

    return false;
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      const success = await loginUser(formData);
      if (success && onLoginSuccess) {
        onLoginSuccess();
      }
    } catch (err) {
      console.error('Login error:', err);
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
      
      {/* Login Container */}
      <div className="relative w-full max-w-md z-10">
        {/* Outer Glassmorphism Container */}
        <div 
          className="relative px-8 py-12 rounded-3xl shadow-2xl overflow-hidden border border-white/20"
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

          {/* Inner Content - All elements unchanged */}
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-2">Sign In</h2>
            <p className="text-gray-300 mb-8">Enter your credentials to access your account</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 z-10" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Email"
                  autoComplete="email"
                  className="w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-purple-200 focus:outline-none transition-all duration-300 disabled:opacity-50 bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg focus:border-purple-400/50 focus:shadow-purple-400/25 focus:shadow-lg"
                  disabled={loading}
                />
              </div>

              {/* Password Input */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 z-10" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  placeholder="Password"
                  autoComplete="current-password"
                  className="w-full pl-12 pr-12 py-3 rounded-xl text-white placeholder-purple-200 focus:outline-none transition-all duration-300 disabled:opacity-50 bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg focus:border-purple-400/50 focus:shadow-purple-400/25 focus:shadow-lg"
                  disabled={loading}
                />
                <div
                  onClick={handleTogglePassword}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-purple-300 cursor-pointer hover:text-purple-200 transition-colors z-10"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transform bg-grey-to-r from-black-600/80 to-purple-700/90 backdrop-blur-sm border border-purple-400/30 shadow-lg hover:shadow-purple-400/30 hover:shadow-xl"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing In...
                  </>
                ) : (
                  <>Sign In <ArrowRight size={20} /></>
                )}
              </button>
            </form>

            <p className="mt-6 text-sm text-center text-gray-300">
              Don&apos;t have an account?{' '}
              <a href="/register" className="text-purple-300 hover:text-purple-200 hover:underline transition-colors">
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
