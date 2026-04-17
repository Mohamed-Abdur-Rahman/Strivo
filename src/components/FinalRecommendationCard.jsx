import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

const FinalRecommendationCard = ({ simulations }) => {
  const recommendedNode = simulations.find(s => s.recommended);

  if (!recommendedNode) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-lg p-4 text-rose-700 font-medium text-sm flex items-start">
        <ArrowRight className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
        No safe intervention paths found. Manual clinician override required.
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-600 to-primary rounded-xl p-6 text-white shadow-md relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-20">
        <Star className="w-24 h-24" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center text-blue-100 text-xs font-bold uppercase tracking-wider mb-2">
          <Star className="w-4 h-4 mr-1 text-yellow-300 fill-current" />
          Optimal Safe Pathway Discovered
        </div>
        
        <h3 className="text-xl font-bold mb-1 shadow-sm">
          {recommendedNode.action}
        </h3>
        
        <p className="text-blue-100 text-sm mb-4">
          This path minimizes readmission risk to <strong className="text-white bg-blue-800/50 px-1 rounded">{recommendedNode.risk_after}%</strong> while maintaining a low profile for adverse drug events or side-effects.
        </p>
        
        <button className="bg-white text-primary font-bold py-2 px-4 rounded-lg shadow hover:bg-slate-50 transition text-sm flex items-center">
          Approve & Add to Chart <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );
};

export default FinalRecommendationCard;
