import React from 'react';
import { LayoutDashboard, History, Settings, LogOut, UserCircle } from 'lucide-react';
import { Page } from '../types';
import { cn } from '../lib/utils';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange, onLogout }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#0a0e1a]/60 backdrop-blur-xl border-b border-sky-400/10 shadow-[0_0_30px_rgba(125,211,252,0.05)]">
      <div className="flex items-center gap-8">
        <div className="text-xl font-semibold tracking-tighter text-sky-300">Glacier Code</div>
        <div className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id as Page)}
              className={cn(
                "flex items-center gap-2 transition-colors pb-1 border-b-2",
                currentPage === item.id 
                  ? "text-sky-300 border-sky-300" 
                  : "text-slate-400 border-transparent hover:text-sky-100"
              )}
            >
              <item.icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:bg-sky-400/10 transition-all rounded-lg">
          <Settings size={20} />
        </button>
        <button className="p-2 text-slate-400 hover:bg-sky-400/10 transition-all rounded-lg">
          <UserCircle size={20} />
        </button>
        <button 
          onClick={onLogout}
          className="p-2 text-slate-400 hover:text-error hover:bg-error/10 transition-all rounded-lg"
        >
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
};
