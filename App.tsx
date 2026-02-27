
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FileUploader from './components/FileUploader';
import AnalysisResult from './components/AnalysisResult';
import Loader from './components/Loader';
import { AppState, AnalysisResult as AnalysisResultType } from './types';
import { analyzeXray } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResultType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageAnalysis = useCallback(async (base64: string) => {
    setSelectedImage(base64);
    setAppState(AppState.ANALYZING);
    setError(null);

    try {
      const result = await analyzeXray(base64);
      setAnalysisResult(result);
      setAppState(AppState.RESULT);
    } catch (err) {
      console.error(err);
      setError("We encountered an error analyzing your X-ray. Please ensure the image is clear and try again.");
      setAppState(AppState.ERROR);
    }
  }, []);

  const reset = () => {
    setAppState(AppState.IDLE);
    setSelectedImage(null);
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {(appState === AppState.IDLE || appState === AppState.ERROR) && (
          <>
            <Hero />
            <FileUploader 
              onImageSelected={handleImageAnalysis} 
              isLoading={appState === AppState.ANALYZING} 
            />
            
            {error && (
              <div className="max-w-xl mx-auto px-4 mb-12">
                <div className="bg-red-50 border border-red-200 p-6 rounded-2xl flex gap-4">
                  <div className="bg-red-100 p-2 rounded-full h-fit">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-900">Analysis Failed</h4>
                    <p className="text-sm text-red-700 mt-1">{error}</p>
                    <button 
                      onClick={reset}
                      className="mt-3 text-sm font-bold text-red-600 underline hover:text-red-800"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              </div>
            )}

            <section className="max-w-7xl mx-auto px-4 pb-20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 font-bold text-xl">1</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Upload Scan</h3>
                  <p className="text-slate-500 leading-relaxed">Securely upload any medical imaging scan (DICOM, JPEG, PNG). Your data is processed in real-time.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 font-bold text-xl">2</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">AI Detection</h3>
                  <p className="text-slate-500 leading-relaxed">Our Gemini-powered engine scans for hairline fractures, breaks, and structural abnormalities with high precision.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 font-bold text-xl">3</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Action Plan</h3>
                  <p className="text-slate-500 leading-relaxed">Get immediate precautions and a tailored nutritional plan to accelerate your bone healing process.</p>
                </div>
              </div>
            </section>
          </>
        )}

        {appState === AppState.ANALYZING && <Loader />}

        {appState === AppState.RESULT && analysisResult && selectedImage && (
          <AnalysisResult 
            result={analysisResult} 
            image={selectedImage} 
            onReset={reset}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 p-1.5 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 19V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14"/>
              </svg>
            </div>
            <span className="text-xl font-black text-slate-900 uppercase tracking-tighter">BFD</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">Terms</a>
            <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">Privacy</a>
            <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900">Security</a>
          </div>
          <p className="text-sm text-slate-400 font-medium">© 2025 Bone Fracture Detector. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
