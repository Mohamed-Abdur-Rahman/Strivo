// STRIVO API - Stroke Rehabilitation Engine

export const MOCK_PATIENTS = [
  {
    id: "STR-001",
    name: "John Thompson",
    age: 62,
    gender: "Male",
    strokeType: "Ischemic Right Hemisphere",
    strokeDate: "2025-12-15",
    daysPost: 28,
    affectedSide: "Left",
    diagnosis: "Acute Ischemic Stroke",
    therapyPhase: "Early Subacute (Week 4)",
    affectedMuscles: ["Left Biceps", "Left Forearm", "Left Hand"],
    vitals: {
      bp: "135/82",
      heartRate: 72,
      o2sat: 98
    },
    emgReadings: {
      baseline: 45,
      trend: "improving"
    }
  },
  {
    id: "STR-002",
    name: "Margaret Chen",
    age: 58,
    gender: "Female",
    strokeType: "Ischemic Left Hemisphere",
    strokeDate: "2025-11-20",
    daysPost: 55,
    affectedSide: "Right",
    diagnosis: "Left Hemisphere Ischemic Stroke",
    therapyPhase: "Subacute (Week 8)",
    affectedMuscles: ["Right Shoulder", "Right Arm", "Right Hand"],
    vitals: {
      bp: "128/78",
      heartRate: 68,
      o2sat: 99
    },
    emgReadings: {
      baseline: 62,
      trend: "steadily improving"
    }
  }
];

// Enhanced Recovery Metrics Analysis
export const analyzeRecoveryMetrics = async (patientData) => {
  await new Promise(resolve => setTimeout(resolve, 800));

  let recoveryScore = 40; // base recovery score
  let muscleStrengthPrognosis = 50;
  let factors = [];

  // Days post-stroke influence
  const daysPost = patientData.daysPost || 14;
  if (daysPost < 14) {
    recoveryScore += 15;
    factors.push({ name: "Acute Phase - High Neuroplasticity", value: 15, type: "positive" });
  } else if (daysPost < 90) {
    recoveryScore += 25;
    factors.push({ name: "Subacute Phase - Optimal Recovery Window", value: 25, type: "positive" });
  } else {
    recoveryScore += 12;
    factors.push({ name: "Chronic Phase - Brain Reorganization", value: 12, type: "positive" });
  }

  // Age factor
  if (patientData.age < 55) {
    recoveryScore += 10;
    factors.push({ name: "Younger Age - Better Neuroplasticity", value: 10, type: "positive" });
  } else if (patientData.age > 70) {
    recoveryScore -= 5;
    factors.push({ name: "Age > 70 - Slower Recovery Expected", value: -5, type: "caution" });
  }

  // EMG baseline strength
  const emgBaseline = patientData.emgReadings?.baseline || 40;
  if (emgBaseline > 60) {
    muscleStrengthPrognosis += 20;
    factors.push({ name: "Strong EMG Baseline Signal", value: 15, type: "positive" });
  } else if (emgBaseline < 30) {
    factors.push({ name: "Weak EMG Signal - Intensive Therapy Needed", value: -10, type: "caution" });
  }

  // Therapy compliance (simulated)
  recoveryScore += 15;
  factors.push({ name: "Consistent Home Therapy", value: 15, type: "positive" });

  // Hemisphere affected
  if (patientData.strokeType?.includes("Right")) {
    muscleStrengthPrognosis += 5;
    factors.push({ name: "Right Hemisphere - Motor Recovery Favorable", value: 5, type: "positive" });
  }

  recoveryScore = Math.min(recoveryScore, 95);
  muscleStrengthPrognosis = Math.min(muscleStrengthPrognosis, 90);

  const category = recoveryScore >= 70 ? "Excellent" : recoveryScore >= 50 ? "Good" : recoveryScore >= 30 ? "Fair" : "Early Stage";
  const prognosis = muscleStrengthPrognosis >= 75 ? "Very Favorable" : muscleStrengthPrognosis >= 60 ? "Favorable" : "Moderate";

  return {
    recoveryScore,
    muscleStrengthPrognosis,
    category,
    prognosis,
    topFactors: factors.sort((a,b) => Math.abs(b.value) - Math.abs(a.value)).slice(0, 5),
    nextMilestone: daysPost < 90 ? "90-Day Neuroplasticity Window Closure" : "Chronic Phase Adaptation",
    daysToNextMilestone: Math.max(0, 90 - daysPost)
  };
};

// EMG-Based Therapy Recommendations
export const generateTherapyPlan = async (patientData, recoveryMetrics) => {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const therapies = [];
  const daysPost = patientData.daysPost || 14;
  const affectedSide = patientData.affectedSide || "Left";

  // Phase-based exercise recommendations
  if (daysPost < 14) {
    // Acute Phase
    therapies.push({
      id: 1,
      name: "Passive Range of Motion (PROM)",
      duration: "15 min",
      frequency: "3x daily",
      reps: "10-15 per joint",
      muscleTarget: patientData.affectedMuscles?.[0] || "Upper Limb",
      expectedOutcome: "Prevent contractures, maintain joint mobility",
      difficultyLevel: 1,
      emgFocus: "Low - Neuromotor recovery initiation",
      priority: "CRITICAL"
    });
    
    therapies.push({
      id: 2,
      name: "Mirror Therapy Prep",
      duration: "10 min",
      frequency: "2x daily",
      reps: "Watch & visualize movements",
      muscleTarget: "Sensorimotor Cortex",
      expectedOutcome: "Neural pathway activation without demand",
      difficultyLevel: 1,
      emgFocus: "Very Low - Observation based",
      priority: "HIGH"
    });
  } else if (daysPost < 90) {
    // Subacute Phase
    therapies.push({
      id: 3,
      name: "Active-Assisted Range of Motion (AAROM)",
      duration: "20 min",
      frequency: "3x daily",
      reps: "12-20 repetitions",
      muscleTarget: patientData.affectedMuscles?.[0] || "Upper Limb",
      expectedOutcome: "Restore motor control, improve muscle activation",
      difficultyLevel: 2,
      emgFocus: "Medium - Active muscle recruitment",
      priority: "HIGH"
    });

    therapies.push({
      id: 4,
      name: "Task-Specific Training (Functional Reach)",
      duration: "25 min",
      frequency: "4x weekly",
      reps: "15-20 reaches to different targets",
      muscleTarget: `${affectedSide} Shoulder & Arm`,
      expectedOutcome: "Functional motor recovery, task-specific strength",
      difficultyLevel: 3,
      emgFocus: "Medium-High - Functional muscle patterns",
      priority: "CRITICAL"
    });

    therapies.push({
      id: 5,
      name: "Mirror Therapy with EMG Feedback",
      duration: "20 min",
      frequency: "3x weekly",
      reps: "Continue for 20-30 min sessions",
      muscleTarget: "Motor Cortex Reorganization",
      expectedOutcome: "Enhanced neuroplasticity, bilateral coordination",
      difficultyLevel: 2,
      emgFocus: "Medium - Bilateral motor planning",
      priority: "HIGH"
    });
  } else {
    // Chronic Phase
    therapies.push({
      id: 6,
      name: "Intensive Constraint-Induced Movement Therapy (CIMT)",
      duration: "30 min",
      frequency: "4-5x weekly",
      reps: "Progressive resistance cycles",
      muscleTarget: "All affected muscles",
      expectedOutcome: "Maximize chronic phase recovery, prevent learned non-use",
      difficultyLevel: 4,
      emgFocus: "High - Maximal muscle recruitment",
      priority: "CRITICAL"
    });

    therapies.push({
      id: 7,
      name: "Strength & Endurance Training",
      duration: "30 min",
      frequency: "3x weekly",
      reps: "Progressive resistance (bands/weights)",
      muscleTarget: "Affected limb musculature",
      expectedOutcome: "Build functional strength, improve motor control precision",
      difficultyLevel: 4,
      emgFocus: "High - Sustained muscle effort",
      priority: "HIGH"
    });
  }

  return therapies;
};

// Progress Simulation
export const simulateProgressProjection = async (patientData, therapyPlan) => {
  await new Promise(resolve => setTimeout(resolve, 600));

  const projections = [];
  const baselineScore = patientData.emgReadings?.baseline || 40;
  
  // 2-week projection
  projections.push({
    timeframe: "2 Weeks",
    expectedEMGGain: Math.round(baselineScore * 0.15),
    strengthGain: "12-18%",
    mobilityGain: "20-25%",
    confidenceLevel: "Very High",
    requiredAdherence: "90%+"
  });

  // 4-week projection
  projections.push({
    timeframe: "1 Month",
    expectedEMGGain: Math.round(baselineScore * 0.35),
    strengthGain: "30-45%",
    mobilityGain: "40-55%",
    confidenceLevel: "High",
    requiredAdherence: "85%+"
  });

  // 12-week projection
  projections.push({
    timeframe: "3 Months",
    expectedEMGGain: Math.round(baselineScore * 0.65),
    strengthGain: "60-75%",
    mobilityGain: "70-85%",
    confidenceLevel: "High",
    requiredAdherence: "80%+"
  });

  // 6-month projection
  projections.push({
    timeframe: "6 Months",
    expectedEMGGain: Math.round(baselineScore * 0.85),
    strengthGain: "80-95%",
    mobilityGain: "85-95%",
    confidenceLevel: "Medium",
    requiredAdherence: "75%+"
  });

  return projections;
};
