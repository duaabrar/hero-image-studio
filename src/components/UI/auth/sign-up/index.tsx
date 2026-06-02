'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRegisterUserMutation } from '@/redux/features/auth/authApiSlice';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/redux/features/auth/authSlice'; 
import { useRouter } from 'next/navigation';

export default function SignUp() {
  const router = useRouter();
  const dispatch = useDispatch();
  

  const [formData, setFormData] = useState({ 
    username: '', 
    email: '', 
    password: '',
    account_type: 'individual' 
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    
    const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (!usernameRegex.test(formData.username.trim())) {
      newErrors.username = 'Username must be at least 3 characters and contain only letters, numbers, or underscores';
    }

    // 2. Email Validation Regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    // 3. Password Validation Regex (Min 8 chars, 1 uppercase, 1 lowercase, 1 number)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters long, include 1 uppercase letter, 1 lowercase letter, and 1 number';
    }

    // 4. Terms and Conditions Validation
    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await registerUser({ 
        username: formData.username.toLowerCase().trim(), 
        email: formData.email.trim(), 
        password: formData.password,
        account_type: formData.account_type 
      }).unwrap();
      

      
      const authResponse = response as { access_token?: string; user?: Record<string, unknown> };

      if (authResponse?.access_token) {
        dispatch(setCredentials({
          user: authResponse.user || {},
          token: authResponse.access_token
        }));
      }

      alert('Account created successfully!');
      router.push('/sign-in'); // Sign 
    } catch (err) {
      console.log("Asli Backend Error:", err); 
      
    
      const typedError = err as { 
        data?: { 
          detail?: { msg: string }[] | string; 
          message?: string 
        };
        status?: string | number;
      };

      let errorMsg = 'Registration failed. Please try again.';
      
      if (typedError?.data?.detail) {
        if (Array.isArray(typedError.data.detail)) {
          errorMsg = typedError.data.detail[0]?.msg || errorMsg;
        } else if (typeof typedError.data.detail === 'string') {
          errorMsg = typedError.data.detail;
        }
      } else if (typedError?.data?.message) {
        errorMsg = typedError.data.message;
      } else if (typedError?.status === 'FETCH_ERROR') {
        errorMsg = 'Cannot connect to backend server. Check CORS or Internet.';
      }
      
      setErrors({ apiError: errorMsg });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative flex flex-col justify-between p-6 sm:p-10">
      <div className="flex items-center space-x-2 self-start absolute top-6 left-6 sm:top-10 sm:left-10">
        <Image src="/assets/Omni-Stop.png" alt="OmniStop Logo" width={120} height={40} className="object-contain" priority />
      </div>

      <div className="flex-1 flex flex-col justify-center items-center py-16">
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-[36px] sm:text-3xl font-bold tracking-tight text-[#000000]">Welcome back to One Stop Marketing</h1>
          <p className="text-[24px] text-[#8A8A8A]">Sign In to grow your business fast</p>
        </div>

        <div className="w-full max-w-md bg-[#F8FAFC] border border-slate-100/80 rounded-2xl p-6 sm:p-10 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {errors.apiError && <p className="text-sm text-red-500 text-center bg-red-50 p-2 rounded-lg">{errors.apiError}</p>}

            <div>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Username"
                className={`w-full px-4 py-3 bg-white border ${errors.username ? 'border-red-500' : 'border-slate-200'} rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all`}
              />
              {errors.username && <p className="mt-1 text-xs text-red-500 px-1">{errors.username}</p>}
            </div>

            <div>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className={`w-full px-4 py-3 bg-white border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all`} />
              {errors.email && <p className="mt-1 text-xs text-red-500 px-1">{errors.email}</p>}
            </div>

            <div>
              <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Create Password" className={`w-full px-4 py-3 bg-white border ${errors.password ? 'border-red-500' : 'border-slate-200'} rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all`} />
              {errors.password && <p className="mt-1 text-xs text-red-500 px-1">{errors.password}</p>}
            </div>

            <div className="flex flex-col pt-1">
              <label className="flex items-center space-x-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
                <input type="checkbox" checked={agreeTerms} onChange={(e) => { setAgreeTerms(e.target.checked); if(errors.agreeTerms) setErrors({...errors, agreeTerms: ''}); }} className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer" />
                <span>I agree with the <span className="text-slate-800 font-semibold hover:underline">Terms & Conditions of Clarity</span></span>
              </label>
              {errors.agreeTerms && <p className="mt-1 text-xs text-red-500 px-1">{errors.agreeTerms}</p>}
            </div>

            <button type="submit" disabled={isLoading} className="w-full py-3 px-4 bg-[#0C83F0] hover:bg-blue-600 disabled:bg-blue-400 text-white font-semibold rounded-lg text-sm shadow-sm transition-colors cursor-pointer mt-2">
              {isLoading ? 'Registering...' : 'Sign Up'}
            </button>

            <button type="button" onClick={() => alert('Google authentication coming soon!')} className="w-full py-3 px-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-lg text-sm shadow-sm transition-colors flex items-center justify-center space-x-2.5 cursor-pointer">
              <Image src="/assets/google-logo.png" alt="Google Logo" width={18} height={18} className="object-contain" />
              <span>Sign up with Google</span>
            </button>

            <div className="text-center text-[14px] text-[#71717A] font-medium pt-2">
              Already have an account? <Link href="/sign-in" className="text-slate-800 font-bold hover:underline transition-all">Sign In</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}