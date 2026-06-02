'use client';
import React, { useState } from 'react';

interface Emotion {
  label: string;
  icon: string;
}


interface EmotionsPickerProps {
  selected: string[]; 
  onChange: (emotions: string[]) => void; 
}

export default function EmotionsPicker({ selected = [], onChange }: EmotionsPickerProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const emotionsList: Emotion[] = [
    { label: 'Joy', icon: '😊' },
    { label: 'Happiness', icon: '😄' },
    { label: 'Delight', icon: '😁' },
    { label: 'Bliss', icon: '🥰' },
    { label: 'Euphoria', icon: '🤩' },
    { label: 'Contentment', icon: '😌' },
    { label: 'Pride', icon: '😎' },
    { label: 'Gratitude', icon: '🙏' },
    { label: 'Hope', icon: '🌟' },
    { label: 'Inspiration', icon: '💡' },
    { label: 'Amusement', icon: '😂' },
    { label: 'Love', icon: '❤️' },
    { label: 'Affection', icon: '🤗' },
    { label: 'Tenderness', icon: '🥰' },
    { label: 'Compassion', icon: '💝' },
    { label: 'Empathy', icon: '🤝' },
    { label: 'Serenity', icon: '😌' },
    { label: 'Peace', icon: '☮️' },
    { label: 'Satisfaction', icon: '😊' },
    { label: 'Confidence', icon: '😎' },
    { label: 'Courage', icon: '🦁' },
    { label: 'Determination', icon: '🔥' },
    { label: 'Sadness', icon: '😢' },
    { label: 'Grief', icon: '😭' },
    { label: 'Sorrow', icon: '😞' },
    { label: 'Melancholy', icon: '🥀' },
    { label: 'Despair', icon: '😩' },
    { label: 'Loneliness', icon: '🥺' },
    { label: 'Isolation', icon: '🚪' },
    { label: 'Fear', icon: '😨' },
    { label: 'Anxiety', icon: '😰' },
    { label: 'Worry', icon: '😟' },
    { label: 'Dread', icon: '😱' },
    { label: 'Terror', icon: '🙀' },
    { label: 'Panic', icon: '🫨' },
    { label: 'Anger', icon: '😡' },
    { label: 'Frustration', icon: '😤' },
    { label: 'Irritation', icon: '😑' },
    { label: 'Rage', icon: '🤬' },
    { label: 'Resentment', icon: '😒' },
    { label: 'Disgust', icon: '🤢' },
    { label: 'Contempt', icon: '😏' },
    { label: 'Shame', icon: '😔' },
    { label: 'Guilt', icon: '😓' },
    { label: 'Humiliation', icon: '🫣' },
    { label: 'Envy', icon: '😒' },
    { label: 'Jealousy', icon: '🤨' },
    { label: 'Curiosity', icon: '🤔' },
    { label: 'Wonder', icon: '✨' },
    { label: 'Awe', icon: '😲' },
    { label: 'Surprise', icon: '😮' },
    { label: 'Confusion', icon: '😕' },
    { label: 'Bewilderment', icon: '😵‍💫' },
    { label: 'Nostalgia', icon: '📷' },
    { label: 'Sentimentality', icon: '💭' },
    { label: 'Longing', icon: '🌙' },
    { label: 'Anticipation', icon: '⏳' },
    { label: 'Excitement', icon: '🤩' },
    { label: 'Enthusiasm', icon: '🚀' },
    { label: 'Passion', icon: '🔥' },
    { label: 'Desire', icon: '💫' },
    { label: 'Lust', icon: '❤️‍🔥' },
    { label: 'Arousal', icon: '⚡' },
    { label: 'Disappointment', icon: '😞' },
    { label: 'Regret', icon: '😔' },
    { label: 'Remorse', icon: '🥺' },
    { label: 'Pessimism', icon: '🌧️' },
    { label: 'Cynicism', icon: '😏' },
    { label: 'Skepticism', icon: '🧐' },
    { label: 'Doubt', icon: '🤨' },
    { label: 'Sympathy', icon: '💐' },
    { label: 'Pity', icon: '😰' },
    { label: 'Disdain', icon: '😤' },
    { label: 'Scorn', icon: '😑' },
    { label: 'Admiration', icon: '👏' },
    { label: 'Respect', icon: '🙌' },
    { label: 'Appreciation', icon: '💖' },
    { label: 'Devotion', icon: '🛐' },
    { label: 'Loyalty', icon: '🫶' },
    { label: 'Betrayal', icon: '💔' },
    { label: 'Abandonment', icon: '🚶' },
    { label: 'Rejection', icon: '❌' },
    { label: 'Insecurity', icon: '😟' },
    { label: 'Vulnerability', icon: '🥺' },
    { label: 'Trust', icon: '🤝' },
    { label: 'Mistrust', icon: '🕵️' },
    { label: 'Suspicion', icon: '👀' },
    { label: 'Elation', icon: '🥳' },
    { label: 'Exhilaration', icon: '⚡' },
    { label: 'Thrill', icon: '🎢' },
    { label: 'Ecstasy', icon: '🌈' },
    { label: 'Rapture', icon: '✨' },
    { label: 'Calm', icon: '😌' },
    { label: 'Tranquility', icon: '🍃' },
    { label: 'Fatigue', icon: '🥱' },
    { label: 'Exhaustion', icon: '😴' },
    { label: 'Powerful', icon: '⚔️' },
    { label: 'Dynamic', icon: '⚡' },
    { label: 'Gentle', icon: '🌸' },
    { label: 'Tender', icon: '💕' },
    { label: 'Delicate', icon: '🌺' },
    { label: 'Fragile', icon: '🫧' },
    { label: 'Strong', icon: '💪' },
    { label: 'Confident', icon: '😎' },
    { label: 'Bold', icon: '🦅' },
    { label: 'Daring', icon: '🚀' },
    { label: 'Adventurous', icon: '🧭' },
    { label: 'Playful', icon: '😜' }
  ];

  const filteredEmotions = emotionsList.filter((emotion) =>
    emotion.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-1.5 w-full">
      <span className="text-sm font-semibold text-slate-800 block">Emotions</span>
      
      <div className="border border-slate-200/60 rounded-2xl p-4 bg-white space-y-4 shadow-sm max-w-[360px]">
        
        {/* Search Bar Container */}
        <div className="relative flex items-center">
          <svg 
            className="absolute left-3.5 w-4 h-4 text-slate-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search emotions..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-2.5 pl-10 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-slate-800 placeholder:text-slate-400" 
          />
        </div>

        {/* Emotions 5-Column Grid */}
        <div className="grid grid-cols-5 gap-y-4 gap-x-1 max-h-[260px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
          {filteredEmotions.map((emotion) => {
            const isSelected = selected.includes(emotion.label);
            
            return (
              <div 
                key={emotion.label} 
                onClick={() => {
                  if (isSelected) {
                    onChange(selected.filter((item) => item !== emotion.label));
                  } else {
                    onChange([...selected, emotion.label]);
                  }
                }}
                title={emotion.label}
                className={`flex flex-col items-center justify-center gap-1 cursor-pointer py-1 px-0.5 rounded-xl transition-all ${
                  isSelected 
                    ? 'bg-blue-50 text-blue-600 font-semibold ring-1 ring-blue-100' 
                    : 'hover:bg-slate-50'
                }`}
              >
                <span className="text-xl select-none">{emotion.icon}</span>
                <span className="text-[10px] text-slate-600 font-medium tracking-tight text-center block w-full max-w-[48px] truncate">
                  {emotion.label}
                </span>
              </div>
            );
          })}

          {filteredEmotions.length === 0 && (
            <div className="col-span-5 py-6 text-center text-xs text-slate-400 italic">
              No matching emotions...
            </div>
          )}
        </div>

      </div>
    </div>
  );
}