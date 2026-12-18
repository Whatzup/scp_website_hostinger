import type mysql from 'mysql2/promise';

const LEADS_TABLE_COLUMNS_SQL = `
  id INT AUTO_INCREMENT PRIMARY KEY,
  contact_name VARCHAR(120) NOT NULL,
  email_id VARCHAR(160) NOT NULL,
  mobile_number VARCHAR(20) NOT NULL,
  building_industry_type VARCHAR(120) NOT NULL,
  survey_date VARCHAR(20) NOT NULL,
  lead_for VARCHAR(160) NOT NULL DEFAULT 'General Site Survey',
  status VARCHAR(32) NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
`;

const REQUIRED_COLUMNS: ReadonlyArray<{ name: string; definition: string }> = [
  { name: 'contact_name', definition: "VARCHAR(120) NOT NULL DEFAULT ''" },
  { name: 'email_id', definition: "VARCHAR(160) NOT NULL DEFAULT ''" },
  { name: 'building_industry_type', definition: "VARCHAR(120) NOT NULL DEFAULT ''" },
  { name: 'survey_date', definition: "VARCHAR(20) NOT NULL DEFAULT ''" },
  { name: 'lead_for', definition: "VARCHAR(160) NOT NULL DEFAULT 'General Site Survey'" },
];

const createLeadsTableSql = (ifNotExists: boolean) =>
  `CREATE TABLE ${ifNotExists ? 'IF NOT EXISTS ' : ''}leads (${LEADS_TABLE_COLUMNS_SQL}) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`;

export async function runLeadsMigration(pool: mysql.Pool): Promise<void> {
  await pool.query('DROP TABLE IF EXISTS users;');
  await pool.query(createLeadsTableSql(true));

  const [colRows] = await pool.query<mysql.RowDataPacket[]>('SHOW COLUMNS FROM leads');
  const existingCols = new Set(colRows.map((row) => String(row.Field)));
  const missingCols = REQUIRED_COLUMNS.filter((col) => !existingCols.has(col.name));

  if (missingCols.length === 0) return;

  const [countRows] = await pool.query<mysql.RowDataPacket[]>(
    'SELECT COUNT(*) AS cnt FROM leads'
  );
  const rowCount = Number(countRows?.[0]?.cnt || 0);

  if (rowCount === 0) {
    await pool.query('DROP TABLE leads');
    await pool.query(createLeadsTableSql(false));
    return;
  }

  for (const col of missingCols) {
    await pool.query(`ALTER TABLE leads ADD COLUMN ${col.name} ${col.definition}`);
  }
}
