
'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input: React.FC<InputProps> = ({ error, className = '', ...props }) => {
  return (
    <div className="w-full">
      <input
        {...props}
        className={`w-full px-4 py-3 bg-white border ${
          error ? 'border-red-500' : 'border-slate-200'
        } rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${className}`}
      />
      {error && <p className="mt-1 text-xs text-red-500 px-1">{error}</p>}
    </div>
  );
};