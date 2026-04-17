import React from 'react';
import { AlertCircle, ShieldCheck, AlertTriangle } from 'lucide-react';

const RiskDisplayCard = ({ prediction }) => {
  const { score, category } = prediction;

  const getColors = () => {
    switch (category) {
      case 'High': return { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200', icon: AlertTriangle };
      case 'Medium': return { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200', icon: AlertCircle };
      default: return { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200', icon: ShieldCheck };
    }
  };

  const { bg, text, border, icon: Icon } = getColors();

  return (
    <div className={`bg-white rounded-xl shadow-sm border ${border} overflow-hidden flex flex-col`}>
      <div className={`px-6 py-4 flex items-center justify-between border-b ${border} ${bg}`}>
        <h2 className={`text-lg font-bold ${text} flex items-center`}>
          <Icon className="w-5 h-5 mr-2" />
          Readmission Risk
        </h2>
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold bg-white ${text} shadow-sm border ${border}`}>
          {category} RISK
        </span>
      </div>
      
      <div className="flex-grow flex flex-col items-center justify-center p-8">
        <div className="relative">
          <svg className="w-32 h-32 transform -rotate-90">
             <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
             <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent"
                strokeDasharray="351.858" strokeDashoffset={351.858 - (351.858 * score) / 100}
                className={`${text} drop-shadow-sm`} strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className={`text-3xl font-black ${text}`}>{score}%</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-500 font-medium text-center">
          30-Day predicted likelihood of hospital readmission.
        </p>
      </div>
    </div>
  );
};

export default RiskDisplayCard;
