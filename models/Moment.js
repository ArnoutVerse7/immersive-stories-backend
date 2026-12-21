const mongoose = require('mongoose');

const momentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    year: { type: Number, required: true, min: 2009, max: 2030 },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['record', 'goal', 'tournament', 'farewell'],
      default: 'goal',
    },
    stats: {
      goals: { type: Number, default: 0 },
      caps: { type: Number, default: 0 },
    },
    image: { type: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Moment', momentSchema);