// Handles all patient-related operations

const pool = require('../config/database');

// ─────────────────────────────────────────
// GET ALL PATIENTS — Admin and Doctor only
// GET /api/patients
// ─────────────────────────────────────────
const getAllPatients = async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.id,
        u.name,
        u.email,
        u.phone,
        p.date_of_birth,
        p.gender,
        p.blood_group,
        p.address,
        p.emergency_contact,
        p.emergency_phone,
        p.created_at
      FROM patients p
      JOIN users u ON p.user_id = u.id
      WHERE u.is_active = true
      ORDER BY p.created_at DESC
    `);

    res.status(200).json({
      success: true,
      count: result.rows.length,
      patients: result.rows
    });

  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────
// GET SINGLE PATIENT
// GET /api/patients/:id
// ─────────────────────────────────────────
const getPatientById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(`
      SELECT 
        p.id,
        u.name,
        u.email,
        u.phone,
        p.date_of_birth,
        p.gender,
        p.blood_group,
        p.address,
        p.emergency_contact,
        p.emergency_phone,
        p.created_at
      FROM patients p
      JOIN users u ON p.user_id = u.id
      WHERE p.id = $1
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    res.status(200).json({
      success: true,
      patient: result.rows[0]
    });

  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────
// UPDATE PATIENT PROFILE
// PUT /api/patients/:id
// ─────────────────────────────────────────
const updatePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      date_of_birth,
      gender,
      blood_group,
      address,
      emergency_contact,
      emergency_phone
    } = req.body;

    const result = await pool.query(`
      UPDATE patients SET
        date_of_birth     = COALESCE($1, date_of_birth),
        gender            = COALESCE($2, gender),
        blood_group       = COALESCE($3, blood_group),
        address           = COALESCE($4, address),
        emergency_contact = COALESCE($5, emergency_contact),
        emergency_phone   = COALESCE($6, emergency_phone),
        updated_at        = CURRENT_TIMESTAMP
      WHERE id = $7
      RETURNING *
    `, [
      date_of_birth, gender, blood_group,
      address, emergency_contact, emergency_phone, id
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Patient updated successfully',
      patient: result.rows[0]
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { getAllPatients, getPatientById, updatePatient };