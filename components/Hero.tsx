
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 lg:pt-24 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
          </span>
          Next-Gen Medical AI
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Precision Bone Fracture <br />
          <span className="text-blue-600">Detection in Seconds</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10">
          Upload your X-ray images for instant AI-driven analysis. BFD detects fractures, identifies injury types, and provides expert-level precautions and nutritional guidance.
        </p>
      </div>
    </section>
  );
};

export default Hero;
