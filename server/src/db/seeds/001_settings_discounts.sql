-- Paramètres du restaurant
INSERT INTO restaurant_settings (key, value) VALUES
('restaurant_name', 'LA CASA — Restaurant & Lounge'),
('address', 'Avenue Habib Bourguiba, Sousse, Tunisie'),
('phone', '+216 73 000 000'),
('email', 'contact@lacasa-sousse.tn'),
('opening_hours', '11:00 AM - 11:00 PM'),
('delivery_fee', '7.000');

-- Codes promo
INSERT INTO discount_codes (code, type, value, is_active) VALUES
('WELCOME10', 'percentage', 10, TRUE),
('LACASA5', 'fixed', 5, TRUE);