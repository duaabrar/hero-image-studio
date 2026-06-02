import React from "react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface SidebarNavItemProps {
  href: string;
  icon: LucideIcon;
  label: string;
  isCollapsed: boolean;
  isActive: boolean;
}

export const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
  href,
  icon: Icon,
  label,
  isCollapsed,
  isActive,
}) => {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 
        ${isActive 
          ? "bg-[#F4F9FF] text-[#1786F9] font-semibold" 
          : "text-[#000000] hover:bg-neutral-50/80"
        }`}
    >
      <Icon size={18} className={`shrink-0 ${isActive ? "text-[#1786F9]" : "text-[#000000]"}`} />
      {!isCollapsed && <span className="truncate">{label}</span>}
    </Link>
  );
}