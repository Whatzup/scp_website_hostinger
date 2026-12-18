import * as dotenv from 'dotenv';
dotenv.config();

import mysql from 'mysql2/promise';
import { drizzle } from 'drizzle-orm/mysql2';
import * as schema from './schema.ts';
import {
  getDatabaseConfigError,
  getDatabaseProviderLabel,
  getDatabaseUrl,
  getHostingerMySqlConfig,
  resolveMySqlSsl,
} from './config.ts';
import { runLeadsMigration } from './migrations.ts';

const createPool = (): mysql.Pool | null => {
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

async function bootstrapDb(): Promise<boolean> {
  if (!pool) return false;
  try {
    console.log('Verifying Hostinger MySQL leads table...');
    await runLeadsMigration(pool);
    lastBootstrapError = null;
    console.log('Hostinger MySQL leads table verified successfully.');
    return true;
  } catch (error: unknown) {
    lastBootstrapError =
      error instanceof Error ? error.message : 'Unknown MySQL table creation error';
    console.warn('MySQL bootstrap notice (non-fatal):', lastBootstrapError);
    return false;
  }
}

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
export { getDatabaseConfigError, getDatabaseProviderLabel };
