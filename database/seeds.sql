USE inventory_app;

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
    ('June Equipment Delivery', 'Office equipment received in June'),
    ('July Monitor Delivery', 'New monitors for the development team'),
    ('Laptop Delivery', 'Laptops received for new employees');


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
VALUES (
    1,
    1,
    1,
    1,
    'MON-SAM-001',
    'Samsung Odyssey G5',
    'samsung-odyssey-g5.jpg',
    '27-inch, 2560x1440, 144 Hz, VA panel',
    '2026-06-01',
    '2028-06-01'
);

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
    (
        2,
        1,
        2,
        2,
        'MON-LG-001',
        'LG UltraGear',
        'lg-ultragear.jpg',
        '27-inch, 2560x1440, 165 Hz, IPS panel',
        '2025-07-01',
        '2027-07-01'
    ),
    (
        3,
        2,
        1,
        1,
        'LAP-DELL-001',
        'Dell XPS 15',
        'dell-xps-15.jpg',
        'Intel Core i7, 16 GB RAM, 512 GB SSD',
        '2026-07-01',
        '2029-07-01'
    );


INSERT INTO product_prices (
    product_id,
    currency_id,
    amount,
    is_default
)
VALUES
    (1, 1, 350.00, 0),
    (1, 2, 14500.00, 1),

    (2, 1, 420.00, 0),
    (2, 2, 17400.00, 1),

    (3, 1, 1600.00, 0),
    (3, 2, 66000.00, 1);