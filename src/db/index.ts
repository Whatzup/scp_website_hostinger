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
    console.log('Verifying Hostinger MySQL tables...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        uid VARCHAR(191) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL,
        name VARCHAR(255) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(120) NOT NULL,
        mobile_number VARCHAR(20) NOT NULL,
        email VARCHAR(160) NULL,
        company_name VARCHAR(160) NULL,
        project_type VARCHAR(100) NOT NULL,
        requirement_type VARCHAR(100) NOT NULL,
        city_location VARCHAR(100) NOT NULL,
        approximate_area VARCHAR(100) NULL,
        brief_requirement TEXT NULL,
        preferred_contact_method VARCHAR(50) NULL,
        cta_used VARCHAR(100) NULL,
        status VARCHAR(32) NOT NULL DEFAULT 'Pending',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    lastBootstrapError = null;
    console.log('Hostinger MySQL tables verified or created successfully.');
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
