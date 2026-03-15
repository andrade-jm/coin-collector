import { getDb } from '../../shared/db/db';

export interface CountryStat {
  country: string;
  total_types: number;
  owned_types: number;
  total_owned: number;
}

export interface DashboardStats {
  countries: CountryStat[];
  total_types: number;
  total_owned_types: number;
  total_coins: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const db = await getDb();

  const countries = await db.select<CountryStat[]>(`
    SELECT
      ct.country,
      COUNT(DISTINCT ct.id) as total_types,
      COUNT(DISTINCT CASE WHEN (
        cc.qty_no_album + cc.qty_in_album + cc.qty_high_grade + cc.qty_purchased
      ) > 0 THEN ct.id END) as owned_types,
      COALESCE(SUM(cc.qty_no_album + cc.qty_in_album + cc.qty_high_grade + cc.qty_purchased), 0) as total_owned
    FROM coin_types ct
    LEFT JOIN circulation_coins cc ON cc.coin_type_id = ct.id
    GROUP BY ct.country
    ORDER BY ct.country
  `);

  const total_types = countries.reduce((sum, c) => sum + c.total_types, 0);
  const total_owned_types = countries.reduce((sum, c) => sum + c.owned_types, 0);
  const total_coins = countries.reduce((sum, c) => sum + c.total_owned, 0);

  return { countries, total_types, total_owned_types, total_coins };
}