import React, { useState } from 'react';
import { User, Shield, Moon, Sun, AlertTriangle, Download, Trash2, Sliders, Check } from 'lucide-react';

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

interface UserProfileProps {
  analysisHistory: AnalysisRecord[];
  trackingHistory: TrackingRecord[];
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  mockOffline: boolean;
  onToggleMockOffline: () => void;
  onClearHistory: () => void;
  userName: string;
  onNameChange: (name: string) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  analysisHistory,
  trackingHistory,
  isDarkMode,
  onToggleDarkMode,
  mockOffline,
  onToggleMockOffline,
  onClearHistory,
  userName,
  onNameChange,
}) => {
  const [role] = useState('Administrator');
  const [email, setEmail] = useState('admin@scarcala-research.org');
  const [skinType, setSkinType] = useState('Type III (Fitzpatrick Scale)');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(
      JSON.stringify({ profile: { name: userName || 'Admin', role, email, skinType }, analyses: analysisHistory, progress: trackingHistory }, null, 2)
    );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `scarcala_clinical_export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          User <span className="text-orange-500">Profile</span>
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Manage your research profile, view medical logs, and configure system environment settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Edit Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-orange-500" />
              Personal Info
            </h2>
            
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <input 
                  type="text" 
                  value={userName} 
                  onChange={(e) => onNameChange(e.target.value)}
                  placeholder="Admin"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Role
                </label>
                <input 
                  type="text" 
                  value={role} 
                  readOnly
                  disabled
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 focus:outline-none cursor-not-allowed transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Skin Classification
                </label>
                <select 
                  value={skinType} 
                  onChange={(e) => setSkinType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-orange-500 transition-colors"
                >
                  <option>Type I (Fitzpatrick Scale)</option>
                  <option>Type II (Fitzpatrick Scale)</option>
                  <option>Type III (Fitzpatrick Scale)</option>
                  <option>Type IV (Fitzpatrick Scale)</option>
                  <option>Type V (Fitzpatrick Scale)</option>
                  <option>Type VI (Fitzpatrick Scale)</option>
                </select>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4" />
                    Changes Saved!
                  </>
                ) : 'Save Changes'}
              </button>
            </form>
          </div>

          {/* Account and Demo Controls */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Sliders className="w-5 h-5 text-orange-500" />
              Settings
            </h2>

            <div className="space-y-4">
              {/* Dark/Light mode toggle */}
              <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200">Dark Mode</h4>
                  <p className="text-xs text-slate-400">Toggle light/dark appearance.</p>
                </div>
                <button 
                  onClick={onToggleDarkMode}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  {isDarkMode ? <Sun className="w-4 h-4 text-orange-500" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>

              {/* Offline / Connectivity Mode Switch */}
              <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <div className="pr-4">
                  <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200">AI Service Connectivity</h4>
                  <p className="text-xs text-slate-400">Simulate backend server disconnections to test empty and offline states.</p>
                </div>
                <button
                  onClick={onToggleMockOffline}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${mockOffline ? 'bg-rose-500' : 'bg-green-500'}`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${mockOffline ? 'translate-x-5' : 'translate-x-0'}`}
                  />
                </button>
              </div>

              {/* Data Actions */}
              <div className="pt-2 space-y-2">
                <button 
                  onClick={handleExportData}
                  className="w-full flex items-center justify-between text-sm py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Download className="w-4 h-4" /> Export Research Logs
                  </span>
                  <span className="text-xs text-slate-400">JSON</span>
                </button>

                <button 
                  onClick={onClearHistory}
                  disabled={analysisHistory.length === 0 && trackingHistory.length === 0}
                  className="w-full flex items-center justify-between text-sm py-2 px-3 rounded-lg border border-rose-200/40 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Trash2 className="w-4 h-4" /> Reset Local Logs
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: History Logs */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Analysis History */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-orange-500" />
              AI Analysis History
            </h2>

            {analysisHistory.length === 0 ? (
              <div className="text-center py-12 px-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  No analyses yet. Upload your first scar image to begin your AI assessment.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Image Name</th>
                      <th className="py-3 px-4">Scar Category</th>
                      <th className="py-3 px-4">Severity</th>
                      <th className="py-3 px-4 text-right">AI Accuracy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analysisHistory.map((item) => (
                      <tr key={item.id} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                        <td className="py-3 px-4 font-medium text-slate-600 dark:text-slate-300">
                          {new Date(item.date).toLocaleDateString(undefined, {
                            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                          })}
                        </td>
                        <td className="py-3 px-4 text-slate-500 truncate max-w-[150px]">
                          {item.imageName}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400">
                            {item.result?.scarType || 'Evaluating'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                          {item.result?.severity || 'N/A'}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-slate-500">
                          79%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Tracking History */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Follow-up Tracking History
            </h2>

            {trackingHistory.length === 0 ? (
              <div className="text-center py-12 px-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  No tracking logs. Access the progress section after your first AI analysis to record scar updates.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Redness</th>
                      <th className="py-3 px-4">Thickness</th>
                      <th className="py-3 px-4">Elevation</th>
                      <th className="py-3 px-4">Self-Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trackingHistory.map((item) => (
                      <tr key={item.id} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                        <td className="py-3 px-4 font-medium text-slate-600 dark:text-slate-300">
                          {new Date(item.date).toLocaleDateString(undefined, {
                            month: 'short', day: 'numeric'
                          })}
                        </td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                          <span className="font-semibold text-orange-600 dark:text-orange-400">{item.redness}</span>/10
                        </td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                          {item.thickness} mm
                        </td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                          {item.elevation}/10
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                            {item.rating}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
