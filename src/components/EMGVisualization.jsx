import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, TrendingUp, Zap } from 'lucide-react';

const EMGVisualization = ({ patientData }) => {
  const [emgData, setEmgData] = useState([]);
  const [selectedMuscle, setSelectedMuscle] = useState(0);

  const muscles = patientData?.affectedMuscles || ["Left Biceps", "Left Forearm", "Left Hand"];
  
  useEffect(() => {
    // Generate realistic EMG data
    const data = [];
    const baseline = patientData?.emgReadings?.baseline || 45;
    
    for (let i = 0; i < 24; i++) {
      data.push({
        time: `${i}:00`,
        movement: baseline + Math.random() * 30 - 15,
        rest: baseline * 0.3 + Math.random() * 10,
        target: baseline + 20
      });
    }
    setEmgData(data);
  }, [patientData]);

  const currentMuscle = muscles[selectedMuscle];
  const emgStrength = patientData?.emgReadings?.baseline || 45;
  const trend = patientData?.emgReadings?.trend || "stable";

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-emerald-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-white bg-opacity-20 flex items-center justify-center text-white">
              <Zap size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">EMG Signal Analysis</h2>
              <p className="text-blue-100 text-sm">Real-time Muscle Activity Monitoring</p>
            </div>
          </div>
          <div className="text-right text-white">
            <p className="text-3xl font-bold">{emgStrength} µV</p>
            <p className="text-sm text-blue-100 capitalize">{trend}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Muscle Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-3">Target Muscle Group</label>
          <div className="flex gap-2 flex-wrap">
            {muscles.map((muscle, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedMuscle(idx)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  selectedMuscle === idx
                    ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {muscle}
              </button>
            ))}
          </div>
        </div>

        {/* EMG Signal Chart */}
        <div className="space-y-2 mb-6">
          <h3 className="text-sm font-semibold text-slate-700">24-Hour EMG Pattern</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={emgData}>
              <defs>
                <linearGradient id="colorMovement" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorRest" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #64748b',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="movement" stroke="#3b82f6" strokeWidth={2} fill="url(#colorMovement)" name="Active Movement (µV)" />
              <Area type="monotone" dataKey="rest" stroke="#10b981" strokeWidth={2} fill="url(#colorRest)" name="Rest State (µV)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* EMG Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-blue-600 font-semibold mb-1">Peak Amplitude</p>
                <p className="text-2xl font-bold text-blue-700">{Math.round(emgStrength * 1.5)} µV</p>
              </div>
              <Zap className="w-8 h-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-4 border border-emerald-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-emerald-600 font-semibold mb-1">Activation Rate</p>
                <p className="text-2xl font-bold text-emerald-700">{Math.round(emgStrength * 0.8)}%</p>
              </div>
              <Activity className="w-8 h-8 text-emerald-500" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-purple-600 font-semibold mb-1">Signal Quality</p>
                <p className="text-2xl font-bold text-purple-700">Excellent</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Alert Box */}
        <div className="mt-6 bg-emerald-50 border border-emerald-300 rounded-lg p-4">
          <p className="text-sm text-emerald-800">
            <span className="font-bold">✓ Signal Quality Optimal:</span> Your EMG sensor is working perfectly. Continue with your therapy routine for best results.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EMGVisualization;
