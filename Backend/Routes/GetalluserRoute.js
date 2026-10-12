// In whmcs.routes.js
const express = require('express');
const router = express.Router();
const WhmcsService = require('../services/whmcs.service');
const { User } = require('../Models/User'); 

// Endpoint to sync passwords from WHMCS
router.post('/sync-passwords', async (req, res) => {
  try {
    const result = await WhmcsService.syncWhmcsPasswordsToLocal(User);
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Password sync completed',
        summary: result.summary,
        failedDetails: result.failedDetails,
      });
    } else {
      res.status(500).json({
        success: false,
        message: result.message,
      });
    }
  } catch (error) {
    console.error('❌ Sync passwords error:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});





module.exports = router;