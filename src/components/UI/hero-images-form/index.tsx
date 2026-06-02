'use client';

import React, { useState } from 'react';
import AddProjectModal from './components/AddProjectModal';
import AddImageModal from './components/AddImageModal';
import EmotionsPicker from './components/EmotionsPicker';
import ColorPicker from './components/ColorPicker';
import AdvancedOptions from './components/AdvancedOptions';
import { useGenerateHeroImageMutation } from '@/redux/features/auth/authApiSlice';
import { useToast } from '@/hooks/use-toast';

export default function HeroImagesForm() {
  const { toast } = useToast();
  const [generateHeroImage, { isLoading }] = useGenerateHeroImageMutation();

  // Modal / Popup States
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  // Form Active States
  const [imageIdea, setImageIdea] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Modern');
  const [selectedType, setSelectedType] = useState('Photograph');
  const [numberOfImages, setNumberOfImages] = useState(1);
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [isolation, setIsolation] = useState('None');
  const [hexColor, setHexColor] = useState('#EB9623');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Additional Components state hooks
  const [emotions, setEmotions] = useState<string[]>([]);
  const [advancedOptions, setAdvancedOptions] = useState({
    negative_prompt: '',
    seed: -1,
    cfg_scale: 7.5,
    output_format: 'png',
  });

  const imageStyles = ['Modern', 'Realistic', 'Futuristic', 'Minimalist', 'Retro', 'Vintage', '8-bit', 'Classic', 'Avant-garde', 'Abstract'];
  const imageTypes = ['Photograph', 'Illustration', 'Digital Artwork', 'Digital Painting', 'Cartoon', 'Drawing', 'Painting', 'Sculpture'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (imageIdea.trim().length < 10) {
      toast({ title: 'Validation Error', description: 'Description must be at least 10 characters long.', variant: 'destructive' });
      return;
    }
    
    const queryParams = {
      aspect_ratio: aspectRatio,
      isolation: isolation,
      image_type: selectedType,
      image_style: selectedStyle,
      number_of_images: numberOfImages,
      photorealism: selectedStyle === 'Realistic' ? 'Yes' : 'No',
      color_palette: false,
      lighting: false,
      composition: false,
      perspective_and_angle: false,
      facial_expressions_and_body_language: false,
      textures_and_patterns: false,
      symbolism: false,
      contrast_and_saturation: false,
      context_and_setting: false,
      narrative_elements: false
    };

    const bodyData = new FormData();
    bodyData.append('image_idea', imageIdea);
    bodyData.append('target_audience', targetAudience);
    bodyData.append('preferred_colors', hexColor);
    
    const slicedEmotions = emotions.slice(0, 3);
    slicedEmotions.forEach((emotion) => {
      bodyData.append('emotions', emotion);
    });

    if (uploadedFile) {
      bodyData.append('reference_image', uploadedFile);
    }

    try {
      const response = await generateHeroImage({ queryParams, bodyData }).unwrap();
      toast({ 
        title: ' ✨ Image Generated Successfully', 
        description: `Status: ${response.status || 'Success'}. Rendered ${response.image_urls?.length || 0} images.` 
      });
      console.log('Generated S3 links data:', response.image_urls);
    } catch (error: unknown) {
      console.error('API Error:', error);
      let errorMessage = 'API integration failed.';

      interface FastApiValidationError {
        data?: {
          detail?: string | Array<{
            loc: (string | number)[];
            msg: string;
            type: string;
          }>;
        };
      }

      if (error && typeof error === 'object' && 'data' in error) {
        const errWithData = error as FastApiValidationError;
        const detail = errWithData.data?.detail;

        if (detail) {
          if (Array.isArray(detail)) {
            errorMessage = detail[0]?.msg || 'Validation Error';
          } else if (typeof detail === 'string') {
            errorMessage = detail;
          }
        }
      }

      toast({ 
        title: 'Submission Failed', 
        description: errorMessage, 
        variant: 'destructive' 
      });
    }
  };

  return (
  
    <form 
      onSubmit={handleSubmit} 
      className="bg-white text-slate-900 w-full space-y-6 px-4 min-[620px]:px-0 min-[620px]:pr-3 pt-16 min-[620px]:pt-0"
    >
      {/* 1. + ADD NEW PROJECT BUTTON */}
      <div className="pt-1">
        <button 
          type="button"
          onClick={() => setIsProjectModalOpen(true)}
          className="w-full py-3 bg-[#0C83F0] hover:bg-blue-600 text-white text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm shadow-blue-100 active:scale-[0.99]"
        >
          <span className="text-lg font-bold">+</span> Add New Project
        </button>
      </div>

      {/* 2. DESCRIBE HERO IMAGE */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1">
          Describe your Hero Image <span className="text-slate-400 text-xs cursor-pointer">ⓘ</span>
        </label>
        <div className="relative">
          <textarea 
            value={imageIdea}
            onChange={(e) => setImageIdea(e.target.value)}
            placeholder="Describe what you want to see (min 10 characters)..." 
            rows={4}
            className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 resize-none text-slate-800"
          />
        </div>
      </div>

      {/* 3. ADD IMAGE TRIGGER BUTTON */}
      <button 
        type="button"
        onClick={() => setIsUploadModalOpen(true)}
        className="w-full py-3 bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded-xl text-sm flex justify-between items-center px-4 hover:bg-slate-100/50 transition-colors"
      >
        <span>Reference Image {uploadedFile && <span className="w-2 h-2 rounded-full bg-green-500 inline-block ml-1 animate-pulse" />}</span>
        <span className="text-slate-400 text-xs font-bold">&gt;</span>
      </button>

      {/* 4. EMOTIONS PICKER */}
      <EmotionsPicker selected={emotions} onChange={setEmotions} />

      {/* 5. IMAGE STYLE */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-800 block">Image Style</label>
        <div className="flex flex-wrap gap-2 max-w-full">
          {imageStyles.map((style) => (
            <button key={style} type="button" onClick={() => setSelectedStyle(style)} className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${selectedStyle === style ? 'bg-blue-600 text-white border-blue-600 shadow-xs' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}>
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* 6. IMAGE TYPE */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-800 block">Image Type</label>
        <div className="flex flex-wrap gap-2 max-w-full">
          {imageTypes.map((type) => (
            <button key={type} type="button" onClick={() => setSelectedType(type)} className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${selectedType === type ? 'bg-blue-600 text-white border-blue-600 shadow-xs' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}>
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* 7. PREFERRED COLOR */}
      <ColorPicker hexColor={hexColor} setHexColor={setHexColor} />

      {/* 8. ASPECT RATIO */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-800">Aspect Ratio</label>
        <select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)} className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:border-blue-500">
          <option value="1:1">1:1</option>
          <option value="3:2">3:2</option>
          <option value="2:3">2:3</option>
        </select>
      </div>

      {/* 9. ISOLATION STYLE */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-800">Isolation Style</label>
        <select value={isolation} onChange={(e) => setIsolation(e.target.value)} className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:border-blue-500">
          <option value="None">None</option>
          <option value="White">White</option>
          <option value="Black">Black</option>
          <option value="Color">Color</option>
        </select>
      </div>

      {/* 10. NUMBER OF IMAGES */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-800 block">Number of Images</label>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((num) => (
            <button key={num} type="button" onClick={() => setNumberOfImages(num)} className={`w-10 h-10 rounded-xl text-xs font-bold border transition-all ${numberOfImages === num ? 'bg-white text-blue-600 border-blue-500 ring-2 ring-blue-500/20 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}>
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* 11. TARGET AUDIENCE */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-800">Target audience</label>
        <input type="text" value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)} placeholder="Describe your Target Audience..." className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-blue-500" />
      </div>

      {/* 12. ADVANCED OPTIONS */}
      <AdvancedOptions isOpen={isAdvancedOpen} setIsOpen={setIsAdvancedOpen} options={advancedOptions} onChange={setAdvancedOptions} />

      {/* 13. GENERATE BUTTON */}
      <button type="submit" disabled={isLoading} className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99] mb-6">
        {isLoading ? '✨ Generating Images...' : '✨ Generate'}
      </button>

      {/* --- Modals --- */}
      <AddImageModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)}  
        onFileSelect={setUploadedFile}
        currentFile={uploadedFile}
      />
      <AddProjectModal isOpen={isProjectModalOpen} onClose={() => setIsProjectModalOpen(false)} />
    </form>
  );
}