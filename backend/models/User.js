// --- backend/models/User.js ---
const mongoose = require('mongoose');

// 1. Define the Blueprint (Schema)
const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true // They cannot sign up without a name
  },
  email: { 
    type: String, 
    required: true, 
    unique: true   // Prevents two people from using the same email
  },
  password: { 
    type: String, 
    required: true // They need a password!
  }
}, { 
  timestamps: true // Magical trick: Automatically adds 'createdAt' and 'updatedAt' dates!
});

// 2. Compile the Schema into a Model and export it
module.exports = mongoose.model('User', userSchema);