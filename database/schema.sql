-- Hostinger MySQL Schema for KD AC | Super Cool Projects
-- Optional: Import this file in Hostinger hPanel -> Databases -> phpMyAdmin -> Import
-- (The Node.js server also applies these statements automatically on startup.)

DROP TABLE IF EXISTS users;

CREATE TABLE IF NOT EXISTS leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  contact_name VARCHAR(120) NOT NULL,
  email_id VARCHAR(160) NOT NULL,
  mobile_number VARCHAR(20) NOT NULL,
  building_industry_type VARCHAR(120) NOT NULL,
  survey_date VARCHAR(20) NOT NULL,
  lead_for VARCHAR(160) NOT NULL DEFAULT 'General Site Survey',
  status VARCHAR(32) NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
