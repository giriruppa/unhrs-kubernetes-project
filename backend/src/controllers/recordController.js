// Handles all health record operations

const pool = require('../config/database');

// ─────────────────────────────────────────
// GET ALL RECORDS FOR A PATIENT
// GET /api/records/patient/:patientId
// ─────────────────────────────────────────
const getPatientRecords = async (req, res, next) => {
  try {
    const { patientId } = req.params;

    const result = await pool.query(`
      SELECT 
        hr.id,
        hr.visit_date,
        hr.diagnosis,
        hr.prescription,
        hr.notes,
        hr.record_type,
        hr.created_at,
        u.name AS doctor_name
      FROM health_records hr
      LEFT JOIN users u ON hr.doctor_id = u.id
      WHERE hr.patient_id = $1
      ORDER BY hr.visit_date DESC
    `, [patientId]);

    res.status(200).json({
      success: true,
      count: result.rows.length,
      records: result.rows
    });

  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────
// CREATE NEW HEALTH RECORD
// POST /api/records
// ─────────────────────────────────────────
const createRecord = async (req, res, next) => {
  try {
    const {
      patient_id,
      visit_date,
      diagnosis,
      prescription,
      notes,
      record_type
    } = req.body;

    const result = await pool.query(`
      INSERT INTO health_records 
        (patient_id, doctor_id, visit_date, diagnosis, 
         prescription, notes, record_type)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `, [
      patient_id,
      req.user.id,   // doctor is the logged-in user
      visit_date || new Date(),
      diagnosis,
      prescription,
      notes,
      record_type || 'consultation'
    ]);

    res.status(201).json({
      success: true,
      message: 'Health record created successfully',
      record: result.rows[0]
    });

  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────
// UPDATE HEALTH RECORD
// PUT /api/records/:id
// ─────────────────────────────────────────
const updateRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { diagnosis, prescription, notes, record_type } = req.body;

    const result = await pool.query(`
      UPDATE health_records SET
        diagnosis    = COALESCE($1, diagnosis),
        prescription = COALESCE($2, prescription),
        notes        = COALESCE($3, notes),
        record_type  = COALESCE($4, record_type),
        updated_at   = CURRENT_TIMESTAMP
      WHERE id = $5
      RETURNING *
    `, [diagnosis, prescription, notes, record_type, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Record updated successfully',
      record: result.rows[0]
    });

  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────
// DELETE HEALTH RECORD — Admin only
// DELETE /api/records/:id
// ─────────────────────────────────────────
const deleteRecord = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM health_records WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Record deleted successfully'
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPatientRecords,
  createRecord,
  updateRecord,
  deleteRecord
};