import React, { useState } from 'react';
import { CheckCircle2, Clock, Zap, AlertCircle, ChevronDown, ChevronUp, Play } from 'lucide-react';

const ExerciseGuide = ({ therapyPlan }) => {
  const [expandedExercise, setExpandedExercise] = useState(null);
  const [completedExercises, setCompletedExercises] = useState([]);

  const toggleComplete = (id) => {
    setCompletedExercises(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 1: return { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Beginner' };
      case 2: return { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Easy' };
      case 3: return { bg: 'bg-amber-100', text: 'text-amber-700', label: 'Moderate' };
      case 4: return { bg: 'bg-red-100', text: 'text-red-700', label: 'Advanced' };
      default: return { bg: 'bg-slate-100', text: 'text-slate-700', label: 'Standard' };
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'CRITICAL': return 'border-l-4 border-l-red-500 bg-red-50';
      case 'HIGH': return 'border-l-4 border-l-orange-500 bg-orange-50';
      default: return 'border-l-4 border-l-blue-500 bg-blue-50';
    }
  };

  const getTotalMinutes = () => {
    return therapyPlan.reduce((sum, ex) => {
      const minutes = parseInt(ex.duration);
      return sum + minutes;
    }, 0);
  };

  const completionRate = Math.round((completedExercises.length / therapyPlan.length) * 100);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-white bg-opacity-20 flex items-center justify-center text-white">
              <Play size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Today's Therapy Plan</h2>
              <p className="text-purple-100 text-sm">Personalized EMG-Guided Exercises</p>
            </div>
          </div>
          <div className="text-right text-white">
            <p className="text-3xl font-bold">{getTotalMinutes()} min</p>
            <p className="text-sm text-purple-100">{completionRate}% completed</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full transition-all duration-500 rounded-full"
            style={{ width: `${completionRate}%` }}
          />
        </div>

        {/* Exercise List */}
        <div className="space-y-3">
          {therapyPlan.map((exercise) => {
            const difficulty = getDifficultyColor(exercise.difficultyLevel);
            const isCompleted = completedExercises.includes(exercise.id);
            const isExpanded = expandedExercise === exercise.id;

            return (
              <div 
                key={exercise.id}
                className={`rounded-lg overflow-hidden transition-all duration-300 ${getPriorityColor(exercise.priority)}`}
              >
                <button
                  onClick={() => setExpandedExercise(isExpanded ? null : exercise.id)}
                  className="w-full"
                >
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center space-x-4 flex-1 text-left">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleComplete(exercise.id);
                        }}
                        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          isCompleted 
                            ? 'bg-gradient-to-r from-emerald-400 to-teal-500 border-emerald-500' 
                            : 'border-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {isCompleted && <CheckCircle2 size={20} className="text-white" />}
                      </button>
                      
                      <div className="flex-1">
                        <h3 className={`font-bold text-slate-800 ${isCompleted ? 'line-through opacity-60' : ''}`}>
                          {exercise.name}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1">
                          Target: {exercise.muscleTarget}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${difficulty.bg} ${difficulty.text}`}>
                          {difficulty.label}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${exercise.priority === 'CRITICAL' ? 'bg-red-200 text-red-800' : 'bg-orange-200 text-orange-800'}`}>
                          {exercise.priority}
                        </span>
                      </div>

                      <button 
                        onClick={(e) => e.stopPropagation()}
                        className="flex-shrink-0"
                      >
                        {isExpanded ? 
                          <ChevronUp className="text-slate-600" size={20} /> : 
                          <ChevronDown className="text-slate-600" size={20} />
                        }
                      </button>
                    </div>
                  </div>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-2 border-t border-opacity-20 space-y-3">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="bg-white rounded-lg p-3 border border-slate-200">
                        <p className="text-xs text-slate-600 font-semibold">Duration</p>
                        <p className="text-sm font-bold text-slate-800 mt-1 flex items-center">
                          <Clock size={14} className="mr-1" /> {exercise.duration}
                        </p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-slate-200">
                        <p className="text-xs text-slate-600 font-semibold">Frequency</p>
                        <p className="text-sm font-bold text-slate-800 mt-1">{exercise.frequency}</p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-slate-200">
                        <p className="text-xs text-slate-600 font-semibold">Repetitions</p>
                        <p className="text-sm font-bold text-slate-800 mt-1">{exercise.reps}</p>
                      </div>
                      <div className="bg-white rounded-lg p-3 border border-slate-200">
                        <p className="text-xs text-slate-600 font-semibold">EMG Focus</p>
                        <p className="text-sm font-bold text-slate-800 mt-1 flex items-center">
                          <Zap size={14} className="mr-1" /> {exercise.emgFocus}
                        </p>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-slate-200">
                      <h4 className="font-bold text-slate-800 text-sm mb-2">📋 Expected Outcome</h4>
                      <p className="text-sm text-slate-700">{exercise.expectedOutcome}</p>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-md">
                        ▶ Start Exercise
                      </button>
                      <button className="flex-1 border-2 border-slate-300 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-lg font-medium transition-all">
                        📖 Instructions
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Daily Reminder */}
        <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4 border border-indigo-300 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-indigo-700 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-indigo-900">Daily Therapy Reminder</p>
            <p className="text-sm text-indigo-800 mt-1">Complete all exercises today to maintain consistent neuroplasticity stimulation. Your therapist can track your progress in real-time.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseGuide;
