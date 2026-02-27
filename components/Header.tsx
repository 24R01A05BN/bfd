
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 19V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14"/>
              <path d="M10 16v-2h4v2"/>
              <path d="M10 12v-2h4v2"/>
              <path d="M10 8V6h4v2"/>
            </svg>
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">BFD</span>
          <span className="hidden md:block text-sm font-medium text-slate-500 uppercase tracking-widest ml-2">Bone Fracture Detector</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How it works</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">About AI</a>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all">
            Get Started
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
