// src/components/UI/hero-images-form/components/AddProjectModal.tsx
'use client';
import React from 'react';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddProjectModal({ isOpen, onClose }: AddProjectModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl border border-slate-100 flex flex-col max-h-[90vh] overflow-hidden text-slate-900 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Add New Project</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl font-medium">✕</button>
        </div>
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Project Name</label>
            <input type="text" placeholder="Enter project name" className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50/50" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Project Type</label>
            <select className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white text-slate-700">
              <option>Select Type</option>
              <option>E-commerce website</option>
              <option>SaaS Platform</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Website URL (Optional)</label>
            <input type="url" placeholder="https://example.com" className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50/50" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Project Description</label>
            <textarea placeholder="Describe your project goals..." rows={4} className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-slate-50/50 placeholder:text-slate-400" />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
          <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold bg-white">Cancel</button>
          <button type="button" onClick={onClose} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold">Create Project</button>
        </div>
      </div>
    </div>
  );
}