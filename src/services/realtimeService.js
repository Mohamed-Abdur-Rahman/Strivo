// src/services/realtimeService.js - Real-Time EMG Data Streaming

class RealtimeEMGService {
  constructor() {
    this.ws = null;
    this.messageHandlers = {};
    this.isConnected = false;
    this.patientId = null;
    this.emgBuffer = [];
    this.maxBufferSize = 1000;
  }

  /**
   * Connect to WebSocket server for real-time EMG data
   * @param {string} patientId - Patient ID for connection
   * @param {string} token - JWT token for authentication
   */
  connect(patientId, token) {
    return new Promise((resolve, reject) => {
      try {
        const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:5000';
        this.ws = new WebSocket(wsUrl);
        this.patientId = patientId;

        this.ws.onopen = () => {
          console.log('✅ Connected to EMG server');
          this.isConnected = true;

          // Register patient for real-time updates
          this.ws.send(JSON.stringify({
            type: 'register',
            patientId,
            token
          }));

          resolve({ success: true, message: 'Connected to real-time server' });
        };

        this.ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);
            this.handleMessage(message);
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        this.ws.onerror = (error) => {
          console.error('❌ WebSocket error:', error);
          this.isConnected = false;
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('❌ Disconnected from EMG server');
          this.isConnected = false;
          // Attempt to reconnect after 3 seconds
          setTimeout(() => this.connect(patientId, token), 3000);
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Handle incoming WebSocket messages
   */
  handleMessage(message) {
    const { type, data } = message;

    if (type === 'registered') {
      console.log('📍 Registered for real-time updates:', data);
    } else if (type === 'emg_data') {
      // Add to buffer
      this.emgBuffer.push({
        timestamp: Date.now(),
        ...data
      });

      // Keep buffer size manageable
      if (this.emgBuffer.length > this.maxBufferSize) {
        this.emgBuffer.shift();
      }

      // Call registered handler
      this.callHandler('emg_update', data);
    } else if (type === 'analysis_update') {
      this.callHandler('analysis_update', data);
    } else if (type === 'alert') {
      this.callHandler('alert', data);
    }
  }

  /**
   * Register handler for specific message types
   */
  on(event, handler) {
    if (!this.messageHandlers[event]) {
      this.messageHandlers[event] = [];
    }
    this.messageHandlers[event].push(handler);
  }

  /**
   * Call registered handlers
   */
  callHandler(event, data) {
    if (this.messageHandlers[event]) {
      this.messageHandlers[event].forEach(handler => {
        try {
          handler(data);
        } catch (error) {
          console.error(`Error in ${event} handler:`, error);
        }
      });
    }
  }

  /**
   * Get buffered EMG data
   */
  getBuffer() {
    return [...this.emgBuffer];
  }

  /**
   * Get EMG statistics from buffer
   */
  getBufferStats() {
    if (this.emgBuffer.length === 0) return null;

    const channels = {
      channel1: [],
      channel2: [],
      channel3: [],
      channel4: []
    };

    this.emgBuffer.forEach(reading => {
      if (reading.channel1) channels.channel1.push(reading.channel1);
      if (reading.channel2) channels.channel2.push(reading.channel2);
      if (reading.channel3) channels.channel3.push(reading.channel3);
      if (reading.channel4) channels.channel4.push(reading.channel4);
    });

    return {
      count: this.emgBuffer.length,
      avgAmplitude: calculateAverage(this.emgBuffer.map(r => r.amplitude || 0)),
      avgQuality: calculateAverage(this.emgBuffer.map(r => r.signalQuality || 0)),
      channels: {
        channel1: calculateStats(channels.channel1),
        channel2: calculateStats(channels.channel2),
        channel3: calculateStats(channels.channel3),
        channel4: calculateStats(channels.channel4)
      }
    };
  }

  /**
   * Clear buffer
   */
  clearBuffer() {
    this.emgBuffer = [];
  }

  /**
   * Disconnect from server
   */
  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.isConnected = false;
      console.log('Disconnected from EMG server');
    }
  }

  /**
   * Send data to server
   */
  send(message) {
    if (this.isConnected && this.ws) {
      this.ws.send(JSON.stringify(message));
    }
  }
}

// Helper functions
function calculateAverage(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function calculateStats(arr) {
  if (arr.length === 0) return null;
  const mean = calculateAverage(arr);
  const variance = arr.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / arr.length;
  const stdDev = Math.sqrt(variance);

  return {
    mean: Math.round(mean * 100) / 100,
    min: Math.min(...arr),
    max: Math.max(...arr),
    stdDev: Math.round(stdDev * 100) / 100,
    variance: Math.round(variance * 100) / 100,
    rms: Math.sqrt(arr.reduce((sum, val) => sum + val * val, 0) / arr.length)
  };
}

// Export singleton
export const realtimeService = new RealtimeEMGService();

export default RealtimeEMGService;
