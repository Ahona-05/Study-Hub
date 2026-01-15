const express = require('express');
const router = express.Router();
const db = require('../config/db'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendOTP = require('../utils/mailer');
const dotenv = require('dotenv');
dotenv.config();

// Register & send OTP
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  if(!name || !email || !password || !role){
    return res.status(400).json({ message: 'All fields are required' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  db.query(
    'INSERT INTO users (name, email, password, role, otp) VALUES (?, ?, ?, ?, ?)',
    [name, email, hashedPassword, role, otp],
    async (err, result) => {
      if(err) {
        if(err.code === 'ER_DUP_ENTRY') return res.status(400).json({ message: 'Email already exists' });
        return res.status(500).json({ message: err.message });
      }
      
      try {
        await sendOTP(email, otp);
        res.json({ message: 'OTP sent to your email' });
      } catch(e) {
        res.status(500).json({ message: 'Error sending OTP' });
      }
    }
  );
});

// Verify OTP
router.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  
  db.query('SELECT * FROM users WHERE email = ? AND otp = ?', [email, otp], (err, results) => {
    if(err) return res.status(500).json({ message: err.message });
    if(results.length === 0) return res.status(400).json({ message: 'Invalid OTP' });

    db.query('UPDATE users SET is_verified = 1, otp = NULL WHERE email = ?', [email], (err2) => {
      if(err2) return res.status(500).json({ message: err2.message });
      res.json({ message: 'User verified successfully' });
    });
  });
});

// Login (normal user + admin)
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Admin login
  if (email === "studyhub.atp@gmail.com" && password === "1234") {
    const token = jwt.sign(
      { id: "admin", email, isAdmin: true },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Admin login successful",
      token,
      user: { name: "Admin", email, role: "admin", isAdmin: true },
    });
  }

  // Normal user login (callback style)
  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    try {
      if(err) return res.status(500).json({ message: err.message });
      if(!results || results.length === 0)
        return res.status(400).json({ message: "User not found" });

      const user = results[0];

      if(Number(user.is_verified) !== 1)
        return res.status(400).json({ message: "Please verify OTP first" });

      const isMatch = await bcrypt.compare(password, user.password);
      if(!isMatch)
        return res.status(400).json({ message: "Invalid password" });

      const token = jwt.sign(
        { id: user.id, role: user.role, isAdmin: false },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login successful",
        token,
        user: {
          name: user.name,
          email: user.email,
          role: user.role,
          isAdmin: false,
        }
      });

    } catch (error) {
      console.error("LOGIN ERROR:", error);
      res.status(500).json({ message: "Server error during login" });
    }
  });
});

module.exports = router;
