import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, CheckCircle, RefreshCw, AlertTriangle, ShieldCheck } from 'lucide-react';

interface AnalysisResult {
  accuracy: number;
  scarType: string;
  severity: string;
  height: string;
  colorVariation: string;
  pliability: string;
  surfaceArea: string;
  recommendedRoutine: string;
  analysisDate: string;
  recommendations: string[];
}

interface AIAnalysisProps {
  mockOffline: boolean;
  onAnalysisSuccess: (imageUrl: string, imageName: string, result: AnalysisResult) => void;
}

export const AIAnalysis: React.FC<AIAnalysisProps> = ({ mockOffline, onAnalysisSuccess }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  
  // Loading State
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // Result States
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorState, setErrorState] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        processFile(file);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target?.result as string);
    };
    reader.readAsDataURL(file);
    // Reset previous results/errors on new file selection
    setResult(null);
    setErrorState(null);
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleAnalyze = async () => {
    if (!imagePreview || !imageFile) return;

    setLoading(true);
    setErrorState(null);
    setResult(null);

    // Simulated stepped loader strings
    const steps = [
      "Uploading dermatological scan...",
      "Segmenting lesion boundaries...",
      "Measuring pigmentation and erythema...",
      "Calculating scar tissue volume...",
      "Finalizing diagnostics report..."
    ];

    // Stepped loader interval
    setLoadingStep(0);
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 400);

    try {
      // Perform mock API fetch
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Mock-Offline': mockOffline.toString() // pass offline simulation flag
        },
        body: JSON.stringify({ imageName: imageFile.name })
      });

      if (!response.ok) {
        throw new Error("Server disconnected");
      }

      const data = await response.json();
      
      clearInterval(interval);
      setResult(data);
      
      // Save to parent history log
      onAnalysisSuccess(imagePreview, imageFile.name, data);
    } catch (err) {
      clearInterval(interval);
      setErrorState("AI backend is not connected. Please connect the ScarCala AI service to perform the analysis.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImageFile(null);
    setImagePreview(null);
    setResult(null);
    setErrorState(null);
  };

  const stepsText = [
    "Uploading dermatological scan...",
    "Segmenting lesion boundaries...",
    "Measuring pigmentation and erythema...",
    "Calculating scar tissue volume...",
    "Finalizing diagnostics report..."
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            AI Scar <span className="text-orange-500">Analysis</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Perform clinical-grade evaluations of scar boundaries, thickness, and color variation.
          </p>
        </div>

        {/* Validation Accuracy Card */}
        <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center gap-3 shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] uppercase font-bold text-slate-400">Validated Model Metric</span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">AI Accuracy: 79%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Left Side: Upload & Action */}
        <div className="space-y-6">
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4">Upload Dermatological Photo</h2>
            
            {/* Drag Zone */}
            {!imagePreview ? (
              <div 
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`relative w-full border-2 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center gap-3 transition-colors ${dragActive ? 'border-orange-500 bg-orange-500/5' : 'border-slate-200 dark:border-slate-800 hover:border-orange-500/50'}`}
              >
                <input 
                  ref={fileInputRef}
                  type="file" 
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden" 
                />
                
                <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800/60 flex items-center justify-center border border-slate-100 dark:border-slate-800/80">
                  <UploadCloud className="w-6 h-6 text-slate-400" />
                </div>
                
                <div className="text-sm">
                  <span className="font-semibold text-orange-500 cursor-pointer hover:underline" onClick={onButtonClick}>
                    Choose Image
                  </span>
                  <span className="text-slate-400"> or drag and drop here</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Supports JPG, PNG, or HEIC format. Maximum file size: 10MB.
                </p>
              </div>
            ) : (
              // Selected image preview
              <div className="space-y-4">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                  <img 
                    src={imagePreview} 
                    alt="Scan Preview" 
                    className="w-full h-full object-cover"
                  />
                  {loading && (
                    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center text-white space-y-4">
                      <RefreshCw className="w-8 h-8 text-orange-500 animate-spin" />
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-orange-500">{stepsText[loadingStep]}</h4>
                        <p className="text-xs text-slate-400">Scanning dermal layers in progress...</p>
                      </div>
                      
                      {/* Linear progress bar */}
                      <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-orange-500 transition-all duration-300 ease-out"
                          style={{ width: `${((loadingStep + 1) / stepsText.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {!loading && (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleAnalyze}
                      className="flex-1 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold transition-all shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
                    >
                      Analyze Dermal Layer
                    </button>
                    <button
                      onClick={handleReset}
                      className="py-2.5 px-4 border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-semibold text-sm transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dermal Guidelines notice */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex gap-3">
            <ImageIcon className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong className="block text-slate-700 dark:text-slate-300 mb-0.5">Capture Recommendations:</strong>
              For optimal detection accuracy, ensure the photo is captured under bright, indirect daylight, with perpendicular camera angles and macro focus distance (approx. 10cm).
            </div>
          </div>
        </div>

        {/* Right Side: Results or Empty State */}
        <div className="space-y-6">
          
          {/* Default Initial Empty State */}
          {!result && !errorState && !loading && (
            <div className="p-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 text-center flex flex-col items-center justify-center min-h-[350px]">
              <UploadCloud className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-3" />
              <h3 className="font-bold text-slate-700 dark:text-slate-300 text-base">Awaiting Upload</h3>
              <p className="text-xs text-slate-400 max-w-xs mt-1">
                Upload a clear close-up image of the scar tissue and click "Analyze Dermal Layer" to query the medical AI neural net.
              </p>
            </div>
          )}

          {/* Loading Placeholder */}
          {loading && !result && !errorState && (
            <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center flex flex-col items-center justify-center min-h-[350px] space-y-3">
              <RefreshCw className="w-10 h-10 text-orange-500 animate-spin" />
              <h3 className="font-bold text-slate-700 dark:text-slate-300">Processing Dermal Scan</h3>
              <p className="text-xs text-slate-400 max-w-xs">
                AI algorithm is evaluating color profiles and surface characteristics. Please do not close the window.
              </p>
            </div>
          )}

          {/* Offline / Error state */}
          {errorState && (
            <div className="p-8 rounded-2xl border border-rose-500/20 bg-rose-500/5 text-center flex flex-col items-center justify-center min-h-[350px] space-y-4">
              <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-950/40 flex items-center justify-center text-rose-500">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-rose-600 dark:text-rose-400 text-base">Connection Failure</h3>
              <p className="text-xs text-rose-500/80 max-w-sm leading-relaxed">
                {errorState}
              </p>
              <button 
                onClick={handleAnalyze}
                className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold rounded-lg shadow-md shadow-rose-500/25 transition-colors"
              >
                Retry Request
              </button>
            </div>
          )}

          {/* Success Diagnostic Report */}
          {result && (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 animate-slide-in">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80">
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Dermal Diagnostic Report
                </h3>
                <span className="text-[10px] text-slate-400 font-medium">
                  {new Date(result.analysisDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Scar Category</span>
                  <span className="text-sm font-extrabold text-orange-600 dark:text-orange-400 mt-0.5 block">{result.scarType}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Severity Profile</span>
                  <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-0.5 block">{result.severity}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Approx. Height</span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5 block">{result.height}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Estimated Surface</span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5 block">{result.surfaceArea}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Color Variation</span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5 block">{result.colorVariation}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Tissue Pliability</span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5 block">{result.pliability}</span>
                </div>
              </div>

              {/* Recommendations Snip */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clinical Guidance Summary</h4>
                <ul className="space-y-1.5">
                  {result.recommendations.slice(0, 3).map((rec, i) => (
                    <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex gap-2">
                      <span className="text-orange-500 font-bold">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
