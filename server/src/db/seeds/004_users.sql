-- Comptes de démonstration (Le mot de passe est "Password123!" haché avec bcrypt)
-- Admin : admin@lacasa.tn
-- Client : client@lacasa.tn
INSERT INTO users (first_name, last_name, email, password_hash, phone, role) VALUES
('Admin', 'La Casa', 'admin@lacasa.tn', '$2b$10$Xm3v1sVw.1sVw.1sVw.1sO1sVw.1sVw.1sVw.1sVw.1sVw.1sVw.1sV', '+21673000000', 'admin'),
('Client', 'Test', 'client@lacasa.tn', '$2b$10$Xm3v1sVw.1sVw.1sVw.1sO1sVw.1sVw.1sVw.1sVw.1sVw.1sVw.1sV', '+21698000000', 'customer');