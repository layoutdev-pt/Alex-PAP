-- Seed data for development and testing

-- Insert sample properties
INSERT INTO properties (
  reference, title, description, price, currency, business_type, nature, typology,
  district, municipality, parish, latitude, longitude, gross_area, complementary_area,
  bedrooms, bathrooms, parking_spaces, construction_year, construction_status,
  energy_certificate, equipment, extras, surrounding_area, is_featured, is_active
) VALUES
(
  'REF001', 'Apartamento T3 no Chiado',
  'Magnífico apartamento de 3 quartos no coração do Chiado, totalmente renovado com acabamentos premium.',
  850000, 'EUR', 'sale', 'apartment', 'T3',
  'Lisboa', 'Lisboa', 'Chiado', 38.7107, -9.1403, 120, 15,
  3, 2, 1, 2018, 'used',
  'A', ARRAY['Cozinha Equipada', 'Ar Condicionado', 'Estores Elétricos'], ARRAY['Terraço', 'Garagem'],
  'Próximo de transportes públicos, comércio e serviços', true, true
),
(
  'REF002', 'Moradia T4 com Jardim em Foz do Douro',
  'Moradia familiar espaçosa com jardim privativo, ideal para famílias que procuram qualidade de vida.',
  1200000, 'EUR', 'sale', 'house', 'T4',
  'Porto', 'Porto', 'Foz do Douro', 41.1507, -8.6743, 250, 80,
  4, 3, 2, 2015, 'used',
  'B', ARRAY['Cozinha Equipada', 'Ar Condicionado', 'Chaminé'], ARRAY['Jardim', 'Garagem', 'Piscina'],
  'Vista para o rio Douro, próximo de praias e serviços', true, true
),
(
  'REF003', 'Loft Moderno no Bairro Alto',
  'Loft contemporâneo com vista panorâmica sobre Lisboa, design minimalista e tecnologia integrada.',
  650000, 'EUR', 'sale', 'apartment', 'T2',
  'Lisboa', 'Lisboa', 'Bairro Alto', 38.7127, -9.1453, 85, 10,
  2, 1, 0, 2020, 'new',
  'A+', ARRAY['Cozinha Equipada', 'Ar Condicionado', 'Sistema Domótico'], ARRAY['Terraço'],
  'No coração histórico de Lisboa, próximo de cultura e nightlife', true, true
);

-- Insert sample property images
INSERT INTO property_images (property_id, url, alt_text, is_main, sort_order) VALUES
((SELECT id FROM properties WHERE reference = 'REF001'), 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800', 'Sala de estar do apartamento T3', true, 1),
((SELECT id FROM properties WHERE reference = 'REF001'), 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800', 'Cozinha moderna', false, 2),
((SELECT id FROM properties WHERE reference = 'REF002'), 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800', 'Fachada da moradia', true, 1),
((SELECT id FROM properties WHERE reference = 'REF002'), 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', 'Jardim privativo', false, 2),
((SELECT id FROM properties WHERE reference = 'REF003'), 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', 'Loft com vista panorâmica', true, 1);

-- Insert sample testimonials (as leads for now)
INSERT INTO leads (name, email, phone, message, source, status) VALUES
('Maria Silva', 'maria.silva@email.com', '+351 912 345 678', 'Excelente serviço! Encontrámos a casa dos nossos sonhos.', 'website', 'closed'),
('João Santos', 'joao.santos@email.com', '+351 913 456 789', 'Recomendo vivamente. Transação rápida e transparente.', 'phone', 'closed'),
('Ana Costa', 'ana.costa@email.com', '+351 914 567 890', 'Profissionais competentes e honestos.', 'referral', 'closed');