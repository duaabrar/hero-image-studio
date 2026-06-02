'use client';

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, ChevronRight, LucideIcon } from "lucide-react";

interface SubItem {
  href: string;
  label: string;
}

interface SidebarToggleMenuProps {
  icon: LucideIcon;
  label: string;
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
  subItems: SubItem[];
}

export const SidebarToggleMenu: React.FC<SidebarToggleMenuProps> = ({
  icon: Icon,
  label,
  isCollapsed,
  setIsCollapsed,
  subItems,
}) => {
  const pathname = usePathname();
  const router = useRouter();

  
  const hasActiveChild = subItems.some((item) => pathname === item.href);

 
  const [isOpen, setIsOpen] = useState(hasActiveChild);

  const handleToggle = () => {
    if (isCollapsed) {
      setIsCollapsed(false);
      setIsOpen(true);
    } else {
      setIsOpen(!isOpen);
    }
  };

  
  const handleNavigation = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    router.push(href);
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleToggle}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all text-[#000000] 
          ${hasActiveChild && !isCollapsed ? "text-neutral-900 font-semibold" : ""}`}
      >
        <div className="flex items-center gap-3">
          <Icon size={18} className={`shrink-0 ${hasActiveChild ? "text-[#1786F9]" : "text-[#000000]"}`} />
          {!isCollapsed && <span>{label}</span>}
        </div>
        {!isCollapsed && (
          isOpen ? <ChevronDown size={14} className="text-neutral-400" /> : <ChevronRight size={14} className="text-neutral-400" />
        )}
      </button>

      {isOpen && !isCollapsed && (
        <div className="mt-0.5 space-y-0.5 pl-9 pr-1">
          {subItems.map((item, index) => {
            const isItemActive = pathname === item.href;

            return (
              <button
                key={index}
                type="button"
                onClick={(e) => handleNavigation(e, item.href)}
                className={`w-full text-left block px-3 py-2 text-[14px] font-medium rounded-xl transition-all duration-200
                  ${isItemActive 
                    ? "bg-[#F4F9FF] text-[#1786F9] font-semibold" 
                    : "text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50/50"}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};