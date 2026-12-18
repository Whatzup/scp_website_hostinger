import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import { sql } from 'drizzle-orm';
import {
  db,
  ensureTablesExist,
  getBootstrapStatus,
  getDatabaseConfigError,
  getDatabaseProviderLabel,
} from './db/index.ts';
import leadsRouter from './routes/leads.ts';
import { getErrMsg } from './utils/serverLeadValidation.ts';

const app = express();
app.use(express.json());

// Health check
app.get('/api/health', async (_req, res) => {
  let activeConnection = false;
  const provider = getDatabaseProviderLabel();
  let errorMessage = null;

  try {
    const configError = getDatabaseConfigError();
    if (configError || !db) {
      errorMessage = configError || 'MySQL pool is not initialized.';
    } else {
      await ensureTablesExist();
      await db.execute(sql`SELECT 1`);
      activeConnection = true;
    }
  } catch (error: unknown) {
    const msg = getErrMsg(error, 'Database connection error');
    console.warn('API Health check database notice (non-fatal):', msg);
    errorMessage = msg;
  }

  const { tablesReady, bootstrapError } = getBootstrapStatus();

  res.json({
    status: 'ok',
    time: new Date().toISOString(),
    databaseConnected: activeConnection,
    tablesReady,
    provider,
    error: errorMessage || bootstrapError,
  });
});

app.use(leadsRouter);

export default app;
