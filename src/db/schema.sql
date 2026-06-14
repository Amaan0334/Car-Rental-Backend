-- Run this file once to set up your database
-- mysql -u root -p < src/db/schema.sql

CREATE DATABASE IF NOT EXISTS car_rental;
USE car_rental;

-- Cars table
CREATE TABLE IF NOT EXISTS cars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  brand VARCHAR(50) NOT NULL,
  model VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  category VARCHAR(50) NOT NULL,        -- e.g. SUV, Sedan, Luxury
  price_per_day DECIMAL(10, 2) NOT NULL,
  seats INT NOT NULL DEFAULT 5,
  transmission VARCHAR(20) DEFAULT 'Automatic',
  fuel_type VARCHAR(20) DEFAULT 'Petrol',
  image_url TEXT,
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  car_id INT NOT NULL,
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(100) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  pickup_date DATE NOT NULL,
  return_date DATE NOT NULL,
  pickup_location VARCHAR(200),
  total_days INT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(200),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample car data
INSERT INTO cars (name, brand, model, year, category, price_per_day, seats, transmission, fuel_type, image_url) VALUES
('Toyota Camry 2023', 'Toyota', 'Camry', 2023, 'Sedan', 65.00, 5, 'Automatic', 'Petrol', 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800'),
('Honda CR-V 2023', 'Honda', 'CR-V', 2023, 'SUV', 85.00, 5, 'Automatic', 'Petrol', 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'),
('Mercedes-Benz C-Class', 'Mercedes-Benz', 'C-Class', 2023, 'Luxury', 150.00, 5, 'Automatic', 'Petrol', 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800'),
('Ford Mustang 2022', 'Ford', 'Mustang', 2022, 'Sports', 120.00, 4, 'Manual', 'Petrol', 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=800'),
('Toyota Hiace Van', 'Toyota', 'Hiace', 2022, 'Van', 95.00, 12, 'Manual', 'Diesel', 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800'),
('BMW 5 Series', 'BMW', '5 Series', 2023, 'Luxury', 180.00, 5, 'Automatic', 'Petrol', 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800');
