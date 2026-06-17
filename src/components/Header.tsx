import { useState } from 'react';
import { BookOpen, GraduationCap, Calendar, Calculator, ShieldAlert, HeartPulse, Bus, BadgePercent, Menu, X, Home } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openDrawer: () => void;
}

export default function Header({ activeTab, setActiveTab, openDrawer }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 w-full h-16 bg-white/90 backdrop-blur-md border-b border-[#ddc1b0]/40 shadow-sm z-50 transition-all duration-200">
      <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
        
        {/* Brand Identity / Logo */}
        <button 
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 text-left focus:outline-none focus:ring-[#f48120] rounded-lg p-1 transition-all cursor-pointer ml-1"
        >
          <div className="relative w-11 h-11 bg-[#ffeade] rounded-xl border border-[#f48120] shadow-sm flex flex-col items-center justify-center overflow-visible shrink-0 transition-transform hover:scale-105 active:scale-95">
            {/* Antennas */}
            <div className="absolute -top-1.5 left-[calc(50%-0.5px)] w-0.5 h-1.5 bg-[#f48120]"></div>
            <div className="absolute -top-2 left-[calc(50%-2px)] w-1 h-1 rounded-full bg-[#f48120] animate-ping"></div>
            
            {/* Face Plate */}
            <div className="w-8.5 h-6 bg-white border border-[#ddc1b0] rounded-md flex items-center justify-center gap-1 relative overflow-hidden">
              {/* Glowing blinks eyes */}
              <div className="w-1.5 h-1.5 rounded-full bg-[#f48120] animate-pulse flex items-center justify-center relative">
                <div className="w-0.5 h-0.5 rounded-full bg-white absolute top-0.5 left-0.5"></div>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#f48120] animate-pulse flex items-center justify-center relative">
                <div className="w-0.5 h-0.5 rounded-full bg-white absolute top-0.5 left-0.5"></div>
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-base md:text-lg text-[#f48120] tracking-tight leading-none">University of Layyah</span>
            <span className="flex items-center gap-1.5 text-[10px] md:text-[11px] font-mono font-bold text-[#227736] mt-0.5">
              <span className="w-2 h-2 rounded-full bg-[#227736] animate-pulse"></span>
              AI Assistant
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 h-full">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`relative h-full px-1 font-sans text-sm font-semibold transition-all cursor-pointer flex items-center after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:transition-transform after:duration-200 ${
              activeTab === 'dashboard'
                ? 'text-[#f48120] after:scale-x-100 after:bg-[#f48120]'
                : 'text-[#635d5e] hover:text-[#f48120] after:scale-x-0 after:bg-[#f48120]'
            }`}
          >
            UL Comapnion
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`relative h-full px-1 font-sans text-sm font-semibold transition-all cursor-pointer flex items-center after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:transition-transform after:duration-200 ${
              activeTab === 'chat'
                ? 'text-[#f48120] after:scale-x-100 after:bg-[#f48120]'
                : 'text-[#635d5e] hover:text-[#f48120] after:scale-x-0 after:bg-[#f48120]'
            }`}
          >
            Live Chat
          </button>

          <button
            onClick={() => setActiveTab('programs')}
            className={`relative h-full px-1 font-sans text-sm font-semibold transition-all cursor-pointer flex items-center after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:transition-transform after:duration-200 ${
              activeTab === 'programs'
                ? 'text-[#f48120] after:scale-x-100 after:bg-[#f48120]'
                : 'text-[#635d5e] hover:text-[#f48120] after:scale-x-0 after:bg-[#f48120]'
            }`}
          >
            BS Programs
          </button>

          <button
            onClick={() => setActiveTab('merit')}
            className={`relative h-full px-1 font-sans text-sm font-semibold transition-all cursor-pointer flex items-center after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:transition-transform after:duration-200 ${
              activeTab === 'merit'
                ? 'text-[#f48120] after:scale-x-100 after:bg-[#f48120]'
                : 'text-[#635d5e] hover:text-[#f48120] after:scale-x-0 after:bg-[#f48120]'
            }`}
          >
            Merit Calculator
          </button>

          <button
            onClick={() => setActiveTab('facilities')}
            className={`relative h-full px-1 font-sans text-sm font-semibold transition-all cursor-pointer flex items-center after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:transition-transform after:duration-200 ${
              activeTab === 'facilities'
                ? 'text-[#f48120] after:scale-x-100 after:bg-[#f48120]'
                : 'text-[#635d5e] hover:text-[#f48120] after:scale-x-0 after:bg-[#f48120]'
            }`}
          >
            Administration
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <button
          onClick={openDrawer}
          className="md:hidden p-2 text-[#f48120] hover:bg-[#fff1ea] rounded-full transition-colors cursor-pointer"
          aria-label="Toggle Navigation Drawer"
        >
          <Menu className="w-6 h-6" />
        </button>

      </div>
    </header>
  );
}
