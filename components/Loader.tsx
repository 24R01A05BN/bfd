
import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "Preprocessing X-ray pixels...",
  "Applying medical vision models...",
  "Detecting bone structural anomalies...",
  "Running fracture classification...",
  "Generating recovery recommendations...",
  "Finalizing analysis report..."
];

const Loader: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-white/90 backdrop-blur-xl flex flex-col items-center justify-center px-4">
      <div className="relative w-24 h-24 mb-10">
        <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse">
            <path d="M5 19V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14"/>
            <path d="M10 16v-2h4v2"/>
            <path d="M10 12v-2h4v2"/>
          </svg>
        </div>
      </div>
      
      <div className="text-center">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Analyzing Scan</h2>
        <p className="text-slate-500 font-medium h-6">{MESSAGES[index]}</p>
      </div>

      <div className="mt-16 w-full max-w-xs h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-blue-600 animate-[loading_15s_ease-in-out_infinite]"></div>
      </div>
      
      <style>{`
        @keyframes loading {
          0% { width: 0%; }
          50% { width: 85%; }
          100% { width: 95%; }
        }
      `}</style>
    </div>
  );
};

export default Loader;
