import React, { useState, useEffect } from 'react';
import { Activity, CheckCircle2, TrendingUp, Heart, Zap, Brain, Smartphone, Clock, AlertCircle, ChevronRight, Award, Target, Flame } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';


// Mock Data
const mockPatient = {
  name: 'Patient Name',
  age: 65,
  gender: 'Male',
  strokeType: 'Ischemic (MCA)',
  affectedSide: 'Left Arm & Hand',
  daysPost: 45,
  vitals: { bp: '138/85', heartRate: 72, temp: '98.6°F' },
  contactDoctor: '+1-800-DOCTOR-1',
};

const mockRecoveryMetrics = {
  category: 'Good Recovery',
  recoveryScore: 74,
  strengthScore: 68,
  mobilityScore: 72,
  coordinationScore: 71,
  sensitivityScore: 65,
  daysToMilestone: 15,
  lastMilestone: 'Full Finger Movement',
};

// Real-time EMG simulation
const emgData = [
  { time: '0s', signal: 45, threshold: 50, quality: 'Good' },
  { time: '1s', signal: 48, threshold: 50, quality: 'Good' },
  { time: '2s', signal: 52, threshold: 50, quality: 'Excellent' },
  { time: '3s', signal: 58, threshold: 50, quality: 'Excellent' },
  { time: '4s', signal: 62, threshold: 50, quality: 'Excellent' },
  { time: '5s', signal: 60, threshold: 50, quality: 'Good' },
  { time: '6s', signal: 55, threshold: 50, quality: 'Good' },
  { time: '7s', signal: 50, threshold: 50, quality: 'Fair' },
  { time: '8s', signal: 48, threshold: 50, quality: 'Fair' },
  { time: '9s', signal: 46, threshold: 50, quality: 'Good' },
];

const weeklyProgressData = [
  { week: 'Week 1', recovery: 35, target: 40 },
  { week: 'Week 2', recovery: 42, target: 45 },
  { week: 'Week 3', recovery: 48, target: 50 },
  { week: 'Week 4', recovery: 56, target: 55 },
  { week: 'Week 5', recovery: 62, target: 65 },
  { week: 'Week 6', recovery: 68, target: 70 },
];

const muscleGroupData = [
  { name: 'Finger Flexors', value: 72 },
  { name: 'Wrist Extensors', value: 68 },
  { name: 'Forearm Supinators', value: 65 },
  { name: 'Grip Strength', value: 71 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const therapyPlan = [
  { 
    id: 1, 
    name: 'Range of Motion (ROM)', 
    reps: '10-15', 
    sets: 3, 
    difficulty: 'Beginner', 
    duration: '5 min',
    muscleGroup: 'Finger Flexors',
    description: 'Gentle stretching of fingers and wrist',
    status: 'pending'
  },
  { 
    id: 2, 
    name: 'Finger Extension', 
    reps: '12-16', 
    sets: 3, 
    difficulty: 'Beginner', 
    duration: '4 min',
    muscleGroup: 'Wrist Extensors',
    description: 'Extend fingers against light resistance',
    status: 'pending'
  },
  { 
    id: 3, 
    name: 'Pinch Grip Practice', 
    reps: '10-12', 
    sets: 3, 
    difficulty: 'Intermediate', 
    duration: '6 min',
    muscleGroup: 'Grip Strength',
    description: 'Practice pinching soft objects',
    status: 'completed'
  },
  { 
    id: 4, 
    name: 'Wrist Rotation', 
    reps: '10-12', 
    sets: 3, 
    difficulty: 'Intermediate', 
    duration: '7 min',
    muscleGroup: 'Forearm Supinators',
    description: 'Rotate wrist in both directions',
    status: 'in-progress'
  },
];

const aiRecommendations = [
  {
    id: 1,
    type: 'improvement',
    title: 'Excellent Progress! 🎉',
    description: 'Your grip strength has improved by 12% this week. Keep up the daily exercises!',
    action: 'View Details',
    priority: 'high',
    icon: <TrendingUp className="w-5 h-5" />
  },
  {
    id: 2,
    type: 'exercise',
    title: 'New Exercise Unlocked',
    description: 'You\'re ready for intermediate wrist exercises. Start with "Resistance Band Curls".',
    action: 'Start Exercise',
    priority: 'high',
    icon: <Flame className="w-5 h-5" />
  },
  {
    id: 3,
    type: 'alert',
    title: 'Consistency Matters',
    description: 'You\'ve completed 4 out of 5 days this week. One more session will unlock your weekly badge!',
    action: 'Complete Today',
    priority: 'medium',
    icon: <Target className="w-5 h-5" />
  },
];

export default function Dashboard({ section }) {
  // Render different sections based on active tab
  if (section === 'emg') return <EMGSection />;
  if (section === 'therapy') return <TherapySection />;
  if (section === 'progress') return <ProgressSection />;
  
  // Default Dashboard section
  return <DashboardSection />;
}

function DashboardSection() {
  const [completedToday, setCompletedToday] = useState(0);
  
  return (
    <div className="space-y-6">
      {/* Patient Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-emerald-500 to-teal-600 rounded-xl shadow-lg p-8 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome Back! 👋</h2>
            <p className="text-blue-100 text-lg mb-4">You're {mockRecoveryMetrics.recoveryScore}% toward your recovery goal</p>
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                <p className="text-sm text-blue-100">Days in Recovery</p>
                <p className="text-2xl font-bold">{mockPatient.daysPost} days</p>
              </div>
              <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                <p className="text-sm text-blue-100">Next Milestone</p>
                <p className="text-2xl font-bold">{mockRecoveryMetrics.daysToMilestone} days</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-6">
            <h3 className="font-semibold text-blue-100 mb-3">Your Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Recovery Score</span>
                <span className="font-bold text-xl">{mockRecoveryMetrics.recoveryScore}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-green-400 h-full rounded-full transition-all"
                  style={{ width: `${mockRecoveryMetrics.recoveryScore}%` }}
                />
              </div>
              <p className="text-sm text-blue-100">Category: <span className="font-semibold">{mockRecoveryMetrics.category}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Agent Recommendations */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Brain className="w-6 h-6 text-purple-600" />
          Your AI Recovery Assistant
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiRecommendations.map((rec) => (
            <AIRecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          icon={<Activity className="w-6 h-6" />} 
          label="Recovery Score" 
          value={`${mockRecoveryMetrics.recoveryScore}%`} 
          color="blue"
          trend="↑ +5% this week"
        />
        <MetricCard 
          icon={<Zap className="w-6 h-6" />} 
          label="Muscle Strength" 
          value={`${mockRecoveryMetrics.strengthScore}%`} 
          color="emerald"
          trend="↑ +3% improvement"
        />
        <MetricCard 
          icon={<TrendingUp className="w-6 h-6" />} 
          label="Mobility" 
          value={`${mockRecoveryMetrics.mobilityScore}%`} 
          color="purple"
          trend="↑ +4% this week"
        />
        <MetricCard 
          icon={<Heart className="w-6 h-6" />} 
          label="Coordination" 
          value={`${mockRecoveryMetrics.coordinationScore}%`} 
          color="red"
          trend="Stable"
        />
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">📈 Weekly Progress</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyProgressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip 
                contentStyle={{ backgroundColor: '#f9fafb', border: 'none', borderRadius: '8px' }}
              />
              <Bar dataKey="recovery" fill="#3b82f6" name="Actual Recovery" />
              <Bar dataKey="target" fill="#d1d5db" name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Health Alerts & Tips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <HealthTipCard 
          title="✅ Daily Tips"
          items={[
            'Complete all exercises before 8 PM',
            'Stay hydrated during therapy',
            'Wear comfortable clothing'
          ]}
          color="emerald"
        />
        <HealthTipCard 
          title="⚠️ When to Contact Doctor"
          items={[
            'Increased pain or swelling',
            'Unusual sensations',
            'Dizziness or excessive fatigue'
          ]}
          color="red"
        />
        <HealthTipCard 
          title="🎯 Success Metrics"
          items={[
            '✓ 90%+ therapy adherence',
            '✓ Daily progress tracking',
            '✓ Weekly improvement goals'
          ]}
          color="purple"
        />
      </div>
    </div>
  );
}

function EMGSection() {
  const [isRecording, setIsRecording] = useState(false);
  const [signalQuality, setSignalQuality] = useState('Good');
  
  return (
    <div className="space-y-6">
      {/* EMG Recording Status */}
      <div className="bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl shadow-lg p-8 text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-blue-100 text-sm font-semibold">Recording Status</p>
            <div className="flex items-center gap-3 mt-2">
              <div className={`w-4 h-4 rounded-full ${isRecording ? 'bg-red-400 animate-pulse' : 'bg-gray-400'}`} />
              <p className="text-xl font-bold">{isRecording ? 'RECORDING' : 'STANDBY'}</p>
            </div>
          </div>
          <div>
            <p className="text-blue-100 text-sm font-semibold">Signal Quality</p>
            <p className="text-2xl font-bold mt-1">{signalQuality}</p>
          </div>
          <div>
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`px-6 py-3 rounded-lg font-bold text-white transition ${
                isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              {isRecording ? '⏹ Stop Recording' : '⏺ Start Recording'}
            </button>
          </div>
        </div>
      </div>

      {/* Real-Time EMG Data */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Activity className="w-6 h-6 text-blue-600" />
          Real-Time EMG Signal
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={emgData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip 
              contentStyle={{ backgroundColor: '#f9fafb', border: 'none', borderRadius: '8px' }}
            />
            <Line 
              type="monotone" 
              dataKey="signal" 
              stroke="#3b82f6" 
              strokeWidth={3}
              name="Muscle Signal"
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="threshold" 
              stroke="#ef4444" 
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Target Threshold"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Signal Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
          <p className="text-sm text-gray-600 font-semibold">Max Signal</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">62 µV</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-4 border border-emerald-200">
          <p className="text-sm text-gray-600 font-semibold">Avg Signal</p>
          <p className="text-3xl font-bold text-emerald-600 mt-2">52 µV</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
          <p className="text-sm text-gray-600 font-semibold">Activation Rate</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">87%</p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
          <p className="text-sm text-gray-600 font-semibold">Signal Quality</p>
          <p className="text-3xl font-bold text-amber-600 mt-2">Good</p>
        </div>
      </div>

      {/* Muscle Activation Details */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">💪 Muscle Activation Analysis</h3>
        <div className="space-y-4">
          {[
            { muscle: 'Finger Flexors', activation: 78, quality: 'Excellent' },
            { muscle: 'Wrist Extensors', activation: 82, quality: 'Excellent' },
            { muscle: 'Forearm Supinators', activation: 71, quality: 'Good' },
            { muscle: 'Grip Stabilizers', activation: 68, quality: 'Good' }
          ].map((item) => (
            <div key={item.muscle} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-800">{item.muscle}</span>
                <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                  item.quality === 'Excellent' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>{item.quality}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-all"
                  style={{ width: `${item.activation}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-1">{item.activation}% activation level</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TherapyExerciseCard({ exercise, onComplete }) {
  const statusLabel = {
    pending: 'Not Started',
    'in-progress': 'In Progress',
    completed: 'Completed'
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-5 hover:border-blue-400 transition">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-lg font-bold text-gray-800">{exercise.id}. {exercise.name}</h4>
          <p className="text-sm text-gray-600 mt-1">{exercise.description}</p>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ${
          exercise.status === 'completed' 
            ? 'bg-green-100 text-green-700' 
            : exercise.status === 'in-progress'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-gray-100 text-gray-700'
        }`}>
          {statusLabel[exercise.status]}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
        <div className="bg-blue-50 rounded p-2">
          <p className="text-xs text-gray-600">Reps</p>
          <p className="font-bold text-sm text-blue-600">{exercise.reps}</p>
        </div>
        <div className="bg-emerald-50 rounded p-2">
          <p className="text-xs text-gray-600">Sets</p>
          <p className="font-bold text-sm text-emerald-600">{exercise.sets}</p>
        </div>
        <div className="bg-purple-50 rounded p-2">
          <p className="text-xs text-gray-600">Duration</p>
          <p className="font-bold text-sm text-purple-600">{exercise.duration}</p>
        </div>
        <div className="bg-orange-50 rounded p-2">
          <p className="text-xs text-gray-600">Muscle</p>
          <p className="font-bold text-sm text-orange-600 truncate">{exercise.muscleGroup}</p>
        </div>
        <div className="bg-pink-50 rounded p-2">
          <p className="text-xs text-gray-600">Level</p>
          <p className="font-bold text-sm text-pink-600">{exercise.difficulty}</p>
        </div>
      </div>

      <button
        onClick={onComplete}
        className={`w-full py-2 rounded-lg font-semibold text-white transition ${
          exercise.status === 'completed'
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-600 to-emerald-600 hover:shadow-lg'
        }`}
        disabled={exercise.status === 'completed'}
      >
        {exercise.status === 'completed' ? '✓ Completed' : 'Mark as Complete'}
      </button>
    </div>
  );
}

// Additional helper components continue below
function HealthTipCard({ title, items, color }) {
  const bgGradient = {
    emerald: 'from-emerald-50 to-emerald-100 border-emerald-300',
    red: 'from-red-50 to-red-100 border-red-300',
    purple: 'from-purple-50 to-purple-100 border-purple-300',
  };

  return (
    <div className={`bg-gradient-to-br ${bgGradient[color]} rounded-lg p-4 border`}>
      <h3 className="font-bold text-gray-800 mb-3">{title}</h3>
      <ul className="space-y-2 text-sm text-gray-700">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="mt-1">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QualityIndicator({ label, value }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="font-semibold text-sm">{label}</span>
        <span className="text-sm font-bold text-blue-600">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function MilestoneCard({ icon, title, description, date, locked }) {
  return (
    <div className={`border-2 rounded-lg p-4 transition ${
      locked 
        ? 'border-gray-300 bg-gray-50 opacity-50' 
        : 'border-yellow-400 bg-yellow-50 hover:shadow-md'
    }`}>
      <div className="flex items-start gap-3">
        <span className={`text-3xl ${locked ? 'opacity-50' : ''}`}>{icon}</span>
        <div className="flex-1">
          <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
          <p className="text-xs text-gray-600 mt-1">{description}</p>
          <p className={`text-xs mt-2 font-semibold ${locked ? 'text-gray-500' : 'text-yellow-600'}`}>
            {locked ? '🔒 ' : '✓ '}
            {date}
          </p>
        </div>
      </div>
    </div>
  );
}

function TherapySection() {
  const [activeExercise, setActiveExercise] = useState(null);
  const [completedToday, setCompletedToday] = useState(therapyPlan.filter(e => e.status === 'completed').length);

  const handleCompleteExercise = (id) => {
    setCompletedToday(completedToday + 1);
  };

  return (
    <div className="space-y-6">
      {/* Today's Progress */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">Therapy Sessions Today</h2>
            <p className="text-emerald-100 mt-2">Keep up the great work on your recovery!</p>
          </div>
          <div className="text-right">
            <p className="text-6xl font-bold">{completedToday}/{therapyPlan.length}</p>
            <p className="text-emerald-100 text-sm mt-1">Completed</p>
          </div>
        </div>
      </div>

      {/* Therapy Exercises List */}
      <div className="grid grid-cols-1 gap-4">
        {therapyPlan.map((exercise) => (
          <TherapyExerciseDetailCard 
            key={exercise.id} 
            exercise={exercise}
            onComplete={() => handleCompleteExercise(exercise.id)}
          />
        ))}
      </div>

      {/* Instructions & Safety Rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 shadow-lg">
          <h3 className="font-bold text-blue-900 mb-4 text-lg flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            📋 General Instructions
          </h3>
          <ul className="space-y-3 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span className="text-lg">✓</span>
              <span>Perform each exercise slowly and with control</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">✓</span>
              <span>Rest 60 seconds between sets</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">✓</span>
              <span>Move only as far as comfortable</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">✓</span>
              <span>Stop immediately if you experience sharp pain</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">✓</span>
              <span>Log your completion for tracking progress</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-6 border border-emerald-200 shadow-lg">
          <h3 className="font-bold text-emerald-900 mb-4 text-lg flex items-center gap-2">
            🎯 Weekly Goals
          </h3>
          <ul className="space-y-3 text-sm text-emerald-800">
            <li className="flex items-start gap-2">
              <span className="text-lg">⭐</span>
              <span>Complete 5 out of 7 therapy sessions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">⭐</span>
              <span>Maintain proper exercise form and technique</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">⭐</span>
              <span>Track EMG signal improvements</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">⭐</span>
              <span>Increase range of motion by 5 degrees</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">⭐</span>
              <span>Build muscle endurance and strength</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Safety Warnings */}
      <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
        <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          ⚠️ Important Safety Notes
        </h3>
        <ul className="space-y-2 text-sm text-red-800">
          <li>• Do not exercise if you have or suspect a fever</li>
          <li>• Avoid exercises immediately after eating heavy meals</li>
          <li>• If you experience chest pain, shortness of breath, or dizziness, stop and contact your doctor</li>
          <li>• Always exercise in a safe environment to prevent falls</li>
        </ul>
      </div>
    </div>
  );
}

function ProgressSection() {
  const totalDays = mockPatient.daysPost;
  const recoveryPercentage = mockRecoveryMetrics.recoveryScore;
  
  return (
    <div className="space-y-6">
      {/* Overall Recovery Status */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
        <h2 className="text-3xl font-bold mb-4">Your Recovery Journey</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/20 backdrop-blur rounded-lg p-4">
            <p className="text-purple-100 text-sm">Current Recovery</p>
            <p className="text-4xl font-bold mt-1">{recoveryPercentage}%</p>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-lg p-4">
            <p className="text-purple-100 text-sm">Days Progressing</p>
            <p className="text-4xl font-bold mt-1">{totalDays}</p>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-lg p-4">
            <p className="text-purple-100 text-sm">Est. Full Recovery</p>
            <p className="text-4xl font-bold mt-1">12-16 weeks</p>
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Weekly Recovery Trend</h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={weeklyProgressData}>
            <defs>
              <linearGradient id="colorRecovery" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip 
              contentStyle={{ backgroundColor: '#f9fafb', border: 'none', borderRadius: '8px' }}
            />
            <Area 
              type="monotone" 
              dataKey="recovery" 
              stroke="#3b82f6" 
              fillOpacity={1} 
              fill="url(#colorRecovery)"
              name="Actual Recovery"
            />
            <Area 
              type="monotone" 
              dataKey="target" 
              stroke="#d1d5db" 
              fillOpacity={0}
              strokeDasharray="5 5"
              name="Target Recovery"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Milestones & Achievements */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-yellow-500" />
          Achievements Unlocked
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MilestoneCard 
            icon="🎉"
            title="30-Day Champion"
            description="Completed 30 days of continuous therapy"
            date="2 weeks ago"
            locked={false}
          />
          <MilestoneCard 
            icon="💪"
            title="Strong Grip Milestone"
            description="Achieved 50% grip strength improvement"
            date="1 week ago"
            locked={false}
          />
          <MilestoneCard 
            icon="🏃"
            title="Full ROM Achieved"
            description="100% range of motion restored"
            date="Coming soon"
            locked={true}
          />
          <MilestoneCard 
            icon="🌟"
            title="Full Recovery Master"
            description="Complete motor function restoration"
            date="In 3-4 weeks"
            locked={true}
          />
        </div>
      </div>

      {/* Recovery Metrics Breakdown */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">📈 Detailed Metrics</h3>
        <div className="space-y-4">
          <DetailedMetric label="Muscle Strength" value={mockRecoveryMetrics.strengthScore} trend="↑ +3%" />
          <DetailedMetric label="Range of Motion" value={mockRecoveryMetrics.mobilityScore} trend="↑ +4%" />
          <DetailedMetric label="Coordination" value={mockRecoveryMetrics.coordinationScore} trend="Stable" />
          <DetailedMetric label="Sensitivity" value={mockRecoveryMetrics.sensitivityScore} trend="↑ +2%" />
        </div>
      </div>

      {/* Recovery Timeline */}
      <div className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">📅 Expected Recovery Timeline</h3>
        <div className="space-y-4">
          <TimelineItem 
            phase="Acute Phase (0-3 weeks)"
            description="Focus on preventing complications and initiating movement"
            status="completed"
          />
          <TimelineItem 
            phase="Early Recovery (3-8 weeks)"
            description="Significant motor recovery and strength improvement"
            status="completed"
          />
          <TimelineItem 
            phase="Late Recovery (8-12 weeks)" 
            description="Refinement of movement and function optimization"
            status="in-progress"
          />
          <TimelineItem 
            phase="Chronic Phase (12+ weeks)"
            description="Long-term recovery and maintenance therapy"
            status="pending"
          />
        </div>
      </div>
    </div>
  );
}



function ProgressCard({ title, value, subtitle, color }) {
  const colorMap = {
    blue: 'from-blue-50 to-blue-100 text-blue-600 border-blue-300',
    emerald: 'from-emerald-50 to-emerald-100 text-emerald-600 border-emerald-300',
    purple: 'from-purple-50 to-purple-100 text-purple-600 border-purple-300',
  };

  return (
    <div className={`bg-gradient-to-br ${colorMap[color]} border rounded-xl p-6 text-center`}>
      <p className="text-sm font-semibold text-gray-600">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
      <p className="text-xs text-gray-600 mt-1">{subtitle}</p>
    </div>
  );
}

function MetricBarChart({ label, value }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm font-semibold text-gray-700">{label}</span>
        <span className="text-sm font-bold text-emerald-600">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div className="bg-gradient-to-r from-blue-500 to-emerald-500 h-3 rounded-full" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

// Additional Helper Components
function AIRecommendationCard({ recommendation }) {
  const bgColor = {
    improvement: 'from-green-50 to-green-100 border-green-200',
    exercise: 'from-purple-50 to-purple-100 border-purple-200',
    alert: 'from-yellow-50 to-yellow-100 border-yellow-200',
  };

  return (
    <div className={`bg-gradient-to-br ${bgColor[recommendation.type]} border rounded-lg p-4 hover:shadow-md transition cursor-pointer`}>
      <div className="flex items-start gap-3">
        <div className="text-2xl">{recommendation.icon}</div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-800 text-sm">{recommendation.title}</h4>
          <p className="text-xs text-gray-700 mt-1">{recommendation.description}</p>
          <button className="mt-3 text-xs font-semibold text-blue-600 hover:text-blue-700">
            {recommendation.action} →
          </button>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, color, trend }) {
  const colors = {
    blue: 'from-blue-50 to-blue-100 border-blue-200 text-blue-600',
    emerald: 'from-emerald-50 to-emerald-100 border-emerald-200 text-emerald-600',
    purple: 'from-purple-50 to-purple-100 border-purple-200 text-purple-600',
    red: 'from-red-50 to-red-100 border-red-200 text-red-600',
  };

  return (
    <div className={`bg-gradient-to-br ${colors[color]} border rounded-lg p-4 shadow-sm hover:shadow-md transition`}>
      <div className={color === 'blue' ? 'text-blue-600' : color === 'emerald' ? 'text-emerald-600' : color === 'purple' ? 'text-purple-600' : 'text-red-600'}>
        {icon}
      </div>
      <p className="text-sm text-gray-600 mt-2">{label}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      {trend && <p className="text-xs text-gray-600 mt-1">{trend}</p>}
    </div>
  );
}

function TherapyExerciseDetailCard({ exercise, onComplete }) {
  const statusLabel = {
    pending: 'Not Started',
    in_progress: 'In Progress',
    completed: 'Completed'
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-5 hover:border-blue-400 transition">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-lg font-bold text-gray-800">{exercise.id}. {exercise.name}</h4>
          <p className="text-sm text-gray-600 mt-1">{exercise.description}</p>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ${
          exercise.status === 'completed' 
            ? 'bg-green-100 text-green-700' 
            : exercise.status === 'in_progress'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-gray-100 text-gray-700'
        }`}>
          {statusLabel[exercise.status]}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
        <div className="bg-blue-50 rounded p-2">
          <p className="text-xs text-gray-600">Reps</p>
          <p className="font-bold text-sm text-blue-600">{exercise.reps}</p>
        </div>
        <div className="bg-emerald-50 rounded p-2">
          <p className="text-xs text-gray-600">Sets</p>
          <p className="font-bold text-sm text-emerald-600">{exercise.sets}</p>
        </div>
        <div className="bg-purple-50 rounded p-2">
          <p className="text-xs text-gray-600">Duration</p>
          <p className="font-bold text-sm text-purple-600">{exercise.duration}</p>
        </div>
        <div className="bg-orange-50 rounded p-2">
          <p className="text-xs text-gray-600">Muscle</p>
          <p className="font-bold text-sm text-orange-600 truncate">{exercise.muscleGroup}</p>
        </div>
        <div className="bg-pink-50 rounded p-2">
          <p className="text-xs text-gray-600">Level</p>
          <p className="font-bold text-sm text-pink-600">{exercise.difficulty}</p>
        </div>
      </div>

      <button
        onClick={onComplete}
        className={`w-full py-2 rounded-lg font-semibold text-white transition ${
          exercise.status === 'completed'
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-600 to-emerald-600 hover:shadow-lg'
        }`}
        disabled={exercise.status === 'completed'}
      >
        {exercise.status === 'completed' ? '✓ Completed' : 'Mark as Complete'}
      </button>
    </div>
  );
}

function DetailedMetric({ label, value, trend }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-gray-800">{label}</span>
        <span className="text-xs font-bold text-emerald-600">{trend}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="text-sm text-gray-600 mt-2">{value}% of target</p>
    </div>
  );
}

function TimelineItem({ phase, description, status }) {
  const statusStyles = {
    completed: 'border-green-500 bg-green-50',
    'in-progress': 'border-blue-500 bg-blue-50',
    pending: 'border-gray-300 bg-gray-50'
  };

  const statusIcon = {
    completed: '✓',
    'in-progress': '⏳',
    pending: '○'
  };

  return (
    <div className={`border-l-4 ${statusStyles[status]} pl-4 pb-4`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg font-bold">{statusIcon[status]}</span>
        <h4 className="font-bold text-gray-800">{phase}</h4>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function NavButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
        active 
          ? 'bg-white/20 text-white shadow-lg' 
          : 'text-blue-100 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}
