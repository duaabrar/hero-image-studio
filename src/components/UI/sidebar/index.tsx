"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FolderOpen, 
  MessageSquare, 
  Image as ImageIcon, 
  Video, 
  FileText, 
  Wind, 
  Gift, 
  Shirt,
  Menu,
  X 
} from "lucide-react";

import { SidebarHeader } from "./components/sidebar-header";
import { SidebarNavItem } from "./components/sidebar-nav-item";
import { SidebarToggleMenu } from "./components/sidebar-toggle-menu";
import { SidebarFooter } from "./components/sidebar-footer";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false); 
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <>
   
      <button
        onClick={() => setIsMobileOpen(true)}
        className="min-[620px]:hidden fixed top-4 left-4 z-40 p-2.5 bg-white border border-neutral-200 rounded-xl shadow-sm text-neutral-600 hover:bg-neutral-50 transition-colors"
      >
        <Menu size={20} />
      </button>

     
      {isMobileOpen && (
        <div 
          className="min-[620px]:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsMobileOpen(false)} 
        />
      )}

     
      <div 
        className={`
          // Layout & Positioning
          fixed inset-y-0 left-0 z-50 flex flex-col h-screen bg-white border-r border-neutral-100 pt-5 pb-5 
          transition-all duration-300 ease-in-out select-none shrink-0

          // Desktop Behaviors (lg breakdown pr behavior normal ho jayega)
          min-[620px]:relative min-[620px]:translate-x-0
         ${isCollapsed ? "min-[620px]:w-[76px]" : "min-[620px]:w-[250px]"}

          // Mobile Behaviors (Choti screens pr shift aur slide-in hoga)
          w-[260px] 
          ${isMobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0"}
        `}
      >
       
        <button 
          onClick={() => setIsMobileOpen(false)}
          className="block min-[620px]:hidden absolute top-5 right-4 p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg transition-colors"
        >
          <X size={18} />
        </button>
   
        <SidebarHeader isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

        <div className="flex-1 px-3 space-y-6 overflow-y-auto overflow-x-hidden custom-scrollbar">
          
          <div className="space-y-1">
            <SidebarNavItem href="/" icon={LayoutDashboard} label="Dashboard" isCollapsed={isCollapsed} isActive={isActive("/dashboard")} />
            <SidebarNavItem href="/projects" icon={FolderOpen} label="Projects" isCollapsed={isCollapsed} isActive={isActive("/projects")} />
          </div>

          <div className="space-y-1">
       
            {(!isCollapsed || isMobileOpen) && (
              <p className="px-3 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2.5">
                AI Tools
              </p>
            )}

            <SidebarNavItem href="/ai-chat" icon={MessageSquare} label="AI Chat" isCollapsed={isCollapsed} isActive={isActive("/ai-chat")} />

            <SidebarToggleMenu 
              icon={ImageIcon} 
              label="Image Generation" 
              isCollapsed={isCollapsed} 
              setIsCollapsed={setIsCollapsed}
              subItems={[
                { href: "/hero-images", label: "Hero Images" },
                { href: "/image-generation/hyper-realistic", label: "Hyper Realistic Images" },
                { href: "/image-generation/persuasive", label: "Persuasive Images" },
                { href: "/image-generation/scroll-stopping", label: "Scroll Stopping Ads" },
                { href: "/image-generation/logo-maker", label: "Logo Maker" },
                { href: "/image-generation/wizard", label: "Image Wizard" },
                { href: "/image-generation/editor", label: "AI Image Editor" },
              ]} 
            />

            <SidebarNavItem href="/video-generation" icon={Video} label="Video Generation" isCollapsed={isCollapsed} isActive={isActive("/video-generation")} />
            <SidebarNavItem href="/ad-copy" icon={FileText} label="Ad Copy Generation" isCollapsed={isCollapsed} isActive={isActive("/ad-copy")} />
            <SidebarNavItem href="/funnel" icon={Wind} label="Funnel Generation" isCollapsed={isCollapsed} isActive={isActive("/funnel")} />
            <SidebarNavItem href="/offer-generation" icon={Gift} label="Offer Generation" isCollapsed={isCollapsed} isActive={isActive("/offer-generation")} />
            
            <SidebarNavItem href="/virtual-try-on" icon={Shirt} label="Virtual Try On" isCollapsed={isCollapsed} isActive={isActive("/virtual-try-on")} />
          </div>
        </div>

        <SidebarFooter isCollapsed={isCollapsed} />
      </div>
    </>
  );
}