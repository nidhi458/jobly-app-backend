const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  company: String,
  position: String,
  type: String,
  location: String,
  createdBy: String,
});

module.exports = mongoose.model("Job", jobSchema);