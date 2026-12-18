CREATE DATABASE IF NOT EXISTS madrassa_plus
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE madrassa_plus;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY users_email_unique (email),
  KEY users_role_index (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO users (name, email, password, role) VALUES
  ('Eleve', 'eleve@madrassa.test', '$2y$10$8yFp0SwHKMuBpAyRRb/rcOCo5q6phXz/32e3UPQ1nQt9JB48bszFi', 'eleve'),
  ('Formateur', 'formateur@madrassa.test', '$2y$10$8yFp0SwHKMuBpAyRRb/rcOCo5q6phXz/32e3UPQ1nQt9JB48bszFi', 'formateur'),
  ('Comptable', 'comptable@madrassa.test', '$2y$10$8yFp0SwHKMuBpAyRRb/rcOCo5q6phXz/32e3UPQ1nQt9JB48bszFi', 'comptable'),
  ('Directeur', 'directeur@madrassa.test', '$2y$10$8yFp0SwHKMuBpAyRRb/rcOCo5q6phXz/32e3UPQ1nQt9JB48bszFi', 'directeur'),
  ('Admin', 'admin@madrassa.test', '$2y$10$8yFp0SwHKMuBpAyRRb/rcOCo5q6phXz/32e3UPQ1nQt9JB48bszFi', 'admin')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  password = VALUES(password),
  role = VALUES(role),
  updated_at = CURRENT_TIMESTAMP;
