const mongoose = require("mongoose");

const JournalSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  mood: String,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Journal", JournalSchema);

