// This file creates all database tables when the server starts
// Like setting up empty spreadsheets before you fill them with data

const pool = require('./database');

const createTables = async () => {
  try {

    // TABLE 1: Users (doctors, patients, admins who can log in)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id          SERIAL PRIMARY KEY,
        name        VARCHAR(100) NOT NULL,
        email       VARCHAR(100) UNIQUE NOT NULL,
        password    VARCHAR(255) NOT NULL,
        role        VARCHAR(20) NOT NULL DEFAULT 'patient'
                    CHECK (role IN ('admin', 'doctor', 'patient')),
        phone       VARCHAR(20),
        is_active   BOOLEAN DEFAULT true,
        created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Users table ready');

    // TABLE 2: Patients (detailed patient profiles)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS patients (
        id            SERIAL PRIMARY KEY,
        user_id       INTEGER REFERENCES users(id) ON DELETE CASCADE,
        date_of_birth DATE,
        gender        VARCHAR(10) CHECK (gender IN ('male', 'female', 'other')),
        blood_group   VARCHAR(5),
        address       TEXT,
        emergency_contact VARCHAR(100),
        emergency_phone   VARCHAR(20),
        created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Patients table ready');

    // TABLE 3: Health Records (diagnoses, visits, prescriptions)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS health_records (
        id            SERIAL PRIMARY KEY,
        patient_id    INTEGER REFERENCES patients(id) ON DELETE CASCADE,
        doctor_id     INTEGER REFERENCES users(id),
        visit_date    DATE NOT NULL DEFAULT CURRENT_DATE,
        diagnosis     TEXT NOT NULL,
        prescription  TEXT,
        notes         TEXT,
        record_type   VARCHAR(50) DEFAULT 'consultation'
                      CHECK (record_type IN (
                        'consultation', 'lab_result', 
                        'prescription', 'surgery', 'emergency'
                      )),
        created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Health records table ready');

    // TABLE 4: Appointments
    await pool.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        id              SERIAL PRIMARY KEY,
        patient_id      INTEGER REFERENCES patients(id) ON DELETE CASCADE,
        doctor_id       INTEGER REFERENCES users(id),
        appointment_date TIMESTAMP NOT NULL,
        status          VARCHAR(20) DEFAULT 'scheduled'
                        CHECK (status IN (
                          'scheduled', 'completed', 
                          'cancelled', 'no_show'
                        )),
        reason          TEXT,
        notes           TEXT,
        created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Appointments table ready');

    // TABLE 5: Audit Logs (track every important action for security)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS audit_logs (
        id          SERIAL PRIMARY KEY,
        user_id     INTEGER REFERENCES users(id),
        action      VARCHAR(100) NOT NULL,
        table_name  VARCHAR(50),
        record_id   INTEGER,
        ip_address  VARCHAR(45),
        user_agent  TEXT,
        created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Audit logs table ready');

    console.log('🎉 All database tables created successfully');

  } catch (error) {
    console.error('❌ Error creating tables:', error);
    throw error;
  }
};

module.exports = createTables;