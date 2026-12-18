import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config();

const dbUrl = (process.env.MYSQL_URL || process.env.DATABASE_URL || '').trim();
const host = (process.env.DB_HOST || process.env.MYSQL_HOST || 'localhost').trim();
const database = (process.env.DB_NAME || process.env.MYSQL_DATABASE || '').trim();
const user = (process.env.DB_USER || process.env.MYSQL_USER || '').trim();
const password = process.env.DB_PASSWORD ?? process.env.MYSQL_PASSWORD ?? '';
const rawPort = (process.env.DB_PORT || process.env.MYSQL_PORT || '3306').trim();
const port = /^\d+$/.test(rawPort) ? Number(rawPort) : 3306;

if (!dbUrl && (!host || !database || !user || !password)) {
  throw new Error(
    'Set Hostinger MySQL credentials: DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD (or MYSQL_URL / DATABASE_URL).'
  );
}

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'mysql',
  dbCredentials: dbUrl
    ? { url: dbUrl }
    : {
        host,
        port,
        user,
        password,
        database,
      },
  verbose: true,
});
