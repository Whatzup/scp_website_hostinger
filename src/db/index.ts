import * as dotenv from 'dotenv';
dotenv.config();

import mysql from 'mysql2/promise';
import { drizzle } from 'drizzle-orm/mysql2';
import * as schema from './schema.ts';

const connectionUrlEnvKeys = ['MYSQL_URL', 'DATABASE_URL'] as const;

const getDatabaseUrl = () => {
  for (const key of connectionUrlEnvKeys) {
    const value = process.env[key];
    if (value?.trim()) {
      return { key, value: value.trim() };
    }
  }
  return null;
};

const getHostingerMySqlConfig = () => {
  const host = (process.env.DB_HOST || process.env.MYSQL_HOST || 'localhost').trim();
  const user = (process.env.DB_USER || process.env.MYSQL_USER || '').trim();
  const password =
    process.env.DB_PASSWORD ??
    process.env.DB_PASS ??
    process.env.MYSQL_PASSWORD ??
    process.env.MYSQL_PASS ??
    '';
  const database = (
    process.env.DB_NAME ||
    process.env.DB_DATABASE ||
    process.env.MYSQL_DATABASE ||
    process.env.MYSQL_DB ||
    ''
  ).trim();
  const rawPort = (process.env.DB_PORT || process.env.MYSQL_PORT || '3306').trim();
  const port = /^\d+$/.test(rawPort) ? Number(rawPort) : 3306;

  if (!user || !password || !database) {
    return null;
  }

  return {
    host,
    port,
    user,
    password,
    database,
  };
};

export const getDatabaseConfigError = () => {
  if (getDatabaseUrl() || getHostingerMySqlConfig()) {
    return null;
  }

  return 'No Hostinger MySQL configuration found. Set DB_HOST, DB_PORT, DB_NAME, DB_USER, and DB_PASSWORD (or MYSQL_URL / DATABASE_URL) in Hostinger hPanel Environment Variables.';
};

export const getDatabaseProviderLabel = () => {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    return `Hostinger MySQL via ${dbUrl.key}`;
  }

  const cfg = getHostingerMySqlConfig();
  if (cfg) {
    return `Hostinger MySQL (${cfg.host}:${cfg.port}/${cfg.database})`;
  }

  return 'None (In-Memory Fallback)';
};

const resolveMySqlSsl = () => {
  const flag = (process.env.DB_SSL || '').trim().toLowerCase();
  if (flag === 'true' || flag === '1') {
    return { rejectUnauthorized: false };
  }
  return undefined;
};

export const createPool = (): mysql.Pool | null => {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    console.log(`Connecting to Hostinger MySQL using ${dbUrl.key}...`);
    return mysql.createPool({
      uri: dbUrl.value,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 15000,
      ssl: resolveMySqlSsl(),
    });
  }

  const cfg = getHostingerMySqlConfig();
  if (cfg) {
    console.log(`Connecting to Hostinger MySQL at ${cfg.host}:${cfg.port}/${cfg.database}...`);
    return mysql.createPool({
      host: cfg.host,
      port: cfg.port,
      user: cfg.user,
      password: cfg.password,
      database: cfg.database,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 15000,
      ssl: resolveMySqlSsl(),
    });
  }

  console.warn(getDatabaseConfigError());
  return null;
};

const pool = createPool();

let bootstrapped = false;
let lastBootstrapError: string | null = null;

export const getBootstrapStatus = () => ({
  tablesReady: bootstrapped,
  bootstrapError: lastBootstrapError,
});

export const bootstrapDb = async (): Promise<boolean> => {
  if (!pool) return false;
  try {
    console.log('Verifying Hostinger MySQL leads table...');
    await pool.query('DROP TABLE IF EXISTS users;');

    await pool.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id INT AUTO_INCREMENT PRIMARY KEY,
        contact_name VARCHAR(120) NOT NULL,
        email_id VARCHAR(160) NOT NULL,
        mobile_number VARCHAR(20) NOT NULL,
        building_industry_type VARCHAR(120) NOT NULL,
        survey_date VARCHAR(20) NOT NULL,
        lead_for VARCHAR(160) NOT NULL DEFAULT 'General Site Survey',
        status VARCHAR(32) NOT NULL DEFAULT 'Pending',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    const [colRows] = await pool.query<any[]>('SHOW COLUMNS FROM leads');
    const existingCols = new Set(colRows.map((row) => String(row.Field)));
    const hasNewCols =
      existingCols.has('contact_name') &&
      existingCols.has('email_id') &&
      existingCols.has('building_industry_type') &&
      existingCols.has('survey_date') &&
      existingCols.has('lead_for');

    if (!hasNewCols) {
      const [countRows] = await pool.query<any[]>('SELECT COUNT(*) AS cnt FROM leads');
      const rowCount = Number(countRows?.[0]?.cnt || 0);

      if (rowCount === 0) {
        await pool.query('DROP TABLE leads');
        await pool.query(`
          CREATE TABLE leads (
            id INT AUTO_INCREMENT PRIMARY KEY,
            contact_name VARCHAR(120) NOT NULL,
            email_id VARCHAR(160) NOT NULL,
            mobile_number VARCHAR(20) NOT NULL,
            building_industry_type VARCHAR(120) NOT NULL,
            survey_date VARCHAR(20) NOT NULL,
            lead_for VARCHAR(160) NOT NULL DEFAULT 'General Site Survey',
            status VARCHAR(32) NOT NULL DEFAULT 'Pending',
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
          ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);
      } else {
        if (!existingCols.has('contact_name')) {
          await pool.query("ALTER TABLE leads ADD COLUMN contact_name VARCHAR(120) NOT NULL DEFAULT ''");
        }
        if (!existingCols.has('email_id')) {
          await pool.query("ALTER TABLE leads ADD COLUMN email_id VARCHAR(160) NOT NULL DEFAULT ''");
        }
        if (!existingCols.has('building_industry_type')) {
          await pool.query("ALTER TABLE leads ADD COLUMN building_industry_type VARCHAR(120) NOT NULL DEFAULT ''");
        }
        if (!existingCols.has('survey_date')) {
          await pool.query("ALTER TABLE leads ADD COLUMN survey_date VARCHAR(20) NOT NULL DEFAULT ''");
        }
        if (!existingCols.has('lead_for')) {
          await pool.query(
            "ALTER TABLE leads ADD COLUMN lead_for VARCHAR(160) NOT NULL DEFAULT 'General Site Survey'"
          );
        }
      }
    }

    lastBootstrapError = null;
    console.log('Hostinger MySQL leads table verified successfully.');
    return true;
  } catch (error: any) {
    lastBootstrapError = error?.message || 'Unknown MySQL table creation error';
    console.warn('MySQL bootstrap notice (non-fatal):', lastBootstrapError);
    return false;
  }
};

export const ensureTablesExist = async (): Promise<boolean> => {
  if (!pool) return false;
  if (bootstrapped) return true;
  const ok = await bootstrapDb();
  if (ok) {
    bootstrapped = true;
  }
  return ok;
};

export const db = pool ? drizzle(pool, { schema, mode: 'default' }) : null;
export { pool, schema };
