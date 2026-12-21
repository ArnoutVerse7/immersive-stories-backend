const express = require('express');
const mongoose = require('mongoose');
const Moment = require('../models/Moment');

const router = express.Router();

// GET /api/moments -> alle momenten, op volgorde
router.get('/', async (req, res) => {
  try {
    const moments = await Moment.find().sort({ order: 1, year: 1 });
    res.json(moments);
  } catch (err) {
    res.status(500).json({ error: 'Kon momenten niet ophalen' });
  }
});

// GET /api/moments/:id -> één moment
router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Ongeldig id' });
  }
  try {
    const moment = await Moment.findById(req.params.id);
    if (!moment) return res.status(404).json({ error: 'Moment niet gevonden' });
    res.json(moment);
  } catch (err) {
    res.status(500).json({ error: 'Kon moment niet ophalen' });
  }
});

module.exports = router;