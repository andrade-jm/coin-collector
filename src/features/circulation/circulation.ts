import { getDb } from '../../shared/db/db';

export interface CirculationCoin {
  id: number;
  coin_type_id: number;
  year: number;
  mint: string | null;
  variant: string | null;
  price: number | null;
  mintage: number | null;
  observations: string | null;
  qty_no_album: number;
  qty_in_album: number;
  qty_high_grade: number;
  qty_purchased: number;
  qty_errors: number;
}

export async function getCirculationCoins(coinTypeId: number): Promise<CirculationCoin[]> {
  const db = await getDb();
  return db.select<CirculationCoin[]>(
    `SELECT * FROM circulation_coins 
     WHERE coin_type_id = ? 
     ORDER BY year, mint, variant`,
    [coinTypeId]
  );
}

export async function upsertCirculationCoin(
  coin: Omit<CirculationCoin, 'id'>
): Promise<void> {
  const db = await getDb();
  await db.execute(
    `INSERT INTO circulation_coins 
      (coin_type_id, year, mint, variant, price, mintage, observations,
       qty_no_album, qty_in_album, qty_high_grade, qty_purchased, qty_errors)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      coin.coin_type_id, coin.year, coin.mint, coin.variant,
      coin.price, coin.mintage, coin.observations,
      coin.qty_no_album, coin.qty_in_album, coin.qty_high_grade,
      coin.qty_purchased, coin.qty_errors
    ]
  );
}

export async function updateCirculationCoin(coin: CirculationCoin): Promise<void> {
  const db = await getDb();
  await db.execute(
    `UPDATE circulation_coins SET
      year = ?, mint = ?, variant = ?, price = ?, mintage = ?, observations = ?,
      qty_no_album = ?, qty_in_album = ?, qty_high_grade = ?, qty_purchased = ?, qty_errors = ?
     WHERE id = ?`,
    [
      coin.year, coin.mint, coin.variant, coin.price, coin.mintage, coin.observations,
      coin.qty_no_album, coin.qty_in_album, coin.qty_high_grade, coin.qty_purchased,
      coin.qty_errors, coin.id
    ]
  );
}

export async function deleteCirculationCoin(id: number): Promise<void> {
  const db = await getDb();
  await db.execute('DELETE FROM circulation_coins WHERE id = ?', [id]);
}