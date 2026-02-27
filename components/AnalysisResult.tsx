
import React from 'react';
import { AnalysisResult as AnalysisResultType } from '../types';

interface Props {
  result: AnalysisResultType;
  image: string;
  onReset: () => void;
}

const AnalysisResult: React.FC<Props> = ({ result, image, onReset }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Image Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-6">
            <div className="bg-white rounded-3xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Original Scan</h3>
              <img 
                src={image} 
                alt="X-ray Analysis" 
                className="w-full rounded-2xl aspect-[4/5] object-cover grayscale"
              />
            </div>
            
            <button 
              onClick={onReset}
              className="w-full py-4 bg-slate-100 text-slate-900 font-bold rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Upload New Scan
            </button>
          </div>
        </div>

        {/* Right Column: Findings */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Main Status */}
          <div className={`p-8 rounded-3xl border-2 ${result.fractureDetected ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${result.fractureDetected ? 'bg-red-600 text-white' : 'bg-green-600 text-white'}`}>
                  {result.fractureDetected ? 'Fracture Detected' : 'No Fracture Detected'}
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 mt-4 leading-tight">
                  {result.diagnosis}
                </h2>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase">AI Confidence</p>
                <p className="text-2xl font-black text-slate-900">{(result.confidence * 100).toFixed(0)}%</p>
              </div>
            </div>
            <p className="text-slate-700 leading-relaxed text-lg">
              {result.details}
            </p>
          </div>

          {/* Precautions */}
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-amber-100 p-2.5 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Recommended Precautions</h3>
            </div>
            <ul className="space-y-4">
              {result.precautions.map((p, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-slate-600 font-medium leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nutrition */}
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-emerald-100 p-2.5 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="m4.93 4.93 14.14 14.14"/><path d="M2 12h20"/><path d="m19.07 4.93-14.14 14.14"/></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Recovery Nutrition Guide</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.nutrition.map((item, idx) => (
                <div key={idx} className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 hover:scale-[1.02] transition-transform">
                  <p className="font-bold text-emerald-900 mb-1">{item.item}</p>
                  <p className="text-sm text-emerald-700 font-medium leading-snug">{item.benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 p-8 rounded-3xl text-white">
            <h4 className="text-xl font-bold mb-2">Medical Disclaimer</h4>
            <p className="text-blue-100 text-sm opacity-90 leading-relaxed">
              BFD's AI analysis is a diagnostic aid and not a replacement for professional medical evaluation. 
              Please share these findings with a licensed radiologist or orthopedic surgeon for a final diagnosis 
              and treatment plan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
