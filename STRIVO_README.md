# STRIVO Clinical Rehabilitation Engine
## Intelligent Stroke Recovery Monitoring & Therapy Optimization

### 🎯 Project Overview

**STRIVO** is an AI-powered clinical rehabilitation platform designed for stroke patients to monitor and optimize their recovery journey from home. The system leverages **EMG (Electromyography) signal analysis**, machine learning predictions, and interactive guidance to accelerate motor function recovery and enhance patient engagement.

---

## 🚀 Key Features

### 1. **Real-Time EMG Signal Monitoring**
- Capture and visualize electromagnetic muscle signals
- Track 24-hour EMG patterns with amplitude and activation metrics
- Monitor signal quality and muscle response during exercises
- Generate alerts for significant signal changes

### 2. **Recovery Metrics & Prognosis**
- AI-powered recovery score (0-100%)
- Muscle strength prognosis based on EMG baseline and age
- Recovery category classification (Excellent, Good, Fair, Early Stage)
- Neuroplasticity window tracking
- Phase-based therapy recommendations (Acute, Subacute, Chronic)

### 3. **Personalized Therapy Planning**
- Phase-specific exercise recommendations
- Duty-cycle adjusted difficulty levels (1-4)
- Priority-based exercise scheduling (CRITICAL, HIGH)
- EMG-guided focus for each exercise
- Real-time progress tracking

### 4. **Progress Projection Engine**
- 2-week, 1-month, 3-month, and 6-month outcome predictions
- Expected EMG gains and strength/mobility improvements
- Confidence levels for predictions
- Adherence requirements for success

### 5. **Patient-Centric Dashboard**
- Intuitive home-use interface
- Day-to-day exercise guidance
- Visual progress indicators
- Therapist communication integration

---

## 💻 Technology Stack

- **Frontend:** React 18 with Vite
- **UI Framework:** Tailwind CSS 3
- **Charting:** Recharts (EMG visualization & progress tracking)
- **Icons:** Lucide React
- **State Management:** React Hooks
- **Build Tool:** Vite 7

---

## 📁 Project Structure

```
ai-clinical-decision/
├── src/
│   ├── components/
│   │   ├── PatientInputForm.jsx          # Patient profile input with demos
│   │   ├── EMGVisualization.jsx          # Real-time EMG signal charts
│   │   ├── RecoveryProgressCard.jsx      # Overall recovery metrics
│   │   ├── ExerciseGuide.jsx             # Daily therapy plan with exercises
│   │   ├── ProgressProjection.jsx        # Timeline & recovery predictions
│   │   ├── RiskDisplayCard.jsx           # Risk assessment (legacy)
│   │   ├── ExplanationPanel.jsx          # Factor explanation (legacy)
│   │   ├── SimulationTable.jsx           # Simulation results (legacy)
│   │   └── FinalRecommendationCard.jsx   # Final recommendations (legacy)
│   ├── pages/
│   │   └── Dashboard.jsx                 # Main dashboard layout
│   ├── services/
│   │   └── api.js                        # Mock API with ML logic
│   ├── App.jsx                           # Root component with sidebar
│   ├── index.css                         # Global styles & animations
│   └── main.jsx                          # Entry point
├── public/
├── index.html                             # HTML template
├── standalone.html                        # Standalone version
├── vite.config.js                         # Vite configuration
├── tailwind.config.js                     # Tailwind configuration
├── postcss.config.js                      # PostCSS configuration
├── package.json                           # Dependencies
└── README.md                              # This file
```

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation Steps

```bash
# 1. Navigate to project directory
cd ai-clinical-decision

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser (default: http://localhost:5173)
```

---

## 🎮 How to Use

### For Patients

#### Step 1: Load Patient Profile
- Choose a **Demo Patient** (Quick Load) or enter custom patient details
- Fill in: Name, Age, Gender, Stroke Type, Affected Side, Days Post-Stroke, EMG Baseline
- Click "Analyze Patient"

#### Step 2: Review Recovery Metrics
- **Recovery Progress Card:** Shows overall recovery index, muscle strength prognosis, and recovery indicators
- **EMG Visualization:** Real-time muscle activity patterns across target muscle groups
- **Status Indicators:** Quick view of recovery category, prognosis, and milestone countdown

#### Step 3: Follow Daily Therapy Plan
- View personalized exercise recommendations in **Exercise Guide**
- Each exercise shows:
  - Duration and frequency
  - Repetitions and difficulty level
  - Target muscle and EMG focus
  - Priority level and expected outcomes
  - "Start Exercise" button for guided sessions

#### Step 4: Track Progress
- **Progress Projection Timeline:** View expected recovery milestones
- **6-Month Predictions:** See projected gains in strength, mobility, and EMG signals
- Mark exercises as complete to track adherence
- Monitor your trajectory against AI predictions

#### Step 5: Communicate with Therapist
- Click "Send Report" to share progress with clinical team
- Real-time EMG data synced to hospital dashboard
- Receive therapist feedback on therapy adjustments

---

## 🧠 AI Engine Capabilities

### Recovery Analysis Algorithm
The system analyzes multiple factors:
- **Time-based:** Days post-stroke and therapy phase
- **Age factor:** Neuroplasticity potential by age group
- **EMG metrics:** Baseline signal strength and trends
- **Therapy compliance:** Consistency and adherence scores
- **Hemisphere impact:** Right vs. left hemisphere stroke patterns

### Therapy Recommendations
- **Acute Phase (<14 days):** PROM, mirror therapy prep
- **Subacute Phase (14-90 days):** AAROM, task-specific training, mirror therapy with EMG feedback
- **Chronic Phase (>90 days):** CIMT, strength & endurance training

### Prognosis Prediction
- EMG signal recovery trajectory
- Functional strength gains timeline
- Mobility improvement projections
- Confidence intervals for predictions

---

## 🎨 UI/UX Highlights

- **Modern Gradient Design:** Blue-to-Emerald color scheme for positive reinforcement
- **Responsive Layout:** Mobile-first design with sidebar navigation
- **Interactive Charts:** Recharts for real-time data visualization
- **Smooth Animations:** Fade-in, slide-in, and pulse effects for engagement
- **Accessibility:** WCAG compliant with proper contrast ratios
- **Loading States:** Clear feedback during data processing

---

## 📊 Demo Patients

### Patient 1: John Thompson
- **Age:** 62, Male
- **Stroke:** Ischemic Right Hemisphere (28 days post)
- **Affected Side:** Left
- **EMG Baseline:** 45 µV
- **Phase:** Early Subacute (Week 4)

### Patient 2: Margaret Chen
- **Age:** 58, Female  
- **Stroke:** Ischemic Left Hemisphere (55 days post)
- **Affected Side:** Right
- **EMG Baseline:** 62 µV
- **Phase:** Subacute (Week 8)

---

## 🚀 Building for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview

# Linting (if configured)
npm run lint
```

Output: `dist/` folder with optimized static files

---

## 🔐 Data Privacy & Security Notes

- This demo uses mock/simulated data
- For production deployment:
  - Implement HIPAA-compliant encryption
  - Add user authentication (OAuth/Single Sign-On)
  - Use secure backend API with database
  - Enable audit logging for compliance
  - Add data encryption at rest and in transit

---

## 🛠️ Customization Guide

### Modify Recovery Thresholds
Edit `src/services/api.js` - `analyzeRecoveryMetrics()` function:
```javascript
// Adjust category thresholds
const category = recoveryScore >= 75 ? "Excellent" : // Modified
                 recoveryScore >= 55 ? "Good" : // Modified
                 recoveryScore >= 35 ? "Fair" : "Early Stage";
```

### Add New Exercises
Edit `src/services/api.js` - `generateTherapyPlan()` function:
```javascript
therapies.push({
  id: 99,
  name: "Your Exercise Name",
  duration: "20 min",
  frequency: "2x daily",
  // ... other properties
});
```

### Change Color Scheme
Edit `src/index.css` and Tailwind color classes throughout components:
```css
:root {
  --primary: #your-color;
  --accent: #your-color;
}
```

---

## 📱 Responsive Design

- **Mobile (< 640px):** Single column, full-width cards
- **Tablet (640px - 1024px):** 2-column grid layout
- **Desktop (> 1024px):** 12-column grid with sidebar

---

## 🐛 Known Limitations

- Mock API uses simulated data (not real patient data)
- EMG readings are synthetic (for demo purposes)
- No backend integration (local state only)
- No multi-user support (single patient per session)
- Progress projections are statistical estimates

---

## 📈 Future Roadmap

- [ ] Real EMG sensor integration
- [ ] Hospital therapist dashboard
- [ ] Mobile app (React Native)
- [ ] Video exercise libraries
- [ ] VR rehabilitation support
- [ ] Advanced ML models for predictions
- [ ] Multi-language support
- [ ] Cloud synchronization
- [ ] Wearable integration (Apple Watch, Fitbit)
- [ ] Social features for patient communities

---

## 🤝 Contributing

To enhance STRIVO:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/enhancement`)
3. Commit changes (`git commit -m 'Add enhancement'`)
4. Push to branch (`git push origin feature/enhancement`)
5. Open a Pull Request

---

## 📜 License

Proprietary - STRIVO Clinical Rehabilitation Engine
© 2025-2026 STRIVO. All rights reserved.

---

## 📞 Support & Contact

For clinical guidance and support:
- **Patient Hotline:** Emergency contact in healthcare settings
- **Therapist Portal:** Hospital integration available
- **Technical Support:** GitHub Issues

---

## 🙏 Acknowledgments

This system is designed to support clinical rehabilitation based on evidence-based neurorehabilitation principles:
- Neuroplasticity concepts
- Task-specific training methodologies
- EMG biofeedback approaches
- Constraint-induced movement therapy (CIMT)
- Mirror therapy techniques

**Disclaimer:** STRIVO is a clinical decision support tool. Always consult with qualified healthcare professionals for medical decisions.

---

## 📚 References

1. Stroke rehabilitation protocols (AHA/ASA guidelines)
2. EMG signal processing in rehabilitation
3. Neural plasticity in motor recovery
4. Motor control and learning theories
5. Evidence-based rehabilitation interventions

---

**STRIVO - Empowering Stroke Recovery, One Therapy Session at a Time** 🧠💪
