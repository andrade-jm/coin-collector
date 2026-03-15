import { getDb } from './db';

export async function seedDummyData(): Promise<void> {
  const db = await getDb();

  // coin_types
  await db.execute(`INSERT OR IGNORE INTO coin_types (country, denomination, composition, face_value) VALUES
    ('Alemanha', '1 cêntimo', 'Aço com revestimento de cobre', 0.01),
    ('Alemanha', '2 cêntimos', 'Aço com revestimento de cobre', 0.02),
    ('Alemanha', '5 cêntimos', 'Aço com revestimento de cobre', 0.05),
    ('Alemanha', '1 euro', 'Bimetálica', 1.00),
    ('Alemanha', '2 euros', 'Bimetálica', 2.00),
    ('Áustria', '1 cêntimo', 'Aço com revestimento de cobre', 0.01),
    ('Áustria', '2 cêntimos', 'Aço com revestimento de cobre', 0.02),
    ('Áustria', '1 euro', 'Bimetálica', 1.00),
    ('Áustria', '2 euros', 'Bimetálica', 2.00),
    ('Portugal', '1 cêntimo', 'Aço com revestimento de cobre', 0.01),
    ('Portugal', '2 cêntimos', 'Aço com revestimento de cobre', 0.02),
    ('Portugal', '1 euro', 'Bimetálica', 1.00),
    ('Portugal', '2 euros', 'Bimetálica', 2.00)
  `);

  // circulation_coins for Alemanha 1 cêntimo (coin_type_id = 1)
  await db.execute(`INSERT OR IGNORE INTO circulation_coins (coin_type_id, year, mint, variant, price, mintage, observations, qty_no_album, qty_in_album, qty_high_grade, qty_purchased, qty_errors) VALUES
    (1, 2002, 'A', NULL,  0.50, 800135000, NULL, 4, 4, 0, 0, 0),
    (1, 2002, 'A', '1',   0.50, 800135000, NULL, 13, 13, 4, 0, 0),
    (1, 2002, 'D', NULL,  0.50, 840135000, NULL, 19, 13, 6, 0, 0),
    (1, 2002, 'F', NULL,  0.50, 960135000, NULL, 0, 2, 2, 0, 0),
    (1, 2002, 'G', NULL,  1.00, 560135000, NULL, 0, 3, 1, 1, 0),
    (1, 2004, 'A', NULL,  0.50, 280140000, NULL, 2, 7, 3, 2, 0),
    (1, 2004, 'D', NULL,  0.50, 294140000, NULL, 2, 2, 5, 2, 0),
    (1, 2005, 'A', NULL,  0.03, 120100000, NULL, 0, 3, 0, 0, 0),
    (1, 2007, 'A', NULL,  0.02, 89400000,  NULL, 0, 2, 0, 0, 0),
    (1, 2008, 'A', NULL,  0.03, 101200000, NULL, 0, 1, 1, 0, 0)
  `);

  // circulation_coins for Áustria 1 cêntimo (coin_type_id = 6)
  await db.execute(`INSERT OR IGNORE INTO circulation_coins (coin_type_id, year, mint, variant, price, mintage, observations, qty_no_album, qty_in_album, qty_high_grade, qty_purchased, qty_errors) VALUES
    (6, 2002, NULL, NULL, 0.03, 378500000, NULL, 64, 2, 10, 1, 0),
    (6, 2003, NULL, NULL, 0.05, 10925000,  NULL, 0,  0, 9,  2, 0),
    (6, 2004, NULL, NULL, 0.02, 115100000, NULL, 6,  1, 10, 2, 0),
    (6, 2005, NULL, NULL, 0.02, 123000000, NULL, 21, 0, 10, 2, 0),
    (6, 2007, NULL, NULL, 0.02, 111900000, NULL, 8,  1, 11, 4, 0)
  `);

  // commemorative coins
  await db.execute(`INSERT OR IGNORE INTO commemorative_coins (country, year, denomination, grade, subject, metal, mintage, price, qty_owned) VALUES
    ('Alemanha', 2002, '10 euros', 'Soberba', 'Währungsunion',        'Prata', 2000000, 15, 1),
    ('Alemanha', 2002, '10 euros', 'Soberba', '100 Jahre U-Bahn',     'Prata', 2000000, 15, 1),
    ('Alemanha', 2002, '10 euros', 'Soberba', 'Documenta Kassel',     'Prata', 2000000, 15, 1),
    ('Alemanha', 2006, '2 euros',  'Soberba', 'Schleswig-Holstein',   'Bimetálica', 6000000, 16.95, 2),
    ('Áustria',  2005, '2 euros',  'Soberba', '50 anos Tratado Estado', 'Bimetálica', 6980000, 3.5, 6),
    ('Áustria',  2007, '10 euros', 'BNC',     'Igreja S. Paulo',      'Prata', 130000, 17.5, 1),
    ('Portugal', 2002, 'Série',    'BNC',     'Série Completa 2002',  NULL, NULL, 8, 1)
  `);
}