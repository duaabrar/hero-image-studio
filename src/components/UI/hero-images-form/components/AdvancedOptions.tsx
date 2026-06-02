'use client';
import React, { useEffect, useRef, useState } from 'react';


interface AdvancedOptionsFields {
  negative_prompt: string;
  seed: number;
  cfg_scale: number;
  output_format: string;
}

interface AdvancedOptionsProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  options: AdvancedOptionsFields;
  onChange: (options: AdvancedOptionsFields) => void; 
}

const ADVANCED_MENU_ITEMS = [
  'Photorealism',
  'Color Palette',
  'Lighting',
  'Composition',
  'Perspective and Angle',
  'Facial Expressions',
  'Textures and Patterns',
  'Symbolism',
  'Contrast and Saturation',
  'Context and Setting',
];


export default function AdvancedOptions({ 
  isOpen, 
  setIsOpen, 
  options, 
  onChange 
}: AdvancedOptionsProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const [toggles, setToggles] = useState<Record<string, boolean>>({});

  const handleToggle = (item: string) => {
    setToggles((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  
  const handleFieldChange = (field: keyof AdvancedOptionsFields, value: string | number) => {
    onChange({
      ...options,
      [field]: value,
    });
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, setIsOpen]);

  return (
    <div className="relative w-full">
      {/* Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-all focus:outline-none"
      >
        <span>Advanced Options</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Floating Card Popup Overlay */}
      {isOpen && (
        <div 
          ref={popupRef}
          className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-[82%] w-[340px] bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-200/80 p-5 space-y-4 z-50 animate-in fade-in slide-in-from-left-2 duration-150"
        >
          {/* Toggles List */}
          <div className="divide-y divide-slate-50 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin">
            {ADVANCED_MENU_ITEMS.map((item) => {
              const isActive = !!toggles[item];
              return (
                <div 
                  key={item} 
                  className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="text-xs font-semibold text-slate-700">{item}</span>
                  
                  <button
                    type="button"
                    onClick={() => handleToggle(item)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      isActive ? 'bg-blue-600' : 'bg-slate-200/80'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        isActive ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          <hr className="border-slate-100" />

         
          <div className="space-y-3 pt-1 text-left">
            {/* Negative Prompt */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Negative Prompt</label>
              <input
                type="text"
                value={options.negative_prompt || ''}
                onChange={(e) => handleFieldChange('negative_prompt', e.target.value)}
                placeholder="Items to exclude from rendering..."
                className="w-full p-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs focus:outline-none focus:border-blue-500 text-slate-800 placeholder:text-slate-400"
              />
            </div>

            {/* Seed & CFG scale row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Seed</label>
                <input
                  type="number"
                  value={options.seed ?? -1}
                  onChange={(e) => handleFieldChange('seed', Number(e.target.value))}
                  className="w-full p-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs focus:outline-none focus:border-blue-500 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">CFG Scale</label>
                <input
                  type="number"
                  step="0.1"
                  value={options.cfg_scale ?? 7.5}
                  onChange={(e) => handleFieldChange('cfg_scale', Number(e.target.value))}
                  className="w-full p-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs focus:outline-none focus:border-blue-500 text-slate-800"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}