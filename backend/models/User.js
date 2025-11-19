const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  googleId: String,
  email: { type: String, unique: true, required: true },
  displayName: String,
  password: { type: String },
  quizCompleted: { type: Boolean, default: false },
  quizResponses: { type: Object }, 
  // streak: { type: Number, default: 0 },
  lastTaskDate: { type: Date, default: null },
  points: { type: Number, default: 0 },
  
});

module.exports = mongoose.model('User', userSchema);
