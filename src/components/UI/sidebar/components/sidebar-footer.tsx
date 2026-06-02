import React from "react";

interface SidebarFooterProps {
  isCollapsed: boolean;
}

export const SidebarFooter: React.FC<SidebarFooterProps> = ({ isCollapsed }) => {
  return (
    <div className="px-3 mt-auto">
      {isCollapsed ? (
 
        <button className="w-full flex items-center justify-center h-10 bg-[#15191E] text-[#FFFFFF] rounded-xl hover:bg-black transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
            <path d="M3 20h18" />
          </svg>
        </button>
      ) : (
     
        <div 
          className="p-4 bg-[#15191E] rounded-lg relative overflow-hidden shadow-sm"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 100 100'%3E%3Cpolygon points='0,0 50,40 20,80' fill='%231f262f' opacity='0.4'/%3E%3Cpolygon points='50,40 100,20 80,70' fill='%232a333f' opacity='0.3'/%3E%3Cpolygon points='20,80 80,70 100,100' fill='%231a2027' opacity='0.5'/%3E%3C/svg%3E")`,
            backgroundSize: "cover"
          }}
        >
          <div className="relative z-10">
            <p className="text-white text-[13px] font-medium leading-snug tracking-wide">
              Upgrade now to unlock more premium features.
            </p>
            <button className="w-full mt-3.5 bg-[#1786F9] hover:bg-blue-600 text-white font-semibold py-2 rounded-lg text-xs transition-colors shadow-sm">
              Upgrade Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};