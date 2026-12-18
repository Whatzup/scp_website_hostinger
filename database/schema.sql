-- Hostinger MySQL Schema for KD AC | Super Cool Projects
-- Optional: Import this file in Hostinger hPanel -> Databases -> phpMyAdmin -> Import
-- (The Node.js server also runs these statements automatically on startup.)

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  uid VARCHAR(191) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL,
  name VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  mobile_number VARCHAR(20) NOT NULL,
  email VARCHAR(160) NULL,
  company_name VARCHAR(160) NULL,
  project_type VARCHAR(100) NOT NULL,
  requirement_type VARCHAR(100) NOT NULL,
  city_location VARCHAR(100) NOT NULL,
  approximate_area VARCHAR(100) NULL,
  brief_requirement TEXT NULL,
  preferred_contact_method VARCHAR(50) NULL,
  cta_used VARCHAR(100) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
