import React, { useState } from 'react';
import { BookOpen, Calendar, Droplets, Sun, Activity, HelpCircle, AlertCircle } from 'lucide-react';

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

interface SkinCareAdviceProps {
  analysisHistory: AnalysisRecord[];
}

export const SkinCareAdvice: React.FC<SkinCareAdviceProps> = ({ analysisHistory }) => {
  const [activeTab, setActiveTab] = useState<'routine' | 'hydration' | 'sun' | 'lifestyle' | 'scarType'>('routine');

  // Check if we have a successful analysis
  const latestAnalysis = analysisHistory.length > 0 ? analysisHistory[0] : null;
  const scarType = latestAnalysis?.result?.scarType || 'General';

  if (!latestAnalysis) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skin Care <span className="text-orange-500">Advice</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Evidence-based educational guidance for optimal scar recovery.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center p-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 text-center min-h-[400px]">
          <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8 text-orange-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Advice Panel Locked</h3>
          <p className="text-sm text-slate-400 max-w-md mt-2">
            Please run an AI analysis first in order to receive personalized, evidence-based scar care guidelines tailored to your scar category.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skin Care <span className="text-orange-500">Advice</span>
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400">
              Personalized for: {scarType} Scar
            </span>
            <span className="text-xs text-slate-400">
              Based on analysis on {new Date(latestAnalysis.date).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 p-1 bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-xl max-w-2xl">
        <button
          onClick={() => setActiveTab('routine')}
          className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${activeTab === 'routine' ? 'bg-white dark:bg-slate-800 text-orange-500 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
        >
          <Calendar className="w-4 h-4" />
          Daily Routine
        </button>
        <button
          onClick={() => setActiveTab('hydration')}
          className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${activeTab === 'hydration' ? 'bg-white dark:bg-slate-800 text-orange-500 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
        >
          <Droplets className="w-4 h-4" />
          Hydration & Occlusion
        </button>
        <button
          onClick={() => setActiveTab('sun')}
          className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${activeTab === 'sun' ? 'bg-white dark:bg-slate-800 text-orange-500 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
        >
          <Sun className="w-4 h-4" />
          Sun Protection
        </button>
        <button
          onClick={() => setActiveTab('lifestyle')}
          className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${activeTab === 'lifestyle' ? 'bg-white dark:bg-slate-800 text-orange-500 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
        >
          <Activity className="w-4 h-4" />
          Lifestyle Habits
        </button>
        <button
          onClick={() => setActiveTab('scarType')}
          className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${activeTab === 'scarType' ? 'bg-white dark:bg-slate-800 text-orange-500 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
        >
          <HelpCircle className="w-4 h-4" />
          Scar Diagnostics
        </button>
      </div>

      {/* Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Panel */}
        <div className="lg:col-span-2 p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          
          {activeTab === 'routine' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-500" />
                Evidence-Based Daily Scar Massage Routine
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Applying mechanical pressure to a healing scar is clinically proven to help align collagen fibers, reduce elevation, and increase tissue pliability.
              </p>
              
              <div className="space-y-3 mt-4">
                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-sm">1</span>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Gentle Cleansing</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Cleanse the region daily with mild, fragrance-free cleanser and lukewarm water to avoid irritating new epithelial cells.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-sm">2</span>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Direct Circular Massage</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Apply firm, steady pressure using your index finger in circular strokes directly on the scar. This breaks down myofibroblast bonds that cause tissue thickening.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-sm">3</span>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Moisture & Topical Shield</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Apply a thin film of dermatological silicone gel. Ensure the area has fully dried before putting on clothing to maximize retention.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hydration' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Droplets className="w-5 h-5 text-orange-500" />
                The Role of Hydration and Occlusion
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                Clinical mechanism: Silicone gel and sheet dressings work not by warming the skin, but by preventing Transepidermal Water Loss (TEWL).
              </p>
              <div className="text-sm text-slate-500 dark:text-slate-400 space-y-3 leading-relaxed">
                <p>
                  When the stratum corneum (outer skin layer) becomes hydrated through occlusion, it sends an epidermal signal to downregulate cytokine activity. This signal tells dermal fibroblasts to stop compiling excess collagen fibres, preventing hypertrophic and keloid growths.
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li><strong>Silicone Gel:</strong> Ideal for highly visible areas (facial structures) and mobile joints. Apply a very thin layer twice daily.</li>
                  <li><strong>Silicone Sheets:</strong> Best used during sleep or on covered areas. Wear for 12–24 hours per day for up to 3–6 months.</li>
                  <li><strong>Hyaluronic Acid:</strong> Can be applied prior to silicone application to bind water molecules into the healing dermis.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'sun' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Sun className="w-5 h-5 text-orange-500" />
                Ultraviolet (UV) Shielding
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Fresh scar tissue contains unstable melanocytes. Exposure to UV radiation causes immediate post-inflammatory hyperpigmentation (PIH), turning red scars into permanent brown patches.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">Physical Blockers Only</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Prefer mineral sunscreens containing Zinc Oxide or Titanium Dioxide. They sit on top of the skin, reflecting UV rays without chemical absorption that could trigger sensitive scar tissue.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">SPF 50+ Protocol</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Apply broad-spectrum SPF 50+ sunscreen every 2 hours if outdoors. Maintain strict sun avoidance for the first 12 months of scar maturation.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'lifestyle' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-500" />
                Lifestyle and Healing Factors
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Systemic and mechanical conditions can severely influence the cosmetic outcome of scar maturation:
              </p>
              
              <ul className="space-y-3 mt-4 text-sm text-slate-500 dark:text-slate-400">
                <li className="flex gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span><strong>Avoid Mechanical Tension:</strong> If the scar lies over a joint or muscle group, avoid heavy extension training that stretches the scar. Mechanical stress triggers fibroblasts to generate thick supportive collagen fibers.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span><strong>Microvascular Support:</strong> Smoking constricts microvasculature, starving the tissue of oxygen. Absolute smoking cessation is highly advised during the initial 6 months of healing.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span><strong>Nutrient Co-factors:</strong> Ensure adequate intake of Vitamin C (a critical cofactor in collagen synthesis) and Zinc (which promotes cell proliferation and epithelization).</span>
                </li>
              </ul>
            </div>
          )}

          {activeTab === 'scarType' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                Specific Scar Type Guidelines: {scarType}
              </h2>
              <div className="text-sm text-slate-500 dark:text-slate-400 space-y-3 leading-relaxed">
                {scarType === 'Keloid' && (
                  <>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      Keloids represent benign dermal fibroproliferative growths that extend beyond the boundaries of the original wound, caused by uncontrolled collagen deposition.
                    </p>
                    <p>
                      <strong>Evidence-Based Guidance:</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Highly responsive to pressure garments and prolonged silicone occlusion (12-24h/day).</li>
                      <li>Over-the-counter scar cosmetics rarely flatten true keloids. If growth continues, consult a dermatologist to evaluate clinical options such as intralesional corticosteroid (triamcinolone) injections, cryotherapy, or specialized laser treatments.</li>
                    </ul>
                  </>
                )}
                {scarType === 'Hypertrophic' && (
                  <>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      Hypertrophic scars remain confined to the original wound borders, typically peaking 6 months post-injury before initiating a slow, natural regression over 1–2 years.
                    </p>
                    <p>
                      <strong>Evidence-Based Guidance:</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Excellent response to combined physical therapies (silicone gel sheets and daily pressure massage).</li>
                      <li>Prevent mechanical skin stretch. If located on a limb or chest block, wrap with supportive elastic bandages.</li>
                    </ul>
                  </>
                )}
                {scarType === 'Atrophic' && (
                  <>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      Atrophic scars are characterized by a loss of underlying dermal tissue, creating depressions or pitted surfaces (often seen after acne or varicella infection).
                    </p>
                    <p>
                      <strong>Evidence-Based Guidance:</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Topical silicone creams or massage have minimal effect on atrophic depressions since the structural dermal fibers are already lost.</li>
                      <li>Primary treatment relies on professional dermal remodeling therapies. Schedule a consult with a licensed dermatologist to review clinical procedures such as microneedling (collagen induction), fractional laser resurfacing, subcision, or chemical peels.</li>
                    </ul>
                  </>
                )}
                {scarType !== 'Keloid' && scarType !== 'Hypertrophic' && scarType !== 'Atrophic' && (
                  <>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      Your scar has been categorized under general dermatological follow-up guidelines.
                    </p>
                    <p>
                      <strong>Evidence-Based Guidance:</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Ensure proper moisture balance using physical occlusion.</li>
                      <li>Avoid picking at crusting tissue or scratching itchy sections, which restarts the inflammatory cascade.</li>
                      <li>Track structural elevation and redness monthly to catch any hypertrophic trends early.</li>
                    </ul>
                  </>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Right Info Box */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Dermatological Notice
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              These recommendations are strictly educational and drawn from clinical consensus on scar management. 
              Scar maturation is a highly individualized biological process that depends on genetics, wound tension, and vascular supply.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
              Warning signs to report to a doctor:
            </p>
            <ul className="list-disc pl-4 text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <li>Sudden widening or deep ulceration.</li>
              <li>Severe, unmanageable pain or burning.</li>
              <li>Rapidly expanding discoloration.</li>
              <li>Infection signs (pus, spreading heat).</li>
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
};
