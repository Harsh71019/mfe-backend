const express = require('express');
const router = express.Router();
const mfeService = require('../services/mfeService');

router.post('/', async (req, res) => {
  try {
    const mfe = await mfeService.createMFE(req.body);
    res.status(201).json({
      success: true,
      data: mfe,
      message: 'MFE created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

router.get('/', async (req, res) => {
  try {
    const activeOnly = req.query.active === 'true';
    const mfes = await mfeService.getAllMFEs(activeOnly);
    res.json({
      success: true,
      data: mfes,
      count: mfes.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }
    const mfes = await mfeService.searchMFEs(q);
    res.json({
      success: true,
      data: mfes,
      count: mfes.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.get('/routes', async (req, res) => {
  try {
    const routeData = await mfeService.getActiveRoutes();
    res.json({
      success: true,
      data: routeData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const mfe = await mfeService.getMFEById(req.params.id);
    res.json({
      success: true,
      data: mfe
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const mfe = await mfeService.updateMFE(req.params.id, req.body);
    res.json({
      success: true,
      data: mfe,
      message: 'MFE updated successfully'
    });
  } catch (error) {
    const statusCode = error.message === 'MFE not found' ? 404 : 400;
    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
});

router.patch('/:id/toggle', async (req, res) => {
  try {
    const mfe = await mfeService.toggleMFEStatus(req.params.id);
    res.json({
      success: true,
      data: mfe,
      message: `MFE ${mfe.isActive ? 'activated' : 'deactivated'} successfully`
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const mfe = await mfeService.deleteMFE(req.params.id);
    res.json({
      success: true,
      data: mfe,
      message: 'MFE deleted successfully'
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;