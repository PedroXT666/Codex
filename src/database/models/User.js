const { Schema, model } = require('mongoose');

const userSchema = new Schema(
  {
    userId: { type: String, required: true, unique: true },
    username: { type: String, required: true },
    studyTime: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    xp: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = model('User', userSchema);
