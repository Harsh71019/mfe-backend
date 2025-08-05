const express = require('express');
const Feature = require('../models/Feature');
const websocketService = require('../services/websocketService');

const router = express.Router();

router.post('/toggle', async (req, res) => {
  try {
    const { mfe, feature, enabled } = req.body;

    if (!mfe || !feature || typeof enabled !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: mfe, feature, enabled'
      });
    }

    const result = await websocketService.toggleFeature(mfe, feature, enabled);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    console.error('Error toggling feature:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

router.get('/:mfe', async (req, res) => {
  try {
    const { mfe } = req.params;
    
    const featureDoc = await websocketService.getFeatures(mfe);
    
    res.json({
      mfe,
      features: featureDoc.features || {}
    });
  } catch (error) {
    console.error('Error getting features:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;