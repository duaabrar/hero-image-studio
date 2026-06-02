// src/components/UI/hero-images-form/components/ColorPicker.tsx
'use client';
import React, { useState, useEffect, useRef } from 'react';

interface ColorPickerProps {
  hexColor: string;
  setHexColor: (color: string) => void;
}

export default function ColorPicker({ hexColor, setHexColor }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  // --- Core Conversions ---
  const hexToRgb = (hex: string) => {
    const cleanHex = hex.replace('#', '');
    if (cleanHex.length !== 6) return { r: 235, g: 150, b: 35 };
    const num = parseInt(cleanHex, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  };

  const rgbToHsv = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    let h = 0;
    const s = max === 0 ? 0 : d / max;
    const v = max;

    if (max !== min) {
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), v: Math.round(v * 100) };
  };

  const hsvToRgb = (h: number, s: number, v: number) => {
    s /= 100; v /= 100;
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;

    if (h >= 0 && h < 60) { r = c; g = x; b = 0; }
    else if (h >= 60 && h < 120) { r = x; g = c; b = 0; }
    else if (h >= 120 && h < 180) { r = 0; g = c; b = x; }
    else if (h >= 180 && h < 240) { r = 0; g = x; b = c; }
    else if (h >= 240 && h < 300) { r = x; g = 0; b = c; }
    else if (h >= 300 && h < 360) { r = c; g = 0; b = x; }

    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255),
    };
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    const toHex = (n: number) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0').toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  
  const currentRgb = hexToRgb(hexColor);
  const { h: hue, s: saturation, v: value } = rgbToHsv(currentRgb.r, currentRgb.g, currentRgb.b);

  // --- Live Mouse Calculation Engine ---
  const handleCanvasMove = (clientX: number, clientY: number) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    
    const s = Math.round((x / rect.width) * 100);
    const v = Math.round((1 - y / rect.height) * 100);
    
    const rgb = hsvToRgb(hue, s, v);
    setHexColor(rgbToHex(rgb.r, rgb.g, rgb.b));
  };

  const handleHueMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const h = Math.round((x / rect.width) * 360) % 360;
    
    const rgb = hsvToRgb(h, saturation, value);
    setHexColor(rgbToHex(rgb.r, rgb.g, rgb.b));
  };

  const setupDrag = (moveHandler: (e: MouseEvent) => void) => {
    const upHandler = () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseup', upHandler);
    };
    window.addEventListener('mousemove', moveHandler);
    window.addEventListener('mouseup', upHandler);
  };

  // --- Mutable Text Input Field Controllers ---
  const handleRgbInputChange = (channel: 'r' | 'g' | 'b', val: string) => {
    const num = Math.max(0, Math.min(255, parseInt(val) || 0));
    const updatedRgb = { ...currentRgb, [channel]: num };
    setHexColor(rgbToHex(updatedRgb.r, updatedRgb.g, updatedRgb.b));
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const baseHueRgb = hsvToRgb(hue, 100, 100);
  const baseHueHex = rgbToHex(baseHueRgb.r, baseHueRgb.g, baseHueRgb.b);

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="space-y-1.5 w-full">
        <label className="text-sm font-semibold text-slate-800 block">Preferred Color</label>
        <div className="relative flex items-center w-full">
          <input 
            type="text" 
            value={hexColor} 
            onChange={(e) => setHexColor(e.target.value.toUpperCase())} 
            maxLength={7}
            className="w-full p-2.5 pl-4 pr-10 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:border-blue-500 transition-all"
          />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-700 hover:text-black focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
              <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-[85%] w-[320px] bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-200/80 p-4 space-y-4 z-50">
          
          {/* Canvas Box */}
          <div 
            ref={canvasRef}
            onMouseDown={(e) => {
              handleCanvasMove(e.clientX, e.clientY);
              setupDrag((mE) => handleCanvasMove(mE.clientX, mE.clientY));
            }}
            className="w-full h-44 rounded-xl relative overflow-hidden cursor-crosshair select-none"
            style={{
              backgroundColor: baseHueHex,
              backgroundImage: 'linear-gradient(to right, #fff, transparent), linear-gradient(to top, #000, transparent)'
            }}
          >
            <span 
              className="absolute w-4 h-4 rounded-full border-2 border-white shadow-md transform -translate-x-1/2 translate-y-1/2 pointer-events-none"
              style={{
                left: `${saturation}%`,
                bottom: `${value}%`,
                backgroundColor: hexColor
              }}
            />
          </div>

          {/* Slider Strip */}
          <div className="flex items-center gap-3 py-1">
            <div 
              ref={sliderRef}
              onMouseDown={(e) => {
                handleHueMove(e.clientX);
                setupDrag((mE) => handleHueMove(mE.clientX));
              }}
              className="h-4 flex-1 rounded-full relative cursor-ew-resize select-none"
              style={{
                backgroundImage: 'linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)'
              }}
            >
              <span 
                className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border border-slate-300 shadow-md transform -translate-x-1/2 pointer-events-none"
                style={{ left: `${(hue / 360) * 100}%` }}
              />
            </div>
          </div>

          {/* Mutable Inputs */}
          <div className="grid grid-cols-4 gap-2 pt-1">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 tracking-wider block">Hex</span>
              <input 
                type="text" 
                value={hexColor}
                onChange={(e) => setHexColor(e.target.value.toUpperCase())}
                className="w-full text-center px-1 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50/50 focus:outline-none focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 tracking-wider block text-center">R</span>
              <input 
                type="number" 
                value={currentRgb.r} 
                onChange={(e) => handleRgbInputChange('r', e.target.value)}
                className="w-full text-center px-1 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50/50 focus:outline-none focus:bg-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 tracking-wider block text-center">G</span>
              <input 
                type="number" 
                value={currentRgb.g} 
                onChange={(e) => handleRgbInputChange('g', e.target.value)}
                className="w-full text-center px-1 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50/50 focus:outline-none focus:bg-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 tracking-wider block text-center">B</span>
              <input 
                type="number" 
                value={currentRgb.b} 
                onChange={(e) => handleRgbInputChange('b', e.target.value)}
                className="w-full text-center px-1 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50/50 focus:outline-none focus:bg-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
          </div>

        </div>
      )}
    </div>
  );
}