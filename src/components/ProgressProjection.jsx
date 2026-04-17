import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Calendar, Target } from 'lucide-react';

const ProgressProjection = ({ projections }) => {
  if (!projections || projections.length === 0) {
    return null;
  }

  // Transform data for charts
  const chartData = projections.map(p => ({
    timeframe: p.timeframe,
    EMGGain: parseInt(p.expectedEMGGain),
    StrengthGain: parseInt(p.strengthGain.split('-')[1]),
    MobilityGain: parseInt(p.mobilityGain.split('-')[1])
  }));

  const milestoneData = [
    { week: '0w', progress: 0 },
    { week: '2w', progress: 15 },
    { week: '1m', progress: 35 },
    { week: '2m', progress: 50 },
    { week: '3m', progress: 65 },
    { week: '6m', progress: 85 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg bg-white bg-opacity-20 flex items-center justify-center text-white">
            <TrendingUp size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Recovery Timeline & Milestones</h2>
            <p className="text-teal-100 text-sm">AI-Predicted Progression Based on Your Data</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Milestone Timeline */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-800 flex items-center">
            <Calendar className="w-4 h-4 mr-2 text-teal-600" />
            Projected Recovery Milestones
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={milestoneData}>
              <defs>
                <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" label={{ value: 'Recovery Progress (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #64748b',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="progress" 
                stroke="#14b8a6" 
                strokeWidth={3}
                dot={{ fill: '#14b8a6', r: 5 }}
                activeDot={{ r: 7 }}
                name="Recovery Progress"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Projected Gains */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-800 flex items-center">
            <Target className="w-4 h-4 mr-2 text-emerald-600" />
            Expected Functional Gains by Timeframe
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="timeframe" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" label={{ value: 'Gain (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #64748b',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Bar dataKey="EMGGain" fill="#3b82f6" name="EMG Signal Gain" radius={[8, 8, 0, 0]} />
              <Bar dataKey="StrengthGain" fill="#8b5cf6" name="Strength Gain" radius={[8, 8, 0, 0]} />
              <Bar dataKey="MobilityGain" fill="#10b981" name="Mobility Gain" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Projections */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-800 mb-4">Detailed Predictions by Timeframe</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projections.map((projection, idx) => (
              <div key={idx} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-all bg-gradient-to-br from-slate-50 to-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-slate-800">{projection.timeframe}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    projection.confidenceLevel === 'Very High' ? 'bg-emerald-100 text-emerald-700' :
                    projection.confidenceLevel === 'High' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {projection.confidenceLevel} Confidence
                  </span>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center p-2 bg-white rounded border border-slate-200">
                    <span className="text-slate-600">EMG Gain</span>
                    <span className="font-bold text-blue-600">+{projection.expectedEMGGain} µV</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white rounded border border-slate-200">
                    <span className="text-slate-600">Strength Gain</span>
                    <span className="font-bold text-purple-600">{projection.strengthGain}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white rounded border border-slate-200">
                    <span className="text-slate-600">Mobility Gain</span>
                    <span className="font-bold text-emerald-600">{projection.mobilityGain}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white rounded border border-slate-200">
                    <span className="text-slate-600">Min. Adherence</span>
                    <span className="font-bold text-slate-700">{projection.requiredAdherence}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Insight */}
        <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg p-4 border-2 border-teal-300">
          <p className="text-sm text-slate-800">
            <span className="font-bold text-teal-700">🎯 Key Insight: </span>
            Your recovery trajectory shows strong potential with consistent therapy. The 3-month mark represents a critical juncture where neuroplasticity gains begin to plateau. Maintaining or increasing exercise intensity during this period is crucial for maximizing long-term functional recovery.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProgressProjection;
