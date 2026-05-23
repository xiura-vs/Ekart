require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const User = require('./models/User'); 
const app = express();

app.use(cors());
app.use(express.json()); 

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Successfully connected to Local MongoDB!'))
  .catch((error) => console.log(' MongoDB connection error:', error));


app.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists!" });
    }
    const newUser = new User({
      name: name,
      email: email,
      password: password 
    });
    await newUser.save();
    res.status(201).json({ message: "User account created successfully!" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Server error during signup" });
  }
});

const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ message: "Account not found. Please sign up first!" });
    }
    if (user.password !== password) {
      return res.status(400).json({ message: "Incorrect password!" });
    }
    res.status(200).json({ 
      message: "Login successful!", 
      user: { name: user.name, email: user.email } // Sending a little data back so React knows who logged in
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
});