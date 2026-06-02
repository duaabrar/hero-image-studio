import React from "react";
import Image from "next/image";

interface SidebarHeaderProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({ isCollapsed, setIsCollapsed }) => {
  return (
    <div className={`flex items-center justify-between px-4 mb-6 relative h-[45px] ${isCollapsed ? "justify-center" : ""}`}>
      {!isCollapsed ? (
        <>
          <div className="flex items-center min-w-[130px] relative">
            <Image
              src="/assets/Omni-Stop.png"
              alt="OmniStop Logo"
              width={130}
              height={38}
              priority
              className="object-contain"
            />
          </div>
     
          <button 
            onClick={() => setIsCollapsed(true)}
            className="p-1.5 rounded-lg text-neutral-700 hover:bg-neutral-50 transition-colors absolute right-2"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M9 3v18" />
              <path d="m16 15-3-3 3-3" />
            </svg>
          </button>
        </>
      ) : (
     
        <button 
          onClick={() => setIsCollapsed(false)}
          className="p-1.5 rounded-lg text-neutral-700 hover:bg-neutral-50 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M9 3v18" />
            <path d="m13 9 3 3-3 3" />
          </svg>
        </button>
      )}
    </div>
  );
}