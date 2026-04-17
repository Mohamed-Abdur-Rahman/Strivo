import React from 'react';
import { TrendingUp, Award, Zap, Target } from 'lucide-react';

const RecoveryProgressCard = ({ metrics }) => {
  const { recoveryScore, muscleStrengthPrognosis, category, prognosis } = metrics;

  const getColorScheme = (category) => {
    switch (category) {
      case 'Excellent':
        return { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-700', accent: 'from-emerald-400 to-teal-500' };
      case 'Good':
        return { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-700', accent: 'from-blue-400 to-cyan-500' };
      case 'Fair':
        return { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-700', accent: 'from-amber-400 to-orange-500' };
      default:
        return { bg: 'bg-slate-50', border: 'border-slate-300', text: 'text-slate-700', accent: 'from-slate-400 to-slate-500' };
    }
  };

  const colors = getColorScheme(category);

  return (
    <div className={`${colors.bg} rounded-xl shadow-lg border-2 ${colors.border} overflow-hidden`}>
      <div className={`bg-gradient-to-r ${colors.accent} px-6 py-4`}>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg bg-white bg-opacity-20 flex items-center justify-center text-white">
            <TrendingUp size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Recovery Progress</h2>
            <p className="text-white text-opacity-90 text-sm">AI-Predicted Rehabilitation Trajectory</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Main Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recovery Score */}
          <div className="flex flex-col items-center justify-center bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-600 font-semibold mb-2">Overall Recovery Index</p>
            <div className="relative w-32 h-32 mb-4">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-lg">
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                <circle 
                  cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="10" fill="transparent"
                  strokeDasharray={`${351.858 * recoveryScore / 100} 351.858`}
                  className={`text-${category === 'Excellent' ? 'emerald' : category === 'Good' ? 'blue' : 'amber'}-500 drop-shadow-lg transition-all duration-1000`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className={`text-3xl font-black ${colors.text}`}>{recoveryScore}%</span>
              </div>
            </div>
            <p className={`text-sm font-bold ${colors.text}`}>{category} Recovery</p>
          </div>

          {/* Muscle Strength Prognosis */}
          <div className="flex flex-col items-center justify-center bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-600 font-semibold mb-2">Muscle Strength Prognosis</p>
            <div className="relative w-32 h-32 mb-4">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-lg">
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                <circle 
                  cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="10" fill="transparent"
                  strokeDasharray={`${351.858 * muscleStrengthPrognosis / 100} 351.858`}
                  className="text-purple-500 drop-shadow-lg transition-all duration-1000"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-3xl font-black text-purple-600">{muscleStrengthPrognosis}%</span>
              </div>
            </div>
            <p className="text-sm font-bold text-purple-600">{prognosis}</p>
          </div>
        </div>

        {/* Recovery Factors */}
        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center">
            <Target className="w-4 h-4 mr-2 text-blue-600" />
            Key Recovery Indicators
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-200">
              <span className="text-sm text-slate-700">Neuroplasticity Window Status</span>
              <span className="font-bold text-emerald-700">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
              <span className="text-sm text-slate-700">Current Therapy Phase</span>
              <span className="font-bold text-blue-700">Subacute</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-200">
              <span className="text-sm text-slate-700">Expected 6-Month Outcome</span>
              <span className="font-bold text-purple-700">Favorable</span>
            </div>
          </div>
        </div>

        {/* Progress Insight */}
        <div className="bg-gradient-to-r from-blue-100 to-emerald-100 rounded-lg p-4 border border-blue-300">
          <div className="flex items-start space-x-3">
            <Award className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-slate-800 mb-1">💪 Rehabilitation Insight</p>
              <p className="text-sm text-slate-700">Your recovery is progressing well. Consistent daily therapy adherence is key to maintaining this trajectory. Consider increasing exercise intensity as recommended by your therapist.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecoveryProgressCard;
