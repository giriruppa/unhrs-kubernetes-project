const pool = require('../config/database');

// GET ALL APPOINTMENTS
// GET /api/appointments
const getAllAppointments = async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT 
        a.id,
        a.appointment_date,
        a.status,
        a.reason,
        a.notes,
        up.name AS patient_name,
        ud.name AS doctor_name
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users up ON p.user_id = up.id
      LEFT JOIN users ud ON a.doctor_id = ud.id
      ORDER BY a.appointment_date DESC
    `);

    res.status(200).json({
      success: true,
      count: result.rows.length,
      appointments: result.rows
    });
  } catch (error) {
    next(error);
  }
};

// CREATE APPOINTMENT
// POST /api/appointments
const createAppointment = async (req, res, next) => {
  try {
    const { patient_id, doctor_id, appointment_date, reason } = req.body;

    const result = await pool.query(`
      INSERT INTO appointments 
        (patient_id, doctor_id, appointment_date, reason)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `, [patient_id, doctor_id, appointment_date, reason]);

    res.status(201).json({
      success: true,
      message: 'Appointment scheduled successfully',
      appointment: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE APPOINTMENT STATUS
// PUT /api/appointments/:id
const updateAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const result = await pool.query(`
      UPDATE appointments SET
        status     = COALESCE($1, status),
        notes      = COALESCE($2, notes),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $3
      RETURNING *
    `, [status, notes, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment updated',
      appointment: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAppointments,
  createAppointment,
  updateAppointment
};