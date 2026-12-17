
CREATE DATABASE IF NOT EXISTS studentdb;

USE studentdb;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    course VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_email (email)
);

INSERT IGNORE INTO students (name, email, course)
VALUES
('Rahul Sharma', 'rahul@example.com', 'DevOps'),
('Amit Kumar', 'amit@example.com', 'Cloud Computing'),
('Priya Singh', 'priya@example.com', 'Full Stack Development');
