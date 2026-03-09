-- =============================================
-- RENKRO CAR RENTAL - DATABASE SCHEMA
-- =============================================

-- 1. Users Table
CREATE TABLE users (
    id              INT             PRIMARY KEY AUTO_INCREMENT,
    full_name       VARCHAR(100)    NOT NULL,
    email           VARCHAR(255)    NOT NULL UNIQUE,
    password_hash   VARCHAR(255)    NOT NULL,
    phone           VARCHAR(15),
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Admins Table
CREATE TABLE admins (
    id              INT             PRIMARY KEY AUTO_INCREMENT,
    full_name       VARCHAR(100)    NOT NULL,
    email           VARCHAR(255)    NOT NULL UNIQUE,
    password_hash   VARCHAR(255)    NOT NULL,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

-- Default admin (password: admin123 — store hashed in production)
INSERT INTO admins (full_name, email, password_hash)
VALUES ('Super Admin', 'admin@renkro.com', '$2b$10$DUMMY_HASH_REPLACE_IN_PRODUCTION');

-- 3. Cars Table
CREATE TABLE cars (
    id              INT             PRIMARY KEY AUTO_INCREMENT,
    name            VARCHAR(100)    NOT NULL,
    type            ENUM('Sedan', 'SUV', 'Hatchback', 'Luxury') NOT NULL,
    price_per_day   DECIMAL(10, 2)  NOT NULL DEFAULT 1000.00,
    image_url       VARCHAR(500),
    is_available     TINYINT(1)      DEFAULT 1,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

-- Seed cars
INSERT INTO cars (name, type, price_per_day, image_url) VALUES
('Swift Dzire',     'Sedan',      1000.00, '🚗'),
('Honda City',      'Sedan',      1000.00, '🏎️'),
('Thar',            'SUV',        1000.00, '🚙'),
('Innova Crysta',   'SUV',        1000.00, '🚐'),
('Creta',           'SUV',        1000.00, '🚙'),
('Baleno',          'Hatchback',  1000.00, '🚗');

-- 4. Centres Table
CREATE TABLE centres (
    id              INT             PRIMARY KEY AUTO_INCREMENT,
    name            VARCHAR(100)    NOT NULL,
    address         VARCHAR(500)    NOT NULL
);

INSERT INTO centres (name, address) VALUES
('Downtown Hub',        '12 MG Road, Connaught Place, New Delhi'),
('Airport Centre',      'Terminal 3, IGI Airport, New Delhi'),
('South City Centre',   '45 Saket District Centre, New Delhi');

-- 5. Bookings Table
CREATE TABLE bookings (
    id                  INT             PRIMARY KEY AUTO_INCREMENT,
    user_id             INT             NOT NULL,
    car_id              INT             NOT NULL,
    start_date          DATE            NOT NULL,
    end_date            DATE            NOT NULL,
    rental_days         INT             NOT NULL,
    total_cost          DECIMAL(10, 2)  NOT NULL,

    -- Pickup: 'centre' or 'delivery'
    pickup_type         ENUM('centre', 'delivery') NOT NULL,
    centre_id           INT             NULL,
    delivery_address    VARCHAR(500)    NULL,

    -- Payment: 'cash' or 'upi'
    payment_method      ENUM('cash', 'upi') NOT NULL,
    upi_id              VARCHAR(100)    NULL,

    -- Status
    status              ENUM('pending', 'confirmed', 'active', 'completed', 'cancelled')
                        DEFAULT 'pending',

    booked_at           TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP       DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    -- Foreign keys
    FOREIGN KEY (user_id)   REFERENCES users(id)    ON DELETE CASCADE,
    FOREIGN KEY (car_id)    REFERENCES cars(id)     ON DELETE CASCADE,
    FOREIGN KEY (centre_id) REFERENCES centres(id)  ON DELETE SET NULL,

    -- Ensure end_date > start_date
    CHECK (end_date > start_date),
    -- Centre required for centre pickup
    CHECK (pickup_type != 'centre' OR centre_id IS NOT NULL),
    -- Address required for delivery
    CHECK (pickup_type != 'delivery' OR delivery_address IS NOT NULL),
    -- UPI ID required for UPI payment
    CHECK (payment_method != 'upi' OR upi_id IS NOT NULL)
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================
CREATE INDEX idx_bookings_user      ON bookings(user_id);
CREATE INDEX idx_bookings_car       ON bookings(car_id);
CREATE INDEX idx_bookings_status    ON bookings(status);
CREATE INDEX idx_bookings_dates     ON bookings(start_date, end_date);
CREATE INDEX idx_users_email        ON users(email);
