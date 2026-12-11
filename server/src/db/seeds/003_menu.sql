-- Catégories
INSERT INTO categories (name, slug, display_order) VALUES
('Starters', 'starters', 1),
('Salads', 'salads', 2),
('Pasta', 'pasta', 3),
('Pizza', 'pizza', 4),
('Main Courses', 'main-courses', 5),
('Seafood', 'seafood', 6),
('Desserts', 'desserts', 7),
('Drinks', 'drinks', 8);

-- Menu Items (24+ plats)
INSERT INTO menu_items (category_id, name, description, ingredients, price_tnd, image_url, is_popular, is_vegetarian) VALUES
-- Starters (Cat 1)
(1, 'Bruschetta Classica', 'Pain grillé croustillant, tomates fraîches, ail et basilic.', 'Baguette, tomates, ail, basilic, huile d''olive', 12.000, 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=800&auto=format&fit=crop', TRUE, TRUE),
(1, 'Arancini di Riso', 'Boules de risotto croustillantes farcies au fromage et viande hachée.', 'Riz arborio, viande hachée, mozzarella, panure', 16.500, 'https://images.unsplash.com/photo-1627042633145-b780d842ba9a?q=80&w=800&auto=format&fit=crop', FALSE, FALSE),
(1, 'Calamari Fritti', 'Anneaux de calamars frits, servis avec sauce tartare maison.', 'Calamars, farine, citron, sauce tartare', 18.000, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop', TRUE, FALSE),

-- Salads (Cat 2)
(2, 'Salade Caprese', 'Tomates, mozzarella di bufala, basilic frais et réduction de balsamique.', 'Tomates, mozzarella, basilic, balsamique', 14.000, 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=800&auto=format&fit=crop', FALSE, TRUE),
(2, 'Salade César au Poulet', 'Laitue romaine, poulet grillé, parmesan, croûtons et sauce César.', 'Laitue, poulet, parmesan, croûtons, sauce César', 18.500, 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=800&auto=format&fit=crop', TRUE, FALSE),
(2, 'Salade Méditerranéenne', 'Mélange de légumes frais, feta, olives Kalamata et vinaigrette au citron.', 'Concombre, tomates, feta, olives, citron', 15.000, 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop', FALSE, TRUE),

-- Pasta (Cat 3)
(3, 'Tagliatelle al Tartufo', 'Pâtes fraîches à la crème de truffe noire et parmesan.', 'Tagliatelle, crème, truffe noire, parmesan', 32.000, 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=800&auto=format&fit=crop', TRUE, TRUE),
(3, 'Spaghetti alle Vongole', 'Spaghetti aux palourdes fraîches, ail, persil et vin blanc.', 'Spaghetti, palourdes, ail, persil, vin blanc', 28.000, 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop', FALSE, FALSE),
(3, 'Penne all''Arrabbiata', 'Pâtes avec une sauce tomate épicée, ail et piment.', 'Penne, tomates, ail, piment, huile d''olive', 16.000, 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=800&auto=format&fit=crop', FALSE, TRUE),
(3, 'Lasagna al Forno', 'Lasagnes maison à la viande de bœuf, béchamel et mozzarella.', 'Pâtes lasagnes, bœuf haché, tomates, béchamel, fromage', 24.000, 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop', TRUE, FALSE),

-- Pizza (Cat 4)
(4, 'Margherita', 'Sauce tomate San Marzano, mozzarella fior di latte, basilic.', 'Tomates, mozzarella, basilic, huile d''olive', 15.000, 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop', TRUE, TRUE),
(4, 'Diavola', 'Sauce tomate, mozzarella, salami piquant et olives noires.', 'Tomates, mozzarella, salami piquant, olives', 19.500, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop', FALSE, FALSE),
(4, 'Quattro Formaggi', 'Crème fraîche, mozzarella, gorgonzola, chèvre et parmesan.', 'Crème, mozzarella, gorgonzola, chèvre, parmesan', 22.000, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop', FALSE, TRUE),

-- Main Courses (Cat 5)
(5, 'Filet de Bœuf Rossini', 'Filet de bœuf poêlé, escalope de foie gras et sauce aux truffes.', 'Filet de bœuf, foie gras, truffe, pommes de terre', 55.000, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop', TRUE, FALSE),
(5, 'Poulet à la Milanaise', 'Escalope de poulet panée, servie avec spaghetti à la tomate.', 'Poulet, panure, spaghetti, sauce tomate', 26.000, 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?q=80&w=800&auto=format&fit=crop', FALSE, FALSE),
(5, 'Risotto ai Funghi', 'Risotto crémeux aux champignons sauvages et parmesan.', 'Riz arborio, champignons, bouillon, parmesan', 28.000, 'https://images.unsplash.com/photo-1633436375153-d7045cb93e38?q=80&w=800&auto=format&fit=crop', TRUE, TRUE),

-- Seafood (Cat 6)
(6, 'Saumon Grillé', 'Pavé de saumon grillé, légumes de saison et sauce citronnée.', 'Saumon, légumes, citron, herbes', 38.000, 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop', TRUE, FALSE),
(6, 'Crevettes Royales', 'Crevettes géantes grillées à l''ail et au beurre citronné.', 'Crevettes, ail, beurre, citron', 42.000, 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?q=80&w=800&auto=format&fit=crop', FALSE, FALSE),
(6, 'Loup de Mer au Four', 'Loup de mer entier rôti aux herbes et tomates cerises.', 'Loup de mer, tomates cerises, thym, romarin', 48.000, 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop', TRUE, FALSE),

-- Desserts (Cat 7)
(7, 'Tiramisu Maison', 'Le grand classique italien au café et mascarpone.', 'Mascarpone, café, biscuits cuillère, cacao', 12.000, 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=800&auto=format&fit=crop', TRUE, TRUE),
(7, 'Panna Cotta', 'Panna cotta onctueuse, coulis de fruits rouges.', 'Crème, gélatine, vanille, fruits rouges', 10.000, 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop', FALSE, TRUE),
(7, 'Fondant au Chocolat', 'Cœur coulant au chocolat noir, glace vanille.', 'Chocolat noir, beurre, œufs, sucre, glace vanille', 14.000, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop', TRUE, TRUE),

-- Drinks (Cat 8)
(8, 'Aperol Spritz', 'Le cocktail italien rafraîchissant.', 'Aperol, Prosecco, eau gazeuse, orange', 18.000, 'https://images.unsplash.com/photo-1560512823-829485b8bf24?q=80&w=800&auto=format&fit=crop', TRUE, TRUE),
(8, 'Limonade Maison', 'Limonade fraîche au citron et menthe.', 'Citron, menthe, eau, sucre', 8.000, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop', FALSE, TRUE),
(8, 'Espresso', 'Café italien serré.', 'Café', 4.500, 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop', FALSE, TRUE);