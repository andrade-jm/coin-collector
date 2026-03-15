import { getDb } from './db';

export interface CoinType {
  id: number;
  country: string;
  denomination: string;
  composition: string;
  face_value: number;
}

export async function getCountries(): Promise<string[]> {
  const db = await getDb();
  const result = await db.select<{ country: string }[]>(
    'SELECT DISTINCT country FROM coin_types ORDER BY country'
  );
  return result.map(r => r.country);
}

export async function getDenominationsByCountry(country: string): Promise<CoinType[]> {
  const db = await getDb();
  return db.select<CoinType[]>(
    'SELECT * FROM coin_types WHERE country = ? ORDER BY face_value',
    [country]
  );
}

export async function insertCoinType(
  country: string,
  denomination: string,
  composition: string,
  face_value: number
): Promise<void> {
  const db = await getDb();
  await db.execute(
    'INSERT OR IGNORE INTO coin_types (country, denomination, composition, face_value) VALUES (?, ?, ?, ?)',
    [country, denomination, composition, face_value]
  );
}