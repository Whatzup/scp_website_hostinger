const connectionUrlEnvKeys = ['MYSQL_URL', 'DATABASE_URL'] as const;

export const getDatabaseUrl = () => {
  for (const key of connectionUrlEnvKeys) {
    const value = process.env[key];
    if (value?.trim()) {
      return { key, value: value.trim() };
    }
  }
  return null;
};

export const getHostingerMySqlConfig = () => {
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

  return { host, port, user, password, database };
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

export const resolveMySqlSsl = () => {
  const flag = (process.env.DB_SSL || '').trim().toLowerCase();
  if (flag === 'true' || flag === '1') {
    return { rejectUnauthorized: false };
  }
  return undefined;
};
