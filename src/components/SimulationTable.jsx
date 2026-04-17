import React from 'react';
import { Check, X, AlertTriangle } from 'lucide-react';

const SimulationTable = ({ simulations }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white border-b border-slate-200">
            <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Intervention Strategy</th>
            <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">New Risk Score</th>
            <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Side Effects / Rules</th>
            <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">AI Recommend</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100">
          {simulations.map((sim) => (
            <tr key={sim.id} className={`transition hover:bg-slate-50 ${sim.recommended ? 'bg-blue-50/30' : ''}`}>
              <td className="py-4 px-6">
                <span className={`font-medium ${sim.recommended ? 'text-primary' : 'text-slate-800'}`}>
                  {sim.action}
                </span>
                {sim.notes !== "-" && (
                  <p className="text-xs text-rose-500 mt-1 flex items-center">
                    <AlertTriangle className="w-3 h-3 mr-1" /> {sim.notes}
                  </p>
                )}
              </td>
              <td className="py-4 px-6 text-center">
                <div className="inline-flex items-center justify-center bg-slate-100 px-3 py-1 rounded-full font-bold text-slate-700">
                  {sim.risk_after}%
                </div>
              </td>
              <td className="py-4 px-6">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  sim.side_effect_risk === 'CRITICAL' ? 'bg-rose-100 text-rose-800' :
                  sim.side_effect_risk === 'High' ? 'bg-amber-100 text-amber-800' :
                  'bg-emerald-100 text-emerald-800'
                }`}>
                  {sim.side_effect_risk}
                </span>
              </td>
              <td className="py-4 px-6 text-center">
                {sim.recommended ? (
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 shadow-sm border border-emerald-200">
                    <Check className="w-5 h-5" />
                  </span>
                ) : (
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-400">
                    <X className="w-4 h-4" />
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SimulationTable;
