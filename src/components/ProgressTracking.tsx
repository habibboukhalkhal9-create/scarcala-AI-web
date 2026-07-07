import React, { useState, useRef, useEffect } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { Camera, AlertCircle, Plus, BarChart3, Clock, ArrowRightLeft, Sparkles } from 'lucide-react';

interface AnalysisRecord {
  id: string;
  date: string;
  imageName: string;
  imageUrl: string;
  result?: {
    scarType: string;
    severity: string;
    height: string;
    colorVariation: string;
    pliability: string;
    surfaceArea: string;
  };
}

interface TrackingRecord {
  id: string;
  date: string;
  redness: number;
  thickness: number;
  elevation: number;
  pain?: number;
  itching?: number;
  rating: number;
  imageUrl?: string;
}

interface ProgressTrackingProps {
  analysisHistory: AnalysisRecord[];
  trackingHistory: TrackingRecord[];
  onAddTrackingRecord: (record: Omit<TrackingRecord, 'id' | 'date'>) => void;
}

export const ProgressTracking: React.FC<ProgressTrackingProps> = ({
  analysisHistory,
  trackingHistory,
  onAddTrackingRecord,
}) => {
  // Check if locked
  const isLocked = analysisHistory.length === 0;

  // Form State
  const [redness, setRedness] = useState(5);
  const [thickness, setThickness] = useState(2.0);
  const [elevation, setElevation] = useState(5);
  const [pain, setPain] = useState<number>(0);
  const [itching, setItching] = useState<number>(0);
  const [rating, setRating] = useState(5);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>('');

  // Slider State
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  // Before/After Image selection
  const [beforeImage, setBeforeImage] = useState<string>('');
  const [afterImage, setAfterImage] = useState<string>('');

  // Set default images when entries are available
  useEffect(() => {
    if (analysisHistory.length > 0) {
      setBeforeImage(analysisHistory[analysisHistory.length - 1].imageUrl);
      
      const trackingWithImages = trackingHistory.filter(h => h.imageUrl);
      if (trackingWithImages.length > 0) {
        setAfterImage(trackingWithImages[0].imageUrl || '');
      } else {
        setAfterImage(analysisHistory[0].imageUrl);
      }
    }
  }, [analysisHistory, trackingHistory]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTrackingRecord({
      redness,
      thickness,
      elevation,
      pain: pain > 0 ? pain : undefined,
      itching: itching > 0 ? itching : undefined,
      rating,
      imageUrl: uploadedImage || undefined,
    });
    // Reset image states only
    setUploadedImage(null);
    setImageName('');
  };

  // Slider events
  const handleSliderMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleSliderMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  // Compute Evolution summary based strictly on logged entries
  const getEvolutionSummary = () => {
    if (trackingHistory.length < 2) {
      return "Trend data requires at least two follow-up entries. Log your progress regularly to view clinical trends.";
    }
    
    // Sort oldest first to calculate trend
    const sortedHistory = [...trackingHistory].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const initial = sortedHistory[0];
    const latest = sortedHistory[sortedHistory.length - 1];

    const rednessDiff = latest.redness - initial.redness;
    const thicknessDiff = latest.thickness - initial.thickness;
    const ratingDiff = latest.rating - initial.rating;

    let summaryText = "";
    
    if (rednessDiff < 0) {
      summaryText += `Redness has decreased by ${Math.abs(rednessDiff)} points (${initial.redness} to ${latest.redness}). `;
    } else if (rednessDiff > 0) {
      summaryText += `Redness shows an increase of ${rednessDiff} points, indicating potential swelling or irritation. `;
    } else {
      summaryText += `Redness remains stable at ${latest.redness}/10. `;
    }

    if (thicknessDiff < 0) {
      summaryText += `Thickness has reduced by ${Math.abs(thicknessDiff).toFixed(1)} mm. `;
    } else if (thicknessDiff > 0) {
      summaryText += `Thickness expanded slightly by ${thicknessDiff.toFixed(1)} mm. `;
    } else {
      summaryText += `Thickness has settled at ${latest.thickness} mm. `;
    }

    if (ratingDiff > 0) {
      summaryText += `Patient healing satisfaction index has improved by ${ratingDiff} points (${initial.rating} to ${latest.rating}).`;
    } else if (ratingDiff < 0) {
      summaryText += `Patient self-rating shifted down by ${Math.abs(ratingDiff)} points.`;
    }

    return summaryText;
  };

  if (isLocked) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Scar Progress <span className="text-orange-500">Tracking</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monitor the physical maturation and healing curves of your scar tissue over time.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center p-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 text-center min-h-[400px]">
          <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-orange-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Progress Tracker Locked</h3>
          <p className="text-sm text-slate-400 max-w-md mt-2">
            Please run an AI analysis first. Once your initial scar parameters are captured by the backend, progress tracking will unlock.
          </p>
        </div>
      </div>
    );
  }

  // Prep Chart Data (Oldest First)
  const chartData = [...trackingHistory]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(item => ({
      date: new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      Redness: item.redness,
      Thickness: item.thickness,
      Elevation: item.elevation,
      SelfRating: item.rating,
    }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Scar Progress <span className="text-orange-500">Tracking</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Add follow-up logs and view the structural regression charts generated strictly from your entries.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Column: Form & Before/After */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* Form */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Plus className="w-5 h-5 text-orange-500" />
              Add Progress Log
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  <span>Redness Index</span>
                  <span className="text-orange-500 font-bold">{redness}/10</span>
                </label>
                <input 
                  type="range" min="1" max="10" 
                  value={redness} 
                  onChange={(e) => setRedness(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  <span>Scar Elevation</span>
                  <span className="text-orange-500 font-bold">{elevation}/10</span>
                </label>
                <input 
                  type="range" min="1" max="10" 
                  value={elevation} 
                  onChange={(e) => setElevation(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Thickness (mm)
                  </label>
                  <input 
                    type="number" step="0.1" min="0.1" max="25"
                    value={thickness}
                    onChange={(e) => setThickness(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Self-Rating (1-10)
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500 text-sm"
                  >
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Pain (1-10, opt)
                  </label>
                  <select
                    value={pain}
                    onChange={(e) => setPain(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500 text-sm"
                  >
                    <option value={0}>None</option>
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Itching (1-10, opt)
                  </label>
                  <select
                    value={itching}
                    onChange={(e) => setItching(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500 text-sm"
                  >
                    <option value={0}>None</option>
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Follow-up Photo (Optional)
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-xs font-medium text-slate-700 dark:text-slate-300">
                    <Camera className="w-4 h-4 text-slate-500" />
                    Select Image
                    <input 
                      type="file" accept="image/*" 
                      onChange={handleImageChange}
                      className="hidden" 
                    />
                  </label>
                  <span className="text-xs text-slate-400 truncate max-w-[150px]">
                    {imageName || 'No file selected'}
                  </span>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 mt-2"
              >
                Log Entry
              </button>
            </form>
          </div>

          {/* Interactive Before/After Slider */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
              <ArrowRightLeft className="w-5 h-5 text-orange-500" />
              Before / After Slider
            </h2>
            <p className="text-xs text-slate-400 mb-4">
              Drag the orange slider handle horizontally to view tissue evolution side-by-side.
            </p>

            {beforeImage && afterImage ? (
              <div 
                ref={sliderRef}
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
                onMouseDown={handleMouseDown}
                onTouchStart={handleMouseDown}
                className="slider-container relative w-full aspect-square rounded-xl overflow-hidden cursor-ew-resize bg-slate-100 dark:bg-slate-800"
              >
                {/* Before Image (Left/Background) */}
                <img 
                  src={beforeImage} 
                  alt="Before Scar" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* After Image (Right/Foreground Clipped) */}
                <div 
                  className="absolute inset-y-0 right-0 overflow-hidden"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <img 
                    src={afterImage} 
                    alt="After Scar" 
                    className="absolute inset-y-0 right-0 w-full h-full object-cover max-w-none"
                    style={{ width: sliderRef.current?.getBoundingClientRect().width || '300px' }}
                  />
                </div>

                {/* Slider Handle Line */}
                <div 
                  className="slider-handle"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="slider-button">
                    <ArrowRightLeft className="w-4 h-4" />
                  </div>
                </div>

                {/* Overlay Text */}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 text-[10px] text-white font-bold pointer-events-none uppercase tracking-wide">
                  Before
                </div>
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/60 text-[10px] text-white font-bold pointer-events-none uppercase tracking-wide">
                  Latest
                </div>
              </div>
            ) : (
              <div className="aspect-square flex items-center justify-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 text-xs text-center p-4">
                Before/after slider will activate when you upload a follow-up photo in your logs.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Chart & Logs */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* AI Evolution Summary */}
          <div className="p-5 rounded-2xl bg-orange-500/5 dark:bg-orange-500/10 border border-orange-500/20 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">Scar Evolution Summary</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                {getEvolutionSummary()}
              </p>
            </div>
          </div>

          {/* Charts */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-orange-500" />
              Healing Regression Curves
            </h2>

            {chartData.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
                Curves will render after you submit at least one progress log.
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                    <YAxis domain={[0, 10]} stroke="#94a3b8" fontSize={11} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(30, 41, 59, 0.95)',
                        border: 'none',
                        borderRadius: '12px',
                        color: '#f8fafc'
                      }} 
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                    <Line 
                      type="monotone" 
                      dataKey="Redness" 
                      stroke="#F97316" 
                      strokeWidth={3}
                      activeDot={{ r: 8 }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="Elevation" 
                      stroke="#F59E0B" 
                      strokeWidth={2}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="SelfRating" 
                      name="Self Healing Rating"
                      stroke="#10B981" 
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Historical Logs List */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-orange-500" />
              History Logs Timeline
            </h2>

            {trackingHistory.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                No history entries recorded yet.
              </div>
            ) : (
              <div className="space-y-4">
                {trackingHistory.map((item, index) => (
                  <div 
                    key={item.id}
                    className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex gap-4">
                      {item.imageUrl && (
                        <img 
                          src={item.imageUrl} 
                          alt="Log Thumbnail" 
                          className="w-12 h-12 rounded-lg object-cover border border-slate-200 dark:border-slate-800"
                        />
                      )}
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                          Log #{trackingHistory.length - index}
                        </h4>
                        <p className="text-xs text-slate-400">
                          Recorded on {new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>Redness: <strong className="text-slate-700 dark:text-slate-300">{item.redness}/10</strong></span>
                          <span>Elevation: <strong className="text-slate-700 dark:text-slate-300">{item.elevation}/10</strong></span>
                          <span>Thickness: <strong className="text-slate-700 dark:text-slate-300">{item.thickness} mm</strong></span>
                          {item.pain !== undefined && <span>Pain: <strong className="text-slate-700 dark:text-slate-300">{item.pain}/10</strong></span>}
                          {item.itching !== undefined && <span>Itching: <strong className="text-slate-700 dark:text-slate-300">{item.itching}/10</strong></span>}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">Self Healing Score:</span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold text-xs bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400">
                        {item.rating}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
