const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  registration_no: {
    type: Number,
    required: true
  },
  project_title: {
    type: String,
    required: true,
    unique: true
  },
 technology_used: {
    type: String,
    required: true
  },
 guide_name: {
    type: String,
    required: true
  },
   project_status: {
    type: String,
    required: true
  },
  submission_date: {
    type: Date,
    required: true
  }
});

module.exports = mongoose.model("Student", studentSchema);