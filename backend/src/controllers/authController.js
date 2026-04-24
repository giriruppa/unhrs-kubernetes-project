// Handles all authentication: register, login, get profile

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
require('dotenv').config();

// ─────────────────────────────────────────
// REGISTER — Create new user account
// POST /api/auth/register
// ─────────────────────────────────────────
const register = async (req, res, next) => {
  try {
    const { name, email, password, role, phone } = req.body;

    // Check if email already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Hash the password (never store plain text passwords)
    // 12 = how many times to scramble (higher = more secure but slower)
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert new user into database
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, role, phone, created_at`,
      [name, email, hashedPassword, role || 'patient', phone]
    );

    const newUser = result.rows[0];

    // If role is patient, create a patient profile automatically
    if (newUser.role === 'patient') {
      await pool.query(
        'INSERT INTO patients (user_id) VALUES ($1)',
        [newUser.id]
      );
    }

    // Create JWT token so user can login immediately after registering
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: newUser
    });

  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────
// LOGIN — Authenticate user
// POST /api/auth/login
// ─────────────────────────────────────────
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 AND is_active = true',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const user = result.rows[0];

    // Compare entered password with stored hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Create JWT token (valid for 24 hours)
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    // Log this login action
    await pool.query(
      `INSERT INTO audit_logs (user_id, action, ip_address)
       VALUES ($1, $2, $3)`,
      [user.id, 'LOGIN', req.ip]
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      }
    });

  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────
// GET PROFILE — Get logged in user's info
// GET /api/auth/profile
// ─────────────────────────────────────────
const getProfile = async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, role, phone, created_at 
       FROM users WHERE id = $1`,
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      user: result.rows[0]
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getProfile };