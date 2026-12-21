const mongoose = require('mongoose');

const memorySchema = new mongoose.Schema(
  {
    author: { type: String, required: true, trim: true, maxlength: 50 },
    message: { type: String, required: true, trim: true, maxlength: 500 },
    emote: {
      type: String,
      enum: ['❤️', '🔥', '⚽', '😢', '👑'],
      default: '❤️',
    },
    moment: { type: mongoose.Schema.Types.ObjectId, ref: 'Moment' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Memory', memorySchema);