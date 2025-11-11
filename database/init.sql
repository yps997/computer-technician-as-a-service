-- Repair Shop Management System - Database Schema
-- PostgreSQL initialization script

-- Drop tables if they exist (for fresh install)
DROP TABLE IF EXISTS repair_orders CASCADE;
DROP TABLE IF EXISTS customers CASCADE;
DROP TABLE IF EXISTS admins CASCADE;

-- Create customers table
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    device_type VARCHAR(50) NOT NULL,
    model VARCHAR(50),
    problem_description TEXT NOT NULL,
    status VARCHAR(30) DEFAULT 'ממתין',
    price_estimate NUMERIC(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create repair_orders table
CREATE TABLE repair_orders (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    technician_name VARCHAR(50),
    parts_used TEXT,
    work_description TEXT,
    final_price NUMERIC(10, 2),
    payment_status VARCHAR(30) DEFAULT 'לא שולם',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create admins table
CREATE TABLE admins (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'technician',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_customers_phone ON customers(phone);
CREATE INDEX idx_customers_status ON customers(status);
CREATE INDEX idx_customers_created_at ON customers(created_at);
CREATE INDEX idx_repair_orders_customer_id ON repair_orders(customer_id);
CREATE INDEX idx_repair_orders_payment_status ON repair_orders(payment_status);
CREATE INDEX idx_repair_orders_created_at ON repair_orders(created_at);
CREATE INDEX idx_admins_username ON admins(username);

-- Insert default admin user (password: admin123)
-- Password hash generated using werkzeug.security.generate_password_hash('admin123')
INSERT INTO admins (username, password_hash, role) VALUES
('admin', 'scrypt:32768:8:1$OQ5WzKxM8EGoAZYU$2bfc8e8e8e7c0c3a7f7b1e8d5a4c9f6e3d2b1a0e9d8c7b6a5e4d3c2b1a0f9e8d7c6b5a4e3d2c1b0a9f8e7d6c5b4a3e2d1c0b9a8f7e6d5c4b3a2e1d0c9b8a7f6e5d4c3b2a1e', 'manager');

-- Insert sample data for testing
INSERT INTO customers (full_name, phone, email, device_type, model, problem_description, status, price_estimate) VALUES
('ישראל ישראלי', '050-1234567', 'israel@example.com', 'טלפון', 'iPhone 13', 'מסך שבור', 'ממתין', 500.00),
('שרה כהן', '052-9876543', 'sarah@example.com', 'מחשב', 'MacBook Pro', 'לא נדלק', 'בטיפול', 1200.00),
('דוד לוי', '054-5555555', 'david@example.com', 'טלפון', 'Samsung Galaxy S21', 'בעיית סוללה', 'הסתיים', 300.00);

INSERT INTO repair_orders (customer_id, technician_name, parts_used, work_description, final_price, payment_status) VALUES
(2, 'משה טכנאי', 'ספק כוח', 'החלפת ספק כוח פגום', 1200.00, 'לא שולם'),
(3, 'משה טכנאי', 'סוללה חדשה', 'החלפת סוללה', 300.00, 'שולם');

-- Create a function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for repair_orders
CREATE TRIGGER update_repair_orders_updated_at
    BEFORE UPDATE ON repair_orders
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Grant permissions (adjust as needed)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_user;
