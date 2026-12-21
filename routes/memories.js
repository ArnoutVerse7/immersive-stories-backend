const express = require('express');
const Memory = require('../models/Memory');

const router = express.Router();

// GET /api/memories -> nieuwste eerst (optioneel ?moment=<id>)
router.get('/', async (req, res) => {
  try {
    const filter = req.query.moment ? { moment: req.query.moment } : {};
    const memories = await Memory.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json(memories);
  } catch (err) {
    res.status(500).json({ error: 'Kon herinneringen niet ophalen' });
  }
});

// POST /api/memories -> nieuwe herinnering
router.post('/', async (req, res) => {
  try {
    const { author, message, emote, moment } = req.body;
    const memory = await Memory.create({ author, message, emote, moment });
    res.status(201).json(memory);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Kon herinnering niet opslaan' });
  }
});

module.exports = router;