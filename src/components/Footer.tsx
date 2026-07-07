import React from 'react';

interface FooterProps {
  companyName?: string;
  email?: string;
  phone?: string;
}

export const Footer: React.FC<FooterProps> = ({
  companyName = "ScarCala Technologies",
  email = "contact@scarcala.com",
  phone = "+213 (0) 21 98 76 54",
}) => {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md py-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <img 
            src="/logo.jpg" 
            alt="ScarCala Logo" 
            className="w-10 h-10 rounded-lg object-cover border border-orange-500/20"
          />
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white tracking-wide">
              Scar<span className="text-orange-500">Cala</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              AI Dermatological Analysis Platform
            </p>
          </div>
        </div>

        {/* Contact Coordinates */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-sm text-slate-600 dark:text-slate-300">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Publisher</span>
            <span className="font-medium text-slate-800 dark:text-slate-200">{companyName}</span>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Contact Email</span>
            <a href={`mailto:${email}`} className="hover:text-orange-500 transition-colors">
              {email}
            </a>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Phone Support</span>
            <a href={`tel:${phone}`} className="hover:text-orange-500 transition-colors">
              {phone}
            </a>
          </div>
        </div>

      </div>

      {/* Medical Disclaimer */}
      <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/60">
        <p className="text-xs text-center text-slate-400 dark:text-slate-500 leading-relaxed max-w-4xl mx-auto">
          <span className="font-semibold text-slate-500 dark:text-slate-400">Disclaimer:</span> ScarCala is an artificial intelligence research platform. 
          The scar assessments, hydration, and lifestyle suggestions provided are strictly for educational and progress monitoring purposes. 
          They do not constitute clinical diagnoses or treatment recommendations. Always consult a qualified dermatologist or medical practitioner 
          for personalized therapeutic advice.
        </p>
        <p className="text-[10px] text-center text-slate-400 dark:text-slate-600 mt-2">
          &copy; {new Date().getFullYear()} {companyName}. All rights reserved. Prepared for clinical presentation and investor review.
        </p>
      </div>
    </footer>
  );
};
