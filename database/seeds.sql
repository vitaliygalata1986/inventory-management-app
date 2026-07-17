USE inventory_app;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE product_prices;
TRUNCATE TABLE products;
TRUNCATE TABLE orders;
TRUNCATE TABLE product_types;
TRUNCATE TABLE product_conditions;
TRUNCATE TABLE product_statuses;
TRUNCATE TABLE currencies;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO product_types (name)
VALUES
    ('Monitors'),
    ('Laptops'),
    ('Keyboards'),
    ('Phones');

INSERT INTO product_conditions (name)
VALUES
    ('new'),
    ('used');

INSERT INTO product_statuses (name)
VALUES
    ('available'),
    ('in_repair');

INSERT INTO currencies (code, symbol, name)
VALUES
    ('USD', '$', 'US Dollar'),
    ('UAH', '₴', 'Ukrainian Hryvnia');

INSERT INTO orders (title, description)
VALUES
    ('August Equipment Delivery', 'Office equipment received in August'),
    ('September Monitor Delivery', 'New monitors for the design team'),
    ('October Laptop Delivery', 'Laptops received for new employees'),
    ('November Keyboard Delivery', 'Input devices for the support department'),
    ('December Phone Delivery', 'Mobile devices for the sales team');

INSERT INTO products (
    order_id,
    product_type_id,
    condition_id,
    status_id,
    serial_number,
    title,
    photo,
    specification,
    warranty_start,
    warranty_end
)
VALUES
    (1, 1, 1, 1, 'MON-SAM-001', 'Samsung Odyssey G5', 'samsung-odyssey-g5.jpg', '27-inch, 2560x1440, 144 Hz, VA panel', '2026-08-01', '2028-08-01'),
    (1, 2, 1, 1, 'LAP-DEL-001', 'Dell XPS 15', 'dell-xps-15.jpg', 'Intel Core i7, 16 GB RAM, 512 GB SSD', '2026-08-01', '2029-08-01'),
    (1, 3, 2, 2, 'KEY-LOG-001', 'Logitech MX Keys', 'logitech-mx-keys.jpg', 'Wireless keyboard with backlight, Bluetooth and USB receiver', '2026-08-01', '2028-08-01'),
    (1, 4, 1, 1, 'PHN-IPH-001', 'iPhone 15', 'iphone-15.jpg', '128 GB, A16 Bionic, dual camera system', '2026-08-01', '2028-08-01'),

    (2, 1, 2, 2, 'MON-LG-001', 'LG UltraGear', 'lg-ultragear.jpg', '27-inch, 2560x1440, 165 Hz, IPS panel', '2025-09-01', '2027-09-01'),
    (2, 2, 1, 1, 'LAP-LEN-001', 'Lenovo ThinkPad X1', 'thinkpad-x1.jpg', 'Intel Core i5, 16 GB RAM, 512 GB SSD', '2026-09-01', '2029-09-01'),
    (2, 3, 1, 1, 'KEY-RAZ-001', 'Razer BlackWidow V4', 'razer-blackwidow-v4.jpg', 'Mechanical keyboard, green switches, USB-C', '2026-09-01', '2028-09-01'),
    (2, 4, 2, 1, 'PHN-SAM-001', 'Samsung Galaxy S24', 'galaxy-s24.jpg', '256 GB, AMOLED display, 50 MP camera', '2026-09-01', '2028-09-01'),

    (3, 1, 1, 1, 'MON-ASC-001', 'ASUS ROG Swift', 'asus-rog-swift.jpg', '32-inch, 2560x1440, 240 Hz, OLED', '2026-10-01', '2028-10-01'),
    (3, 2, 2, 1, 'LAP-HP-001', 'HP Spectre x360', 'hp-spectre-x360.jpg', 'Intel Core i7, 16 GB RAM, 1 TB SSD', '2026-10-01', '2029-10-01'),
    (3, 3, 1, 1, 'KEY-CHR-001', 'Keychron K8', 'keychron-k8.jpg', 'Wireless TKL keyboard, hot-swappable switches', '2026-10-01', '2028-10-01'),
    (3, 4, 1, 1, 'PHN-GOO-001', 'Google Pixel 8', 'pixel-8.jpg', '128 GB, Tensor G3, 50 MP camera', '2026-10-01', '2028-10-01'),

    (4, 1, 2, 1, 'MON-DEL-001', 'Dell UltraSharp', 'dell-ultra-sharp.jpg', '27-inch, 4K UHD, IPS panel', '2026-11-01', '2028-11-01'),
    (4, 2, 1, 1, 'LAP-ASU-001', 'ASUS Zenbook 14', 'asus-zenbook-14.jpg', 'AMD Ryzen 7, 16 GB RAM, 512 GB SSD', '2026-11-01', '2029-11-01'),
    (4, 3, 2, 2, 'KEY-COR-001', 'Corsair K70', 'corsair-k70.jpg', 'Mechanical keyboard, RGB, Cherry MX switches', '2026-11-01', '2028-11-01'),
    (4, 4, 2, 1, 'PHN-ONE-001', 'OnePlus 12', 'oneplus-12.jpg', '256 GB, Snapdragon 8 Gen 3, 100W charging', '2026-11-01', '2028-11-01'),

    (5, 1, 1, 1, 'MON-ACR-001', 'Acer Nitro', 'acer-nitro.jpg', '27-inch, 165 Hz, Full HD, IPS panel', '2026-12-01', '2028-12-01'),
    (5, 2, 1, 1, 'LAP-MAC-001', 'MacBook Air M2', 'macbook-air-m2.jpg', '8-core GPU, 16 GB RAM, 512 GB SSD', '2026-12-01', '2029-12-01'),
    (5, 3, 1, 1, 'KEY-APP-001', 'Apple Magic Keyboard', 'apple-magic-keyboard.jpg', 'Wireless keyboard with Touch ID and USB-C', '2026-12-01', '2028-12-01'),
    (5, 4, 2, 2, 'PHN-NOT-001', 'Nothing Phone 2', 'nothing-phone-2.jpg', '256 GB, 50 MP camera, Snapdragon 8+ Gen 1', '2026-12-01', '2028-12-01');

INSERT INTO product_prices (product_id, currency_id, amount, is_default)
VALUES
    (1, 1, 350.00, 0),
    (1, 2, 14500.00, 1),
    (2, 1, 1600.00, 0),
    (2, 2, 66000.00, 1),
    (3, 1, 129.00, 0),
    (3, 2, 5350.00, 1),
    (4, 1, 999.00, 0),
    (4, 2, 41400.00, 1),
    (5, 1, 420.00, 0),
    (5, 2, 17400.00, 1),
    (6, 1, 1499.00, 0),
    (6, 2, 62000.00, 1),
    (7, 1, 179.00, 0),
    (7, 2, 7400.00, 1),
    (8, 1, 799.00, 0),
    (8, 2, 33100.00, 1),
    (9, 1, 950.00, 0),
    (9, 2, 39200.00, 1),
    (10, 1, 1899.00, 0),
    (10, 2, 78500.00, 1),
    (11, 1, 159.00, 0),
    (11, 2, 6600.00, 1),
    (12, 1, 749.00, 0),
    (12, 2, 31000.00, 1),
    (13, 1, 620.00, 0),
    (13, 2, 25700.00, 1),
    (14, 1, 1299.00, 0),
    (14, 2, 53800.00, 1),
    (15, 1, 199.00, 0),
    (15, 2, 8250.00, 1),
    (16, 1, 899.00, 0),
    (16, 2, 37200.00, 1),
    (17, 1, 450.00, 0),
    (17, 2, 18600.00, 1),
    (18, 1, 1599.00, 0),
    (18, 2, 66200.00, 1),
    (19, 1, 249.00, 0),
    (19, 2, 10300.00, 1),
    (20, 1, 699.00, 0),
    (20, 2, 28900.00, 1);