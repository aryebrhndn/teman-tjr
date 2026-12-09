import type { Budget, Expense } from '../database/dexie';
import { MAIN_TRIP_ID } from '../database/seed';

export const DEFAULT_BUDGET_AMOUNT = 25000000;
export const DEFAULT_BUDGET_NAME = 'Anggaran Liburan Jepang';

export function createDefaultBudgetRecord(tripId: string = MAIN_TRIP_ID): Budget {
  return {
    id: 'budget-main',
    trip_id: tripId,
    name: DEFAULT_BUDGET_NAME,
    amount: DEFAULT_BUDGET_AMOUNT,
    currency: 'IDR',
    created_at: new Date().toISOString(),
  };
}

export function createDefaultSampleExpenses(
  budgetId: string = 'budget-main',
  rate: number = 114.14
): Expense[] {
  const todayIso = new Date().toISOString().split('T')[0];

  const rows: Array<{
    name: string;
    category: Expense['category'];
    jpy: number;
    notes: string;
    location_name: string;
  }> = [
    {
      name: 'Tiket Haruka Express (Kansai Airport)',
      category: 'Transportation',
      jpy: 2200,
      notes: 'Contoh tiket kereta bandara ke Kyoto/Osaka',
      location_name: 'Kansai Airport Station',
    },
    {
      name: 'Kartu ICOCA + Saldo Awal',
      category: 'Transportation',
      jpy: 5000,
      notes: 'Contoh kartu tap kereta & bus',
      location_name: 'JR Ticket Office',
    },
    {
      name: 'Makan Siang Ramen Halal',
      category: 'Food',
      jpy: 1800,
      notes: 'Contoh kuliner ramah muslim',
      location_name: 'Namba, Osaka',
    },
    {
      name: 'Tiket Masuk Kuil & Wisata',
      category: 'Attraction',
      jpy: 1000,
      notes: 'Contoh tiket masuk destinasi Kyoto',
      location_name: 'Higashiyama, Kyoto',
    },
    {
      name: 'Jajanan Konbini & Minuman',
      category: 'Food',
      jpy: 850,
      notes: 'Contoh belanja ringan harian',
      location_name: '7-Eleven / Lawson',
    },
    {
      name: 'Belanja Oleh-oleh',
      category: 'Shopping',
      jpy: 6500,
      notes: 'Contoh snack & suvenir tax-free',
      location_name: 'Don Quijote Shinsaibashi',
    },
  ];

  return rows.map((r, idx) => ({
    id: `exp-sample-${Date.now()}-${idx + 1}`,
    budget_id: budgetId,
    name: r.name,
    category: r.category,
    original_amount: r.jpy,
    original_currency: 'JPY',
    exchange_rate: rate,
    converted_idr: Math.round(r.jpy * rate),
    expense_date: todayIso,
    notes: r.notes,
    location_name: r.location_name,
  }));
}
