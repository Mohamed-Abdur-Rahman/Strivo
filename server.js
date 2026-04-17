// server.js - STRIVO Backend Server for EMG Data Processing
// Comprehensive stroke rehabilitation backend with real-time data streaming

const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../dist')));

// Secret key for JWT
const JWT_SECRET = process.env.JWT_SECRET || 'strivo-secret-key-2026';

// ==================== DATABASE SETUP ====================
const db = new sqlite3.Database(':memory:'); // For production, use file-based DB

// Initialize database
db.serialize(() => {
  // Patients table
  db.run(`
    CREATE TABLE IF NOT EXISTS patients (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      gender TEXT,
      strokeType TEXT,
      strokeDate TEXT,
      affectedSide TEXT,
      email TEXT UNIQUE,
      password TEXT,
      createdAt TEXT,
      updatedAt TEXT
    )
  `);

  // EMG data table
  db.run(`
    CREATE TABLE IF NOT EXISTS emg_data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patientId TEXT NOT NULL,
      timestamp TEXT NOT NULL,
      channel1 REAL,
      channel2 REAL,
      channel3 REAL,
      channel4 REAL,
      signalQuality REAL,
      frequency REAL,
      amplitude REAL,
      FOREIGN KEY(patientId) REFERENCES patients(id)
    )
  `);

  // Recovery sessions table
  db.run(`
    CREATE TABLE IF NOT EXISTS recovery_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patientId TEXT NOT NULL,
      exerciseId TEXT,
      exerciseName TEXT,
      duration INTEGER,
      startTime TEXT,
      endTime TEXT,
      difficulty INTEGER,
      muscleTarget TEXT,
      emgGain REAL,
      completed BOOLEAN,
      notes TEXT,
      FOREIGN KEY(patientId) REFERENCES patients(id)
    )
  `);

  // Analysis results table
  db.run(`
    CREATE TABLE IF NOT EXISTS analysis_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patientId TEXT NOT NULL,
      timestamp TEXT,
      recoveryScore REAL,
      muscleStrengthPrognosis REAL,
      category TEXT,
      prognosis TEXT,
      topFactors TEXT,
      nextMilestone TEXT,
      daysToNextMilestone INTEGER,
      FOREIGN KEY(patientId) REFERENCES patients(id)
    )
  `);

  console.log('✅ Database tables initialized');
});

// ==================== AUTHENTICATION ====================

// Register endpoint
app.post('/api/auth/register', async (req, res) => {
  const { name, age, gender, strokeType, strokeDate, affectedSide, email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const patientId = `PATIENT-${Date.now()}`;

    db.run(
      `INSERT INTO patients (id, name, age, gender, strokeType, strokeDate, affectedSide, email, password, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [patientId, name, age, gender, strokeType, strokeDate, affectedSide, email, hashedPassword, new Date().toISOString(), new Date().toISOString()],
      (err) => {
        if (err) {
          return res.status(400).json({ error: 'Email already exists' });
        }
        res.json({ success: true, patientId, message: 'Registration successful' });
      }
    );
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  db.get('SELECT * FROM patients WHERE email = ?', [email], async (err, patient) => {
    if (err || !patient) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    try {
      const validPassword = await bcrypt.compare(password, patient.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ patientId: patient.id, email: patient.email }, JWT_SECRET, {
        expiresIn: '7d'
      });

      res.json({ success: true, token, patientId: patient.id, patient });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
});

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.patientId = decoded.patientId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// ==================== PATIENT ENDPOINTS ====================

// Get patient profile
app.get('/api/patient/profile', verifyToken, (req, res) => {
  db.get('SELECT * FROM patients WHERE id = ?', [req.patientId], (err, patient) => {
    if (err || !patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json(patient);
  });
});

// Update patient profile
app.put('/api/patient/profile', verifyToken, (req, res) => {
  const { name, age, gender, strokeType, affectedSide } = req.body;

  db.run(
    `UPDATE patients SET name = ?, age = ?, gender = ?, strokeType = ?, affectedSide = ?, updatedAt = ?
     WHERE id = ?`,
    [name, age, gender, strokeType, affectedSide, new Date().toISOString(), req.patientId],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, message: 'Profile updated' });
    }
  );
});

// ==================== EMG DATA ENDPOINTS ====================

// Save EMG data point
app.post('/api/emg/data', verifyToken, (req, res) => {
  const { channel1, channel2, channel3, channel4, signalQuality, frequency, amplitude } = req.body;

  db.run(
    `INSERT INTO emg_data (patientId, timestamp, channel1, channel2, channel3, channel4, signalQuality, frequency, amplitude)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [req.patientId, new Date().toISOString(), channel1, channel2, channel3, channel4, signalQuality, frequency, amplitude],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, message: 'EMG data saved' });
    }
  );
});

// Get EMG data (last N minutes)
app.get('/api/emg/data/:minutes', verifyToken, (req, res) => {
  const minutes = parseInt(req.params.minutes) || 60;
  const cutoffTime = new Date(Date.now() - minutes * 60000).toISOString();

  db.all(
    `SELECT * FROM emg_data WHERE patientId = ? AND timestamp > ? ORDER BY timestamp DESC LIMIT 1000`,
    [req.patientId, cutoffTime],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ data: rows || [], count: rows?.length || 0 });
    }
  );
});

// Get latest EMG metrics
app.get('/api/emg/latest', verifyToken, (req, res) => {
  db.get(
    `SELECT * FROM emg_data WHERE patientId = ? ORDER BY timestamp DESC LIMIT 1`,
    [req.patientId],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row || { message: 'No data yet' });
    }
  );
});

// ==================== RECOVERY ANALYSIS ====================

// Calculate recovery metrics (ML-based)
app.post('/api/analysis/calculate', verifyToken, (req, res) => {
  const { emgData } = req.body;

  if (!emgData || emgData.length === 0) {
    return res.status(400).json({ error: 'No EMG data provided' });
  }

  // ML Analysis: Calculate recovery metrics from EMG data
  const analysis = performMLAnalysis(emgData);

  // Save analysis result
  db.run(
    `INSERT INTO analysis_results 
     (patientId, timestamp, recoveryScore, muscleStrengthPrognosis, category, prognosis, topFactors, nextMilestone, daysToNextMilestone)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      req.patientId,
      new Date().toISOString(),
      analysis.recoveryScore,
      analysis.muscleStrengthPrognosis,
      analysis.category,
      analysis.prognosis,
      JSON.stringify(analysis.topFactors),
      analysis.nextMilestone,
      analysis.daysToNextMilestone
    ],
    (err) => {
      if (err) console.error('Error saving analysis:', err);
    }
  );

  res.json(analysis);
});

// Get latest analysis
app.get('/api/analysis/latest', verifyToken, (req, res) => {
  db.get(
    `SELECT * FROM analysis_results WHERE patientId = ? ORDER BY timestamp DESC LIMIT 1`,
    [req.patientId],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row) return res.json({ message: 'No analysis yet' });
      
      row.topFactors = JSON.parse(row.topFactors || '[]');
      res.json(row);
    }
  );
});

// ==================== THERAPY SESSIONS ====================

// Start therapy session
app.post('/api/session/start', verifyToken, (req, res) => {
  const { exerciseId, exerciseName, difficulty, muscleTarget } = req.body;

  db.run(
    `INSERT INTO recovery_sessions (patientId, exerciseId, exerciseName, difficulty, muscleTarget, startTime, completed)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [req.patientId, exerciseId, exerciseName, difficulty, muscleTarget, new Date().toISOString(), false],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, sessionId: this.lastID });
    }
  );
});

// Complete therapy session
app.post('/api/session/complete/:sessionId', verifyToken, (req, res) => {
  const { emgGain, notes } = req.body;

  db.run(
    `UPDATE recovery_sessions 
     SET completed = true, endTime = ?, emgGain = ?, notes = ?
     WHERE id = ? AND patientId = ?`,
    [new Date().toISOString(), emgGain, notes, req.params.sessionId, req.patientId],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, message: 'Session completed' });
    }
  );
});

// Get therapy history
app.get('/api/sessions/history', verifyToken, (req, res) => {
  db.all(
    `SELECT * FROM recovery_sessions WHERE patientId = ? ORDER BY startTime DESC LIMIT 50`,
    [req.patientId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ sessions: rows || [], count: rows?.length || 0 });
    }
  );
});

// ==================== ML ANALYSIS ENGINE ====================

/**
 * Perform ML-based analysis on EMG data
 * Analyzes signal patterns, muscle activation, recovery trends
 */
function performMLAnalysis(emgData) {
  // Calculate statistics from EMG signals
  const arrays = [
    emgData.map(d => d.channel1 || 0),
    emgData.map(d => d.channel2 || 0),
    emgData.map(d => d.channel3 || 0),
    emgData.map(d => d.channel4 || 0)
  ];

  const stats = arrays.map(arr => ({
    mean: arr.reduce((a, b) => a + b, 0) / arr.length,
    variance: calculateVariance(arr),
    max: Math.max(...arr),
    min: Math.min(...arr),
    rms: calculateRMS(arr)
  }));

  // Signal quality assessment
  const avgAmplitude = emgData.reduce((sum, d) => sum + (d.amplitude || 0), 0) / emgData.length;
  const avgQuality = emgData.reduce((sum, d) => sum + (d.signalQuality || 0), 0) / emgData.length;

  // Calculate recovery score (0-100)
  let recoveryScore = 40; // Base score
  
  if (avgAmplitude > 50) recoveryScore += 20;
  else if (avgAmplitude > 30) recoveryScore += 10;
  
  if (avgQuality > 80) recoveryScore += 15;
  else if (avgQuality > 60) recoveryScore += 8;

  // Check for signal stability (low variance = stable recovery)
  const avgVariance = stats.reduce((sum, s) => sum + s.variance, 0) / stats.length;
  if (avgVariance < 50) recoveryScore += 15;
  else if (avgVariance < 100) recoveryScore += 8;

  recoveryScore = Math.min(100, recoveryScore);

  // Muscle strength prognosis
  let muscleStrengthPrognosis = stats.reduce((sum, s) => sum + s.rms, 0) / stats.length;
  muscleStrengthPrognosis = Math.min(100, (muscleStrengthPrognosis / 100) * 100);

  // Determine category
  let category = 'Early Stage';
  if (recoveryScore >= 70) category = 'Excellent';
  else if (recoveryScore >= 50) category = 'Good';
  else if (recoveryScore >= 30) category = 'Fair';

  let prognosis = 'Moderate';
  if (muscleStrengthPrognosis >= 75) prognosis = 'Very Favorable';
  else if (muscleStrengthPrognosis >= 60) prognosis = 'Favorable';

  // Top factors
  const topFactors = [
    { name: 'Signal Amplitude', value: Math.round(avgAmplitude), type: 'positive' },
    { name: 'Signal Quality', value: Math.round(avgQuality), type: avgQuality > 70 ? 'positive' : 'caution' },
    { name: 'Signal Stability', value: Math.round(100 - (avgVariance / 200) * 100), type: 'positive' }
  ];

  return {
    recoveryScore: Math.round(recoveryScore),
    muscleStrengthPrognosis: Math.round(muscleStrengthPrognosis),
    category,
    prognosis,
    topFactors: topFactors.sort((a, b) => b.value - a.value).slice(0, 5),
    nextMilestone: recoveryScore < 50 ? '4-Week Assessment' : '8-Week Evaluation',
    daysToNextMilestone: recoveryScore < 50 ? 28 : 56,
    details: {
      avgAmplitude: Math.round(avgAmplitude * 100) / 100,
      avgQuality: Math.round(avgQuality),
      avgVariance: Math.round(avgVariance * 100) / 100,
      rms: stats.map(s => Math.round(s.rms * 100) / 100)
    }
  };
}

// Helper functions
function calculateVariance(arr) {
  const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
  return arr.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / arr.length;
}

function calculateRMS(arr) {
  return Math.sqrt(arr.reduce((sum, val) => sum + val * val, 0) / arr.length);
}

// ==================== WEBSOCKET FOR REAL-TIME DATA ====================

const connectedClients = new Map(); // patientId -> ws

wss.on('connection', (ws) => {
  console.log('✅ WebSocket client connected');

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);

      if (data.type === 'register') {
        const { patientId, token } = data;
        // Verify token here in production
        connectedClients.set(patientId, ws);
        ws.send(JSON.stringify({ type: 'registered', patientId }));
        console.log(`📍 Patient ${patientId} registered for real-time updates`);
      } else if (data.type === 'emg_data') {
        // Broadcast EMG data to connected clients
        broadcastToPatient(data.patientId, {
          type: 'emg_update',
          data: data.emgReading
        });
      }
    } catch (error) {
      console.error('WebSocket error:', error);
    }
  });

  ws.on('close', () => {
    console.log('❌ WebSocket client disconnected');
    // Remove from connectedClients
    for (let [patientId, client] of connectedClients.entries()) {
      if (client === ws) {
        connectedClients.delete(patientId);
      }
    }
  });
});

function broadcastToPatient(patientId, message) {
  const client = connectedClients.get(patientId);
  if (client && client.readyState === WebSocket.OPEN) {
    client.send(JSON.stringify(message));
  }
}

// ==================== EMG SENSOR SIMULATOR ====================

// Simulate EMG sensor data every 100ms
function startEMGSimulator() {
  setInterval(() => {
    // Simulate for each connected patient
    connectedClients.forEach((ws, patientId) => {
      const simulated = generateSimulatedEMGData();
      
      // Send real-time update via WebSocket
      ws.send(JSON.stringify({
        type: 'emg_data',
        data: simulated,
        timestamp: new Date().toISOString()
      }));
    });
  }, 100); // Update every 100ms
}

function generateSimulatedEMGData() {
  return {
    channel1: 45 + Math.sin(Date.now() / 1000) * 20 + Math.random() * 10,
    channel2: 38 + Math.cos(Date.now() / 1200) * 15 + Math.random() * 8,
    channel3: 42 + Math.sin(Date.now() / 800) * 18 + Math.random() * 9,
    channel4: 40 + Math.cos(Date.now() / 1500) * 16 + Math.random() * 7,
    signalQuality: 85 + Math.random() * 10,
    frequency: 1000 + Math.random() * 100,
    amplitude: 50 + Math.random() * 20
  };
}

// Start simulator
startEMGSimulator();

// ==================== UTILITIES ====================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// ==================== START SERVER ====================

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║          🧠 STRIVO Backend Server Started                  ║
║          Real-Time EMG Data Processing Engine              ║
╚════════════════════════════════════════════════════════════╝

📍 Server running on: http://localhost:${PORT}
🔄 WebSocket: ws://localhost:${PORT}
✅ EMG Simulator: Active (100ms updates)
📊 Database: In-Memory (SQLite)

Endpoints:
  POST   /api/auth/register ........................ Register patient
  POST   /api/auth/login .......................... Login patient
  GET    /api/patient/profile ..................... Get patient profile
  POST   /api/emg/data ............................ Save EMG reading
  GET    /api/emg/latest .......................... Get latest EMG
  POST   /api/analysis/calculate ................. Calculate recovery metrics
  POST   /api/session/start ....................... Start therapy session
  POST   /api/session/complete/:id ............... Complete session
  GET    /api/health ............................. Health check

🔌 WebSocket Events:
  register ....................................... Register for real-time
  emg_data ....................................... Receive live EMG updates
  analysis_update ................................ Receive analysis updates

Ready for connections! 🚀
  `);
});

module.exports = { app, server, db };
