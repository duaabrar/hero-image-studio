'use client';
import React from 'react';
import HeroImagesForm from '@/components/UI/hero-images-form';

export default function HeroImagesPage() {
  return (
   <div className="w-full min-h-screen bg-white p-4 min-[620px]:p-8 space-y-6 text-slate-900 flex flex-col">
      
      {/* TOP HEADER */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
<h1 className="text-xl min-[620px]:text-2xl font-bold tracking-tight text-slate-900 pl-12 min-[620px]:pl-0">Image Generation</h1>
        
        <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden cursor-pointer shadow-xs">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100')" }} 
          />
        </div>
      </div>

      {/* LAYOUT COLUMNS */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start flex-1 w-full">
        
        {/* LEFT FORM */}
        <div className="min-[620px]:col-span-5 w-full">
          <HeroImagesForm />
        </div>

        
        <div className="min-[620px]:col-span-7 flex flex-col space-y-6 justify-start w-full">
          
          {/* 1. UPGRADE BANNER */}
          <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
            <p className="text-xs md:text-sm text-slate-600 font-medium">
              Unlock advanced tools and features with our Premium and Enterprise plans.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all shrink-0">
              Upgrade Plans
            </button>
          </div>

          {/* 2. RESET BUTTON */}
          <div className="flex justify-center items-center w-full pt-1">
            <button type="button" className="px-4 py-2 border border-slate-200 rounded-xl bg-white text-xs font-semibold text-blue-600 hover:bg-slate-50 flex items-center gap-1.5 transition-all">
              🔄 Reset to Defaults
            </button>
          </div>

          {/* 3. GENERATED IMAGE SECTION */}
         
          <div className="h-[500px] w-full bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-8">
            <h3 className="text-base font-bold text-slate-800 tracking-tight">
              Your generated images will be shown here.
            </h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto font-medium mt-1">
              Describe what you want, choose a style & size, then click Generate.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}