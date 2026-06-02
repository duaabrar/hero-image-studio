'use client';
import React, { useState, useRef } from 'react';

interface AddImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFileSelect: (file: File | null) => void;
  currentFile: File | null;
}

export default function AddImageModal({ isOpen, onClose, onFileSelect, currentFile }: AddImageModalProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'gallery'>('upload');
  const [isUrlExpanded, setIsUrlExpanded] = useState(true);
  const [isUploadExpanded, setIsUploadExpanded] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 flex flex-col max-h-[90vh] overflow-hidden text-slate-900 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 pt-5 pb-2">
          <h2 className="text-md font-bold text-slate-900">Add Image</h2>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">✕</button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="px-6 pb-2 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'upload' ? 'bg-blue-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Upload Image
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('gallery')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'gallery' ? 'bg-blue-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Select from Gallery
          </button>
        </div>

        {/* Modal Body Container */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'upload' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              {/* Image URL Accordion Block */}
              <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/30">
                <button type="button" onClick={() => setIsUrlExpanded(!isUrlExpanded)} className="w-full flex justify-between items-center focus:outline-none">
                  <span className="text-xs font-bold text-slate-800">Image URL</span>
                  <span className="text-slate-400 text-[10px] transition-transform duration-200">{isUrlExpanded ? '▲' : '▼'}</span>
                </button>
                {isUrlExpanded && (
                  <div className="mt-3 animate-in slide-in-from-top-2 duration-150">
                    <input type="url" placeholder="Enter your URL..." className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-all" />
                  </div>
                )}
              </div>

              {/* Drag and Drop Upload Accordion Block */}
              <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/30">
                <button type="button" onClick={() => setIsUploadExpanded(!isUploadExpanded)} className="w-full flex justify-between items-center focus:outline-none">
                  <span className="text-xs font-bold text-slate-800">Upload Image</span>
                  <span className="text-slate-400 text-[10px] transition-transform duration-200">{isUploadExpanded ? '▲' : '▼'}</span>
                </button>
                {isUploadExpanded && (
                  <div className="mt-3 animate-in slide-in-from-top-2 duration-150">
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/*"
                      className="hidden" 
                    />
                    <div 
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className="border border-dashed border-blue-200 rounded-xl p-8 flex flex-col items-center justify-center bg-white hover:bg-slate-50/40 transition-all cursor-pointer group"
                    >
                      <svg className="w-8 h-8 mb-2 text-slate-400 transition-transform group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 002-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-xs text-slate-500 font-medium text-center">
                        {currentFile ? `Selected: ${currentFile.name}` : 'Click to upload or drag and drop'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="relative">
                <input type="text" placeholder="Type to search..." className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs placeholder:text-slate-400 focus:outline-none focus:border-blue-500 text-slate-800" />
              </div>
              <div className="py-10 flex flex-col items-center justify-center text-center space-y-0.5">
                <p className="text-xs font-semibold text-red-500">Failed to load gallery images.</p>
                <p className="text-[11px] text-slate-400">Please close and try again.</p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3 bg-white">
          <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold bg-white hover:bg-slate-50 transition-all">
            Cancel
          </button>
          <button type="button" onClick={onClose} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-all shadow-xs">
            Add Image
          </button>
        </div>

      </div>
    </div>
  );
}