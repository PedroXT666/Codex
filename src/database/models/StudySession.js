const { Schema, model } = require('mongoose');

const studySessionSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    durationMinutes: { type: Number, required: true, default: 25 }
  },
  { timestamps: true }
);

module.exports = model('StudySession', studySessionSchema);
