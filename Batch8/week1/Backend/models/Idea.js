const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema({
  prompt: String,
  aiResponse: String,
  category: String,
  createdAt: {type: Date, default: Date.now}
});

module.exports = mongoose.model('Idea', ideaSchema)