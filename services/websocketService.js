const WebSocket = require('ws');
const Feature = require('../models/Feature');

class WebSocketService {
  constructor() {
    this.wss = null;
    this.clients = new Map();
  }

  initialize(server) {
    this.wss = new WebSocket.Server({ server, path: '/ws' });
    
    this.wss.on('connection', (ws) => {
      console.log('New WebSocket client connected');
      
      const clientId = this.generateClientId();
      this.clients.set(clientId, ws);

      ws.on('message', async (message) => {
        try {
          const data = JSON.parse(message);
          await this.handleMessage(ws, data);
        } catch (error) {
          console.error('Error handling WebSocket message:', error);
          ws.send(JSON.stringify({
            type: 'error',
            message: 'Invalid message format'
          }));
        }
      });

      ws.on('close', () => {
        console.log('Client disconnected');
        this.clients.delete(clientId);
      });

      ws.on('error', (error) => {
        console.error('WebSocket error:', error);
        this.clients.delete(clientId);
      });
    });

    console.log('WebSocket server initialized');
  }

  generateClientId() {
    return Math.random().toString(36).substr(2, 9);
  }

  async handleMessage(ws, data) {
    switch (data.type) {
      case 'get_features':
        if (data.mfe) {
          const features = await this.getFeatures(data.mfe);
          ws.send(JSON.stringify({
            type: 'feature_config',
            mfe: data.mfe,
            features: features.features || {}
          }));
        }
        break;
      default:
        ws.send(JSON.stringify({
          type: 'error',
          message: 'Unknown message type'
        }));
    }
  }

  async getFeatures(mfe) {
    try {
      let featureDoc = await Feature.findOne({ mfe });
      
      if (!featureDoc) {
        const defaultFeatures = {
          dashboard: {
            enabled: true,
            name: 'Dashboard',
            icon: '📊',
            lastUpdated: new Date().toISOString()
          },
          reports: {
            enabled: true,
            name: 'Reports',
            icon: '📋',
            lastUpdated: new Date().toISOString()
          },
          analytics: {
            enabled: false,
            name: 'Analytics',
            icon: '📈',
            lastUpdated: new Date().toISOString()
          },
          admin: {
            enabled: true,
            name: 'Admin Panel',
            icon: '⚙️',
            lastUpdated: new Date().toISOString()
          }
        };

        featureDoc = new Feature({
          mfe,
          features: defaultFeatures
        });
        await featureDoc.save();
      }

      return featureDoc;
    } catch (error) {
      console.error('Error getting features:', error);
      return { features: {} };
    }
  }

  async toggleFeature(mfe, featureKey, enabled) {
    try {
      let featureDoc = await Feature.findOne({ mfe });
      
      if (!featureDoc) {
        featureDoc = await this.getFeatures(mfe);
      }

      if (featureDoc.features[featureKey]) {
        featureDoc.features[featureKey].enabled = enabled;
        featureDoc.features[featureKey].lastUpdated = new Date().toISOString();
        
        await Feature.updateOne(
          { mfe },
          { $set: { features: featureDoc.features } }
        );

        this.broadcastToClients({
          type: 'feature_updated',
          mfe,
          feature: featureKey,
          enabled,
          timestamp: new Date().toISOString()
        });

        return { success: true, message: 'Feature updated' };
      } else {
        return { success: false, message: 'Feature not found' };
      }
    } catch (error) {
      console.error('Error toggling feature:', error);
      return { success: false, message: 'Database error' };
    }
  }

  broadcastToClients(message) {
    const messageStr = JSON.stringify(message);
    const disconnectedClients = [];

    this.clients.forEach((ws, clientId) => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(messageStr);
      } else {
        disconnectedClients.push(clientId);
      }
    });

    disconnectedClients.forEach(clientId => {
      this.clients.delete(clientId);
    });
  }
}

module.exports = new WebSocketService();