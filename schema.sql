-- MySQL Schema for Travel Campaign Website
-- Note: This project uses MongoDB, but this schema is provided for reference
-- as requested in the original specifications

-- Create database
CREATE DATABASE IF NOT EXISTS travel_campaign;
USE travel_campaign;

-- Leads table
CREATE TABLE IF NOT EXISTS leads (
    id INT PRIMARY KEY AUTO_INCREMENT,
    lead_uuid VARCHAR(36) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    from_airport VARCHAR(10) NOT NULL,
    to_airport VARCHAR(10) NOT NULL,
    departure_date DATE NOT NULL,
    return_date DATE NULL,
    airline VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample data for testing
INSERT INTO leads (lead_uuid, full_name, email, phone, from_airport, to_airport, departure_date, return_date, airline, price, status)
VALUES 
    (UUID(), 'John Smith', 'john.smith@example.com', '1234567890', 'JFK', 'LAX', '2025-07-15', '2025-07-22', 'American Airlines', 299.00, 'new'),
    (UUID(), 'Jane Doe', 'jane.doe@example.com', '9876543210', 'LAX', 'LHR', '2025-08-01', '2025-08-15', 'British Airways', 649.00, 'new'),
    (UUID(), 'Mike Johnson', 'mike.j@example.com', '5551234567', 'ORD', 'DXB', '2025-09-10', NULL, 'Emirates', 899.00, 'new');

-- Query to get all leads
-- SELECT * FROM leads ORDER BY created_at DESC;

-- Query to get leads by status
-- SELECT * FROM leads WHERE status = 'new' ORDER BY created_at DESC;

-- Query to get leads by date range
-- SELECT * FROM leads WHERE created_at BETWEEN '2025-01-01' AND '2025-12-31';

-- Query to count leads by airline
-- SELECT airline, COUNT(*) as total_leads, AVG(price) as avg_price 
-- FROM leads 
-- GROUP BY airline 
-- ORDER BY total_leads DESC;

-- Query to get leads by route
-- SELECT from_airport, to_airport, COUNT(*) as total_bookings
-- FROM leads
-- GROUP BY from_airport, to_airport
-- ORDER BY total_bookings DESC;
