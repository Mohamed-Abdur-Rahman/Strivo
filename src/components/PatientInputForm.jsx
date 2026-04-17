import React, { useState } from 'react';
import { User, AlertTriangle, FileText, Zap } from 'lucide-react';

const PatientInputForm = ({ onSubmit, mockPatients, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    strokeType: 'Ischemic',
    affectedSide: 'Left',
    daysPost: '',
    emgBaseline: '',
  });

  const loadDemo = (patient) => {
    onSubmit(patient);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const customPatient = {
      id: "CUSTOM-001",
      name: formData.name || "Custom Patient",
      age: parseInt(formData.age) || 60,
      gender: formData.gender,
      strokeType: formData.strokeType,
      affectedSide: formData.affectedSide,
      daysPost: parseInt(formData.daysPost) || 14,
      therapyPhase: parseInt(formData.daysPost) < 14 ? "Acute" : parseInt(formData.daysPost) < 90 ? "Subacute" : "Chronic",
      diagnosis: "Ischemic Stroke",
      affectedMuscles: ["Upper Limb", "Forearm", "Hand"],
      vitals: {
        bp: "130/80",
        heartRate: 72,
        o2sat: 98
      },
      emgReadings: {
        baseline: parseInt(formData.emgBaseline) || 45,
        trend: "improving"
      }
    };
    onSubmit(customPatient);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden sticky top-24">
      <div className="bg-gradient-to-r from-blue-600 to-emerald-500 px-6 py-4">
        <h2 className="text-lg font-bold text-white flex items-center">
          <User className="w-5 h-5 mr-2" />
          Patient Profile
        </h2>
      </div>

      <div className="p-6 space-y-4">
        {/* Quick Load Demo Patients */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-600 uppercase">Quick Load</label>
          <div className="flex gap-2 flex-col">
            {mockPatients.map((p, idx) => (
              <button 
                key={p.id}
                type="button"
                onClick={() => loadDemo(p)}
                disabled={loading}
                className="text-left text-sm bg-gradient-to-r from-slate-100 to-slate-50 hover:from-blue-100 hover:to-blue-50 disabled:opacity-50 text-slate-700 font-medium py-2.5 px-4 rounded-lg transition border border-slate-200 hover:border-blue-300"
              >
                <span className="font-bold text-blue-600">Demo {idx + 1}:</span> {p.name} • {p.age}yo • {p.strokeType}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t-2 border-dotted border-slate-300 pt-4">
          <p className="text-xs font-bold text-slate-500 mb-4 uppercase">Or Enter Custom Patient</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name & Age */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Patient Name</label>
              <input 
                type="text" 
                className="w-full text-sm border border-slate-300 p-2.5 rounded-lg bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none transition" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                placeholder="e.g. John Smith"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Age</label>
              <input 
                type="number" 
                className="w-full text-sm border border-slate-300 p-2.5 rounded-lg bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none transition" 
                value={formData.age} 
                onChange={e => setFormData({...formData, age: e.target.value})} 
                placeholder="60"
                required
              />
            </div>
          </div>

          {/* Gender & Stroke Type */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Gender</label>
              <select 
                className="w-full text-sm border border-slate-300 p-2.5 rounded-lg bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none transition"
                value={formData.gender} 
                onChange={e => setFormData({...formData, gender: e.target.value})}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Stroke Type</label>
              <select 
                className="w-full text-sm border border-slate-300 p-2.5 rounded-lg bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none transition"
                value={formData.strokeType} 
                onChange={e => setFormData({...formData, strokeType: e.target.value})}
              >
                <option>Ischemic</option>
                <option>Hemorrhagic</option>
                <option>TIA</option>
              </select>
            </div>
          </div>

          {/* Affected Side & Days Post */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Affected Side</label>
              <select 
                className="w-full text-sm border border-slate-300 p-2.5 rounded-lg bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none transition"
                value={formData.affectedSide} 
                onChange={e => setFormData({...formData, affectedSide: e.target.value})}
              >
                <option>Left</option>
                <option>Right</option>
                <option>Bilateral</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Days Post-Stroke</label>
              <input 
                type="number" 
                className="w-full text-sm border border-slate-300 p-2.5 rounded-lg bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none transition" 
                value={formData.daysPost} 
                onChange={e => setFormData({...formData, daysPost: e.target.value})} 
                placeholder="14"
                required
              />
            </div>
          </div>

          {/* EMG Baseline */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center">
              <Zap className="w-3 h-3 mr-1 text-orange-500" />
              EMG Baseline (µV)
            </label>
            <input 
              type="number" 
              className="w-full text-sm border border-slate-300 p-2.5 rounded-lg bg-slate-50 focus:bg-white focus:border-blue-400 focus:outline-none transition" 
              value={formData.emgBaseline} 
              onChange={e => setFormData({...formData, emgBaseline: e.target.value})} 
              placeholder="45"
              min="0"
              max="100"
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={loading || !formData.name || !formData.age || !formData.daysPost}
            className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white px-4 py-3 rounded-lg font-bold shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⚙️</span>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <span>🔍</span>
                <span>Analyze Patient</span>
              </>
            )}
          </button>
        </form>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-300 rounded-lg p-3 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700">
            <span className="font-bold">Note:</span> EMG baselines range from 20-80 µV. Higher values indicate better muscle signal quality.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PatientInputForm;
