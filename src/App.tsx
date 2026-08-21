import React, { useState, useEffect } from 'react';
import { ShieldAlert, BookOpen, TrendingUp, MapPin, User, Sun, Moon, Link, Link2Off } from 'lucide-react';
import { AIAnalysis } from './components/AIAnalysis';
import { SkinCareAdvice } from './components/SkinCareAdvice';
import { ProgressTracking } from './components/ProgressTracking';
import { DermatologistLocator } from './components/DermatologistLocator';
import { UserProfile } from './components/UserProfile';
import { Footer } from './components/Footer';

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

interface AnalysisRecord {
  id: string;
  date: string;
  imageName: string;
  imageUrl: string;
  result?: AnalysisResult;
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

const App: React.FC = () => {
  // Global Navigation
  const [activeTab, setActiveTab] = useState<'analysis' | 'advice' | 'tracking' | 'locator' | 'profile'>('analysis');
  
  // Theme Configuration
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // default dark mode for premium look
  
  // Global Data Logs (Strictly start empty!)
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisRecord[]>([]);
  const [trackingHistory, setTrackingHistory] = useState<TrackingRecord[]>([]);
  
  // Connectivity Simulation Configuration
  const [mockOffline, setMockOffline] = useState<boolean>(false);

  // Profile State (Default is 'Admin', resets on refresh)
  const [userName, setUserName] = useState<string>('Admin');

  // Helper to compute initials dynamically
  const getInitials = (nameStr: string): string => {
    const trimmed = nameStr.trim();
    if (!trimmed) return 'AD';
    const parts = trimmed.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return trimmed.slice(0, 2).toUpperCase();
  };

  // Sync dark mode class to HTML element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Handle Analysis Success Log
  const handleAnalysisSuccess = (imageUrl: string, imageName: string, result: AnalysisResult) => {
    const newRecord: AnalysisRecord = {
      id: `an-${Date.now()}`,
      date: new Date().toISOString(),
      imageName,
      imageUrl,
      result,
    };

    setAnalysisHistory(prev => [newRecord, ...prev]);

    // Automatically initialize baseline tracking log
    // Extract numerical thickness from string "2.4mm" -> 2.4
    const thicknessVal = parseFloat(result.height) || 2.0;
    const severityMap: { [key: string]: number } = { 'Mild': 3, 'Moderate': 5, 'Severe': 8 };
    const initialRedness = severityMap[result.severity] || 5;

    const baselineTrack: TrackingRecord = {
      id: `tr-base-${Date.now()}`,
      date: new Date().toISOString(),
      redness: initialRedness,
      thickness: thicknessVal,
      elevation: initialRedness,
      pain: 0,
      itching: 0,
      rating: 5, // baseline middle scale
      imageUrl,
    };

    setTrackingHistory(prev => [baselineTrack, ...prev]);
  };

  // Add custom manual progress log
  const handleAddTrackingRecord = (record: Omit<TrackingRecord, 'id' | 'date'>) => {
    const newLog: TrackingRecord = {
      id: `tr-${Date.now()}`,
      date: new Date().toISOString(),
      ...record,
    };
    setTrackingHistory(prev => [newLog, ...prev]);
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear all analysis and progress records?")) {
      setAnalysisHistory([]);
      setTrackingHistory([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col md:flex-row transition-colors duration-300">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col z-10">
        
        {/* Sidebar Brand Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/logo.jpg" 
              alt="ScarCala Logo" 
              className="w-9 h-9 rounded-lg object-cover border border-orange-500/20"
            />
            <div>
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-wide">
                Scar<span className="text-orange-500">Cala</span>
              </span>
              <span className="block text-[9px] text-slate-400 uppercase font-semibold tracking-wider">
                Medical AI SaaS
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar Nav Buttons */}
        <nav className="p-4 space-y-1.5 flex-1">
          <button
            onClick={() => setActiveTab('analysis')}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === 'analysis' 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="w-5 h-5 flex-shrink-0" />
            AI Scar Analysis
          </button>

          <button
            onClick={() => setActiveTab('advice')}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === 'advice' 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-5 h-5 flex-shrink-0" />
            Skin Care Advice
          </button>

          <button
            onClick={() => setActiveTab('tracking')}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === 'tracking' 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <TrendingUp className="w-5 h-5 flex-shrink-0" />
            Scar Progress Tracking
          </button>

          <button
            onClick={() => setActiveTab('locator')}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === 'locator' 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <MapPin className="w-5 h-5 flex-shrink-0" />
            Dermatologist Locator
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === 'profile' 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <User className="w-5 h-5 flex-shrink-0" />
            User Profile
          </button>
        </nav>

        {/* Quick System Diagnostics */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 text-xs hidden md:block">
          <div className="flex items-center justify-between text-slate-400">
            <span>AI Model Engine</span>
            <span className="font-semibold text-slate-600 dark:text-slate-300">v1.2.4</span>
          </div>
          <div className="flex items-center justify-between text-slate-400 mt-1">
            <span>Accuracy Rate</span>
            <span className="font-semibold text-orange-500">79% (Locked)</span>
          </div>
        </div>

      </aside>

      {/* Main Panel Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Navigation */}
        <header className="w-full h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between">
          
          {/* Section Breadcrumbs */}
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <span>Dashboard</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-800 dark:text-slate-200">
              {activeTab === 'analysis' && 'AI Scar Analysis'}
              {activeTab === 'advice' && 'Skin Care Advice'}
              {activeTab === 'tracking' && 'Scar Progress Tracking'}
              {activeTab === 'locator' && 'Dermatologist Locator'}
              {activeTab === 'profile' && 'User Settings'}
            </span>
          </div>

          {/* Quick Header Controls */}
          <div className="flex items-center gap-4">
            
            {/* Live API Server Status Indicator */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200/20 text-xs">
              {mockOffline ? (
                <>
                  <Link2Off className="w-3.5 h-3.5 text-rose-500" />
                  <span className="text-rose-500 font-semibold">AI Offline</span>
                </>
              ) : (
                <>
                  <Link className="w-3.5 h-3.5 text-green-500 animate-pulse" />
                  <span className="text-green-500 font-semibold">AI Connected</span>
                </>
              )}
            </div>

            {/* Quick Dark Mode Icon Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-orange-500" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Profile Badge */}
            <div 
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-2 cursor-pointer pl-2 border-l border-slate-200 dark:border-slate-800 hover:opacity-85 transition-opacity"
            >
              <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-xs">
                {getInitials(userName)}
              </div>
              <span className="text-xs font-semibold hidden sm:inline text-slate-700 dark:text-slate-300">
                {userName.trim() || 'Admin'}
              </span>
            </div>

          </div>

        </header>

        {/* Content Page Inject Panel */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/40">
          <div className="max-w-7xl mx-auto h-full">
            {activeTab === 'analysis' && (
              <AIAnalysis 
                mockOffline={mockOffline}
                onAnalysisSuccess={handleAnalysisSuccess}
              />
            )}
            
            {activeTab === 'advice' && (
              <SkinCareAdvice 
                analysisHistory={analysisHistory} 
              />
            )}
            
            {activeTab === 'tracking' && (
              <ProgressTracking 
                analysisHistory={analysisHistory}
                trackingHistory={trackingHistory}
                onAddTrackingRecord={handleAddTrackingRecord}
              />
            )}
            
            {activeTab === 'locator' && (
              <DermatologistLocator />
            )}
            
            {activeTab === 'profile' && (
              <UserProfile 
                analysisHistory={analysisHistory}
                trackingHistory={trackingHistory}
                isDarkMode={isDarkMode}
                onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
                mockOffline={mockOffline}
                onToggleMockOffline={() => setMockOffline(!mockOffline)}
                onClearHistory={handleClearHistory}
                userName={userName}
                onNameChange={setUserName}
              />
            )}
          </div>
        </main>

        {/* Footer */}
        <Footer />

      </div>

    </div>
  );
};

export default App;
